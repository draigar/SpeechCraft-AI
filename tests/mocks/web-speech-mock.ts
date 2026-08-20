/**
 * Web Speech API High-Fidelity Test Doubles
 * Implements MockSpeechRecognition, MockSpeechSynthesis, and MockSpeechSynthesisUtterance
 * conforming to W3C Web Speech API specifications for deterministic automated testing.
 */

export interface SpeechRecognitionResultItem {
  transcript: string;
  confidence: number;
}

export interface SpeechRecognitionResultAlternative extends Array<SpeechRecognitionResultItem> {
  [index: number]: SpeechRecognitionResultItem;
  isFinal: boolean;
  length: number;
}

export interface MockSpeechRecognitionEvent {
  resultIndex: number;
  results: SpeechRecognitionResultAlternative[];
}

export interface MockSpeechRecognitionErrorEvent {
  error: string;
  message?: string;
}

export class MockSpeechRecognition {
  public static instances: MockSpeechRecognition[] = [];
  public static autoEmitStart = true;
  public static mockDelayMs = 0;

  public continuous = true;
  public interimResults = true;
  public lang = "en-US";
  public maxAlternatives = 1;

  public onresult: ((event: MockSpeechRecognitionEvent) => void) | null = null;
  public onerror: ((event: MockSpeechRecognitionErrorEvent) => void) | null = null;
  public onend: (() => void) | null = null;
  public onstart: (() => void) | null = null;
  public onspeechend: (() => void) | null = null;
  public onaudiostart: (() => void) | null = null;
  public onaudioend: (() => void) | null = null;

  public isStarted = false;
  public isAborted = false;
  public isStopped = false;

  constructor() {
    MockSpeechRecognition.instances.push(this);
  }

  public static get latestInstance(): MockSpeechRecognition | undefined {
    return MockSpeechRecognition.instances[MockSpeechRecognition.instances.length - 1];
  }

  public static reset() {
    MockSpeechRecognition.instances = [];
    MockSpeechRecognition.autoEmitStart = true;
    MockSpeechRecognition.mockDelayMs = 0;
  }

  public start() {
    this.isStarted = true;
    this.isAborted = false;
    this.isStopped = false;
    if (MockSpeechRecognition.autoEmitStart && this.onstart) {
      this.onstart();
    }
  }

  public stop() {
    this.isStarted = false;
    this.isStopped = true;
    if (this.onend) {
      this.onend();
    }
  }

  public abort() {
    this.isStarted = false;
    this.isAborted = true;
    if (this.onend) {
      this.onend();
    }
  }

  /**
   * Helper to simulate a spoken transcript arriving from microphone
   */
  public simulateTranscript(transcript: string, isFinal: boolean = true) {
    if (!this.onresult) return;

    const resultItem: SpeechRecognitionResultItem = {
      transcript,
      confidence: 0.95,
    };

    const resultAlternative: SpeechRecognitionResultAlternative = [resultItem] as unknown as SpeechRecognitionResultAlternative;
    resultAlternative.isFinal = isFinal;

    const event: MockSpeechRecognitionEvent = {
      resultIndex: 0,
      results: [resultAlternative],
    };

    this.onresult(event);
  }

  /**
   * Helper to simulate recognition errors (e.g. "not-allowed", "network", "no-speech", "audio-capture")
   */
  public simulateError(error: string, message?: string) {
    if (!this.onerror) return;
    this.onerror({ error, message });
  }

  /**
   * Helper to simulate natural speech ending or silence timeout
   */
  public simulateEnd() {
    this.isStarted = false;
    if (this.onend) {
      this.onend();
    }
  }
}

export class MockSpeechSynthesisUtterance {
  public text: string;
  public lang = "en-US";
  public pitch = 1.0;
  public rate = 1.0;
  public volume = 1.0;
  public voice: SpeechSynthesisVoice | null = null;

  public onstart: (() => void) | null = null;
  public onend: (() => void) | null = null;
  public onerror: ((event: { error: string }) => void) | null = null;
  public onpause: (() => void) | null = null;
  public onresume: (() => void) | null = null;

  constructor(text: string = "") {
    this.text = text;
  }
}

export class MockSpeechSynthesis {
  public static spokenUtterances: MockSpeechSynthesisUtterance[] = [];
  public static autoFinish = true;
  public static autoFinishDelayMs = 50;

  public paused = false;
  public pending = false;
  public speaking = false;
  public onvoiceschanged: (() => void) | null = null;

  private activeUtterance: MockSpeechSynthesisUtterance | null = null;
  private timer: NodeJS.Timeout | null = null;

  public static get lastSpokenUtterance(): MockSpeechSynthesisUtterance | undefined {
    return MockSpeechSynthesis.spokenUtterances[MockSpeechSynthesis.spokenUtterances.length - 1];
  }

  public static get lastSpokenText(): string | undefined {
    return MockSpeechSynthesis.lastSpokenUtterance?.text;
  }

  public static reset() {
    MockSpeechSynthesis.spokenUtterances = [];
    MockSpeechSynthesis.autoFinish = true;
    MockSpeechSynthesis.autoFinishDelayMs = 50;
  }

  public getVoices(): SpeechSynthesisVoice[] {
    return [
      {
        name: "Google US English Female",
        lang: "en-US",
        default: true,
        localService: true,
        voiceURI: "Google US English Female",
      } as SpeechSynthesisVoice,
      {
        name: "Google UK English Male",
        lang: "en-GB",
        default: false,
        localService: true,
        voiceURI: "Google UK English Male",
      } as SpeechSynthesisVoice,
      {
        name: "Samantha",
        lang: "en-US",
        default: false,
        localService: true,
        voiceURI: "Samantha",
      } as SpeechSynthesisVoice,
      {
        name: "Daniel",
        lang: "en-GB",
        default: false,
        localService: true,
        voiceURI: "Daniel",
      } as SpeechSynthesisVoice,
    ];
  }

  public speak(utterance: MockSpeechSynthesisUtterance) {
    MockSpeechSynthesis.spokenUtterances.push(utterance);
    this.activeUtterance = utterance;
    this.speaking = true;

    if (utterance.onstart) {
      utterance.onstart();
    }

    if (MockSpeechSynthesis.autoFinish) {
      if (this.timer) clearTimeout(this.timer);
      this.timer = setTimeout(() => {
        this.finishUtterance(utterance);
      }, MockSpeechSynthesis.autoFinishDelayMs);
    }
  }

  public cancel() {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    if (this.activeUtterance) {
      const u = this.activeUtterance;
      this.activeUtterance = null;
      this.speaking = false;
      if (u.onerror) {
        u.onerror({ error: "canceled" });
      }
    } else {
      this.speaking = false;
    }
  }

  public pause() {
    this.paused = true;
  }

  public resume() {
    this.paused = false;
  }

  public finishUtterance(utterance: MockSpeechSynthesisUtterance) {
    if (this.activeUtterance === utterance) {
      this.activeUtterance = null;
      this.speaking = false;
    }
    if (utterance.onend) {
      utterance.onend();
    }
  }

  public finishCurrent() {
    if (this.activeUtterance) {
      this.finishUtterance(this.activeUtterance);
    }
  }

  public failCurrent(error: string) {
    if (this.activeUtterance) {
      const u = this.activeUtterance;
      this.activeUtterance = null;
      this.speaking = false;
      if (u.onerror) {
        u.onerror({ error });
      }
    }
  }
}

/**
 * Configure and attach Web Speech API mocks to global window object
 */
export function setupWebSpeechMocks() {
  MockSpeechRecognition.reset();
  MockSpeechSynthesis.reset();

  if (typeof window !== "undefined") {
    (window as unknown as { SpeechRecognition: unknown }).SpeechRecognition = MockSpeechRecognition;
    (window as unknown as { webkitSpeechRecognition: unknown }).webkitSpeechRecognition = MockSpeechRecognition;
    (window as unknown as { SpeechSynthesisUtterance: unknown }).SpeechSynthesisUtterance = MockSpeechSynthesisUtterance;

    const mockSynth = new MockSpeechSynthesis();
    Object.defineProperty(window, "speechSynthesis", {
      value: mockSynth,
      writable: true,
      configurable: true,
    });
  }
}

export function resetAllSpeechMocks() {
  MockSpeechRecognition.reset();
  MockSpeechSynthesis.reset();
}
