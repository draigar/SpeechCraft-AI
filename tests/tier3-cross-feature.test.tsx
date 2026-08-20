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

describe("Tier 3: Cross-Feature Combinations", () => {
  beforeEach(() => {
    AudioMockController.reset();
    MockSpeechRecognition.reset();
    MockSpeechSynthesis.reset();
  });

  it("T3.1: clicking mic during active speech synthesis cancels TTS and resets to idle", async () => {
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

    // While guide is speaking, click mic button to abort
    fireEvent.click(micBtn);

    await waitFor(() => {
      expect(micBtn.title).toBe("Start voice interaction");
    });
  });

  it("T3.2: clicking Retry in error banner restarts microphone listening", async () => {
    AudioMockController.setMicrophoneAllowed(false);
    renderOnboarding();
    const micBtn = (global as any).document.getElementById("mic-button");
    fireEvent.click(micBtn);

    await waitFor(() => {
      expect(screen.getByText("Microphone permission was blocked")).toBeInTheDocument();
    });

    // Allow microphone for subsequent attempt
    AudioMockController.setMicrophoneAllowed(true);

    const retryBtn = screen.getByRole("button", { name: "Retry Voice Recognition" });
    fireEvent.click(retryBtn);

    await waitFor(() => {
      expect(micBtn.className).toContain("mic-recording");
    });
  });

  it("T3.3: dismissing error banner with close button clears speechError", async () => {
    AudioMockController.setMicrophoneAllowed(false);
    renderOnboarding();
    const micBtn = (global as any).document.getElementById("mic-button");
    fireEvent.click(micBtn);

    await waitFor(() => {
      expect(screen.getByText("Microphone permission was blocked")).toBeInTheDocument();
    });

    const closeBtn = screen.getByRole("button", { name: "✕" });
    fireEvent.click(closeBtn);

    // Error banner should disappear
    expect((global as any).document.querySelector(".bg-purple-500\\/10")).toBeNull();
  });

  it("T3.4: voice error recovery followed by typing name directly and continuing", async () => {
    AudioMockController.setMicrophoneAllowed(false);
    renderOnboarding();
    const micBtn = (global as any).document.getElementById("mic-button");
    fireEvent.click(micBtn);

    await waitFor(() => {
      expect(screen.getByText("Microphone permission was blocked")).toBeInTheDocument();
    });

    const input = (global as any).document.getElementById("name-input");
    const continueBtn = (global as any).document.getElementById("continue-button");

    fireEvent.change(input, { target: { value: "Alex" } });
    expect(input.value).toBe("Alex");

    fireEvent.click(continueBtn);

    await waitFor(() => {
      expect(screen.getByText("Choose your Voice Guide")).toBeInTheDocument();
    });
  });

  it("T3.5: spoken Yes confirmation advances to guide selection screen", async () => {
    renderOnboarding();
    const micBtn = (global as any).document.getElementById("mic-button");
    fireEvent.click(micBtn);

    await waitFor(() => {
      expect(MockSpeechRecognition.latestInstance).toBeDefined();
    });

    const rec1 = MockSpeechRecognition.latestInstance!;
    act(() => {
      rec1.simulateTranscript("David", true);
    });

    await waitFor(() => {
      expect(screen.getByText("Did you say")).toBeInTheDocument();
      expect(MockSpeechSynthesis.spokenUtterances.length).toBeGreaterThan(0);
    });

    // Complete TTS speech for confirmation question
    act(() => {
      MockSpeechSynthesis.spokenUtterances[MockSpeechSynthesis.spokenUtterances.length - 1].onend?.();
    });

    // Resumed listening in name_confirm state -> user says Yes
    await waitFor(() => {
      expect(MockSpeechRecognition.latestInstance).toBeDefined();
      expect(MockSpeechRecognition.latestInstance).not.toBe(rec1);
    }, { timeout: 3000 });

    const rec2 = MockSpeechRecognition.latestInstance!;
    act(() => {
      rec2.simulateTranscript("Yes", true);
    });

    await waitFor(() => {
      expect(screen.getByText("Choose your Voice Guide")).toBeInTheDocument();
    });
  });

  it("T3.6: spoken No confirmation re-prompts for user name", async () => {
    renderOnboarding();
    const micBtn = (global as any).document.getElementById("mic-button");
    fireEvent.click(micBtn);

    await waitFor(() => {
      expect(MockSpeechRecognition.latestInstance).toBeDefined();
    });

    const rec1 = MockSpeechRecognition.latestInstance!;
    act(() => {
      rec1.simulateTranscript("David", true);
    });

    await waitFor(() => {
      expect(screen.getByText("Did you say")).toBeInTheDocument();
      expect(MockSpeechSynthesis.spokenUtterances.length).toBeGreaterThan(0);
    });

    // Complete TTS
    act(() => {
      MockSpeechSynthesis.spokenUtterances[MockSpeechSynthesis.spokenUtterances.length - 1].onend?.();
    });

    await waitFor(() => {
      expect(MockSpeechRecognition.latestInstance).toBeDefined();
      expect(MockSpeechRecognition.latestInstance).not.toBe(rec1);
    }, { timeout: 3000 });

    // User says No
    const rec2 = MockSpeechRecognition.latestInstance!;
    act(() => {
      rec2.simulateTranscript("No", true);
    });

    await waitFor(() => {
      expect(MockSpeechSynthesis.lastSpokenText).toBe("Let" + String.fromCharCode(39) + "s have your name");
    });
  });

  it("T3.7: clicking Yes, that" + String.fromCharCode(39) + "s me button advances to guide selection screen", async () => {
    renderOnboarding();
    const micBtn = (global as any).document.getElementById("mic-button");
    fireEvent.click(micBtn);

    await waitFor(() => {
      expect(MockSpeechRecognition.latestInstance).toBeDefined();
    });

    act(() => {
      MockSpeechRecognition.latestInstance!.simulateTranscript("Maya", true);
    });

    await waitFor(() => {
      expect((global as any).document.getElementById("confirm-yes-btn")).toBeInTheDocument();
    });

    fireEvent.click((global as any).document.getElementById("confirm-yes-btn"));

    await waitFor(() => {
      expect(screen.getByText("Choose your Voice Guide")).toBeInTheDocument();
    });
  });

  it("T3.8: typing into text input while in confirmation state resets voice state", async () => {
    renderOnboarding();
    const micBtn = (global as any).document.getElementById("mic-button");
    fireEvent.click(micBtn);

    await waitFor(() => {
      expect(MockSpeechRecognition.latestInstance).toBeDefined();
    });

    act(() => {
      MockSpeechRecognition.latestInstance!.simulateTranscript("Maya", true);
    });

    await waitFor(() => {
      expect(screen.getByText("Did you say")).toBeInTheDocument();
    });

    const input = (global as any).document.getElementById("name-input");
    fireEvent.change(input, { target: { value: "Maya Lin" } });

    // Voice state resets from name_confirm to idle
    expect((global as any).document.getElementById("confirm-yes-btn")).toBeNull();
  });
});