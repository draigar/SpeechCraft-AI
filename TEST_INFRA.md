# GC SpeechCraft AI — Test Infrastructure Specification

## 1. Overview & Architecture

The E2E Testing Track provides a self-contained, zero-dependency, high-fidelity testing harness tailored for Next.js (React 19) and Web Speech / Web Audio APIs.

### Infrastructure Components
- **Test Runner Engine** (`tests/runner.ts` & `node_modules/.bin/vitest`):
  - CommonJS / ES module transpile pipeline powered by `typescript` (5.9.3) transpiler.
  - Path alias resolution mapping `@/*` to project root.
  - `next/navigation` mock integration (`useRouter`, `usePathname`, `useSearchParams`).
  - Asynchronous test executor with per-test isolation, lifecycle hooks (`beforeEach`, `afterEach`), timeout handling, and formatted summary reporting.
  - Vitest CLI compatibility: seamlessly executes via `npx vitest run`.

- **DOM & React 19 Testing Harness** (`tests/utils/testing-harness.ts`):
  - High-fidelity DOM Level 2/3 implementation (`DOMDocument`, `DOMElement`, `DOMText`, `DOMNode`, `EventTarget`).
  - React 19 Client Root integration via `react-dom/client` (`createRoot`, `act`, `unmount`).
  - React Testing Library API surface: `render`, `screen`, `fireEvent`, `waitFor`, `act`, `cleanup`.
  - Comprehensive Assertion Matchers: `toBe`, `toEqual`, `toBeDefined`, `toBeUndefined`, `toBeNull`, `toBeTruthy`, `toBeFalsy`, `toBeGreaterThan`, `toContain`, `toBeInTheDocument`, `toHaveTextContent`, `toHaveValue`, `toBeDisabled`, `toBeEnabled`, `toHaveBeenCalled`, `toHaveBeenCalledWith`.

- **Web Audio Test Doubles** (`tests/mocks/audio-mock.ts`):
  - `MockAudioContext`: Implements oscillator and gain node lifecycle, timing clock (`currentTime`), state management, and destination.
  - `MockOscillatorNode` & `MockGainNode`: Implements frequency/gain parameter curves, start/stop tracking, and bloop tone resolution.
  - `AudioMockController` & `navigator.mediaDevices.getUserMedia`: Configurable microphone permission gating (`setMicrophoneAllowed(true/false)`), `MediaStream` lifecycle tracking, and `NotAllowedError` simulation.

- **Web Speech API Test Doubles** (`tests/mocks/web-speech-mock.ts`):
  - `MockSpeechRecognition` (`window.webkitSpeechRecognition` / `window.SpeechRecognition`):
    - Continuous and interim listening emulation.
    - `simulateTranscript(text, isFinal)`: Emulates interim and final speech recognition events.
    - `simulateError(errorCode)`: Emulates `not-allowed`, `no-speech`, `aborted`, `network` errors.
    - `simulateEnd()`: Emulates speech stream termination.
  - `MockSpeechSynthesis` & `MockSpeechSynthesisUtterance` (`window.speechSynthesis`):
    - Multi-voice persona registry (Echo, Spark, Dr. Bunsen, Human Guide).
    - Utterance lifecycle management (`speak`, `cancel`, `pause`, `resume`, `onstart`, `onend`, `onerror`).
    - Utterance queue tracking and assertions (`spokenUtterances`, `lastSpokenText`, `isSpeaking`).

---

## 2. Test Suite Structure & Organization

All test suites are located under `tests/` and structured according to Progressive Testability:

```
tests/
├── mocks/
│   ├── audio-mock.ts              # Web Audio & getUserMedia test doubles
│   └── web-speech-mock.ts         # Web Speech Recognition & Synthesis test doubles
├── utils/
│   └── testing-harness.ts        # DOM, React 19 testing library, and assertion engine
├── setup.ts                       # Global test harness initialization & mock resets
├── runner.ts                      # Vitest test runner engine
├── tier1-feature-coverage.test.tsx # Tier 1: Unit & Feature Coverage (T1.1 - T1.10)
├── tier2-boundary-corner.test.tsx  # Tier 2: Boundary & Corner Cases (T2.1 - T2.7)
├── tier3-cross-feature.test.tsx    # Tier 3: Cross-Feature Combinations (T3.1 - T3.8)
└── tier4-e2e-flows.test.tsx        # Tier 4: Real-World E2E Application Flows (T4.1 - T4.3)
```

---

## 3. How to Execute Tests

### Primary Execution Command
```bash
npx vitest run
```

### Alternative Direct Node Runner
```bash
node tests/runner.ts
```
