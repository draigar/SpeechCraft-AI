# Remediation Investigation & Strategy Report (Iteration 2)

## 1. Observation

### Empirical Diagnostic Execution

1. **TypeScript Type Check (`npx tsc --noEmit`)**:
   - **Command**: `npx tsc --noEmit`
   - **Exit Code**: `2` (Failed)
   - **Observed Failures**:
     - `vitest.config.ts(1,30)`: `Cannot find module 'vitest/config' or its corresponding type declarations.` (TS2307)
     - `tests/debug-e1.ts(25,23)`: `'>' expected.` (TS1005) & `Unterminated regular expression literal.` (TS1161) — invalid JSX inside a `.ts` scratch file.
     - `tests/utils/testing-harness.ts(7,8)` & `(9,8)`: `Duplicate identifier 'React'.` (TS2300)
     - `tests/utils/testing-harness.ts(594,9)`: `'key' is specified more than once, so this usage will be overwritten.` (TS2783)
     - `tests/runner.ts(13,67)`, `(13,75)`, `(27,37)`, `(44,26)`, `(44,32)`: `Parameter implicitly has an 'any' type.` (TS7006)
     - `tests/runner.ts(147,33)`, `(148,11)`, `(149,34)`: `'f.error' is of type 'unknown'.` (TS18046)
     - `tests/tier1-feature-coverage.test.tsx(173,52)`, `tests/tier3-cross-feature.test.tsx(146,52)`, `(185,52)`, `tests/tier4-e2e-flows.test.tsx(66,52)`, `(88,52)`: `Property 'not' does not exist on type '{ ... }'.` (TS2339)

2. **Automated Test Suite Execution (`node tests/runner.ts` / `npx vitest run`)**:
   - **Command**: `node tests/runner.ts`
   - **Exit Code**: `1` (Failed)
   - **Results**: 20 PASSED, 13 FAILED (33 total across 5 tiers)
   - **Verbatim Failures**:
     1. `T1.4`: `Unable to find element with text matching Microphone permission was blocked. Body: "Good eveningWelcome to GC SpeechCraft AI... (repeated 10 times)"`
     2. `T1.8`: `Cannot read properties of undefined (reading 'toBe')` at `tests/tier1-feature-coverage.test.tsx:173:56`
     3. `T1.9`: `Expected value to be defined, received undefined` at `tests/tier1-feature-coverage.test.tsx:193:53`
     4. `T2.7`: `Expected element to be in the document` at `tests/tier2-boundary-corner.test.tsx:145:62`
     5. `T3.1`: `Expected value to be defined, received undefined` at `tests/tier3-cross-feature.test.tsx:27:53`
     6. `T3.2`: `Unable to find element with text matching Microphone permission was blocked.`
     7. `T3.3`: `Unable to find element with text matching Microphone permission was blocked.`
     8. `T3.4`: `Unable to find element with text matching Microphone permission was blocked.`
     9. `T3.8`: `Expected null, received BUTTON#confirm-yes-btn` at `tests/tier3-cross-feature.test.tsx:185:56`
     10. `T4.1`: `Expected "Did you say Maya?" to be "Let's have your name"` at `tests/tier4-e2e-flows.test.tsx:39:46`
     11. `T4.2`: `Expected value to be defined, received undefined` at `tests/tier4-e2e-flows.test.tsx:97:53`
     12. `T4.3`: `Unable to find element with text matching Welcome, David!. Body: "Choose your Voice GuideHi Dave, ..."`
     13. `T5.4`: `Expected null, received BUTTON#confirm-yes-btn` at `tests/tier5-adversarial-stress.test.tsx:82:56`

3. **Static Analysis (`npx eslint app components lib`)**:
   - **Exit Code**: `0` (0 errors, 2 warnings for unused variables in `app/learn/[modeId]/page.tsx`).

---

## 2. Logic Chain

### 1. Test Harness Defect Root Causes

1. **Global Hook Registration Dropped (`tests/utils/testing-harness.ts:915-921` & `tests/setup.ts:19-26`)**:
   - `tests/setup.ts` registers `beforeEach` and `afterEach` hooks for resetting mocks and calling `cleanup()`.
   - In `testing-harness.ts`, `beforeEach` checked `if (currentSuite) currentSuite.beforeEachHooks.push(fn)`. When `setup.ts` ran at module initialization, `currentSuite` was `null`.
   - Consequently, the hooks were silently dropped. No suite ran `cleanup()` between tests.
   - Every test's `render(<GameProvider><OnboardingPage /></GameProvider>)` appended a new `<div>` container to `document.body`. By test 4, `document.body` contained 4 stacked copies of the component.
   - Any query by ID (e.g. `document.getElementById("mic-button")`) returned the DOM node of the FIRST test, dispatching user actions to dead/stale component instances while the current test waited on a component that never received events.

2. **Runner Teardown Missing `finally` Block (`tests/runner.ts:105-131`)**:
   - When an assertion failed, execution jumped straight to `catch (err)`.
   - `afterEachHooks` and `cleanup()` were skipped entirely, worsening DOM leakage into subsequent tests.

3. **Incomplete `.not` Matcher Implementation & Typings (`tests/utils/testing-harness.ts:643-809`)**:
   - `expect(actual)` lacked TypeScript return types declaring `.not: ExpectMatchers`.
   - Inverted matchers on `.not` were missing methods (`toBeUndefined`, `toBeTruthy`, `toBeFalsy`, `toHaveTextContent`, `toHaveValue`, `toBeDisabled`, `toBeEnabled`, `toHaveBeenCalled`, `toHaveBeenCalledWith`, `toHaveBeenCalledTimes`).
   - When a test called `expect(...).not.toBe(...)`, it threw runtime `TypeError: Cannot read properties of undefined (reading 'toBe')` and compile-time TS2339.

4. **Missing `vitest/config` Ambient Types (`vitest.config.ts:1`)**:
   - `vitest` is not in `package.json`, causing `tsconfig.json` to fail with TS2307 when compiling `vitest.config.ts`.
   - Providing `tests/vitest-env.d.ts` declaring `module "vitest/config"` eliminates the compilation error cleanly.

5. **Scratch File `tests/debug-e1.ts`**:
   - A scratch debugging script was left in `tests/` with unclosed JSX syntax in a `.ts` file. Deleting this file resolves TS1005 and TS1161.

---

### 2. Application Logic Defects in `app/page.tsx`

1. **Async Cancellation & Promise Race Condition (`app/page.tsx:369-389`, `481-503`)**:
   - `playBloop().then(...)` and `speakThenListen`'s `setTimeout(..., 150)` chained execution without checking if the user toggled the microphone off, typed into `#name-input`, or navigated away.
   - As a result, recognition restarted in the background even after the user reset the state to `idle`.
   - *Remediation*: Implement a `sessionTokenRef = useRef(0)` counter. Increment token on `stopListening()`, mic toggle off, manual input edit, or confirmation, and guard all async callback completions (`if (token !== sessionTokenRef.current) return;`).

2. **Purity Violation in `setRetryCount` Updater (`app/page.tsx:413-430`)**:
   - Side effects (`setVoiceState`, `setSpeechError`, `setTimeout(promptForName)`) were placed inside the `setRetryCount((prev) => { ... })` updater callback.
   - *Remediation*: Move state updates, timers, and prompt invocations out of the updater into a shared `handleRetry()` handler that synchronously increments a `retryCountRef` and updates state cleanly.

3. **Incomplete Reset on Manual Typing (`app/page.tsx:752-757`)**:
   - When typing in `#name-input`, `stopListening()` and `stopSpeaking()` were not called, `extractedName` was not cleared, and `voiceStateRef.current` was not reset to `"idle"`.
   - *Remediation*: In `onChange`, call `sessionTokenRef.current++`, `stopListening()`, `stopSpeaking()`, `setVoiceState("idle")`, `voiceStateRef.current = "idle"`, `setExtractedName("")`, and `setLiveTranscript("")`.

4. **Name Priority Inversion (`app/page.tsx:506-513`, `544-550`)**:
   - When advancing steps, `handleConfirmYes` set `setName(extractedName)`, overwriting user-edited names.
   - *Remediation*: Only set `name` to `extractedName` if `name` is empty (`if (extractedName && !name) setName(extractedName)`), and use the current `name.trim()` when creating the user.

5. **`recognition.onend` Whitelist (`app/page.tsx:340-351`)**:
   - `onend` whitelist check lacked `"prompting_name"`, causing recognition instances to be dropped prematurely during name prompts.
   - *Remediation*: Include `"prompting_name"` in the whitelist check `["wake_listening", "name_listening", "name_confirm", "prompting_name"].includes(voiceStateRef.current)`.

6. **Substring False-Positive Wake Word Matching (`app/page.tsx:159-166`)**:
   - `detectWakeWord` used `normalized.includes("craft")`, matching `"minecraft"` and `"spacecraft"`.
   - *Remediation*: Use word-boundary regex: `/\b(hey craft|a craft|hey kraft|hi craft|hay craft|craft)\b/i.test(normalized)`.

---

## 3. Caveats

- Tests run against high-fidelity Web Speech API and Web Audio API test doubles in `tests/mocks/`. Real hardware microphone access requires running the Next.js development server (`npm run dev`) and browser interaction as outlined in AC5.
- Removing `tests/debug-e1.ts` removes a temporary debug scratch file, which has zero impact on application runtime or production builds.

---

## 4. Conclusion & Concrete Remediation Plan

### Remediation Blueprint

#### Step 1: Create `tests/vitest-env.d.ts`
```ts
declare module "vitest/config" {
  export interface UserConfig {
    test?: Record<string, any>;
    [key: string]: any;
  }
  export function defineConfig(config: UserConfig): UserConfig;
}
```

#### Step 2: Delete `tests/debug-e1.ts`
Remove `tests/debug-e1.ts` from the project workspace.

#### Step 3: Update `tests/utils/testing-harness.ts`
1. Remove duplicate `import React` at line 9.
2. Remove duplicate `key: eventInit.key` at line 594.
3. Export and maintain `globalBeforeEachHooks`, `globalAfterEachHooks`, `globalBeforeAllHooks`, `globalAfterAllHooks`.
4. In `describe()`, inherit global hooks:
   `beforeEachHooks: parent ? [...parent.beforeEachHooks] : [...globalBeforeEachHooks],`
   `afterEachHooks: parent ? [...parent.afterEachHooks] : [...globalAfterEachHooks],`
5. In `beforeEach(fn)` and `afterEach(fn)`, if `!currentSuite`, push to `globalBeforeEachHooks` / `globalAfterEachHooks`.
6. Add complete `ExpectMatchers` and `ExpectReturn` interfaces.
7. Implement all inverted matchers in `not` object (`toBe`, `toEqual`, `toBeDefined`, `toBeUndefined`, `toBeNull`, `toBeTruthy`, `toBeFalsy`, `toBeGreaterThan`, `toBeGreaterThanOrEqual`, `toBeLessThan`, `toContain`, `toBeInTheDocument`, `toHaveTextContent`, `toHaveValue`, `toBeDisabled`, `toBeEnabled`, `toHaveBeenCalled`, `toHaveBeenCalledWith`, `toHaveBeenCalledTimes`).

#### Step 4: Update `tests/setup.ts`
Ensure `cleanup()` is called before and after every test:
```ts
beforeEach(() => {
  AudioMockController.reset();
  resetAllSpeechMocks();
  cleanup();
});

afterEach(() => {
  cleanup();
});
```

#### Step 5: Update `tests/runner.ts`
1. Add explicit TypeScript types:
   - `Module._extensions[".ts"] = Module._extensions[".tsx"] = function (module: any, filename: string)`
   - `Module.prototype.require = function (id: string)`
   - `createUser: async (name: string, guidePersona: any)`
   - `const failures: Array<{ suite: string; test: string; error: any }> = [];`
   - `catch (err: any)`
2. Add `finally` block to test execution loop in `runAll()`:
   ```ts
   try {
     for (const beforeEachFn of suite.beforeEachHooks) await beforeEachFn();
     await test.fn();
     passedTests++;
     console.log("  \x1b[32m✓\x1b[0m " + test.title + " \x1b[90m(" + duration + "ms)\x1b[0m");
   } catch (err: any) {
     failedTests++;
     console.log("  \x1b[31m✗ " + test.title + "\x1b[0m \x1b[90m(" + duration + "ms)\x1b[0m");
     failures.push({ suite: suite.title, test: test.title, error: err });
   } finally {
     for (const afterEachFn of suite.afterEachHooks) {
       try { await afterEachFn(); } catch (e) { console.error(e); }
     }
     cleanup();
   }
   ```

#### Step 6: Update `app/page.tsx`
1. Replace `detectWakeWord` with regex `/\b(hey craft|a craft|hey kraft|hi craft|hay craft|craft)\b/i`.
2. Add `sessionTokenRef = useRef(0)`, `retryCountRef = useRef(0)`, and `sequenceTimeoutRef = useRef<NodeJS.Timeout | null>(null)`.
3. In `stopListening()`, clear `sequenceTimeoutRef` and `restartTimeoutRef`.
4. In `startListening()`, include `"prompting_name"` in `recognition.onend` whitelist check.
5. In `speakThenListen()`, use generation tokens:
   ```ts
   const speakThenListen = useCallback(
     (
       text: string,
       onListeningResult: (transcript: string, isFinal: boolean) => void,
       nextState: VoiceState = "name_listening"
     ) => {
       stopListening();
       setLiveTranscript("");
       const token = ++sessionTokenRef.current;

       speak(text, () => {
         if (token !== sessionTokenRef.current) return;
         playBloop().then(() => {
           if (token !== sessionTokenRef.current) return;
           sequenceTimeoutRef.current = setTimeout(() => {
             if (token !== sessionTokenRef.current) return;
             setVoiceState(nextState);
             voiceStateRef.current = nextState;
             startListening(onListeningResult);
           }, 150);
         });
       });
     },
     [speak, startListening, stopListening]
   );
   ```
6. Add pure `handleRetry()` function:
   ```ts
   const handleRetry = useCallback(() => {
     sessionTokenRef.current += 1;
     stopListening();
     stopSpeaking();
     setLiveTranscript("");

     const nextRetries = retryCountRef.current + 1;
     retryCountRef.current = nextRetries;
     setRetryCount(nextRetries);

     if (nextRetries >= 3) {
       setVoiceState("idle");
       voiceStateRef.current = "idle";
       setSpeechError("Let's type your name into the box below!");
       setTimeout(() => inputRef.current?.focus(), 50);
     } else {
       setExtractedName("");
       setVoiceState("prompting_name");
       voiceStateRef.current = "prompting_name";
       promptForNameRef.current();
     }
   }, [stopListening, stopSpeaking]);
   ```
7. In `handleToggleMic()`, increment `sessionTokenRef.current` on toggle-off and guard the async `playBloop` chain.
8. In `#name-input` `onChange`:
   ```ts
   onChange={(e) => {
     const val = e.target.value;
     setName(val);
     if (voiceState !== "idle" || extractedName) {
       sessionTokenRef.current += 1;
       stopListening();
       stopSpeaking();
       setVoiceState("idle");
       voiceStateRef.current = "idle";
       setExtractedName("");
       setLiveTranscript("");
     }
   }}
   ```
9. In `handleConfirmYes` and `handleProceedToGuide`, increment `sessionTokenRef.current` and preserve user-edited `name`.

---

## 5. Verification Method

### Step 1: Type Checking
```bash
npx tsc --noEmit
```
**Expected Outcome**: Exit code 0, 0 compilation errors.

### Step 2: Test Suite Execution
```bash
npx vitest run
# or
node tests/runner.ts
```
**Expected Outcome**: Exit code 0, 33/33 tests passed across Tiers 1–5.

### Step 3: Lint Verification
```bash
npx eslint app components lib
```
**Expected Outcome**: Exit code 0, 0 errors.

### Invalidation Conditions:
- Any TypeScript compilation error in `npx tsc --noEmit`.
- Any test failure in `npx vitest run`.
- Any uncaught exception or unhandled state resurrection when manually typing into `#name-input` during speech recognition or synthesis.
