"use client";

import { useState, useEffect, useRef, useCallback, use } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Mic,
  MicOff,
  Send,
  Volume2,
  VolumeX,
  GitBranch,
  Code,
  Activity,
  RotateCcw,
} from "lucide-react";
import { useGame } from "@/lib/game-context";
import { LEARNING_MODES } from "@/lib/constants";
import { createSpeechLog } from "@/lib/actions";
import PipelineMap from "@/components/PipelineMap";
import CodeSandbox from "@/components/CodeSandbox";
import AudioWaveform from "@/components/AudioWaveform";
import ChallengePanel from "@/components/ChallengePanel";

type TabId = "pipeline" | "code" | "waveform";

interface ChatMessage {
  role: "guide" | "user";
  text: string;
  timestamp: Date;
}

export default function LearnPage({
  params,
}: {
  params: Promise<{ modeId: string }>;
}) {
  const { modeId } = use(params);
  const router = useRouter();
  const { userId, userName, guideConfig, speak, stopSpeaking, isSpeaking, setCurrentMode } = useGame();
  const [activeTab, setActiveTab] = useState<TabId>("pipeline");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [activeNode, setActiveNode] = useState<number>(0);
  const [showChallenge, setShowChallenge] = useState(false);
  const [speechNotice, setSpeechNotice] = useState<string | null>(null);
  const [playingMessageIdx, setPlayingMessageIdx] = useState<number | null>(null);

  const chatEndRef = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognitionRef = useRef<any>(null);
  const isListeningRef = useRef(false);
  const restartTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const networkRetriesRef = useRef(0);

  const mode = LEARNING_MODES.find((m) => m.id === Number(modeId));

  // Redirect if no user or invalid mode
  useEffect(() => {
    if (!userName) {
      router.replace("/");
      return;
    }
    if (!mode) {
      router.replace("/hub");
      return;
    }
    setCurrentMode(Number(modeId));
  }, [userName, mode, modeId, router, setCurrentMode]);

  // Initial guide message
  useEffect(() => {
    if (!mode || !guideConfig) return;
    const introMessages: ChatMessage[] = [
      {
        role: "guide",
        text: `Hey ${userName}! Welcome to **${mode.name}**. ${mode.description}`,
        timestamp: new Date(),
      },
      {
        role: "guide",
        text: `Let's start by looking at the pipeline. Check out the **Pipeline Map** tab on the right to see how ${mode.type === "STT" ? "speech recognition" : "speech synthesis"} works step by step.`,
        timestamp: new Date(Date.now() + 500),
      },
    ];
    setMessages(introMessages);

    // Speak intro with small delay for browser audio readiness
    const timer = setTimeout(() => {
      speak(introMessages[0].text.replace(/\*\*/g, ""));
    }, 400);

    return () => clearTimeout(timer);
  }, [mode, guideConfig, userName, speak]);

  // Auto-scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Animate pipeline nodes
  useEffect(() => {
    if (!mode) return;
    const interval = setInterval(() => {
      setActiveNode((prev) => (prev + 1) % mode.pipelineSteps.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [mode]);

  const handleSendMessage = useCallback(async () => {
    if (!inputText.trim() || !userId || !mode) return;
    const currentInput = inputText.trim();
    const userMsg: ChatMessage = {
      role: "user",
      text: currentInput,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setSpeechNotice(null);

    // Log the interaction
    await createSpeechLog({
      userId,
      modeType: mode.type,
      modeName: mode.name,
      userInputText: currentInput,
    });

    // Guide response
    const responses = [
      `Great observation! In the ${mode.name} pipeline, each step transforms the audio or text data further.`,
      `That's right! Try exploring the Code Sandbox tab to see the JavaScript implementation behind this.`,
      `Excellent question! The key insight here is how ${mode.type === "STT" ? "raw audio is converted to acoustic features" : "phonemes and pitch parameters synthesize speech"}.`,
      `You're doing great, ${userName}! When you're ready, try the challenge to test your knowledge.`,
    ];
    const guideResponse =
      responses[Math.floor(Math.random() * responses.length)];

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { role: "guide", text: guideResponse, timestamp: new Date() },
      ]);
      speak(guideResponse);

      createSpeechLog({
        userId: userId!,
        modeType: mode.type,
        modeName: mode.name,
        botOutputText: guideResponse,
      });
    }, 800);
  }, [inputText, userId, mode, speak, userName]);

  const stopListening = useCallback(() => {
    isListeningRef.current = false;
    setIsListening(false);
    if (restartTimeoutRef.current) {
      clearTimeout(restartTimeoutRef.current);
      restartTimeoutRef.current = null;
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

  const toggleMic = useCallback(async () => {
    if (isListeningRef.current) {
      stopListening();
      return;
    }

    if (typeof window === "undefined") return;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const windowWithSpeech = window as any;
    const SpeechRecognitionAPI =
      windowWithSpeech.webkitSpeechRecognition ?? windowWithSpeech.SpeechRecognition;

    if (!SpeechRecognitionAPI) {
      setSpeechNotice("Speech recognition is not supported in this browser. Please type your message.");
      return;
    }

    stopSpeaking();
    setSpeechNotice(null);
    networkRetriesRef.current = 0;
    isListeningRef.current = true;
    setIsListening(true);

    const initRecognition = () => {
      if (!isListeningRef.current) return;

      try {
        const recognition = new SpeechRecognitionAPI();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = "en-US";
        recognitionRef.current = recognition;

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        recognition.onresult = (event: any) => {
          let transcript = "";
          for (let i = 0; i < event.results.length; i++) {
            transcript += event.results[i][0].transcript + " ";
          }
          if (transcript.trim()) {
            setInputText(transcript.trim());
            networkRetriesRef.current = 0;
          }
        };

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        recognition.onerror = (event: any) => {
          const err = event.error;

          if (err === "aborted" || err === "no-speech") {
            return;
          }

          if (err === "network") {
            if (networkRetriesRef.current < 1 && isListeningRef.current) {
              networkRetriesRef.current += 1;
              if (restartTimeoutRef.current) clearTimeout(restartTimeoutRef.current);
              restartTimeoutRef.current = setTimeout(() => {
                initRecognition();
              }, 500);
              return;
            }
            setSpeechNotice("Speech cloud service is unreachable on your current network. You can type directly in the box below!");
            stopListening();
          } else if (err === "not-allowed" || err === "service-not-allowed") {
            setSpeechNotice("Microphone permission was blocked. Please enable it in browser settings.");
            stopListening();
          } else if (err === "audio-capture") {
            setSpeechNotice("No microphone detected. Please plug in a microphone.");
            stopListening();
          } else {
            console.warn("Speech recognition notice:", err);
          }
        };

        recognition.onend = () => {
          recognitionRef.current = null;
          if (isListeningRef.current) {
            restartTimeoutRef.current = setTimeout(() => {
              initRecognition();
            }, 400);
          } else {
            setIsListening(false);
          }
        };

        recognition.start();
      } catch (err) {
        console.error("Failed to start speech recognition:", err);
        stopListening();
      }
    };

    initRecognition();
  }, [stopListening, stopSpeaking]);

  const handlePlayMessage = (text: string, idx: number) => {
    stopListening();
    setPlayingMessageIdx(idx);
    speak(text.replace(/[*_#`~]/g, ""), () => {
      setPlayingMessageIdx(null);
    });
  };

  useEffect(() => {
    return () => {
      stopListening();
      stopSpeaking();
    };
  }, [stopListening, stopSpeaking]);

  if (!mode || !userName) return null;

  const tabs: { id: TabId; label: string; icon: React.ReactNode }[] = [
    { id: "pipeline", label: "Pipeline Map", icon: <GitBranch className="w-4 h-4" /> },
    { id: "code", label: "Code Sandbox", icon: <Code className="w-4 h-4" /> },
    { id: "waveform", label: "Waveform", icon: <Activity className="w-4 h-4" /> },
  ];

  return (
    <main className="flex-1 flex flex-col h-screen overflow-hidden">
      {/* Header bar */}
      <header className="px-4 py-3 flex items-center gap-3 border-b border-white/5 shrink-0 bg-slate-950/40">
        <button
          type="button"
          onClick={() => {
            stopListening();
            stopSpeaking();
            router.push("/hub");
          }}
          id="back-to-hub"
          className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: `${mode.color}20`, color: mode.color }}
          >
            <span className="text-sm font-bold">{mode.id}</span>
          </div>
          <div className="min-w-0">
            <h1 className="text-sm font-semibold truncate">{mode.name}</h1>
            <p className="text-xs text-slate-500">{mode.type} Mode · Guide: {guideConfig?.name ?? "Guide"}</p>
          </div>
        </div>
        <button
          type="button"
          id="start-challenge"
          onClick={() => setShowChallenge(!showChallenge)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${
            showChallenge
              ? "bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-600/30"
              : "bg-purple-600/20 text-purple-400 border border-purple-500/30 hover:bg-purple-600/30"
          }`}
        >
          {showChallenge ? "Back to Learning" : "🎮 Start Challenge"}
        </button>
      </header>

      {/* Split panels */}
      <div className="flex-1 flex overflow-hidden">
        {/* ─── LEFT: Chat Sandbox ─── */}
        <div className="w-1/2 border-r border-white/5 flex flex-col">
          {showChallenge ? (
            <ChallengePanel mode={mode} userId={userId} />
          ) : (
            <>
              {/* Guide avatar + chat */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {/* Guide avatar header */}
                <div className="flex items-center justify-between gap-3 mb-4 pb-4 border-b border-white/5">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                        isSpeaking ? "scale-110 shadow-lg shadow-purple-500/30 ring-2 ring-purple-400" : ""
                      }`}
                      style={{
                        background: guideConfig
                          ? `${guideConfig.color}20`
                          : "rgba(139,92,246,0.2)",
                        color: guideConfig?.color ?? "hsl(280,80%,65%)",
                      }}
                    >
                      <Volume2 className={`w-5 h-5 ${isSpeaking ? "animate-pulse" : ""}`} />
                    </div>
                    <div>
                      <p className="text-sm font-medium flex items-center gap-2">
                        <span>{guideConfig?.name ?? "Guide"}</span>
                        {isSpeaking && (
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 font-normal animate-pulse">
                            Speaking...
                          </span>
                        )}
                      </p>
                      <p className="text-xs text-slate-500">{guideConfig?.subtitle ?? "Voice Guide"}</p>
                    </div>
                  </div>

                  {/* Guide voice replay button */}
                  {messages.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        const lastGuideMsg = [...messages].reverse().find((m) => m.role === "guide");
                        if (lastGuideMsg) speak(lastGuideMsg.text);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 hover:text-white flex items-center gap-1 transition-all cursor-pointer"
                      title="Replay guide's voice"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-purple-400" />
                      <span>Replay</span>
                    </button>
                  )}
                </div>

                {/* Speech notice if any */}
                {speechNotice && (
                  <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-200 text-xs flex items-center justify-between gap-2">
                    <span>{speechNotice}</span>
                    <button
                      type="button"
                      onClick={() => setSpeechNotice(null)}
                      className="text-purple-300 hover:text-white font-bold px-1"
                    >
                      ✕
                    </button>
                  </div>
                )}

                {/* Messages */}
                {messages.map((msg, i) => (
                  <div
                    key={i}
                    className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"} space-y-1`}
                  >
                    <div
                      className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed relative group ${
                        msg.role === "user"
                          ? "bg-purple-600/25 text-purple-100 rounded-br-md border border-purple-500/20"
                          : "glass-card text-slate-200 rounded-bl-md"
                      }`}
                    >
                      {msg.text.split("**").map((part, j) =>
                        j % 2 === 1 ? (
                          <strong key={j} className="text-white font-semibold">
                            {part}
                          </strong>
                        ) : (
                          <span key={j}>{part}</span>
                        )
                      )}

                      {/* Replay voice button on guide message */}
                      {msg.role === "guide" && (
                        <button
                          type="button"
                          onClick={() => handlePlayMessage(msg.text, i)}
                          className="mt-2 text-[11px] text-purple-300 hover:text-white bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/20 px-2 py-0.5 rounded flex items-center gap-1 transition-all cursor-pointer w-fit"
                          title="Listen to this message"
                        >
                          <Volume2 className={`w-3 h-3 ${playingMessageIdx === i ? "animate-bounce text-cyan-400" : "text-purple-400"}`} />
                          <span>{playingMessageIdx === i ? "Speaking..." : "Listen"}</span>
                        </button>
                      )}
                    </div>
                  </div>
                ))}
                <div ref={chatEndRef} />
              </div>

              {/* Input bar */}
              <div className="p-4 border-t border-white/5 shrink-0 bg-slate-950/20">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={toggleMic}
                    id="chat-mic"
                    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all shrink-0 cursor-pointer ${
                      isListening
                        ? "bg-red-500/20 text-red-400 border border-red-500/40 mic-recording scale-105"
                        : "bg-white/5 text-slate-400 hover:text-white border border-white/10 hover:border-purple-500/30"
                    }`}
                    title={isListening ? "Stop microphone" : "Speak to your guide"}
                  >
                    {isListening ? (
                      <MicOff className="w-4 h-4" />
                    ) : (
                      <Mic className="w-4 h-4 text-purple-400" />
                    )}
                  </button>
                  <input
                    type="text"
                    id="chat-input"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                    placeholder={isListening ? "Listening... Speak now!" : "Ask your guide something..."}
                    className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-purple-500/50 transition-all"
                  />
                  <button
                    type="button"
                    onClick={handleSendMessage}
                    id="send-message"
                    disabled={!inputText.trim()}
                    className="w-10 h-10 rounded-xl bg-purple-600/20 text-purple-400 flex items-center justify-center hover:bg-purple-600/30 transition-all disabled:opacity-30 shrink-0 cursor-pointer"
                    title="Send message"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* ─── RIGHT: Inspector Tabs ─── */}
        <div className="w-1/2 flex flex-col">
          {/* Tab bar */}
          <div className="flex border-b border-white/5 shrink-0 bg-slate-950/20">
            {tabs.map((tab) => (
              <button
                type="button"
                key={tab.id}
                id={`tab-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 px-4 py-3 text-sm font-medium flex items-center justify-center gap-2 transition-all border-b-2 cursor-pointer ${
                  activeTab === tab.id
                    ? "text-white border-purple-500 bg-white/5"
                    : "text-slate-500 border-transparent hover:text-slate-300 hover:bg-white/3"
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="flex-1 overflow-y-auto p-4">
            {activeTab === "pipeline" && (
              <PipelineMap steps={mode.pipelineSteps} activeNode={activeNode} color={mode.color} />
            )}
            {activeTab === "code" && (
              <CodeSandbox mode={mode} />
            )}
            {activeTab === "waveform" && <AudioWaveform />}
          </div>
        </div>
      </div>
    </main>
  );
}
