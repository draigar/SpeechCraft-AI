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

describe("Tier 4: Real-World Application Scenarios", () => {
  beforeEach(() => {
    AudioMockController.reset();
    MockSpeechRecognition.reset();
    MockSpeechSynthesis.reset();
  });

  it("T4.1: complete end-to-end user onboarding flow via voice", async () => {
    renderOnboarding();

    // 1. Initial State
    const micBtn = (global as any).document.getElementById("mic-button");
    expect(micBtn).toBeInTheDocument();

    // 2. User clicks Mic
    fireEvent.click(micBtn);
    await waitFor(() => {
      expect(MockSpeechRecognition.latestInstance).toBeDefined();
    });

    const rec1 = MockSpeechRecognition.latestInstance!;

    // 3. User says Hey Craft
    act(() => {
      rec1.simulateTranscript("Hey Craft");
    });

    // 4. Guide speaks name prompt
    await waitFor(() => {
      expect(MockSpeechSynthesis.lastSpokenText).toBe("Let" + String.fromCharCode(39) + "s have your name");
    });

    // Complete TTS speech
    act(() => {
      MockSpeechSynthesis.spokenUtterances[MockSpeechSynthesis.spokenUtterances.length - 1].onend?.();
    });

    // 5. User speaks David to second recognizer
    await waitFor(() => {
      expect(MockSpeechRecognition.latestInstance).toBeDefined();
      expect(MockSpeechRecognition.latestInstance).not.toBe(rec1);
    }, { timeout: 3000 });

    const rec2 = MockSpeechRecognition.latestInstance!;
    act(() => {
      rec2.simulateTranscript("David", true);
    });

    // 6. Guide asks confirmation question
    await waitFor(() => {
      expect(screen.getByText("Did you say")).toBeInTheDocument();
      expect(screen.getByText("David")).toBeInTheDocument();
    });

    // Complete confirmation question TTS
    act(() => {
      MockSpeechSynthesis.spokenUtterances[MockSpeechSynthesis.spokenUtterances.length - 1].onend?.();
    });

    // 7. User says Yes
    await waitFor(() => {
      expect(MockSpeechRecognition.latestInstance).toBeDefined();
      expect(MockSpeechRecognition.latestInstance).not.toBe(rec2);
    }, { timeout: 3000 });

    const rec3 = MockSpeechRecognition.latestInstance!;
    act(() => {
      rec3.simulateTranscript("Yes", true);
    });

    // 8. Advances to Step 2: Choose your Voice Guide
    await waitFor(() => {
      expect(screen.getByText("Choose your Voice Guide")).toBeInTheDocument();
    });

    // 9. Audition ECHO guide
    const echoCard = (global as any).document.getElementById("guide-echo");
    expect(echoCard).toBeInTheDocument();

    const listenBtn = echoCard.querySelector("button");
    expect(listenBtn).toBeInTheDocument();
    fireEvent.click(listenBtn);

    await waitFor(() => {
      expect(MockSpeechSynthesis.spokenUtterances.length).toBeGreaterThan(0);
    });

    // 10. Select ECHO guide
    fireEvent.click(echoCard);

    // 11. Advances to Step 3: Welcome
    await waitFor(() => {
      expect(screen.getByText("Welcome, David!")).toBeInTheDocument();
    });
  });

  it("T4.2: single-utterance wake word and name capture accelerates flow", async () => {
    renderOnboarding();
    const micBtn = (global as any).document.getElementById("mic-button");
    fireEvent.click(micBtn);

    await waitFor(() => {
      expect(MockSpeechRecognition.latestInstance).toBeDefined();
    });

    // Combined utterance
    act(() => {
      MockSpeechRecognition.latestInstance!.simulateTranscript("Hey Craft my name is Maya", true);
    });

    // Should jump straight to confirmation question
    await waitFor(() => {
      expect(screen.getByText("Did you say")).toBeInTheDocument();
      expect(screen.getByText("Maya")).toBeInTheDocument();
    });

    // User confirms via button
    const yesBtn = (global as any).document.getElementById("confirm-yes-btn");
    fireEvent.click(yesBtn);

    await waitFor(() => {
      expect(screen.getByText("Choose your Voice Guide")).toBeInTheDocument();
    });
  });

  it("T4.3: hybrid voice recognition + manual name correction flow", async () => {
    renderOnboarding();
    const micBtn = (global as any).document.getElementById("mic-button");
    fireEvent.click(micBtn);

    await waitFor(() => {
      expect(MockSpeechRecognition.latestInstance).toBeDefined();
    });

    // User speaks name, recognized as Dave
    act(() => {
      MockSpeechRecognition.latestInstance!.simulateTranscript("Dave", true);
    });

    await waitFor(() => {
      expect(screen.getByText("Did you say")).toBeInTheDocument();
      expect(screen.getByText("Dave")).toBeInTheDocument();
    });

    // User manually corrects name in text input to David
    const input = (global as any).document.getElementById("name-input");
    fireEvent.change(input, { target: { value: "David" } });

    const continueBtn = (global as any).document.getElementById("continue-button");
    fireEvent.click(continueBtn);

    // Advances to Step 2 with corrected name David
    await waitFor(() => {
      expect(screen.getByText("Choose your Voice Guide")).toBeInTheDocument();
    });

    const sparkCard = (global as any).document.getElementById("guide-spark");
    fireEvent.click(sparkCard);

    await waitFor(() => {
      expect(screen.getByText("Welcome, David!")).toBeInTheDocument();
    });
  });
});