"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Mic,
  MicOff,
  AudioWaveform,
  Monitor,
  FlaskConical,
  User,
  ChevronRight,
  Sparkles,
  Check,
  X,
  Volume2,
  RotateCcw,
} from "lucide-react";
import { useGame } from "@/lib/game-context";
import { createUser } from "@/lib/actions";
import { GUIDES, type GuidePersona, APP_NAME } from "@/lib/constants";

const GUIDE_ICONS: Record<string, React.ReactNode> = {
  AudioWaveform: <AudioWaveform className="w-8 h-8" />,
  Monitor: <Monitor className="w-8 h-8" />,
  FlaskConical: <FlaskConical className="w-8 h-8" />,
  User: <User className="w-8 h-8" />,
};

type VoiceState =
  | "idle"
  | "wake_listening"
  | "prompting_name"
  | "name_listening"
  | "name_confirm";

type OnboardingStep = "input" | "guide" | "welcome";

// ── Utilities ──────────────────────────────────────────────────────

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

/** Generate a subtle "bloop" notification sound via Web Audio API */
function playBloop(): Promise<void> {
  return new Promise((resolve) => {
    try {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextClass) {
        resolve();
        return;
      }

      const ctx = new AudioContextClass();
      if (ctx.state === "suspended") {
        ctx.resume();
      }

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.type = "sine";
      osc.frequency.setValueAtTime(580, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(380, ctx.currentTime + 0.14);

      gain.gain.setValueAtTime(0.25, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);

      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.18);

      osc.onended = () => {
        try {
          ctx.close();
        } catch {
          // ignore
        }
        resolve();
      };
    } catch {
      resolve();
    }
  });
}

/** Extract name from speech patterns like "my name is David", "I'm David", etc. */
function extractName(transcript: string): string | null {
  const cleaned = transcript
    .replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const patterns = [
    /my name is\s+([a-zA-Z\s'-]+)/i,
    /i'm\s+([a-zA-Z\s'-]+)/i,
    /i am\s+([a-zA-Z\s'-]+)/i,
    /call me\s+([a-zA-Z\s'-]+)/i,
    /it's\s+([a-zA-Z\s'-]+)/i,
    /this is\s+([a-zA-Z\s'-]+)/i,
  ];

  for (const pattern of patterns) {
    const match = cleaned.match(pattern);
    if (match && match[1]?.trim().length > 0) {
      const candidate = match[1].trim().split(" ")[0];
      if (candidate && candidate.length > 1) {
        return candidate.charAt(0).toUpperCase() + candidate.slice(1).toLowerCase();
      }
    }
  }

  // If user says just a single word that looks like a name
  const words = cleaned.split(/\s+/);
  if (words.length === 1 && /^[a-zA-Z]{2,20}$/.test(words[0])) {
    const single = words[0];
    const ignored = ["hey", "craft", "kraft", "hello", "hi", "yes", "no", "what", "okay"];
    if (!ignored.includes(single.toLowerCase())) {
      return single.charAt(0).toUpperCase() + single.slice(1).toLowerCase();
    }
  }

  return null;
}

/** Parse yes/no confirmation from speech */
function parseConfirmation(transcript: string): "yes" | "no" | null {
  const lower = transcript.toLowerCase().trim();
  if (/\b(yes|yeah|yep|yup|correct|right|sure|that's right|affirmative)\b/.test(lower)) return "yes";
  if (/\b(no|nah|nope|wrong|incorrect|not right|negative)\b/.test(lower)) return "no";
  return null;
}

/** Check if the transcript contains the wake word "hey craft" (punctuation-normalized & robust matching) */
function detectWakeWord(transcript: string): boolean {
  const normalized = transcript
    .toLowerCase()
    .replace(/[^\w\s]/gi, " ")
    .replace(/\s+/g, " ")
    .trim();

  return /\b(hey craft|a craft|hey kraft|hi craft|hay craft|craft)\b/i.test(normalized);
}

export default function OnboardingPage() {
  const router = useRouter();
  const { setUser, speak, stopSpeaking, previewGuideVoice, isSpeaking } = useGame();

  // Primary steps
  const [step, setStep] = useState<OnboardingStep>("input");
  const [voiceState, setVoiceState] = useState<VoiceState>("idle");

  // Name & text states
  const [name, setName] = useState("");
  const [extractedName, setExtractedName] = useState("");
  const [liveTranscript, setLiveTranscript] = useState("");
  const [speechError, setSpeechError] = useState<string | null>(null);
  const [_retryCount, setRetryCount] = useState(0);
  const [previewingPersona, setPreviewingPersona] = useState<GuidePersona | null>(null);
  // Log box state for debugging
  const [logLines, setLogLines] = useState<string[]>([]);
  const addLog = (msg: string) => {
    setLogLines((prev) => [...prev, `${new Date().toLocaleTimeString()} ${msg}`]);
  };

  // Guide selection & submission
  const [selectedGuide, setSelectedGuide] = useState<GuidePersona | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Recognition refs
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognitionRef = useRef<any>(null);
  const isListeningRef = useRef(false);
  const voiceStateRef = useRef<VoiceState>(voiceState);
  const restartTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const sequenceTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const sessionTokenRef = useRef(0);
  const retryCountRef = useRef(0);
  const networkErrorRetriesRef = useRef(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const promptForNameRef = useRef<() => void>(() => { });

  // Sync ref
  useEffect(() => {
    voiceStateRef.current = voiceState;
  }, [voiceState]);

  // ── Speech Recognition Stop ────────────────────────────────────────

  const stopListening = useCallback(() => {
    isListeningRef.current = false;
    if (restartTimeoutRef.current) {
      clearTimeout(restartTimeoutRef.current);
      restartTimeoutRef.current = null;
    }
    if (sequenceTimeoutRef.current) {
      clearTimeout(sequenceTimeoutRef.current);
      sequenceTimeoutRef.current = null;
    }
    if (recognitionRef.current) {
      try {
        const rec = recognitionRef.current;
        recognitionRef.current = null;
        rec.onresult = null;
        rec.onerror = null;
        rec.onend = null;
        rec.abort();
      } catch {
        // ignore
      }
    }
  }, []);

  // ── Speech Recognition Start ───────────────────────────────────────

  const startListening = useCallback(
    async (onResultCallback: (transcript: string, isFinal: boolean) => void) => {
      setSpeechError(null);

      if (typeof window === "undefined") return;

      // Request microphone permission explicitly and release tracks immediately
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          stream.getTracks().forEach((track) => track.stop());
        } catch (permErr) {
          console.warn("Microphone permission denied or unavailable", permErr);
          sessionTokenRef.current += 1;
          setSpeechError(
            "Microphone permission was blocked. Please allow it in your browser settings or type your name."
          );
          setVoiceState("idle");
          voiceStateRef.current = "idle";
          inputRef.current?.focus();
          return;
        }
      }

      const windowWithSpeech = window as unknown as {
        webkitSpeechRecognition?: new () => unknown;
        SpeechRecognition?: new () => unknown;
      };

      const SpeechCtor =
        windowWithSpeech.webkitSpeechRecognition ??
        windowWithSpeech.SpeechRecognition;

      if (!SpeechCtor) {
        sessionTokenRef.current += 1;
        setSpeechError(
          "Voice recognition is not supported in this browser. You can type your name directly!"
        );
        setVoiceState("idle");
        voiceStateRef.current = "idle";
        inputRef.current?.focus();
        return;
      }

      // Stop any existing recognition instance and cancel audio
      stopListening();
      stopSpeaking();

      isListeningRef.current = true;

      const initRecognition = () => {
        if (!isListeningRef.current) return;

        try {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const recognition: any = new SpeechCtor();
          recognition.continuous = true;
          recognition.interimResults = true;
          recognition.lang = "en-US";
          recognitionRef.current = recognition;

          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          recognition.onresult = (event: any) => {
            let fullTranscript = "";
            let latestIsFinal = false;
            for (let i = 0; i < event.results.length; i++) {
              fullTranscript += event.results[i][0].transcript + " ";
              if (event.results[i].isFinal) {
                latestIsFinal = true;
              }
            }
            const trimmed = fullTranscript.trim();
            if (trimmed) {
              setLiveTranscript(trimmed);
              networkErrorRetriesRef.current = 0;
              onResultCallback(trimmed, latestIsFinal);
            }
          };

          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          recognition.onerror = (event: any) => {
            const err = event.error;

            if (err === "aborted" || err === "no-speech") return;

            sessionTokenRef.current += 1;

            if (err === "network") {
              if (networkErrorRetriesRef.current < 1 && isListeningRef.current) {
                networkErrorRetriesRef.current += 1;
                if (restartTimeoutRef.current) clearTimeout(restartTimeoutRef.current);
                restartTimeoutRef.current = setTimeout(() => {
                  initRecognition();
                }, 500);
                return;
              }
              setSpeechError("Speech recognition service unreachable. Please type your name below.");
            } else if (err === "not-allowed" || err === "service-not-allowed") {
              setSpeechError("Microphone access blocked. Please allow permissions or type your name.");
            } else if (err === "audio-capture") {
              setSpeechError("No microphone detected. Please plug in a microphone or type your name below.");
            } else if (err === "language-not-supported") {
              setSpeechError("Selected language is not supported by speech recognition. Please type your name below.");
            } else if (err === "bad-grammar") {
              setSpeechError("Speech recognition encountered a grammar error. Please type your name below.");
            } else {
              console.warn("Speech recognition error:", err);
              setSpeechError(`Speech recognition error (${err || "unknown"}). Please try again or type your name below.`);
            }

            stopListening();
            setVoiceState("idle");
            voiceStateRef.current = "idle";
            setTimeout(() => inputRef.current?.focus(), 100);
          };

          recognition.onend = () => {
            if (
              isListeningRef.current &&
              ["wake_listening", "name_listening", "name_confirm", "prompting_name"].includes(voiceStateRef.current)
            ) {
              restartTimeoutRef.current = setTimeout(() => {
                initRecognition();
              }, 400);
            } else {
              stopListening();
            }
          };

          recognition.start();
        } catch (err) {
          console.warn("Recognition start notice:", err);
          sessionTokenRef.current += 1;
          stopListening();
          setVoiceState("idle");
          voiceStateRef.current = "idle";
        }
      };

      initRecognition();
    },
    [stopListening, stopSpeaking]
  );

  // ── Sequencing: Speak → Bloop → Listen ─────────────────────────────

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

  // ── Pure Retry Handler ─────────────────────────────────────────────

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

  // ── Conversational Transitions ─────────────────────────────────────

  const startNameConfirmation = useCallback(
    (detectedName: string) => {
      stopListening();
      setExtractedName(detectedName);
      setName(detectedName);
      setVoiceState("name_confirm");
      voiceStateRef.current = "name_confirm";

      speakThenListen(
        `Did you say ${detectedName}?`,
        (transcript, isFinal) => {
          if (!isFinal) return;
          const answer = parseConfirmation(transcript);
          if (answer === "yes") {
            sessionTokenRef.current += 1;
            stopListening();
            stopSpeaking();
            setName(detectedName);
            setStep("guide");
          } else if (answer === "no") {
            handleRetry();
          }
        },
        "name_confirm"
      );
    },
    [speakThenListen, stopListening, stopSpeaking, handleRetry]
  );

  const promptForName = useCallback(() => {
    setVoiceState("prompting_name");
    voiceStateRef.current = "prompting_name";
    speakThenListen(
      "Let's have your name",
      (transcript, isFinal) => {
        const parsed = extractName(transcript);
        if (parsed) {
          startNameConfirmation(parsed);
        } else if (isFinal && transcript.length > 2) {
          const cleaned = transcript.replace(/[^\w\s]/gi, "").trim();
          if (cleaned.length > 1) {
            const capitalized = cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
            startNameConfirmation(capitalized);
          }
        }
      },
      "name_listening"
    );
  }, [speakThenListen, startNameConfirmation]);

  // Keep promptForNameRef updated with latest promptForName
  useEffect(() => {
    promptForNameRef.current = promptForName;
  }, [promptForName]);

  // User clicks Mic Button
  const handleToggleMic = useCallback(() => {
    if (voiceStateRef.current !== "idle") {
      sessionTokenRef.current += 1;
      stopListening();
      stopSpeaking();
      setVoiceState("idle");
      voiceStateRef.current = "idle";
      setLiveTranscript("");
      return;
    }

    const token = ++sessionTokenRef.current;
    setVoiceState("wake_listening");
    voiceStateRef.current = "wake_listening";
    setLiveTranscript("");
    setSpeechError(null);
    networkErrorRetriesRef.current = 0;

    playBloop().then(() => {
      if (token !== sessionTokenRef.current) return;
      startListening((transcript, isFinal) => {
        if (token !== sessionTokenRef.current) return;
        // Check for wake word
        if (detectWakeWord(transcript)) {
          const parsed = extractName(transcript);
          if (parsed) {
            startNameConfirmation(parsed);
            return;
          }

          stopListening();
          promptForName();
          return;
        }

        // Direct name detection
        const directName = extractName(transcript);
        if (directName && isFinal) {
          startNameConfirmation(directName);
        }
      });
    });
  }, [startListening, stopListening, stopSpeaking, promptForName, startNameConfirmation]);

  // Confirm Buttons (Yes / No)
  const handleConfirmYes = useCallback(() => {
    sessionTokenRef.current += 1;
    stopListening();
    stopSpeaking();
    if (extractedName && !name) {
      setName(extractedName);
    }
    setStep("guide");
  }, [extractedName, name, stopListening, stopSpeaking]);

  const handleConfirmNo = useCallback(() => {
    handleRetry();
  }, [handleRetry]);

  // Guide step entrance TTS announcement
  useEffect(() => {
    if (step === "guide") {
      stopListening();
      const timer = setTimeout(() => {
        speak("Now pick your voice guide");
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [step, speak, stopListening]);

  // Continue via text button
  const handleProceedToGuide = useCallback(() => {
    if (!name.trim()) return;
    sessionTokenRef.current += 1;
    stopListening();
    stopSpeaking();
    setStep("guide");
  }, [name, stopListening, stopSpeaking]);

  // Preview a specific guide voice
  const handlePreviewVoice = (e: React.MouseEvent, persona: GuidePersona) => {
    e.stopPropagation();
    stopListening();
    setPreviewingPersona(persona);
    previewGuideVoice(persona);
    setTimeout(() => setPreviewingPersona(null), 3500);
  };

  // Guide selection action
  const handleSelectGuide = async (persona: GuidePersona) => {
    if (isSubmitting || !name.trim()) return;
    sessionTokenRef.current += 1;
    stopListening();
    stopSpeaking();
    setSelectedGuide(persona);
    setIsSubmitting(true);

    try {
      const user = await createUser(name.trim(), persona);
      setUser(user.id, user.name, persona as GuidePersona);

      setStep("welcome");

      const guide = GUIDES.find((g) => g.id === persona);
      const greeting = `Welcome ${name.trim()}! I'm ${guide?.name ?? "your guide"}. Let's explore the world of Speech AI together!`;

      // Speak greeting and navigate after speech ends
      speak(greeting, () => {
        router.push("/hub");
      }, persona);
    } catch (err) {
      console.error("Failed to create user:", err);
      setIsSubmitting(false);
      setSelectedGuide(null);
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      sessionTokenRef.current += 1;
      stopListening();
      stopSpeaking();
    };
  }, [stopListening, stopSpeaking]);

  return (
    <main className="flex-1 flex items-center justify-center p-6">
      {/* ─── Step 1: Input (Mic + Text together) ─────────────────── */}
      {step === "input" && (
        <div className="glass-card-elevated p-8 md:p-12 max-w-xl w-full animate-slide-up">
          {/* Header */}
          <div className="text-center mb-8">
            <Link
              href="/slides"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold mb-4 hover:bg-purple-500/20 transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" /> <span>🎤 Open Masterclass Presentation Slides</span>
            </Link>
            <h1 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent mb-2">
              {getGreeting()}
            </h1>
            <p className="text-slate-400 text-sm md:text-base">
              Welcome to {APP_NAME}
            </p>
          </div>

          {/* Error Banner */}
          {speechError && (
            <div className="mb-6 p-4 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-200 text-xs text-center animate-fade-in flex items-center justify-between gap-3">
              <span className="leading-relaxed">{speechError}</span>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={handleToggleMic}
                  className="px-2.5 py-1 rounded bg-purple-500/20 hover:bg-purple-500/40 text-purple-200 font-semibold text-xs flex items-center gap-1 transition-all cursor-pointer"
                  title="Retry Voice Recognition"
                >
                  <RotateCcw className="w-3 h-3" />
                  Retry
                </button>
                <button
                  type="button"
                  onClick={() => setSpeechError(null)}
                  className="text-purple-300 hover:text-white font-bold text-sm px-2 py-0.5 rounded hover:bg-white/10"
                >
                  ✕
                </button>
              </div>
            </div>
          )}

          {/* Voice Interaction Section */}
          <div className="rounded-2xl mb-6 text-center relative overflow-hidden">
            {/* Live speaking badge */}
            {isSpeaking && (
              <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-purple-500/20 border border-purple-500/30 text-[11px] text-purple-300 animate-pulse">
                <Volume2 className="w-3 h-3 text-purple-400 animate-bounce" />
                <span>Guide Speaking</span>
              </div>
            )}

            {/* Status Message */}
            <div className="mb-4 text-sm font-medium">
              {voiceState === "idle" && (
                <span className="text-slate-300">
                  Tap mic and say{" "}
                  <span className="text-purple-400 font-bold">&quot;Hey Craft&quot;</span>
                </span>
              )}
              {voiceState === "wake_listening" && (
                <span className="text-cyan-400 flex items-center justify-center gap-2">
                  <span className="inline-block w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                  Listening... Say &quot;Hey Craft&quot; or your name
                </span>
              )}
              {voiceState === "prompting_name" && (
                <span className="text-purple-400 flex items-center justify-center gap-2">
                  <Volume2 className="w-4 h-4 animate-bounce" />
                  Craft: &quot;Let&apos;s have your name&quot;
                </span>
              )}
              {voiceState === "name_listening" && (
                <span className="text-cyan-400 flex items-center justify-center gap-2">
                  <span className="inline-block w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                  Say &quot;My name is...&quot;
                </span>
              )}
              {voiceState === "name_confirm" && (
                <span className="text-purple-300">
                  Did you say <span className="text-white font-bold">{extractedName}</span>?
                </span>
              )}
            </div>

            {/* Mic Button */}
            <div className="flex justify-center mb-4">
              <button
                type="button"
                onClick={handleToggleMic}
                id="mic-button"
                className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer ${voiceState !== "idle"
                  ? "bg-red-500/20 text-red-400 border border-red-500/40 mic-recording scale-105"
                  : "bg-white/5 text-slate-200 hover:bg-white/10 hover:text-white border border-white/10 hover:border-purple-500/40 hover:scale-105"
                  }`}
                title={voiceState !== "idle" ? "Stop listening" : "Start voice interaction"}
              >
                {voiceState !== "idle" ? (
                  <MicOff className="w-8 h-8" />
                ) : (
                  <Mic className="w-8 h-8 text-purple-400" />
                )}
              </button>
            </div>

            {/* Live Transcript Display */}
            {liveTranscript && (
              <div className="transcript-text text-sm md:text-base text-purple-200/90 mb-3 px-3 py-1.5 rounded-lg bg-white/5 inline-block max-w-full truncate">
                &ldquo;{liveTranscript}&rdquo;
              </div>
            )}

            {/* Confirmation Buttons (Yes / No) */}
            {voiceState === "name_confirm" && (
              <div className="mt-4 flex flex-col items-center gap-2 animate-fade-in">
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={handleConfirmYes}
                    id="confirm-yes-btn"
                    className="px-5 py-2.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/30 flex items-center gap-2 font-medium transition-all hover:scale-105 cursor-pointer"
                  >
                    <Check className="w-4 h-4" />
                    Yes, that&apos;s me
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirmNo}
                    id="confirm-no-btn"
                    className="px-5 py-2.5 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-300 hover:bg-rose-500/30 flex items-center gap-2 font-medium transition-all hover:scale-105 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                    Try again
                  </button>
                </div>
                <span className="text-xs text-slate-500 mt-1">
                  Or speak <span className="text-emerald-400">&quot;Yes&quot;</span> / <span className="text-rose-400">&quot;No&quot;</span>
                </span>
              </div>
            )}
          </div>

          {/* Divider */}
          <div className="relative flex py-2 items-center mb-6">
            <div className="flex-grow border-t border-white/10" />
            <span className="flex-shrink mx-4 text-xs font-semibold tracking-wider text-slate-500 uppercase">
              Or type below
            </span>
            <div className="flex-grow border-t border-white/10" />
          </div>

          {/* Text Input Section */}
          <div className="space-y-4">
            <div className="relative">
              <input
                ref={inputRef}
                type="text"
                id="name-input"
                value={name}
                onChange={(e) => {
                  const val = e.target.value;
                  setName(val);
                  if (voiceStateRef.current !== "idle" || extractedName) {
                    sessionTokenRef.current += 1;
                    stopListening();
                    stopSpeaking();
                    if (typeof window !== "undefined" && window.speechSynthesis) {
                      window.speechSynthesis.cancel();
                    }
                    setVoiceState("idle");
                    voiceStateRef.current = "idle";
                    setExtractedName("");
                    setLiveTranscript("");
                  }
                }}
                placeholder="Enter your name..."
                className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/60 focus:bg-white/[0.08] transition-all text-base md:text-lg"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && name.trim()) handleProceedToGuide();
                }}
              />
            </div>

            {/* Continue Button */}
            <button
              type="button"
              onClick={handleProceedToGuide}
              disabled={!name.trim()}
              id="continue-button"
              className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-600 text-white font-semibold text-lg flex items-center justify-center gap-2 transition-all hover:opacity-95 hover:shadow-lg hover:shadow-purple-500/20 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
            >
              Continue
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* ─── Step 2: Guide Selection ─────────────────────────────── */}
      {step === "guide" && (
        <div className="max-w-3xl w-full animate-slide-up">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">
              Choose your Voice Guide
            </h2>
            <p className="text-slate-400">
              Hi <span className="text-white font-medium">{name}</span>, audition each guide&apos;s voice or pick one to start your journey
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 stagger-children">
            {GUIDES.map((guide) => (
              <div
                key={guide.id}
                id={`guide-${guide.id.toLowerCase()}`}
                onClick={() => handleSelectGuide(guide.id)}
                className={`glass-card p-6 text-left transition-all duration-300 group cursor-pointer relative ${selectedGuide === guide.id
                  ? "ring-2 ring-offset-2 ring-offset-slate-950 scale-[1.01]"
                  : "hover:scale-[1.02]"
                  } animate-slide-up`}
                style={
                  selectedGuide === guide.id ? { borderColor: guide.color } : {}
                }
              >
                {/* Header: Icon + Info */}
                <div className="flex items-start gap-4">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0 transition-all group-hover:scale-110"
                    style={{
                      background: `${guide.color}20`,
                      color: guide.color,
                    }}
                  >
                    {GUIDE_ICONS[guide.icon]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg font-semibold text-white truncate">
                        {guide.name}
                      </h3>
                      {/* Audio Audition / Preview Button */}
                      <button
                        type="button"
                        onClick={(e) => handlePreviewVoice(e, guide.id)}
                        className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs text-slate-200 hover:text-white flex items-center gap-1 transition-all shrink-0 cursor-pointer"
                        title={`Listen to ${guide.name}'s voice`}
                      >
                        <Volume2
                          className={`w-3.5 h-3.5 ${previewingPersona === guide.id
                            ? "text-cyan-400 animate-bounce"
                            : "text-purple-400"
                            }`}
                        />
                        <span>{previewingPersona === guide.id ? "Playing..." : "Listen"}</span>
                      </button>
                    </div>

                    <p className="text-sm text-slate-400 mt-0.5">{guide.subtitle}</p>
                    <div className="mt-2 flex gap-3 text-xs text-slate-500">
                      <span>
                        Pitch:{" "}
                        <span className="text-slate-300">{guide.pitch}</span>
                      </span>
                      <span>
                        Rate:{" "}
                        <span className="text-slate-300">{guide.rate}</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Loading indicator when selected */}
                {selectedGuide === guide.id && isSubmitting && (
                  <div className="mt-4 flex items-center gap-2 text-sm pt-2 border-t border-white/5">
                    <div className="w-4 h-4 border-2 border-t-transparent rounded-full animate-spin text-purple-400" />
                    <span className="text-slate-300">Connecting to {guide.name}...</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ─── Step 3: Welcome Step ────────────────────────────────── */}
      {step === "welcome" && (
        <div className="text-center animate-fade-in">
          <div className="w-24 h-24 mx-auto mb-8 rounded-full flex items-center justify-center bg-gradient-to-br from-purple-600 to-cyan-600 animate-pulse">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Welcome, {name}!
          </h1>
          <p className="text-lg text-slate-400 max-w-md mx-auto">
            Your guide is preparing an incredible journey through the world of
            Speech AI...
          </p>
          {/* Debug Log Box */}
          <div className="mt-4 max-h-40 overflow-y-auto bg-black/30 p-2 rounded-lg text-xs text-green-200 whitespace-pre-line">
            {logLines.map((line, i) => (
              <div key={i}>{line}</div>
            ))}
          </div>
          <div className="mt-2 text-sm text-purple-200">Live: {liveTranscript}</div>
          <div className="mt-8 flex justify-center gap-1">
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="w-1.5 h-6 bg-purple-500/60 rounded-full wave-bar"
                style={{ animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
