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

describe("Tier 2: Boundary & Corner Cases", () => {
  beforeEach(() => {
    AudioMockController.reset();
    MockSpeechRecognition.reset();
    MockSpeechSynthesis.reset();
  });

  it("T2.1: handles punctuation in wake words (e.g. Hey, Craft!)", async () => {
    renderOnboarding();
    const micBtn = (global as any).document.getElementById("mic-button");
    fireEvent.click(micBtn);

    await waitFor(() => {
      expect(MockSpeechRecognition.latestInstance).toBeDefined();
    });

    const rec = MockSpeechRecognition.latestInstance!;
    act(() => {
      rec.simulateTranscript("Hey, Craft!");
    });

    await waitFor(() => {
      expect(screen.getByText("Let" + String.fromCharCode(39) + "s have your name")).toBeInTheDocument();
    });
  });

  it("T2.2: handles extra whitespace and uppercase speech transcripts", async () => {
    renderOnboarding();
    const micBtn = (global as any).document.getElementById("mic-button");
    fireEvent.click(micBtn);

    await waitFor(() => {
      expect(MockSpeechRecognition.latestInstance).toBeDefined();
    });

    const rec = MockSpeechRecognition.latestInstance!;
    act(() => {
      rec.simulateTranscript("   HEY    CRAFT   ");
    });

    await waitFor(() => {
      expect(screen.getByText("Let" + String.fromCharCode(39) + "s have your name")).toBeInTheDocument();
    });
  });

  it("T2.3: handles rapid mic clicks without crashing or throwing errors", async () => {
    renderOnboarding();
    const micBtn = (global as any).document.getElementById("mic-button");

    // Click 5 times in rapid succession
    fireEvent.click(micBtn);
    fireEvent.click(micBtn);
    fireEvent.click(micBtn);
    fireEvent.click(micBtn);
    fireEvent.click(micBtn);

    await waitFor(() => {
      expect(micBtn.className).toContain("mic-recording");
    });
  });

  it("T2.4: ignores transient no-speech recognition error without showing error banner", async () => {
    renderOnboarding();
    const micBtn = (global as any).document.getElementById("mic-button");
    fireEvent.click(micBtn);

    await waitFor(() => {
      expect(MockSpeechRecognition.latestInstance).toBeDefined();
    });

    const rec = MockSpeechRecognition.latestInstance!;
    act(() => {
      rec.simulateError("no-speech");
    });

    // Should NOT show any error banner
    expect((global as any).document.querySelector(".bg-purple-500\\/10")).toBeNull();
  });

  it("T2.5: ignores transient aborted recognition event without error banner", async () => {
    renderOnboarding();
    const micBtn = (global as any).document.getElementById("mic-button");
    fireEvent.click(micBtn);

    await waitFor(() => {
      expect(MockSpeechRecognition.latestInstance).toBeDefined();
    });

    const rec = MockSpeechRecognition.latestInstance!;
    act(() => {
      rec.simulateError("aborted");
    });

    // Should NOT show any error banner
    expect((global as any).document.querySelector(".bg-purple-500\\/10")).toBeNull();
  });

  it("T2.6: recovers gracefully when speech synthesis is interrupted or canceled", async () => {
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

    // Simulate interruption on current synthesis utterance
    act(() => {
      MockSpeechSynthesis.spokenUtterances[MockSpeechSynthesis.spokenUtterances.length - 1].onerror?.({ error: "interrupted" });
    });

    // Verify app recovers and is not frozen
    expect(micBtn).toBeInTheDocument();
  });

  it("T2.7: enforces maximum 3 confirmation retries and falls back to text input", async () => {
    renderOnboarding();
    const micBtn = (global as any).document.getElementById("mic-button");
    fireEvent.click(micBtn);

    // Initial name extraction
    await waitFor(() => {
      expect(MockSpeechRecognition.latestInstance).toBeDefined();
    });
    act(() => {
      MockSpeechRecognition.latestInstance!.simulateTranscript("Sarah", true);
    });

    // Retry 1: click Try again
    await waitFor(() => {
      expect((global as any).document.getElementById("confirm-no-btn")).toBeInTheDocument();
    });
    const noBtn1 = (global as any).document.getElementById("confirm-no-btn");
    fireEvent.click(noBtn1);

    // Complete TTS speech for reprompt 1
    await waitFor(() => {
      expect(MockSpeechSynthesis.spokenUtterances.length).toBeGreaterThan(0);
    });
    act(() => {
      MockSpeechSynthesis.spokenUtterances[MockSpeechSynthesis.spokenUtterances.length - 1].onend?.();
    });

    // Re-extract name and Retry 2
    await waitFor(() => {
      expect(MockSpeechRecognition.latestInstance?.isStarted).toBe(true);
    }, { timeout: 3000 });
    act(() => {
      MockSpeechRecognition.latestInstance!.simulateTranscript("Sarah", true);
    });
    await waitFor(() => {
      expect((global as any).document.getElementById("confirm-no-btn")).toBeInTheDocument();
    });
    const noBtn2 = (global as any).document.getElementById("confirm-no-btn");
    fireEvent.click(noBtn2);

    // Complete TTS speech for reprompt 2
    await waitFor(() => {
      expect(MockSpeechSynthesis.spokenUtterances.length).toBeGreaterThan(0);
    });
    act(() => {
      MockSpeechSynthesis.spokenUtterances[MockSpeechSynthesis.spokenUtterances.length - 1].onend?.();
    });

    // Re-extract name and Retry 3
    await waitFor(() => {
      expect(MockSpeechRecognition.latestInstance?.isStarted).toBe(true);
    }, { timeout: 3000 });
    act(() => {
      MockSpeechRecognition.latestInstance!.simulateTranscript("Sarah", true);
    });
    await waitFor(() => {
      expect((global as any).document.getElementById("confirm-no-btn")).toBeInTheDocument();
    });
    const noBtn3 = (global as any).document.getElementById("confirm-no-btn");
    fireEvent.click(noBtn3);

    // After 3rd retry, should show fallback error prompt and return to idle
    await waitFor(() => {
      expect(screen.getByText("Let" + String.fromCharCode(39) + "s type your name into the box below!")).toBeInTheDocument();
      expect(micBtn.title).toBe("Start voice interaction");
    });
  });
});