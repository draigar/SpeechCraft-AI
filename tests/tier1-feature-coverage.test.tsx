import React from "react";
import {
  describe,
  it,
  expect,
  beforeEach,
  render,
  screen,
  fireEvent,
  waitFor,
  act,
} from "./utils/testing-harness";
import OnboardingPage from "@/app/page";
import { GameProvider } from "@/lib/game-context";
import { MockSpeechRecognition, MockSpeechSynthesis } from "./mocks/web-speech-mock";
import { AudioMockController } from "./mocks/audio-mock";

function renderOnboarding() {
  return render(
    <GameProvider>
      <OnboardingPage />
    </GameProvider>
  );
}

describe("Tier 1: Feature Coverage", () => {
  beforeEach(() => {
    AudioMockController.reset();
    MockSpeechRecognition.reset();
    MockSpeechSynthesis.reset();
  });

  it("T1.1: renders mic button in initial idle state with proper guide text", () => {
    renderOnboarding();
    const micBtn = (global as any).document.getElementById("mic-button");
    expect(micBtn).toBeInTheDocument();
    expect(micBtn.title).toBe("Start voice interaction");
    expect(screen.getByText("Hey Craft")).toBeInTheDocument();
    expect(screen.getByText("Tap mic and say")).toBeInTheDocument();
  });

  it("T1.2: clicking mic button toggles to active recording state with red indicator", async () => {
    renderOnboarding();
    const micBtn = (global as any).document.getElementById("mic-button");
    expect(micBtn).toBeInTheDocument();
    fireEvent.click(micBtn);

    await waitFor(() => {
      expect(micBtn.className).toContain("mic-recording");
      expect(micBtn.className).toContain("text-red-400");
      expect(micBtn.title).toBe("Stop listening");
    });

    expect(screen.getByText("Listening... Say \"Hey Craft\" or your name")).toBeInTheDocument();
  });

  it("T1.3: streams live speech transcript to UI display", async () => {
    renderOnboarding();
    const micBtn = (global as any).document.getElementById("mic-button");
    fireEvent.click(micBtn);

    await waitFor(() => {
      expect(MockSpeechRecognition.latestInstance).toBeDefined();
    });

    const rec = MockSpeechRecognition.latestInstance!;
    act(() => {
      rec.simulateTranscript("hello testing one two");
    });

    await waitFor(() => {
      expect(screen.getByText("hello testing one two")).toBeInTheDocument();
    });
  });

  it("T1.4: displays clear error message and resets to idle when mic permission is blocked", async () => {
    AudioMockController.setMicrophoneAllowed(false);
    renderOnboarding();
    const micBtn = (global as any).document.getElementById("mic-button");
    fireEvent.click(micBtn);

    await waitFor(() => {
      expect(screen.getByText("Microphone permission was blocked")).toBeInTheDocument();
    });

    expect(micBtn.title).toBe("Start voice interaction");
  });

  it("T1.5: handles recognition onerror (not-allowed) by displaying speechError banner", async () => {
    renderOnboarding();
    const micBtn = (global as any).document.getElementById("mic-button");
    fireEvent.click(micBtn);

    await waitFor(() => {
      expect(MockSpeechRecognition.latestInstance).toBeDefined();
    });

    const rec = MockSpeechRecognition.latestInstance!;
    act(() => {
      rec.simulateError("not-allowed");
    });

    await waitFor(() => {
      expect(screen.getByText("Microphone access blocked")).toBeInTheDocument();
    });
  });

  it("T1.6: detects wake word Hey Craft and triggers name prompt", async () => {
    renderOnboarding();
    const micBtn = (global as any).document.getElementById("mic-button");
    fireEvent.click(micBtn);

    await waitFor(() => {
      expect(MockSpeechRecognition.latestInstance).toBeDefined();
    });

    const rec = MockSpeechRecognition.latestInstance!;
    act(() => {
      rec.simulateTranscript("Hey Craft");
    });

    await waitFor(() => {
      expect(screen.getByText("Let" + String.fromCharCode(39) + "s have your name")).toBeInTheDocument();
    });
  });

  it("T1.7: guide speaks name prompt via speechSynthesis", async () => {
    renderOnboarding();
    const micBtn = (global as any).document.getElementById("mic-button");
    fireEvent.click(micBtn);

    await waitFor(() => {
      expect(MockSpeechRecognition.latestInstance).toBeDefined();
    });

    const rec = MockSpeechRecognition.latestInstance!;
    act(() => {
      rec.simulateTranscript("Hey Craft");
    });

    await waitFor(() => {
      expect(MockSpeechSynthesis.spokenUtterances.length).toBeGreaterThan(0);
      expect(MockSpeechSynthesis.lastSpokenText).toBe("Let" + String.fromCharCode(39) + "s have your name");
    });
  });

  it("T1.8: extracts name from pattern my name is David", async () => {
    renderOnboarding();
    const micBtn = (global as any).document.getElementById("mic-button");
    fireEvent.click(micBtn);

    await waitFor(() => {
      expect(MockSpeechRecognition.latestInstance).toBeDefined();
    });

    const rec1 = MockSpeechRecognition.latestInstance!;
    act(() => {
      rec1.simulateTranscript("Hey Craft");
    });

    await waitFor(() => {
      expect(MockSpeechSynthesis.lastSpokenText).toBe("Let" + String.fromCharCode(39) + "s have your name");
    });

    // Complete TTS speech
    act(() => {
      MockSpeechSynthesis.spokenUtterances[MockSpeechSynthesis.spokenUtterances.length - 1].onend?.();
    });

    // Wait for new recognition instance to start
    await waitFor(() => {
      expect(MockSpeechRecognition.latestInstance).toBeDefined();
      expect(MockSpeechRecognition.latestInstance).not.toBe(rec1);
    }, { timeout: 3000 });

    const rec2 = MockSpeechRecognition.latestInstance!;
    act(() => {
      rec2.simulateTranscript("my name is David", true);
    });

    await waitFor(() => {
      expect(screen.getByText("Did you say")).toBeInTheDocument();
      expect(screen.getByText("David")).toBeInTheDocument();
    });
  });

  it("T1.9: extracts direct single-word name Sarah", async () => {
    renderOnboarding();
    const micBtn = (global as any).document.getElementById("mic-button");
    fireEvent.click(micBtn);

    await waitFor(() => {
      expect(MockSpeechRecognition.latestInstance).toBeDefined();
    });

    act(() => {
      MockSpeechRecognition.latestInstance!.simulateTranscript("Sarah", true);
    });

    await waitFor(() => {
      expect(screen.getByText("Did you say")).toBeInTheDocument();
      expect(screen.getByText("Sarah")).toBeInTheDocument();
    });
  });

  it("T1.10: displays name confirmation dialogue with Yes and No buttons", async () => {
    renderOnboarding();
    const micBtn = (global as any).document.getElementById("mic-button");
    fireEvent.click(micBtn);

    await waitFor(() => {
      expect(MockSpeechRecognition.latestInstance).toBeDefined();
    });

    act(() => {
      MockSpeechRecognition.latestInstance!.simulateTranscript("Sarah", true);
    });

    await waitFor(() => {
      const yesBtn = (global as any).document.getElementById("confirm-yes-btn");
      const noBtn = (global as any).document.getElementById("confirm-no-btn");
      expect(yesBtn).toBeInTheDocument();
      expect(noBtn).toBeInTheDocument();
      expect(yesBtn.textContent).toContain("Yes, that" + String.fromCharCode(39) + "s me");
      expect(noBtn.textContent).toContain("Try again");
    });
  });
});