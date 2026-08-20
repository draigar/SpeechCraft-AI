## 2026-08-18T21:03:00Z

You are the Remediation Implementation Worker for Iteration 2.

Read the original request at:
/Users/francisbenjamin/sisco/gc projects/ai-learning-game/.agents/ORIGINAL_REQUEST.md
Read the remediation plan and full root-cause analysis at:
/Users/francisbenjamin/sisco/gc projects/ai-learning-game/.agents/remediation_explorer_1/handoff.md

MANDATORY INTEGRITY WARNING:
DO NOT CHEAT. All implementations must be genuine. DO NOT hardcode test results, create dummy/facade implementations, or circumvent the intended task. A teamwork_preview_auditor will independently verify your work. Integrity violations WILL be detected and your work WILL be rejected.

Your tasks:
1. Fix app/page.tsx:
   - Add sessionTokenRef = useRef(0) to track active speech/listening cycles. Invalidate tokens on mic toggle off, manual text input, error, and unmount.
   - Whitelist "prompting_name" along with "wake_listening", "name_listening", "name_confirm" in recognition.onend.
   - Fix detectWakeWord to use word-boundary matching.
   - In #name-input onChange: stop listening, cancel speech, invalidate session token, clear extractedName, and set voiceStateRef.current = "idle".
   - In handleConfirmYes: preserve user-edited name if non-empty; otherwise use extractedName.
   - Ensure setRetryCount updater is completely pure (move side effects outside into dedicated helper).
2. Fix Test Infrastructure & TypeScript Compilation (tests/ & vitest.config.ts):
   - Create tests/vitest-env.d.ts with ambient declaration for vitest/config.
   - Remove or fix scratch files like tests/debug-e1.ts.
   - In tests/utils/testing-harness.ts: support global hook inheritance, fix duplicate React imports and duplicate key props, provide complete ExpectMatchers interface and inverted .not matchers.
   - In tests/runner.ts: add proper TS parameter types, wrap test case execution in try ... catch ... finally ensuring afterEachHooks and cleanup() run unconditionally.
   - In tests/setup.ts: ensure cleanup() and mock resets run in beforeEach and afterEach.
3. Verify Baseline & All Test Suites:
   - Run npx tsc --noEmit -> MUST exit code 0.
   - Run npx eslint app components lib -> MUST exit code 0.
   - Run npx vitest run -> ALL tests across Tiers 1-5 MUST pass 100%.
4. Deliver complete report in completion message and write handoff.md.
