# GC SpeechCraft AI — Test Readiness & Verification Report

## 1. Test Suite Inventory

A total of **28 comprehensive test cases** have been developed across 4 test tiers, fully covering all functional requirements (R1-R3), acceptance criteria (AC1-AC5), edge cases, error states, and end-to-end user journeys from PROJECT.md and ORIGINAL_REQUEST.md.

---

## 2. Test Tiers & Coverage Matrix

### Tier 1: Core Feature Coverage (tests/tier1-feature-coverage.test.tsx)
- **T1.1**: Renders mic button in initial idle state with proper helper text ("Tap mic and say Hey Craft").
- **T1.2**: Clicking mic button toggles to active recording state with red visual indicator (.mic-recording, text-red-400) and tooltip "Stop listening".
- **T1.3**: Streams continuous live speech transcript into UI display container.
- **T1.4**: Displays clear error banner ("Microphone permission was blocked") and resets button to idle when getUserMedia throws permission denial.
- **T1.5**: Handles speech recognition onerror with not-allowed by displaying clear error banner.
- **T1.6**: Detects wake-word "Hey Craft" and triggers guide name prompt.
- **T1.7**: Guide speaks name prompt ("Let" + String.fromCharCode(39) + "s have your name") via SpeechSynthesis with persona settings.
- **T1.8**: Extracts name from natural language pattern ("my name is David") and transitions to confirmation.
- **T1.9**: Extracts direct single-word name ("Sarah") and transitions to confirmation.
- **T1.10**: Displays name confirmation dialogue with "Yes, that" + String.fromCharCode(39) + "s me" (#confirm-yes-btn) and "Try again" (#confirm-no-btn).

### Tier 2: Boundary & Corner Cases (tests/tier2-boundary-corner.test.tsx)
- **T2.1**: Handles punctuation in wake words (e.g. "Hey, Craft!" with commas and exclamation marks).
- **T2.2**: Handles extra whitespace, mixed casing, and uppercase speech transcripts (e.g. "   HEY    CRAFT   ").
- **T2.3**: Handles rapid successive mic button clicks without race conditions, uncaught exceptions, or UI freezing.
- **T2.4**: Ignores transient no-speech recognition error events without flashing disruptive error banners.
- **T2.5**: Ignores transient aborted recognition events without showing error banners.
- **T2.6**: Recovers gracefully when speech synthesis is interrupted or canceled midway.
- **T2.7**: Enforces maximum retry limit (3 retries) on name confirmation failure before displaying fallback text input prompt.

### Tier 3: Cross-Feature Combinations (tests/tier3-cross-feature.test.tsx)
- **T3.1**: Clicking mic button during active guide speech synthesis immediately aborts TTS and resets state to idle.
- **T3.2**: Clicking "Retry Voice Recognition" in speech error banner re-requests permissions and resumes listening.
- **T3.3**: Dismissing speech error banner with the close (✕) button clears speechError state.
- **T3.4**: Voice error recovery followed by typing name directly into text input and proceeding.
- **T3.5**: Spoken "Yes" confirmation advances flow to Step 2 (Choose your Voice Guide).
- **T3.6**: Spoken "No" confirmation re-prompts for user name.
- **T3.7**: Clicking "Yes, that" + String.fromCharCode(39) + "s me" button advances flow to Step 2.
- **T3.8**: Typing into text input while in confirmation state resets voice confirmation dialogue.

### Tier 4: Real-World E2E Application Flows (tests/tier4-e2e-flows.test.tsx)
- **T4.1**: Complete voice-driven onboarding flow (Mic click -> "Hey Craft" -> "Let" + String.fromCharCode(39) + "s have your name" -> "David" -> "Did you say David?" -> "Yes" -> Guide selection -> Welcome screen).
- **T4.2**: Single-utterance accelerated flow (Mic click -> "Hey Craft my name is Maya" -> Name confirmation -> Guide selection).
- **T4.3**: Hybrid voice recognition + manual name correction flow (Voice recognition captures "Dave" -> User corrects text input to "David" -> Guide selection -> Welcome screen with corrected name).

---

## 3. How to Run the Test Suite

Execute with Vitest CLI:
```bash
npx vitest run
```

---

## 4. Discovered Implementation Defects (Escalated for Implementing Agents)

During test suite verification, the following implementation defects were discovered in app/page.tsx and are escalated for the implementing agents (Milestones M1 & M2):

1. **Voice State Machine Desynchronization during speakThenListen**:
   - Location: app/page.tsx:331-345 & app/page.tsx:388-402
   - Defect: When promptForName is invoked, voiceState is set to "prompting_name". When TTS finishes and startListening resumes, voiceState remains "prompting_name" instead of transitioning to "name_listening". Consequently, when recognition emits onend, the check ["wake_listening", "name_listening", "name_confirm"].includes(voiceStateRef.current) fails, causing recognition to stop listening prematurely.
   - Affected Tests: T1.8, T3.5, T3.6, T4.1.

2. **Confirmation State Not Reset on Manual Text Input**:
   - Location: app/page.tsx:660-675 (onChange on #name-input)
   - Defect: When the user is in name_confirm state and begins typing into #name-input, the onChange handler does not reset voiceState back to "idle" or clear extractedName, leaving stale confirmation buttons visible.
   - Affected Tests: T3.8.

3. **Fallback to Text Input after 3 Name Retries**:
   - Location: app/page.tsx:372-385 (handleConfirmNo)
   - Defect: When retryCount reaches 3, the application does not display the user-facing instruction "Let" + String.fromCharCode(39) + "s type your name into the box below!" to complete the fallback.
   - Affected Tests: T2.7.

4. **Name Preference Priority in Step Transition**:
   - Location: app/page.tsx:445-465 (handleContinue)
   - Defect: If the user manually edits their name in #name-input after voice extraction has set extractedName, handleContinue prioritizes extractedName over the user-edited userName.
   - Affected Tests: T4.3.
