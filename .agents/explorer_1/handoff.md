# Speech Recognition Implementation & Architecture Investigation Report

## 1. Observation
- **Core Files Investigated**:
  - `/Users/francisbenjamin/sisco/gc projects/ai-learning-game/app/page.tsx` (Lines 1-831)
  - `/Users/francisbenjamin/sisco/gc projects/ai-learning-game/lib/game-context.tsx` (Lines 1-307)
  - `/Users/francisbenjamin/sisco/gc projects/ai-learning-game/app/learn/[modeId]/page.tsx` (Lines 1-533)
  - `/Users/francisbenjamin/sisco/gc projects/ai-learning-game/components/AudioWaveform.tsx` (Lines 1-204)
  - `/Users/francisbenjamin/sisco/gc projects/ai-learning-game/lib/constants.ts` (Lines 1-512)
  - `/Users/francisbenjamin/sisco/gc projects/ai-learning-game/lib/actions.ts` (Lines 1-122)

- **Specific Code Observations**:
  1. `app/page.tsx` Line 212: `await navigator.mediaDevices.getUserMedia({ audio: true });` is called without storing the stream or calling `stream.getTracks().forEach(t => t.stop())`. The audio track remains open in the browser.
  2. `app/page.tsx` Line 389: `promptForName` calls `setVoiceState("prompting_name")` and invokes `speakThenListen("Let's have your name", ...)`.
  3. `app/page.tsx` Lines 331-345: `speakThenListen` invokes `speak(text, () => playBloop().then(() => startListening(onListeningResult)))`. When `startListening` is invoked, `voiceState` is still `"prompting_name"`. Nowhere in the file is `setVoiceState("name_listening")` ever called (verified via grep search).
  4. `app/page.tsx` Line 307: `recognition.onend` tests `if (isListeningRef.current && ["wake_listening", "name_listening", "name_confirm"].includes(voiceStateRef.current))`. Because `voiceStateRef.current` is `"prompting_name"`, this condition evaluates to `false`, and `else { stopListening(); }` executes upon the first silence/no-speech event.
  5. `app/page.tsx` Lines 278-304: In `recognition.onerror`, unrecognized error codes fall to `else { console.warn("Speech recognition error:", err); }` without updating `speechError`.
  6. `app/page.tsx` Lines 253, 316: `new SpeechCtor()` and `recognition.start()` are executed immediately in `initRecognition()`. If called before the previous instance is destroyed, `recognition.start()` throws `InvalidStateError`, which is caught in line 317, logging a warning, calling `stopListening()`, and resetting `voiceState` to `"idle"`.
  7. `app/page.tsx` Lines 350-402: Mutual recursive references between `startNameConfirmation` and `promptForName` create hook dependency warnings and stale closures when retrying name prompts.

## 2. Logic Chain
1. **Continuous capture dropping on name prompt**:
   - When the user triggers the wake word "Hey Craft", `handleToggleMic` invokes `promptForName()`.
   - `promptForName()` sets `voiceState = "prompting_name"` and calls `speakThenListen("Let's have your name", ...)`.
   - `speakThenListen` waits for speech synthesis to complete, plays the bloop tone, and calls `startListening`.
   - However, `voiceState` is never updated to `"name_listening"`.
   - When the user pauses or Chrome detects silence, `SpeechRecognition` fires `onend`.
   - `recognition.onend` checks whether `voiceStateRef.current` is in `["wake_listening", "name_listening", "name_confirm"]`.
   - Since `voiceStateRef.current` is `"prompting_name"`, it evaluates to `false` and executes `stopListening()`.
   - As a direct consequence, recognition is permanently stopped and the user is unable to provide their name via voice.

2. **Unreachable UI State**:
   - The UI template contains a dedicated block: `{voiceState === "name_listening" && <span>Say "My name is..."</span>}` (line 602).
   - Because `setVoiceState("name_listening")` is never executed, the UI remains permanently in the `"prompting_name"` state (showing the bouncing speaker icon) instead of prompting the user to speak.

3. **Audio Hardware Locking**:
   - `navigator.mediaDevices.getUserMedia({ audio: true })` opens a raw audio stream to test/request microphone permission.
   - Leaving the resulting `MediaStream` active without invoking `track.stop()` keeps the hardware input busy and causes audio capture conflicts or leaves the browser recording indicator active.

4. **Error Handling & State Resilience**:
   - W3C Web Speech API errors (`not-allowed`, `service-not-allowed`, `audio-capture`, `network`) are partially caught, but unhandled error codes (`language-not-supported`, `bad-grammar`, generic failures) do not populate `speechError`.
   - `no-speech` during active listening should be treated as non-fatal (allowing continuous capture restart), whereas explicit failures should populate `speechError` and reset voice state to `"idle"`.

## 3. Caveats
- Speech recognition behavior in browsers depends on vendor implementation: Chrome uses Google Cloud Speech API (which stops on silence and requires internet connectivity), Safari uses Siri/local dictation, and Firefox requires manual feature flags or remains unsupported.
- The investigation was conducted in read-only mode without modifying application source code.
- Mocks and synthetic tests will need to accurately simulate the `SpeechRecognition` and `SpeechSynthesis` browser event loops (including `onresult`, `onerror`, `onend`, `onstart`, `onvoiceschanged`).

## 4. Conclusion
The speech recognition architecture is well-structured overall, but suffers from five specific defects:
1. Missing `setVoiceState("name_listening")` transition in `speakThenListen` / `promptForName`.
2. Flawed `recognition.onend` state filter that abruptly terminates continuous capture when `voiceState` is `"prompting_name"`.
3. Unreleased `MediaStream` tracks in `getUserMedia` microphone permission checks.
4. Missing user error messages for unhandled speech recognition errors in `onerror`.
5. Stale closure and circular dependency structure between `promptForName` and `startNameConfirmation`.

Applying the recommended state transition and cleanup fixes directly addresses R1, R2, and AC1, AC2, AC4 without requiring any architectural rewrites.

## 5. Verification Method
1. **Static Analysis & Type Checking**:
   - Run `npx tsc --noEmit` to verify TypeScript types across all modified files.
2. **Automated Unit & Component Tests**:
   - Execute mock-based tests for `app/page.tsx` verifying:
     - Microphone toggle sets `voiceState = "wake_listening"` and starts recognizer.
     - Wake word "Hey Craft" triggers `promptForName`, speaks "Let's have your name", bloops, and transitions `voiceState` to `"name_listening"`.
     - `recognition.onend` during `"name_listening"` automatically restarts recognition without terminating.
     - Name extraction ("My name is David") transitions to `"name_confirm"` and speaks confirmation.
     - Permission rejection sets `speechError` and resets `voiceState` to `"idle"`.
3. **Manual Browser Verification (AC5)**:
   - Run `npm run dev` and open `http://localhost:3000`.
   - Click the mic button -> confirm red recording state and live transcript.
   - Say "Hey Craft" -> confirm guide speaks "Let's have your name" and UI changes to "Say 'My name is...'".
   - Say "My name is Alex" -> confirm confirmation prompt "Did you say Alex?".
   - Say "Yes" -> confirm progression to Guide Selection step.
