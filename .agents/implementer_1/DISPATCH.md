## 2026-08-18T20:28:03Z

<USER_REQUEST>
You are the Implementation Worker for Milestones M1 & M2 (Speech Engine, Lifecycle, State Machine & Linting).

Read the original request at:
/Users/francisbenjamin/sisco/gc projects/ai-learning-game/.agents/ORIGINAL_REQUEST.md
Read the project specifications at:
/Users/francisbenjamin/.gemini/antigravity/brain/fd8ade43-0528-433b-b439-7a0265a6c76c/PROJECT.md
Read the survey handoff reports at:
/Users/francisbenjamin/sisco/gc projects/ai-learning-game/.agents/explorer_1/handoff.md
/Users/francisbenjamin/sisco/gc projects/ai-learning-game/.agents/explorer_2/handoff.md

MANDATORY INTEGRITY WARNING:
DO NOT CHEAT. All implementations must be genuine. DO NOT hardcode test results, create dummy/facade implementations, or circumvent the intended task. A teamwork_preview_auditor will independently verify your work. Integrity violations WILL be detected and your work WILL be rejected.

Your exclusive write ownership:
- `app/page.tsx`
- `eslint.config.mjs`
- DO NOT touch or modify test files or `vitest.config.ts`.

Your tasks:
1. **Microphone Permission & Hardware Track Release (R1, AC1, AC4)**:
   In `app/page.tsx`, when calling `navigator.mediaDevices.getUserMedia({ audio: true })`, ensure that all returned audio tracks are properly stopped immediately (`stream.getTracks().forEach(t => t.stop())`) so the microphone hardware is not locked and browser recording indicators do not stay stuck.
2. **Voice State Machine & Continuous Recognition Lifecycle (R1, R3, AC1, AC3)**:
   In `app/page.tsx`, ensure `speakThenListen` transitions `voiceState` to `"name_listening"` (or accepts the next target voice state) once guide speech completes and listening starts.
   In `recognition.onend`, ensure continuous auto-restart checks include all active listening states (`wake_listening`, `name_listening`, `name_confirm`) so pauses do not prematurely kill recognition.
3. **Comprehensive Error Handling (R2, AC2, AC4)**:
   In `recognition.onerror`, catch all Web Speech errors (`not-allowed`, `network`, `audio-capture`, `service-not-allowed`, `bad-grammar`, `language-not-supported`, etc.).
   Handle non-fatal `no-speech` or `aborted` events cleanly without crashing or false error alerts.
   For fatal errors, set the user-facing message in `speechError` and cleanly reset `voiceState` to `"idle"`.
4. **Robust Wake-Word Detection (R3, AC3)**:
   In `detectWakeWord`, normalize transcripts by stripping punctuation and trimming whitespace before matching ("hey craft", "a craft", "hey kraft", "hi craft", "craft", etc.).
5. **Code Quality & ESLint Cleanliness**:
   Fix the function declaration order / hoisting issue between `promptForName` and `startNameConfirmation` (or wrap recursion cleanly using refs) to resolve React Compiler / ESLint warnings.
   Update `eslint.config.mjs` if needed so `npx eslint app components lib` and `npx tsc --noEmit` run completely clean with exit code 0.
6. Verify your implementation by running `npx tsc --noEmit` and `npx eslint app components lib`.
7. Deliver your complete report in your completion message and write handoff.md in your working directory.
</USER_REQUEST>
