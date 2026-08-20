/**
 * Web Audio API & MediaDevices Test Doubles
 * Provides deterministic simulation of AudioContext, OscillatorNode, GainNode,
 * and navigator.mediaDevices.getUserMedia with stream track lifecycle tracking.
 */

export interface MockAudioTrack {
  kind: string;
  enabled: boolean;
  readyState: "live" | "ended";
  stop: () => void;
}

export interface MockMediaStream {
  active: boolean;
  getTracks: () => MockAudioTrack[];
  getAudioTracks: () => MockAudioTrack[];
  getVideoTracks: () => MockAudioTrack[];
}

export class AudioMockController {
  public static isMicrophoneAllowed = true;
  public static permissionError: Error | null = null;
  public static activeStreams: MockMediaStream[] = [];
  public static audioContextInstances: MockAudioContext[] = [];

  public static reset() {
    AudioMockController.isMicrophoneAllowed = true;
    AudioMockController.permissionError = null;
    AudioMockController.activeStreams = [];
    AudioMockController.audioContextInstances = [];
  }

  public static setMicrophoneAllowed(allowed: boolean, customError?: Error) {
    AudioMockController.isMicrophoneAllowed = allowed;
    if (!allowed) {
      const err = customError || new DOMException("Permission denied by user", "NotAllowedError");
      AudioMockController.permissionError = err;
    } else {
      AudioMockController.permissionError = null;
    }
  }

  public static createMockStream(): MockMediaStream {
    let active = true;
    const tracks: MockAudioTrack[] = [
      {
        kind: "audio",
        enabled: true,
        readyState: "live",
        stop() {
          this.readyState = "ended";
          this.enabled = false;
          active = false;
        },
      },
    ];

    const stream: MockMediaStream = {
      get active() {
        return active;
      },
      getTracks: () => tracks,
      getAudioTracks: () => tracks,
      getVideoTracks: () => [],
    };

    AudioMockController.activeStreams.push(stream);
    return stream;
  }
}

export class MockAudioParam {
  public value: number;
  constructor(initialValue: number = 0) {
    this.value = initialValue;
  }
  public setValueAtTime(value: number, _time: number) {
    this.value = value;
  }
  public exponentialRampToValueAtTime(value: number, _time: number) {
    this.value = value;
  }
  public linearRampToValueAtTime(value: number, _time: number) {
    this.value = value;
  }
}

export class MockGainNode {
  public gain: MockAudioParam;
  public connectedTo: unknown = null;

  constructor() {
    this.gain = new MockAudioParam(1.0);
  }

  public connect(destination: unknown) {
    this.connectedTo = destination;
    return destination;
  }
}

export class MockOscillatorNode {
  public type: OscillatorType = "sine";
  public frequency: MockAudioParam;
  private _onended: (() => void) | null = null;
  public isStarted = false;
  public isStopped = false;

  get onended() {
    return this._onended;
  }

  set onended(cb: (() => void) | null) {
    this._onended = cb;
    if (this.isStopped && cb) {
      setTimeout(() => {
        try {
          cb();
        } catch {
          // ignore
        }
      }, 5);
    }
  }
  public connectedTo: unknown = null;

  constructor() {
    this.frequency = new MockAudioParam(440);
  }

  public connect(destination: unknown) {
    this.connectedTo = destination;
    return destination;
  }

  public start(_time?: number) {
    this.isStarted = true;
  }

  public stop(_time?: number) {
    this.isStopped = true;
    // Trigger onended asynchronously so promises awaiting bloop sound resolve cleanly
    if (this.onended) {
      const cb = this.onended;
      setTimeout(() => {
        try {
          cb();
        } catch {
          // ignore
        }
      }, 5);
    }
  }
}

export class MockAudioContext {
  public state: AudioContextState = "running";
  public currentTime = 0;
  public destination = {};

  constructor() {
    AudioMockController.audioContextInstances.push(this);
  }

  public resume(): Promise<void> {
    this.state = "running";
    return Promise.resolve();
  }

  public suspend(): Promise<void> {
    this.state = "suspended";
    return Promise.resolve();
  }

  public close(): Promise<void> {
    this.state = "closed";
    return Promise.resolve();
  }

  public createOscillator(): MockOscillatorNode {
    return new MockOscillatorNode();
  }

  public createGain(): MockGainNode {
    return new MockGainNode();
  }
}

/**
 * Setup global navigator.mediaDevices and AudioContext mocks
 */
export function setupAudioMocks() {
  AudioMockController.reset();

  if (typeof window !== "undefined") {
    // AudioContext
    (window as unknown as { AudioContext: unknown }).AudioContext = MockAudioContext;
    (window as unknown as { webkitAudioContext: unknown }).webkitAudioContext = MockAudioContext;

    // navigator.mediaDevices
    if (!navigator.mediaDevices) {
      Object.defineProperty(navigator, "mediaDevices", {
        value: {},
        writable: true,
        configurable: true,
      });
    }

    navigator.mediaDevices.getUserMedia = async (
      constraints?: MediaStreamConstraints
    ): Promise<MediaStream> => {
      if (!AudioMockController.isMicrophoneAllowed) {
        throw (
          AudioMockController.permissionError ||
          new DOMException("Permission denied", "NotAllowedError")
        );
      }
      return AudioMockController.createMockStream() as unknown as MediaStream;
    };
  }
}
