"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import type { GuidePersona, GuideConfig } from "@/lib/constants";
import { GUIDES } from "@/lib/constants";

// Global set to prevent JavaScript garbage collection of active utterances in Chromium & WebKit
const activeUtterances = new Set<SpeechSynthesisUtterance>();

/**
 * Select the best matching browser SpeechSynthesisVoice for a given guide persona
 */
function findVoiceForPersona(
  voices: SpeechSynthesisVoice[],
  persona: GuidePersona | null
): SpeechSynthesisVoice | null {
  if (!voices || voices.length === 0) return null;

  const englishVoices = voices.filter(
    (v) => v.lang.startsWith("en") || v.lang.includes("en-")
  );
  const voicePool = englishVoices.length > 0 ? englishVoices : voices;

  if (persona === "ECHO") {
    // Female / Higher pitch robotic guide
    const femaleVoice = voicePool.find(
      (v) =>
        /female|samantha|victoria|karen|zira|moira|fiona|cora|serena|google us english|natural/i.test(
          v.name
        ) || /en-US|en-GB/i.test(v.lang)
    );
    return femaleVoice ?? voicePool[0] ?? null;
  }

  if (persona === "SPARK") {
    // Male / Deeper robotic guide
    const maleVoice = voicePool.find(
      (v) =>
        /male|alex|daniel|david|fred|george|oliver|google uk english male|rishi/i.test(
          v.name
        )
    );
    return maleVoice ?? voicePool[Math.min(1, voicePool.length - 1)] ?? null;
  }

  if (persona === "BUNSEN") {
    // Eccentric scientist - prefers expressive English voices
    const scientistVoice = voicePool.find(
      (v) =>
        /google|daniel|oliver|arthur|eddy|reed|grandpa/i.test(v.name)
    );
    return scientistVoice ?? voicePool[0] ?? null;
  }

  if (persona === "HUMAN") {
    // Natural human voice
    const naturalVoice = voicePool.find(
      (v) =>
        /natural|premium|enhanced|google|siri|samantha|alex/i.test(v.name)
    );
    return naturalVoice ?? voicePool[0] ?? null;
  }

  return voicePool[0] ?? null;
}

interface GameState {
  userId: string | null;
  userName: string | null;
  guidePersona: GuidePersona | null;
  guideConfig: GuideConfig | null;
  currentMode: number | null;
  isSpeaking: boolean;
  setUser: (id: string, name: string, persona: GuidePersona) => void;
  setCurrentMode: (modeId: number | null) => void;
  speak: (text: string, onEnd?: () => void, overridePersona?: GuidePersona) => void;
  stopSpeaking: () => void;
  previewGuideVoice: (persona: GuidePersona, customText?: string) => void;
}

const GameContext = createContext<GameState | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const [userId, setUserId] = useState<string | null>(null);
  const [userName, setUserName] = useState<string | null>(null);
  const [guidePersona, setGuidePersona] = useState<GuidePersona | null>(null);
  const [currentMode, setCurrentMode] = useState<number | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  const isSpeakingRef = useRef(false);

  const guideConfig = guidePersona
    ? GUIDES.find((g) => g.id === guidePersona) ?? null
    : null;

  // Initialize and listen for voiceschanged event
  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    const loadVoices = () => {
      try {
        const voices = window.speechSynthesis.getVoices();
        if (voices && voices.length > 0) {
          setAvailableVoices(voices);
        }
      } catch (err) {
        console.warn("Could not load speechSynthesis voices:", err);
      }
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;

    // Unlock browser audio context on first user interaction
    const unlockAudio = () => {
      try {
        if (window.speechSynthesis && window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }
      } catch {
        // ignore
      }
    };

    window.addEventListener("click", unlockAudio, { passive: true });
    window.addEventListener("keydown", unlockAudio, { passive: true });
    window.addEventListener("touchstart", unlockAudio, { passive: true });

    return () => {
      if (window.speechSynthesis) {
        window.speechSynthesis.onvoiceschanged = null;
      }
      window.removeEventListener("click", unlockAudio);
      window.removeEventListener("keydown", unlockAudio);
      window.removeEventListener("touchstart", unlockAudio);
    };
  }, []);

  const setUser = useCallback(
    (id: string, name: string, persona: GuidePersona) => {
      setUserId(id);
      setUserName(name);
      setGuidePersona(persona);
    },
    []
  );

  const stopSpeaking = useCallback(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
    activeUtterances.clear();
    setIsSpeaking(false);
    isSpeakingRef.current = false;
  }, []);

  const speak = useCallback(
    (text: string, onEnd?: () => void, overridePersona?: GuidePersona) => {
      if (
        typeof window === "undefined" ||
        !("speechSynthesis" in window) ||
        !text ||
        !text.trim()
      ) {
        onEnd?.();
        return;
      }

      const personaToUse = overridePersona ?? guidePersona;
      const configToUse = personaToUse
        ? GUIDES.find((g) => g.id === personaToUse) ?? guideConfig
        : guideConfig;

      try {
        // Cancel existing and unstick synthesis engine
        window.speechSynthesis.cancel();
        activeUtterances.clear();

        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }

        // Clean markdown characters like asterisks or brackets before speech
        const cleanText = text.replace(/[*_#`~]/g, "").trim();
        const utterance = new SpeechSynthesisUtterance(cleanText);

        // Apply pitch & rate parameters tailored to persona
        if (configToUse) {
          utterance.pitch = Math.max(0.5, Math.min(2.0, configToUse.pitch));
          utterance.rate = Math.max(0.6, Math.min(1.8, configToUse.rate));
        } else {
          utterance.pitch = 1.0;
          utterance.rate = 1.0;
        }

        utterance.lang = "en-US";

        // Assign voice
        const currentVoices =
          availableVoices.length > 0
            ? availableVoices
            : window.speechSynthesis.getVoices();
        const selectedVoice = findVoiceForPersona(currentVoices, personaToUse);
        if (selectedVoice) {
          utterance.voice = selectedVoice;
        }

        // Retain reference to prevent Garbage Collection in Chrome/Safari
        activeUtterances.add(utterance);

        let hasFinished = false;
        const handleFinish = () => {
          if (hasFinished) return;
          hasFinished = true;
          activeUtterances.delete(utterance);
          setIsSpeaking(false);
          isSpeakingRef.current = false;
          onEnd?.();
        };

        utterance.onstart = () => {
          setIsSpeaking(true);
          isSpeakingRef.current = true;
        };

        utterance.onend = handleFinish;
        utterance.onerror = (e: SpeechSynthesisErrorEvent) => {
          if (e.error === "canceled" || e.error === "interrupted") {
            // Normal browser lifecycle when an utterance is replaced or canceled
            handleFinish();
            return;
          }
          console.warn("SpeechSynthesis notice:", e.error);
          handleFinish();
        };

        // Small delay avoids Chrome cancel-race condition where calling speak immediately after cancel aborts it
        setTimeout(() => {
          try {
            if (window.speechSynthesis.paused) {
              window.speechSynthesis.resume();
            }
            window.speechSynthesis.speak(utterance);
          } catch (err) {
            console.warn("speak invocation error:", err);
            handleFinish();
          }
        }, 40);
      } catch (err) {
        console.warn("SpeechSynthesis failed:", err);
        setIsSpeaking(false);
        isSpeakingRef.current = false;
        onEnd?.();
      }
    },
    [availableVoices, guidePersona, guideConfig]
  );

  const previewGuideVoice = useCallback(
    (persona: GuidePersona, customText?: string) => {
      const guide = GUIDES.find((g) => g.id === persona);
      const text =
        customText ??
        `Hi there! I'm ${guide?.name ?? "your guide"}. I'll guide you through Speech AI!`;
      speak(text, undefined, persona);
    },
    [speak]
  );

  return (
    <GameContext.Provider
      value={{
        userId,
        userName,
        guidePersona,
        guideConfig,
        currentMode,
        isSpeaking,
        setUser,
        setCurrentMode,
        speak,
        stopSpeaking,
        previewGuideVoice,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error("useGame must be used within a GameProvider");
  return ctx;
}
