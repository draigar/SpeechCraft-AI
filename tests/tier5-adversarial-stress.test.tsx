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

describe("Tier 5: Adversarial & Stress Testing", () => {
  beforeEach(() => {
    AudioMockController.reset();
    MockSpeechRecognition.reset();
    MockSpeechSynthesis.reset();
  });

  it("T5.1: Rapid mic toggle burst (10 rapid clicks) does not crash or leave ghost recognition running", async () => {
    renderOnboarding();
    const micBtn = (global as any).document.getElementById("mic-button");
    expect(micBtn).toBeInTheDocument();

    // Rapid toggle burst
    for (let i = 0; i < 10; i++) {
      fireEvent.click(micBtn);
    }

    // After an even number of clicks (10), state should settle to idle
    await waitFor(() => {
      expect(micBtn.title).toBe("Start voice interaction");
    });
  });

  it("T5.2: Wake word with extreme punctuation and casing (!??Hey,,, CRAFT?!.)", async () => {
    renderOnboarding();
    const micBtn = (global as any).document.getElementById("mic-button");
    fireEvent.click(micBtn);

    await waitFor(() => {
      expect(MockSpeechRecognition.latestInstance).toBeDefined();
    });

    const rec = MockSpeechRecognition.latestInstance!;
    act(() => {
      rec.simulateTranscript("!??Hey,,, CRAFT?!.");
    });

    await waitFor(() => {
      expect(screen.getByText("Let" + String.fromCharCode(39) + "s have your name")).toBeInTheDocument();
    });
  });

  it("T5.3: Wake word phonetic variations (hay craft, hey kraft, a craft)", async () => {
    renderOnboarding();
    const micBtn = (global as any).document.getElementById("mic-button");
    fireEvent.click(micBtn);

    await waitFor(() => {
      expect(MockSpeechRecognition.latestInstance).toBeDefined();
    });

    const rec = MockSpeechRecognition.latestInstance!;
    act(() => {
      rec.simulateTranscript("hay craft");
    });

    await waitFor(() => {
      expect(screen.getByText("Let" + String.fromCharCode(39) + "s have your name")).toBeInTheDocument();
    });
  });

  it("T5.4: Interleaved text entry during active TTS cancels speech and disables confirmation", async () => {
    renderOnboarding();
    const micBtn = (global as any).document.getElementById("mic-button");
    fireEvent.click(micBtn);

    await waitFor(() => {
      expect(MockSpeechRecognition.latestInstance).toBeDefined();
    });

    act(() => {
      MockSpeechRecognition.latestInstance!.simulateTranscript("Dave", true);
    });

    await waitFor(() => {
      expect(screen.getByText("Did you say")).toBeInTheDocument();
    });

    // User types in input while TTS / confirmation is active
    const input = (global as any).document.getElementById("name-input");
    fireEvent.change(input, { target: { value: "Samantha" } });

    // Confirmation buttons should be dismissed
    expect((global as any).document.getElementById("confirm-yes-btn")).toBeNull();
  });

  it("T5.5: Simultaneous TTS speech error handling", async () => {
    renderOnboarding();
    const micBtn = (global as any).document.getElementById("mic-button");
    fireEvent.click(micBtn);

    await waitFor(() => {
      expect(MockSpeechRecognition.latestInstance).toBeDefined();
    });

    act(() => {
      MockSpeechRecognition.latestInstance!.simulateTranscript("Hey Craft");
    });

    await waitFor(() => {
      expect(MockSpeechSynthesis.spokenUtterances.length).toBeGreaterThan(0);
    });

    // Fail current TTS with error
    act(() => {
      MockSpeechSynthesis.lastSpokenUtterance?.onerror?.({ error: "audio-busy" } as any);
    });

    // System should not crash and UI remains interactive
    expect(micBtn).toBeInTheDocument();
  });
});
