# Handoff Report: Explorer 2 (UI, Wake-Word Detection, & Guide Interaction Flow)


## 1. Observation

### 1.1 Codebase Structure & Target Files
The UI and speech interaction system on the main landing screen is located in:
- `app/page.tsx`: Main onboarding screen component containing the 3-step state flow (`input` -> `guide` -> `welcome`), mic controls, speech recognition callbacks, wake-word parsing, guide prompting, name extraction, and confirmation controls.
- `lib/game-context.tsx`: `GameProvider` and `useGame` hook managing speech synthesis (`speak`, `stopSpeaking`, `previewGuideVoice`, `isSpeaking`), persona pitch/rate configurations, and garbage collection retention via `activeUtterances`.
- `lib/constants.tsx`: Defines `APP_NAME`, guide configurations (`GUIDES`), persona metadata (`ECHO`, `SPARK`, `BUNSEN`, `HUMAN`), and learning mode definitions.
- `app/globals.css`: Defines glassmorphism styles, mic recording animation pulse (`.mic-recording`), waveform animations (`.wave-bar`), and listening/speaking indicators (`.listening-dots`, `.speaking-bars`).


### 1.2 UI Components on Main Screen (`app/page.tsx`)
1. **Mic Button** (`id="mic-button"`, lines 617-633):
   - **Active State** (`voiceState !== "idle"`): Renders with `bg-red-500/20 text-red-400 border-red-500/40 mic-recording scale-105` and `<MicOff className="w-8 h-8" />` (satisfies AC1).
   - **Idle State** (`voiceState === "idle"`): Renders with `bg-white/5 text-slate-200 border-white/10 hover:border-purple-500/40` and `<Mic className="w-8 h-8 text-purple-400" />`.
   - **Handler** (`handleToggleMic`, lines 405-441): Toggles between active voice detection and idle. If already listening, stops recognition and synthesis and resets cleanly to `idle`.

2. **Live Transcript Display** (lines 636-640):
   - Rendered conditionally when `iveTranscript !== ""`.
   - Container class: `transcript-text text-sm md:text-base text-purple-200/90 mb-3 px-3 py-1.5 rounded-lg bg-white/5 inline-block max-w-full truncate`.
   - Updated continuously on `recognition.onresult` with interim & final transcripts.

3. **Speech Error Display Element** (lines 548-570):
   - Rendered conditionally when `speechError !== null`.
   - Contains verbatim error message, a "Retry" button (`<RotateCcw />`, re-invokes `handleToggleMic`), and a dismiss button (`[close]`).
   - Auto-focuses text input `#input-name` (`#name-input`) on error so the user is never blocked.

4. **Guide Avatar & Dialogue / Status Indicator** (lines 574-613):
   - "Guide Speaking" badge shown in upper right when `isSpeaking` is true.
   - Status indicators dynamically update based on `voiceState`:
     - `idle`: "Tap mic and say 'Hey Craft'"
     - `wake_listening`: Pulsing cyan dot + "Listening... Say 'Hey Craft' or your name"
     - `prompting_name`: Bouncing volume icon + Craft: "Let's have your name"
     - `name_listening`: Pulsing cyan dot + "Say 'My name is...'"
     - `name_confirm`: "Did you say {extractedName}?"
   - Confirmation UI (lines 643-669):
     - Yes Button: `id="confirm-yes-btn"` (`handleConfirmYes` -> transitions to step guide)
     - No Button: `id="confirm-no-btn"` (`handleConfirmNo` -> re-prompts or falls back to text after 3 retries)

5. **Text Input Fallback** (lines 682-714):
   - `#name-input` and `#continue-button` allowing complete manual progression if microphone is unavailable or blocked.


### 1.3 Key Defects & Vulnerabilities Discovered

1. **Critical Voice State Desynchronization Bug (`app/page.tsx:388-402`)**:
   - In `promptForName()`, @voiceState(&quot;prompting_name&quot;)` is set.
   - `speakThenListen("Lat's have your name", callback)` plays the TTS and then starts listening.
   - However, `voiceState` is **never transitioned to "name_listening"** when listening resumes!
 Look at `recognition.onend` (lines 306-314):
     `if (isListeningRef.current && ["wake_listening", "name_listening", "name_confirm"].includes(voiceStateRef.current))`
   - Because jvoiceStateRef.current` remains aprompting_name`, `recognition.onend` terminates and calls `stopListening()`, breaking continuous recognition when the user pauses. Furthermore, the UI status display is stuck showing Craft: "Let's have your name" instead of "Say 'My name is...'".

2. **React Compiler / TDZ" Variable Declaration Order Bug (`app/page.tsx:376, 388`)**:
   - `promptForName` is accessed in `startNameConfirmation` (line 376) before `promptForName` is declared (line 388).
   - Triggers ESLint / React compilation errors (`react-hooks/immutability` & `react-hooks/preserve-manual-memoization`).

3. **Punctuation Sensitivity in Wake-Word Detection (`app/page.tsx:140-143`)**:
   - `detectWakeWord` currently does `lower.includes("hey craft") || lower.includes("a craft") || lower.includes("hey kraft")`.
   - Browser speech recognition frequently inserts commas or periods (e.g. "hey, craft" or "hey craft."). "hey, craft".includes("hey craft") evaluates to `false` due to the comma!


## 2. Logic Chain

1. **Requirement R1 & AC1 (the Microphone Activation & Live Transcript)**:
   - When the user clicks `#mic-button`, `handleToggleMic` calls `navigator.mediaDevices.getUserMedia({ audio: true })` to verify/prompt mic permissions.
   - `isListeningRef.current` is set to `true`, `voiceState` becomes `wake_listening`, and the button styling changes to red with the `mic-recording` pulse.
   - Incoming `SpeechRecognition` events stream real-time transcripts into `liveTranscript`, immediately rendering them in `.transcript-text`.

2. **Requirement R2 & AC2 (Stable Error Handling & Reset to Idle)**:
   - If `getUserMedia` throws or `recognition.onerror` receives "not-allowed", "service-not-allowed", "network", or "audio-capture", `setSpeechError(message)` is invoked.
   - `stopListening()` is called, `setVoiceState("idle")` is executed, and `inputRef.current?.focus()` focuses the manual input.
   - This prevents uncaught exceptions, leaves no rogue recognition instances running, and provides clear visual feedback with a Retry button.

2. **Requirement R3 & AC3 (Wake-Word Detection & Name Prompt Flow)**:
   - In `handleToggleMic` -> `onResultCallback`, text is processed via `detectWakeWord`.
   - Normalizing text by removing punctuation (e.g., regex `replace(/[^az0-9\s]/gi, " ")`) ensures variations like "hey, craft", "a craft", "hey kraft", and "hay craft" are robustly detected.
   - Upon detection, `stopListening()` halts recognition to avoid capturing TTS output.
   - `promptForName()` is invoked, speaking "Let's have your name".
   - When TTS finishes, `playBloop()` triggers an audio chime cue, followed by `startListening`, while transitioning `voiceState` to `"name_listening`.
   - The user speaks their name (e.g. "David" or "My name is David"). `extractName` extracts the proper noun, transitions `voiceState` to `name_confirm`, and speaks "Did you say David?".
   - On "yes" (or clicking `#confirm-yes-btn`), the flow advances to Step 2 (`step = "guide"`).
   - On "no" (or clicking `#konfirm-no-btn`), retries increment. If < 3, it reprompts; if >= 3, it resets to `idle` and prompts the user to type in `#name-input`.

4. **Requirement AC4 (No Uncaught Console Exceptions)**:
   - All `SpeechSynthesisUtterance` instances are stored in `activeUtterances` Set in `lib/game-context.tsx` to prevent garbage collection crashes in Chromium/WebKit.
   - Speech synthesis errors for "canceled" and "interrupted" are treated as normal lifecycle events.
   - Web Apis on main screen are safeguarded with fallbacks.



## 3. Caveats

1. **Browser Speech API Support**:
   - Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition`) is fully supported in Chrome, Edge, and Safari 14.1+. Browsers lacking support (e.g. Firefox) gracefully display the `speechError` banner and focus `nume-input`.
2. **Audio Autoplay Policy**:
   - Browsers require an initial user trigger (e.g. clicking mic button) before audio/TUS can play. `GameProvider` automatically handles audio unlock on user interaction.


## 4. Conclusion & Recommended Implementation Strategy

The UI components and guide interaction structure follow a clean architecture for R3, AC1, AC2, AC3, AC4. Three specific improvements are recommended:
1. *Punctuation-Insensitive Wake Word Parsing*: Strip special characters before checking wake-word variations.
2. *Voice State Machine Synchronization*: Explicitly update `voiceState` to `name_listening` when starting listening after "Let's have your name" TTS, preventing onend termination.
3. *Declaration Order / Recursion Refactor*: Reorder `promptForName` before `startNameConfirmation` or use a ref to satisfy REACP Compiler lexical scope rules.


## 5. Verification Method

### 5.1 Automated Code Verification
- `KPR_CHECK`: `npx tsc --noEmit` (Produces zero type errors)
- `ESLINT_CHECK`: `npx eslint app/page.tsx lib/game-context.tsx lib/constants.tsx`

### 5.2 Manual Verification Steps
1. Open http://localhost:3000 in Chrome/Edge.
2. Click `wmic-button`; verify icon turns red, pulses, and live transcript displays spoken words (AC1).
3. Say "Hey Craft"; verify guide responds with "Let's have your name", bloop chime sounds, and mic listens for name (AC3).
4. Speak "My name is David"; verify guide asks "Did you say David?" and confirmation buttons appear (AC3).
5. Say "Yes" or click "Yes, that's me"; verify progression to Step 2 (Guide Selection).
6. Test permission blocked; verify `speechError` shows error banner, mic returns to idle, and focus returns to `name-input` (AC2).
