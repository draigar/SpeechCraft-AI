"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Zap,
  Volume2,
  VolumeX,
  Mic,
  Code,
  Terminal,
  Brain,
  Bot,
  Search,
  FileText,
  Languages,
  SlidersHorizontal,
  Puzzle,
  Activity,
  Copy,
  Palette,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Lightbulb,
  Rocket,
  Award,
  BookOpen,
  Maximize2,
  Minimize2,
  Gamepad2,
  Cpu,
  Layers,
  Globe,
  Wand2,
  ArrowRight,
  Headphones,
  Sliders,
  Play,
  RotateCcw,
  Check,
  Flame,
  Radio,
  Share2,
  Download,
} from "lucide-react";
import { LEARNING_MODES, GUIDES } from "@/lib/constants";

// ── Types ─────────────────────────────────────────────────────────────

interface SlideData {
  id: number;
  category: "INTRO" | "STT" | "TTS" | "GAME_WORKFLOW" | "CODE" | "POSSIBILITIES" | "FINALE";
  title: string;
  subtitle: string;
  tag: string;
  accentColor: string;
  glowColor: string;
  speakerScript: string;
  renderContent: (ctx: SlideRenderContext) => React.ReactNode;
}

interface SlideRenderContext {
  speak: (text: string) => void;
  stopSpeaking: () => void;
  isSpeaking: boolean;
  selectedGuide: string;
  setSelectedGuide: (guide: string) => void;
}

// ── Slides Component ──────────────────────────────────────────────────

export default function SlidesPage() {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [selectedGuide, setSelectedGuide] = useState("ECHO");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showSlideNav, setShowSlideNav] = useState(false);

  // Interactive slide states
  const [testPitch, setTestPitch] = useState(1.0);
  const [testRate, setTestRate] = useState(1.0);
  const [activePipelineNode, setActivePipelineNode] = useState<number | null>(0);
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);

  const synthRef = useRef<SpeechSynthesis | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      synthRef.current = window.speechSynthesis;
    }
  }, []);

  const stopSpeaking = useCallback(() => {
    if (synthRef.current) {
      synthRef.current.cancel();
      setIsSpeaking(false);
    }
  }, []);

  const speak = useCallback(
    (text: string) => {
      if (!synthRef.current) return;
      synthRef.current.cancel();

      const cleanText = text.replace(/[*_#`~[\]]/g, "").replace(/\(.*?\)/g, "");
      const utterance = new SpeechSynthesisUtterance(cleanText);

      const guide = GUIDES.find((g) => g.id === selectedGuide) || GUIDES[0];
      utterance.pitch = guide.pitch;
      utterance.rate = guide.rate;

      // Match voice
      const voices = synthRef.current.getVoices();
      if (voices.length > 0) {
        if (guide.id === "ECHO") {
          const v = voices.find((vox) => /female|samantha|karen|victoria|zira/i.test(vox.name));
          if (v) utterance.voice = v;
        } else if (guide.id === "SPARK") {
          const v = voices.find((vox) => /male|daniel|david|george|alex/i.test(vox.name));
          if (v) utterance.voice = v;
        } else if (guide.id === "BUNSEN") {
          const v = voices.find((vox) => /fred|ralph|junior|albert/i.test(vox.name));
          if (v) utterance.voice = v;
        }
      }

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      synthRef.current.speak(utterance);
    },
    [selectedGuide]
  );

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
        e.preventDefault();
        setCurrentSlideIndex((prev) => Math.min(prev + 1, SLIDES.length - 1));
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        setCurrentSlideIndex((prev) => Math.max(prev - 1, 0));
      } else if (e.key === "Home") {
        e.preventDefault();
        setCurrentSlideIndex(0);
      } else if (e.key === "End") {
        e.preventDefault();
        setCurrentSlideIndex(SLIDES.length - 1);
      } else if (e.key.toLowerCase() === "n") {
        setShowNotes((prev) => !prev);
      } else if (e.key.toLowerCase() === "f") {
        toggleFullscreen();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Stop speech on slide change
  useEffect(() => {
    stopSpeaking();
    setActivePipelineNode(0);
    setQuizAnswer(null);
  }, [currentSlideIndex, stopSpeaking]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  // ── Slides Catalog ───────────────────────────────────────────────────

  const SLIDES: SlideData[] = [
    // SLIDE 1: Title Slide
    {
      id: 1,
      category: "INTRO",
      title: "Decoding Speech AI",
      subtitle: "How Machines Hear, Speak, and How YOU Can Build It with Code",
      tag: "GC SPEECHCRAFT AI • MASTERCLASS",
      accentColor: "#A855F7",
      glowColor: "rgba(168, 85, 247, 0.4)",
      speakerScript:
        "Welcome everyone! Today we are exploring the secret science of Speech AI: how voice assistants wake up when you speak, how game characters talk with emotion, and how we built this entire gamified web app using JavaScript and modern AI principles.",
      renderContent: ({ speak, isSpeaking }) => (
        <div className="flex flex-col items-center justify-center text-center space-y-6 max-w-4xl mx-auto py-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold uppercase tracking-widest animate-pulse">
            <Sparkles className="w-3.5 h-3.5" /> Interactive Workshop for Creators & Coders (Ages 13–19)
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-tight">
            How Machines <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400">Hear & Speak</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl leading-relaxed">
            From raw sound waves to neural voice cloning — discover the exact science, the pipelines, and the code powering <span className="text-purple-300 font-semibold">GC SpeechCraft AI</span>.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full pt-4">
            {[
              { label: "10 AI Modes", desc: "STT & TTS Pipelines", icon: <Layers className="w-5 h-5 text-purple-400" /> },
              { label: "4 Voice Guides", desc: "Unique AI Personas", icon: <Bot className="w-5 h-5 text-cyan-400" /> },
              { label: "Interactive Code", desc: "Web Speech & Audio APIs", icon: <Code className="w-5 h-5 text-emerald-400" /> },
              { label: "Build What's Next", desc: "NPCs, Bots & Clones", icon: <Rocket className="w-5 h-5 text-pink-400" /> },
            ].map((stat, i) => (
              <div key={i} className="glass-card p-4 rounded-2xl border border-white/10 hover:border-purple-500/40 transition-all text-left">
                <div className="p-2 w-fit rounded-xl bg-white/5 mb-2">{stat.icon}</div>
                <h4 className="text-sm font-bold text-white">{stat.label}</h4>
                <p className="text-xs text-slate-400">{stat.desc}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 justify-center pt-2">
            <button
              onClick={() => speak("Welcome to the Speech AI Masterclass! In this journey, you will learn the exact algorithms and code behind modern speech technology.")}
              className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-medium text-sm flex items-center gap-2 transition-all shadow-lg shadow-purple-600/30 cursor-pointer"
            >
              <Volume2 className={`w-4 h-4 ${isSpeaking ? "animate-bounce" : ""}`} />
              {isSpeaking ? "Speaking..." : "Listen to Intro Audio"}
            </button>
            <Link
              href="/hub"
              className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-slate-200 border border-white/10 font-medium text-sm flex items-center gap-2 transition-all"
            >
              <Gamepad2 className="w-4 h-4 text-cyan-400" /> Launch The Game Hub
            </Link>
          </div>
        </div>
      ),
    },

    // SLIDE 2: What is AI Demystified
    {
      id: 2,
      category: "INTRO",
      title: "What is AI (Demystified)?",
      subtitle: "It's Not Magic — It's Math, Patterns, and Code",
      tag: "THE FOUNDATION",
      accentColor: "#38BDF8",
      glowColor: "rgba(56, 189, 248, 0.4)",
      speakerScript:
        "A lot of movies make AI look like a magical sentient brain. In reality, AI is just pattern recognition at superhuman scale. Traditional programming is telling a computer step-by-step rules. AI is feeding millions of examples to an algorithm so it learns the rules itself!",
      renderContent: () => (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch max-w-5xl mx-auto">
          {/* Traditional Programming Card */}
          <div className="glass-card p-6 rounded-2xl border border-white/10 space-y-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2.5 rounded-xl bg-slate-800 text-slate-300">
                  <Code className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Traditional Programming</h3>
                  <p className="text-xs text-slate-400">Explicit IF / THEN Rules</p>
                </div>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed mb-4">
                The programmer writes every single rule manually. If something unexpected happens, the code crashes or fails.
              </p>
              <div className="bg-slate-950 p-3 rounded-xl border border-white/5 font-mono text-xs text-slate-300 space-y-1">
                <span className="text-purple-400">function</span> <span className="text-cyan-400">isGreeting</span>(word) {"{"}
                <div className="pl-4 text-slate-400">
                  <span className="text-pink-400">if</span> (word === <span className="text-emerald-300">&quot;hello&quot;</span> || word === <span className="text-emerald-300">&quot;hi&quot;</span>) {"{"}
                  <div className="pl-4 text-emerald-400">return true;</div>
                  {"}"}
                  <div className="text-pink-400">return false; <span className="text-slate-600">// Fails for &quot;hey ya&quot;, &quot;sup&quot;!</span></div>
                </div>
                {"}"}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs">
              ⚠️ Rigid: Cannot handle infinite human accents, background noise, or variations.
            </div>
          </div>

          {/* Machine Learning / AI Card */}
          <div className="glass-card p-6 rounded-2xl border border-cyan-500/30 bg-cyan-950/10 space-y-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2.5 rounded-xl bg-cyan-500/20 text-cyan-300">
                  <Brain className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Artificial Intelligence / ML</h3>
                  <p className="text-xs text-cyan-400">Statistical Pattern Recognition</p>
                </div>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed mb-4">
                Instead of hardcoding rules, we train mathematical neural networks on millions of audio hours. The model learns probabilities!
              </p>
              <div className="bg-slate-950 p-3 rounded-xl border border-white/5 font-mono text-xs text-slate-300 space-y-2">
                <div className="flex justify-between items-center text-[11px] text-slate-400">
                  <span>Input: Raw Sound Wave</span>
                  <span className="text-cyan-400 font-bold">Neural Classifier</span>
                </div>
                <div className="space-y-1.5 pt-1">
                  <div>
                    <div className="flex justify-between text-[11px] mb-0.5">
                      <span>&quot;Hello&quot;</span>
                      <span className="text-emerald-400 font-bold">96.4% Probability</span>
                    </div>
                    <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-emerald-400 h-full rounded-full w-[96%]" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[11px] mb-0.5">
                      <span>&quot;Yellow&quot;</span>
                      <span className="text-slate-400">3.1%</span>
                    </div>
                    <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-slate-400 h-full rounded-full w-[3%]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs">
              ⚡ Adaptive: Understands fast talkers, whispers, multiple languages, and background noise.
            </div>
          </div>
        </div>
      ),
    },

    // SLIDE 3: How We Built This Game (Tech Stack)
    {
      id: 3,
      category: "INTRO",
      title: "How We Built This Game",
      subtitle: "The Full-Stack Architecture of GC SpeechCraft AI",
      tag: "THE TECH STACK",
      accentColor: "#10B981",
      glowColor: "rgba(16, 185, 129, 0.4)",
      speakerScript:
        "Here is the blueprint of GC SpeechCraft AI. We built this using modern industry tech: Next.js and React for the frontend, Tailwind CSS for the cyberpunk glassmorphism UI, TypeScript for rock-solid code, and the native Web Speech and Web Audio APIs built right into web browsers!",
      renderContent: () => (
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {[
              {
                title: "Next.js & React",
                tag: "Frontend Framework",
                desc: "High-speed page routing, responsive UI components, and state management.",
                color: "text-purple-400",
                bg: "bg-purple-500/10",
                border: "border-purple-500/30",
              },
              {
                title: "TypeScript",
                tag: "Type Safety",
                desc: "Strict type definitions for pipelines, audio nodes, challenges, and user personas.",
                color: "text-blue-400",
                bg: "bg-blue-500/10",
                border: "border-blue-500/30",
              },
              {
                title: "Tailwind CSS & Glass",
                tag: "Visual Design",
                desc: "Backdrop blur, animated glow blobs, neon accents, and dark glassmorphic cards.",
                color: "text-cyan-400",
                bg: "bg-cyan-500/10",
                border: "border-cyan-500/30",
              },
              {
                title: "Web Speech API",
                tag: "Speech Engine",
                desc: "SpeechRecognition for real-time STT & SpeechSynthesis for dynamic TTS voice guides.",
                color: "text-emerald-400",
                bg: "bg-emerald-500/10",
                border: "border-emerald-500/30",
              },
              {
                title: "Web Audio API",
                tag: "Digital Signal Processing",
                desc: "AudioContext, AnalyserNode for real-time FFT waveform canvas & biquad filters.",
                color: "text-amber-400",
                bg: "bg-amber-500/10",
                border: "border-amber-500/30",
              },
              {
                title: "SQLite & Prisma",
                tag: "Persistence",
                desc: "Tracking user progress, speech logs, and challenge scores with lightweight local database.",
                color: "text-pink-400",
                bg: "bg-pink-500/10",
                border: "border-pink-500/30",
              },
            ].map((tech, i) => (
              <div key={i} className={`glass-card p-5 rounded-2xl border ${tech.border} hover:scale-[1.02] transition-all`}>
                <div className="flex items-center justify-between mb-2">
                  <h4 className={`text-base font-bold ${tech.color}`}>{tech.title}</h4>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/5 text-slate-300">
                    {tech.tag}
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{tech.desc}</p>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between text-xs text-slate-300">
            <div className="flex items-center gap-3">
              <Terminal className="w-5 h-5 text-emerald-400" />
              <span>
                <strong>Key Takeaway:</strong> You do NOT need expensive supercomputers to build Speech AI apps. Modern browsers have built-in speech engines ready for you to code!
              </span>
            </div>
          </div>
        </div>
      ),
    },

    // SLIDE 4: Two Superpowers (STT vs TTS)
    {
      id: 4,
      category: "INTRO",
      title: "The Two Superpowers of Speech AI",
      subtitle: "STT (Hearing) vs TTS (Speaking)",
      tag: "THE DUAL ENGINE",
      accentColor: "#F43F5E",
      glowColor: "rgba(244, 63, 94, 0.4)",
      speakerScript:
        "Every speech system has two fundamental superpowers. First is STT: Speech-to-Text, which acts like the machine's ears. Second is TTS: Text-to-Speech, which acts like the machine's vocal cords. Let's see how they work together.",
      renderContent: () => (
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* STT Column */}
          <div className="glass-card p-6 rounded-2xl border border-purple-500/30 bg-purple-950/10 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center">
                  <Mic className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">STT: Speech-to-Text</h3>
                  <p className="text-xs text-purple-300 font-semibold">THE MACHINE&apos;S EARS 👂</p>
                </div>
              </div>
              <span className="text-xs font-mono px-2 py-1 rounded bg-purple-500/20 text-purple-300">Modes 1–5</span>
            </div>

            <div className="p-3 rounded-xl bg-black/40 border border-white/5 font-mono text-xs text-purple-200">
              Sound Waves (Analog) ➔ Sampling ➔ Phonemes ➔ Text (Digital)
            </div>

            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                <span>Captures micro-vibrations in air via microphone.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                <span>Breaks continuous frequency into acoustic spectral features (MFCC).</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                <span>Matches phonemes and predicts grammar sequences.</span>
              </li>
            </ul>

            <div className="text-[11px] text-slate-400 italic">
              Example: &quot;Hey Siri&quot;, Voice typing notes, Live video subtitles.
            </div>
          </div>

          {/* TTS Column */}
          <div className="glass-card p-6 rounded-2xl border border-cyan-500/30 bg-cyan-950/10 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center">
                  <Volume2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">TTS: Text-to-Speech</h3>
                  <p className="text-xs text-cyan-300 font-semibold">THE MACHINE&apos;S VOCAL CORDS 🗣️</p>
                </div>
              </div>
              <span className="text-xs font-mono px-2 py-1 rounded bg-cyan-500/20 text-cyan-300">Modes 6–10</span>
            </div>

            <div className="p-3 rounded-xl bg-black/40 border border-white/5 font-mono text-xs text-cyan-200">
              Text (Tokens) ➔ Text Normalization ➔ Prosody ➔ Vocoder ➔ Sound Wave
            </div>

            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>Normalizes numbers, abbreviations, and punctuation (&quot;$5&quot; ➔ &quot;five dollars&quot;).</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>Applies prosody (pitch modulation, rhythm, emotional inflection).</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>Synthesizes audible waveforms using neural vocoders.</span>
              </li>
            </ul>

            <div className="text-[11px] text-slate-400 italic">
              Example: GPS Navigation, Video Game NPC dialogues, Audiobooks.
            </div>
          </div>
        </div>
      ),
    },

    // SLIDE 5: The 4 AI Voice Guides
    {
      id: 5,
      category: "INTRO",
      title: "Meet the 4 AI Voice Guides",
      subtitle: "Personality Modulation via Pitch, Rate, & Voice Selection",
      tag: "VOICE PERSONAS",
      accentColor: "#EAB308",
      glowColor: "rgba(234, 179, 8, 0.4)",
      speakerScript:
        "In our app, users can pick one of four distinct AI guides. Each persona has custom pitch, speed rate, and voice characteristics. Let's test how pitch and rate completely transform a voice!",
      renderContent: ({ speak, selectedGuide, setSelectedGuide }) => (
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {GUIDES.map((guide) => (
              <div
                key={guide.id}
                onClick={() => {
                  setSelectedGuide(guide.id);
                  speak(`Hello! I am ${guide.name}, your ${guide.subtitle}. Ready to learn Speech AI?`);
                }}
                className={`glass-card p-4 rounded-2xl border transition-all cursor-pointer text-left flex flex-col justify-between ${
                  selectedGuide === guide.id
                    ? "border-amber-400 bg-amber-500/15 scale-[1.03] shadow-lg shadow-amber-500/20"
                    : "border-white/10 hover:border-white/20"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-white/10 text-white">
                      {guide.name}
                    </span>
                    <Volume2 className="w-4 h-4 text-amber-400" />
                  </div>
                  <h4 className="text-sm font-semibold text-white">{guide.subtitle}</h4>
                  <div className="mt-3 space-y-1 font-mono text-[11px] text-slate-400">
                    <p>Pitch: <span className="text-amber-300">{guide.pitch}x</span></p>
                    <p>Rate: <span className="text-amber-300">{guide.rate}x</span></p>
                  </div>
                </div>
                <button className="mt-4 w-full py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors">
                  <Play className="w-3 h-3 text-amber-400" /> Audition Voice
                </button>
              </div>
            ))}
          </div>

          {/* Interactive Pitch & Rate Playground */}
          <div className="glass-card p-5 rounded-2xl border border-white/10 bg-slate-950/60 space-y-4">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <Sliders className="w-4 h-4 text-amber-400" /> Live Prosody Playground (Try It Yourself!)
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>Vocal Pitch (High vs Low)</span>
                  <span className="font-mono text-amber-400">{testPitch.toFixed(1)}x</span>
                </div>
                <input
                  type="range"
                  min="0.4"
                  max="2.0"
                  step="0.1"
                  value={testPitch}
                  onChange={(e) => setTestPitch(parseFloat(e.target.value))}
                  className="w-full accent-amber-400"
                />
              </div>
              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>Speech Rate (Speed)</span>
                  <span className="font-mono text-amber-400">{testRate.toFixed(1)}x</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="2.0"
                  step="0.1"
                  value={testRate}
                  onChange={(e) => setTestRate(parseFloat(e.target.value))}
                  className="w-full accent-amber-400"
                />
              </div>
            </div>
            <button
              onClick={() => {
                if (typeof window !== "undefined" && "speechSynthesis" in window) {
                  window.speechSynthesis.cancel();
                  const u = new SpeechSynthesisUtterance("Coding AI is awesome! Adjusting pitch and speed changes my entire character.");
                  u.pitch = testPitch;
                  u.rate = testRate;
                  window.speechSynthesis.speak(u);
                }
              }}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-2 transition-all cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" /> Test Custom Pitch & Speed
            </button>
          </div>
        </div>
      ),
    },

    // SLIDE 6: STT Deep Dive Intro
    {
      id: 6,
      category: "STT",
      title: "Speech-to-Text (STT) Deep Dive",
      subtitle: "How Sound Waves in Air Become Letters on Screen",
      tag: "STT ARCHITECTURE",
      accentColor: "#A855F7",
      glowColor: "rgba(168, 85, 247, 0.4)",
      speakerScript:
        "Let's enter the Speech-to-Text realm! Human speech travels as continuous analog air pressure waves. A computer cannot understand sound directly. It has to slice the sound into 16,000 samples every second, convert frequencies to spectrogram pictures, and match them with acoustic language models.",
      renderContent: () => (
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            {[
              {
                step: "1. Analog Wave",
                desc: "Your vocal cords vibrate air molecules, creating pressure waves.",
                color: "border-purple-500/30",
              },
              {
                step: "2. ADC Sampling",
                desc: "Microphone samples pressure 16,000 times/sec into digital numbers.",
                color: "border-cyan-500/30",
              },
              {
                step: "3. Spectrogram (FFT)",
                desc: "Math transforms wave amplitudes into visual frequency spectrograms.",
                color: "border-emerald-500/30",
              },
              {
                step: "4. Neural Decoding",
                desc: "Acoustic + Language Models assemble phonemes into full English words.",
                color: "border-pink-500/30",
              },
            ].map((s, i) => (
              <div key={i} className={`glass-card p-4 rounded-2xl border ${s.color} space-y-2`}>
                <span className="text-xs font-bold text-purple-300">{s.step}</span>
                <p className="text-xs text-slate-300 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="glass-card p-5 rounded-2xl border border-white/10 bg-slate-950/40">
            <h4 className="text-sm font-bold text-white mb-3">Our 5 Hands-On STT Modes in the Game:</h4>
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 text-center text-xs">
              {LEARNING_MODES.slice(0, 5).map((m) => (
                <div key={m.id} className="p-3 rounded-xl bg-white/5 border border-white/10 hover:border-purple-500/40">
                  <div className="font-bold text-purple-400 mb-1">Mode {m.id}</div>
                  <div className="text-white font-medium">{m.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ),
    },

    // SLIDE 7: STT Mode 1 — Keyword Spotter
    {
      id: 7,
      category: "STT",
      title: "STT Mode 1: Keyword Spotter",
      subtitle: "How AI Detects Wake Words Like 'Hey Craft' or 'Hey Siri'",
      tag: "MODE 1 / 10",
      accentColor: "#A855F7",
      glowColor: "rgba(168, 85, 247, 0.4)",
      speakerScript:
        "Mode 1 is Keyword Spotter! Think about how your phone sleeps until you say 'Hey Siri'. It can't record your entire day without draining battery. Instead, it runs an ultra-tiny, low-power neural network that only listens for one specific sound fingerprint using MFCC feature extraction!",
      renderContent: () => (
        <InteractiveModeSlide
          modeId={1}
          concept="Keyword spotting runs an ultra-lightweight classifier that extracts Mel-Frequency Cepstral Coefficients (MFCC) from audio every 10ms and checks if the probability matches the target wake word."
          codeSnippet={`// Native Web Speech Wake Word Spotter
const recognition = new webkitSpeechRecognition();
recognition.continuous = true; // Stay listening in background
recognition.onresult = (event) => {
  const text = event.results[0][0].transcript.toLowerCase();
  if (text.includes("hey craft")) {
    console.log("⚡ Wake Word Detected! Activating Voice Guide.");
  }
};
recognition.start();`}
        />
      ),
    },

    // SLIDE 8: STT Mode 2 — Streaming Scribe
    {
      id: 8,
      category: "STT",
      title: "STT Mode 2: Streaming Scribe",
      subtitle: "Real-Time Voice Typing: Interim vs Final Results",
      tag: "MODE 2 / 10",
      accentColor: "#38BDF8",
      glowColor: "rgba(56, 189, 248, 0.4)",
      speakerScript:
        "In Mode 2, we explore real-time transcription. When you speak, words appear on screen before you even finish the sentence. Those are called interim results! Once you pause, the Voice Activity Detector and Language Model lock in the final result with proper punctuation.",
      renderContent: () => (
        <InteractiveModeSlide
          modeId={2}
          concept="Interim results are real-time probabilistic guesses that update continuously as you speak. When the user pauses, Voice Activity Detection (VAD) triggers finalization through an n-gram language model."
          codeSnippet={`// Real-time interim vs final speech transcription
const recognition = new webkitSpeechRecognition();
recognition.interimResults = true; // Stream instant live guesses!

recognition.onresult = (event) => {
  for (let i = event.resultIndex; i < event.results.length; i++) {
    if (event.results[i].isFinal) {
      console.log("✅ Final Settled Text:", event.results[i][0].transcript);
    } else {
      console.log("⏳ Live Guess (Interim):", event.results[i][0].transcript);
    }
  }
};`}
        />
      ),
    },

    // SLIDE 9: STT Mode 3 — Multilingual Translator
    {
      id: 9,
      category: "STT",
      title: "STT Mode 3: Multilingual Translator",
      subtitle: "Adapting Across Global Languages, Dialects & Accents",
      tag: "MODE 3 / 10",
      accentColor: "#F43F5E",
      glowColor: "rgba(244, 63, 94, 0.4)",
      speakerScript:
        "Human speech is diverse! In Mode 3, we see how the AI switches acoustic models based on language tags like Spanish (es-ES), French (fr-FR), or Japanese (ja-JP). Cross-language mapping matches international phonemes to their respective alphabets.",
      renderContent: () => (
        <InteractiveModeSlide
          modeId={3}
          concept="Different languages have unique phoneme sets (e.g., rolling 'r' in Spanish, nasal vowels in French). The speech engine swaps acoustic matrices based on BCP-47 language codes."
          codeSnippet={`// Setting multilingual speech recognition
const recognition = new webkitSpeechRecognition();
recognition.lang = 'es-ES'; // Spanish (Spain)
// Can be 'fr-FR', 'de-DE', 'ja-JP', 'yo-NG'

recognition.onresult = (event) => {
  const spanishText = event.results[0][0].transcript;
  console.log("Recognized in Spanish:", spanishText);
};`}
        />
      ),
    },

    // SLIDE 10: STT Mode 4 — Sound Filter
    {
      id: 10,
      category: "STT",
      title: "STT Mode 4: Sound Filter",
      subtitle: "Cleaning Dirty Audio: Noise Gates, Gain & Biquad Filters",
      tag: "MODE 4 / 10",
      accentColor: "#F59E0B",
      glowColor: "rgba(245, 158, 11, 0.4)",
      speakerScript:
        "Real-world audio is messy! Air conditioners hum, wind blows, and mics distort. In Mode 4, we use Digital Signal Processing (DSP) to remove low hums with band-pass biquad filters and normalize audio volume so the AI gets crystal clear sound.",
      renderContent: () => (
        <InteractiveModeSlide
          modeId={4}
          concept="Before feeding sound to neural networks, DSP filters cut unwanted high/low frequencies (Band-Pass Filter) and squelch background room hum (Noise Gate)."
          codeSnippet={`// Web Audio API DSP Filter Pipeline
const audioCtx = new AudioContext();
const source = audioCtx.createMediaStreamSource(micStream);
const filter = audioCtx.createBiquadFilter();

filter.type = 'lowpass'; // Cut annoying high-pitch hiss
filter.frequency.value = 3000; // Keep speech band (300Hz - 3400Hz)

source.connect(filter);
filter.connect(audioCtx.destination);`}
        />
      ),
    },

    // SLIDE 11: STT Mode 5 — Phonetic Builder
    {
      id: 11,
      category: "STT",
      title: "STT Mode 5: Phonetic Builder",
      subtitle: "Deconstructing Words into Phonemes: The Atoms of Speech",
      tag: "MODE 5 / 10",
      accentColor: "#10B981",
      glowColor: "rgba(168, 85, 129, 0.4)",
      speakerScript:
        "Did you know English only has about 44 unique sounds? These are called phonemes. In Mode 5, the AI analyzes Fast Fourier Transform frequency bins to spot phonemes like 'sh', 'th', or 'aa' and snaps them together like LEGO bricks to form complete words!",
      renderContent: () => (
        <InteractiveModeSlide
          modeId={5}
          concept="Words are composed of phonemes. A Fast Fourier Transform (FFT) converts wave time data into frequency bins. Machine learning maps energy spikes to specific phonemic symbols (/k/, /æ/, /t/ ➔ 'cat')."
          codeSnippet={`// Analysing frequency bins for phoneme identification
const analyser = audioCtx.createAnalyser();
analyser.fftSize = 2048; // 1024 frequency bins
const frequencyData = new Uint8Array(analyser.frequencyBinCount);

analyser.getByteFrequencyData(frequencyData);
// Peak formant frequencies reveal the spoken vowel sound!`}
        />
      ),
    },

    // SLIDE 12: TTS Deep Dive Intro
    {
      id: 12,
      category: "TTS",
      title: "Text-to-Speech (TTS) Deep Dive",
      subtitle: "How Computers Generate Natural Human Emotion & Voice",
      tag: "TTS ARCHITECTURE",
      accentColor: "#06B6D4",
      glowColor: "rgba(6, 182, 212, 0.4)",
      speakerScript:
        "Now let's flip to the other superpower: Text-to-Speech! Generating speech isn't just stringing pre-recorded robotic syllables together. Modern TTS uses neural models to understand grammar, emotion, prosody, and synthesizes continuous waveforms using neural vocoders.",
      renderContent: () => (
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            {[
              {
                step: "1. Text Normalization",
                desc: "Converts symbols & numbers ('Oct 24 at 3pm') into spoken words.",
                color: "border-cyan-500/30",
              },
              {
                step: "2. Prosody Prediction",
                desc: "Predicts pitch contours, stress accents, rhythm, and pauses.",
                color: "border-purple-500/30",
              },
              {
                step: "3. Mel Spectrogram",
                desc: "Generates a 2D mathematical image representing the desired voice sound.",
                color: "border-emerald-500/30",
              },
              {
                step: "4. Neural Vocoder",
                desc: "Turns spectrogram into millions of vibrating pressure samples in speakers.",
                color: "border-amber-500/30",
              },
            ].map((s, i) => (
              <div key={i} className={`glass-card p-4 rounded-2xl border ${s.color} space-y-2`}>
                <span className="text-xs font-bold text-cyan-300">{s.step}</span>
                <p className="text-xs text-slate-300 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="glass-card p-5 rounded-2xl border border-white/10 bg-slate-950/40">
            <h4 className="text-sm font-bold text-white mb-3">Our 5 Hands-On TTS Modes in the Game:</h4>
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 text-center text-xs">
              {LEARNING_MODES.slice(5, 10).map((m) => (
                <div key={m.id} className="p-3 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-500/40">
                  <div className="font-bold text-cyan-400 mb-1">Mode {m.id}</div>
                  <div className="text-white font-medium">{m.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ),
    },

    // SLIDE 13: TTS Mode 6 — Robot Voice
    {
      id: 13,
      category: "TTS",
      title: "TTS Mode 6: Robot Voice",
      subtitle: "Manipulating Monotone Prosody, Pitch & Speed",
      tag: "MODE 6 / 10",
      accentColor: "#3B82F6",
      glowColor: "rgba(59, 130, 246, 0.4)",
      speakerScript:
        "Mode 6 is Robot Voice! Why do classic sci-fi robots sound robotic? Because humans naturally fluctuate pitch up and down. By locking the pitch flat and lowering speech rate, we create that iconic mechanical robot cadence.",
      renderContent: () => (
        <InteractiveModeSlide
          modeId={6}
          concept="Robotic speech is synthesized by flattening natural human pitch inflection (intonation) and locking syllable duration into rigid tempos."
          codeSnippet={`// Generating a robotic speech profile
const utterance = new SpeechSynthesisUtterance("I am Spark. All systems operational.");
utterance.pitch = 0.5; // Deep, flat monotone pitch
utterance.rate = 0.8;  // Deliberate mechanical cadence
utterance.volume = 1.0;

window.speechSynthesis.speak(utterance);`}
        />
      ),
    },

    // SLIDE 14: TTS Mode 7 — Neural Expresser
    {
      id: 14,
      category: "TTS",
      title: "TTS Mode 7: Neural Expresser",
      subtitle: "Injecting Emotion, Excitement & Empathy into AI Voices",
      tag: "MODE 7 / 10",
      accentColor: "#EC4899",
      glowColor: "rgba(236, 72, 153, 0.4)",
      speakerScript:
        "In Mode 7, we study Neural Expresser. When you are happy or surprised, your voice pitch spikes high and tempo speeds up. Neural TTS reads punctuation and context (like exclamation points or question marks) and automatically injects realistic human emotions.",
      renderContent: () => (
        <InteractiveModeSlide
          modeId={7}
          concept="Neural prosody models parse textual sentiment (joy, grief, suspense) to dynamically bend pitch curves and energy levels across syllables."
          codeSnippet={`// Expressive dynamic synthesis
const utterance = new SpeechSynthesisUtterance("Oh my goodness, we did it!");
utterance.pitch = 1.6; // High pitch for excitement!
utterance.rate = 1.3;  // Fast tempo representing adrenaline

window.speechSynthesis.speak(utterance);`}
        />
      ),
    },

    // SLIDE 15: TTS Mode 8 — Vocoder Synthesizer
    {
      id: 15,
      category: "TTS",
      title: "TTS Mode 8: Vocoder Synthesizer",
      subtitle: "Phase Reconstruction: Turning Spectrogram Pictures into Audible Sound",
      tag: "MODE 8 / 10",
      accentColor: "#14B8A6",
      glowColor: "rgba(20, 184, 166, 0.4)",
      speakerScript:
        "Mode 8 covers the legendary Vocoder! AI neural models generate Mel-Spectrograms, which are basically 2D pictures of frequencies. The Vocoder's job is phase reconstruction: mathematically turning that picture back into audible, physical sound waves coming out of your speakers!",
      renderContent: () => (
        <InteractiveModeSlide
          modeId={8}
          concept="A vocoder (like HiFi-GAN or WaveNet) bridges the gap between 2D frequency spectrograms and the 1D analog audio waveform required by physical speaker cones."
          codeSnippet={`// Creating custom sound synthesis oscillators
const audioCtx = new AudioContext();
const osc = audioCtx.createOscillator();
osc.type = 'square'; // Square wave provides rich robotic harmonics
osc.frequency.setValueAtTime(440, audioCtx.currentTime); // 440 Hz (A4)

osc.connect(audioCtx.destination);
osc.start();`}
        />
      ),
    },

    // SLIDE 16: TTS Mode 9 — Voice Cloner
    {
      id: 16,
      category: "TTS",
      title: "TTS Mode 9: Voice Cloner",
      subtitle: "Speaker Embeddings: How AI Clones a Voice in 3 Seconds",
      tag: "MODE 9 / 10",
      accentColor: "#F97316",
      glowColor: "rgba(249, 115, 22, 0.4)",
      speakerScript:
        "Mode 9 is Voice Cloning! How can an AI sound just like you after listening to a 3-second sample? It extracts a 'Speaker Embedding' — a mathematical vector of 512 numbers that captures your vocal tract dimensions, nasal resonance, and unique acoustic timbre.",
      renderContent: () => (
        <InteractiveModeSlide
          modeId={9}
          concept="Speaker Embedding extracts a high-dimensional vector capturing a speaker's unique vocal timbre and resonance. Zero-shot TTS applies this vector to any arbitrary text."
          codeSnippet={`// Recording a voice sample for speaker embedding
const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
const recorder = new MediaRecorder(stream);
const chunks = [];

recorder.ondataavailable = (e) => chunks.push(e.data);
recorder.start();
// The resulting audio blob is encoded into a 512-dim speaker vector!`}
        />
      ),
    },

    // SLIDE 17: TTS Mode 10 — Style Controller
    {
      id: 17,
      category: "TTS",
      title: "TTS Mode 10: Style Controller",
      subtitle: "Dynamic Vocal Delivery: Whispering, Shouting, Questioning",
      tag: "MODE 10 / 10",
      accentColor: "#84CC16",
      glowColor: "rgba(132, 204, 22, 0.4)",
      speakerScript:
        "Our 10th mode is Style Controller! Great actors don't just speak one way; they whisper secrets, shout battle cries, and raise pitch at the end of questions. Style controllers adjust volume, pitch envelopes, and rate dynamically during runtime.",
      renderContent: () => (
        <InteractiveModeSlide
          modeId={10}
          concept="Style controllers manipulate acoustic envelope parameters (amplitude, pitch shift, duration scaling) to deliver specific acting styles on command."
          codeSnippet={`function speakWithStyle(text, style) {
  const utterance = new SpeechSynthesisUtterance(text);
  if (style === 'whisper') {
    utterance.volume = 0.2; utterance.rate = 0.7;
  } else if (style === 'shout') {
    utterance.volume = 1.0; utterance.rate = 1.4; utterance.pitch = 1.4;
  } else if (style === 'question') {
    utterance.pitch = 1.8; // Upward pitch contour
  }
  window.speechSynthesis.speak(utterance);
}`}
        />
      ),
    },

    // SLIDE 18: Inside the Game Experience (Workflow)
    {
      id: 18,
      category: "GAME_WORKFLOW",
      title: "Inside GC SpeechCraft AI",
      subtitle: "The 3-Step Interactive Learning Sandbox",
      tag: "GAMEPLAY & UX",
      accentColor: "#A855F7",
      glowColor: "rgba(168, 85, 247, 0.4)",
      speakerScript:
        "Let's look at how our game makes learning fun! On the left, you have a Chat Sandbox with your chosen Voice Guide. On the right, you can toggle between the live animated Pipeline Map, the interactive fill-in-the-blank Code Sandbox, the real-time microphone Waveform visualizer, and drag-and-drop Pipeline Challenges with confetti celebrations!",
      renderContent: () => (
        <div className="max-w-5xl mx-auto space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="glass-card p-5 rounded-2xl border border-purple-500/30 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold">
                1
              </div>
              <h4 className="text-base font-bold text-white">Voice Guide Chat</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Talk with Echo, Spark, Bunsen, or Human Guide via mic or text. The guide explains concepts and responds in real spoken voice.
              </p>
            </div>

            <div className="glass-card p-5 rounded-2xl border border-cyan-500/30 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold">
                2
              </div>
              <h4 className="text-base font-bold text-white">Animated Inspector Tabs</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Watch the <strong>Pipeline Map</strong> glow node-by-node, code real JavaScript in the <strong>Code Sandbox</strong>, and visualize your mic frequencies live on the <strong>Waveform</strong>.
              </p>
            </div>

            <div className="glass-card p-5 rounded-2xl border border-emerald-500/30 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                3
              </div>
              <h4 className="text-base font-bold text-white">Drag & Drop Arena</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Test your knowledge by dragging shuffled pipeline steps into the exact order. Get instant visual feedback and celebratory confetti explosions!
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950/60 border border-white/10 flex items-center justify-between text-xs">
            <span className="text-slate-300">
              🎮 <strong>Gamified Retention:</strong> Students learn 4x faster when they can see, hear, code, and solve challenges interactively!
            </span>
            <Link
              href="/hub"
              className="px-4 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-medium shrink-0 flex items-center gap-1"
            >
              Try It Live <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      ),
    },

    // SLIDE 19: The Code Behind the Magic
    {
      id: 19,
      category: "CODE",
      title: "The Code Behind the Magic",
      subtitle: "The 3 Native Web APIs You Can Use in Your Projects Today",
      tag: "REAL CODE",
      accentColor: "#10B981",
      glowColor: "rgba(168, 85, 129, 0.4)",
      speakerScript:
        "Here are the exact three browser APIs you can open in Chrome or Safari right now to build voice applications. No API keys or credit cards needed — they are 100% free and built into modern browsers!",
      renderContent: () => (
        <div className="max-w-5xl mx-auto space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="glass-card p-4 rounded-2xl border border-white/10 space-y-2">
              <div className="flex items-center gap-2 text-purple-400 text-sm font-bold">
                <Mic className="w-4 h-4" /> SpeechRecognition
              </div>
              <p className="text-[11px] text-slate-300">Listens to microphone, handles wake words & live transcription.</p>
              <pre className="bg-slate-950 p-2.5 rounded-xl text-[10px] font-mono text-purple-200 overflow-x-auto">
{`const sr = new webkitSpeechRecognition();
sr.onresult = (e) => {
  console.log(e.results[0][0].transcript);
};
sr.start();`}
              </pre>
            </div>

            <div className="glass-card p-4 rounded-2xl border border-white/10 space-y-2">
              <div className="flex items-center gap-2 text-cyan-400 text-sm font-bold">
                <Volume2 className="w-4 h-4" /> SpeechSynthesis
              </div>
              <p className="text-[11px] text-slate-300">Speaks any text string with custom pitch, rate, and accents.</p>
              <pre className="bg-slate-950 p-2.5 rounded-xl text-[10px] font-mono text-cyan-200 overflow-x-auto">
{`const u = new SpeechSynthesisUtterance("Hello!");
u.pitch = 1.4;
u.rate = 1.2;
window.speechSynthesis.speak(u);`}
              </pre>
            </div>

            <div className="glass-card p-4 rounded-2xl border border-white/10 space-y-2">
              <div className="flex items-center gap-2 text-emerald-400 text-sm font-bold">
                <Activity className="w-4 h-4" /> Web Audio API
              </div>
              <p className="text-[11px] text-slate-300">Processes frequency data for visual waveforms & audio effects.</p>
              <pre className="bg-slate-950 p-2.5 rounded-xl text-[10px] font-mono text-emerald-200 overflow-x-auto">
{`const ctx = new AudioContext();
const analyser = ctx.createAnalyser();
analyser.fftSize = 2048;
// Draw FFT bars to HTML <canvas>`}
              </pre>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/30 text-xs text-purple-200 text-center">
            💡 <strong>Pro Tip:</strong> Open your browser&apos;s developer console (F12 or Cmd+Option+J) and paste those 3 lines to make your browser speak right now!
          </div>
        </div>
      ),
    },

    // SLIDE 20: What YOU Can Build with AI (Possibilities for Teens)
    {
      id: 20,
      category: "POSSIBILITIES",
      title: "What YOU Can Build with AI",
      subtitle: "Exciting Projects You Can Create as a Teen Creator (Ages 13–19)",
      tag: "INSPIRING FUTURE",
      accentColor: "#EC4899",
      glowColor: "rgba(236, 72, 153, 0.4)",
      speakerScript:
        "Now the exciting part: what can YOU build with this knowledge? You don't have to wait until college. Teens are building talking game NPCs, live voice translation glasses, AI music synthesizers, and accessibility tools right now.",
      renderContent: () => (
        <div className="max-w-5xl mx-auto space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                title: "🎮 In-Game Talking NPCs",
                desc: "Give video game characters unscripted, dynamic voices that talk back to your player microphone in real time.",
                color: "border-purple-500/30 text-purple-300",
              },
              {
                title: "🦾 Accessibility Supertools",
                desc: "Build real-time speech-to-text live captioning for deaf classmates or voice-controlled computers for motor disabilities.",
                color: "border-cyan-500/30 text-cyan-300",
              },
              {
                title: "🎧 AI Music & Beatbox Synth",
                desc: "Convert your voice beatboxing into digital drum kits or synthesize custom vocal harmony tracks.",
                color: "border-pink-500/30 text-pink-300",
              },
              {
                title: "🌍 Real-Time Voice Translator",
                desc: "Talk in English and have your device speak fluent Japanese or Spanish in your own cloned voice to international friends.",
                color: "border-emerald-500/30 text-emerald-300",
              },
              {
                title: "📚 Custom AI Study Buddy",
                desc: "An interactive tutor that quizzes you on physics, math, or history using your favorite anime or gaming persona's voice.",
                color: "border-amber-500/30 text-amber-300",
              },
              {
                title: "🤖 Voice-Controlled Robotics",
                desc: "Connect speech wake-word models to Arduino, Raspberry Pi, or LEGO robots to command them hands-free.",
                color: "border-blue-500/30 text-blue-300",
              },
            ].map((proj, i) => (
              <div key={i} className={`glass-card p-4 rounded-2xl border ${proj.color} space-y-1.5 hover:scale-[1.02] transition-all`}>
                <h4 className="text-sm font-bold text-white">{proj.title}</h4>
                <p className="text-xs text-slate-300 leading-relaxed">{proj.desc}</p>
              </div>
            ))}
          </div>
        </div>
      ),
    },

    // SLIDE 21: How to Start Your Journey
    {
      id: 21,
      category: "POSSIBILITIES",
      title: "Your 4-Step Roadmap to AI Mastery",
      subtitle: "How to Go From Beginner to Building AI Apps Today",
      tag: "ACTION PLAN",
      accentColor: "#38BDF8",
      glowColor: "rgba(56, 189, 248, 0.4)",
      speakerScript:
        "Here is your exact 4-step roadmap to start your AI and coding journey. Step 1: master basic JavaScript or Python. Step 2: experiment with Web APIs in your browser. Step 3: explore open-source models on Hugging Face like Whisper. Step 4: build your first project and share it with the world!",
      renderContent: () => (
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {[
              {
                step: "STEP 1",
                title: "Learn Code Fundamentals",
                desc: "Pick JavaScript (for web/mobile) or Python (for AI/data). Understand variables, functions, and arrays.",
                badge: "Beginner",
                color: "text-purple-400 border-purple-500/30",
              },
              {
                step: "STEP 2",
                title: "Tinker with Web APIs",
                desc: "Build a simple voice memo app or voice-guided quiz using SpeechRecognition & SpeechSynthesis.",
                badge: "Hands-on",
                color: "text-cyan-400 border-cyan-500/30",
              },
              {
                step: "STEP 3",
                title: "Explore Open Source",
                desc: "Check out Hugging Face, OpenAI Whisper (STT), and Piper/Kokoro (TTS) to see neural models in action.",
                badge: "Intermediate",
                color: "text-emerald-400 border-emerald-500/30",
              },
              {
                step: "STEP 4",
                title: "Ship Your Dream Project",
                desc: "Build a game, an accessibility tool, or a voice bot. Put it on GitHub and showcase it on your portfolio!",
                badge: "Creator",
                color: "text-pink-400 border-pink-500/30",
              },
            ].map((s, i) => (
              <div key={i} className={`glass-card p-5 rounded-2xl border ${s.color} space-y-2 flex flex-col justify-between`}>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-bold text-slate-400">{s.step}</span>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/10 text-white">
                      {s.badge}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-white">{s.title}</h4>
                  <p className="text-xs text-slate-300 mt-2 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-900/30 to-cyan-900/30 border border-purple-500/30 text-center text-xs text-slate-200">
            🚀 <strong>Remember:</strong> Every senior AI engineer started by writing their first line of code. Start small, be curious, and build things that excite you!
          </div>
        </div>
      ),
    },

    // SLIDE 22: Interactive Workshop Finale & Quiz
    {
      id: 22,
      category: "FINALE",
      title: "Interactive Masterclass Challenge",
      subtitle: "Test Your Knowledge & Win the Speech AI Badge!",
      tag: "WORKSHOP CHALLENGE",
      accentColor: "#A855F7",
      glowColor: "rgba(168, 85, 247, 0.4)",
      speakerScript:
        "Congratulations on completing the Speech AI Masterclass! Let's do a live interactive knowledge check. Select the correct answer below!",
      renderContent: ({ speak }) => {
        const question = {
          prompt: "Which technology is responsible for transforming a 2D Mel-Spectrogram image back into an audible audio waveform in modern TTS?",
          options: [
            "A) Voice Activity Detector (VAD)",
            "B) Neural Vocoder (HiFi-GAN)",
            "C) Noise Gate Filter",
            "D) BCP-47 Language Tag",
          ],
          correct: 1,
        };

        return (
          <div className="max-w-3xl mx-auto space-y-6 text-center">
            <div className="glass-card p-6 rounded-2xl border border-purple-500/30 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-semibold">
                <HelpCircle className="w-4 h-4" /> Live Audience Quiz
              </div>
              <h3 className="text-lg font-bold text-white">{question.prompt}</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {question.options.map((opt, i) => {
                  const isSelected = quizAnswer === i;
                  const isCorrect = i === question.correct;
                  let btnStyle = "border-white/10 hover:border-purple-500/40 bg-white/5";

                  if (quizAnswer !== null) {
                    if (isCorrect) {
                      btnStyle = "border-emerald-500 bg-emerald-500/20 text-emerald-200 font-bold";
                    } else if (isSelected) {
                      btnStyle = "border-red-500 bg-red-500/20 text-red-200";
                    }
                  }

                  return (
                    <button
                      key={i}
                      disabled={quizAnswer !== null}
                      onClick={() => {
                        setQuizAnswer(i);
                        if (i === question.correct) {
                          speak("Correct! The neural vocoder reconstructs phase and turns spectrograms into audible sound!");
                        } else {
                          speak("Not quite! The correct answer is the Neural Vocoder, which reconstructs spectrograms into waveforms.");
                        }
                      }}
                      className={`p-4 rounded-xl border text-sm text-left transition-all cursor-pointer ${btnStyle}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {quizAnswer !== null && (
                <div
                  className={`p-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 animate-fade-in ${
                    quizAnswer === question.correct
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                      : "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                  }`}
                >
                  {quizAnswer === question.correct ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      🎉 Brilliant! You understand how modern neural vocoders work!
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 text-amber-400" />
                      Neural Vocoders (like HiFi-GAN & WaveNet) reconstruct spectrogram images into audio waves.
                    </>
                  )}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Link
                href="/hub"
                className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-sm flex items-center gap-2 shadow-lg shadow-purple-600/30 transition-all cursor-pointer"
              >
                <Gamepad2 className="w-5 h-5" /> Play GC SpeechCraft AI Game Now
              </Link>
              <button
                onClick={() => {
                  setQuizAnswer(null);
                  setCurrentSlideIndex(0);
                }}
                className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-slate-300 border border-white/10 font-medium text-sm flex items-center gap-2 transition-all cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" /> Restart Slides
              </button>
            </div>
          </div>
        );
      },
    },
  ];

  const currentSlide = SLIDES[currentSlideIndex];
  const progressPercent = ((currentSlideIndex + 1) / SLIDES.length) * 100;

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-slate-950 text-slate-100 select-none">
      {/* Top Slide Control Header */}
      <header className="px-4 py-3 border-b border-white/10 flex items-center justify-between bg-slate-950/80 backdrop-blur-md z-30 shrink-0">
        <div className="flex items-center gap-3">
          <Link
            href="/hub"
            className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all"
            title="Back to Game Hub"
          >
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300">
                {currentSlide.tag}
              </span>
              <span className="text-xs text-slate-500 font-mono">
                Slide {currentSlide.id} / {SLIDES.length}
              </span>
            </div>
            <h2 className="text-sm font-semibold text-white truncate max-w-xs sm:max-w-md">
              {currentSlide.title}
            </h2>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {/* Guide Voice Selector */}
          <div className="hidden sm:flex items-center gap-1 bg-white/5 border border-white/10 rounded-xl p-1 text-xs">
            {GUIDES.map((g) => (
              <button
                key={g.id}
                onClick={() => setSelectedGuide(g.id)}
                className={`px-2 py-1 rounded-lg transition-colors cursor-pointer ${
                  selectedGuide === g.id
                    ? "bg-purple-600 text-white font-bold"
                    : "text-slate-400 hover:text-white"
                }`}
                title={`Use ${g.name} voice`}
              >
                {g.name}
              </button>
            ))}
          </div>

          {/* Narrate button */}
          <button
            onClick={() => {
              if (isSpeaking) {
                stopSpeaking();
              } else {
                speak(currentSlide.speakerScript);
              }
            }}
            className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              isSpeaking
                ? "bg-red-500/20 border-red-500/40 text-red-300 animate-pulse"
                : "bg-white/5 border-white/10 text-slate-300 hover:text-white hover:bg-white/10"
            }`}
            title="Narrate current slide in Guide Voice"
          >
            {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-purple-400" />}
            <span className="hidden md:inline">{isSpeaking ? "Stop Voice" : "Narrate Slide"}</span>
          </button>

          {/* Download PowerPoint Presentation */}
          <a
            href="/GC_SpeechCraft_AI_Masterclass.pptx"
            download="GC_SpeechCraft_AI_Masterclass.pptx"
            className="px-3 py-1.5 rounded-xl border border-purple-500/40 bg-purple-600/20 hover:bg-purple-600/30 text-purple-300 text-xs font-semibold flex items-center gap-1.5 transition-all shadow-lg shadow-purple-600/10 cursor-pointer"
            title="Download PowerPoint (.PPTX) Presentation"
          >
            <Download className="w-4 h-4 text-purple-300" />
            <span className="hidden md:inline">Download .PPTX</span>
          </a>

          {/* Presenter Notes toggle */}
          <button
            onClick={() => setShowNotes(!showNotes)}
            className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all cursor-pointer ${
              showNotes
                ? "bg-purple-600/30 border-purple-500 text-purple-300"
                : "bg-white/5 border-white/10 text-slate-400 hover:text-white"
            }`}
            title="Toggle Speaker Notes (Shortcut: N)"
          >
            <BookOpen className="w-4 h-4" />
          </button>

          {/* Slide Navigation Drawer Toggle */}
          <button
            onClick={() => setShowSlideNav(!showSlideNav)}
            className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all cursor-pointer ${
              showSlideNav
                ? "bg-purple-600/30 border-purple-500 text-purple-300"
                : "bg-white/5 border-white/10 text-slate-400 hover:text-white"
            }`}
            title="All Slides Grid"
          >
            <Layers className="w-4 h-4" />
          </button>

          {/* Fullscreen toggle */}
          <button
            onClick={toggleFullscreen}
            className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-all cursor-pointer"
            title="Toggle Fullscreen (Shortcut: F)"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="w-full bg-white/5 h-1 shrink-0">
        <div
          className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-400 transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Main Slide Presentation Stage */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Slide Canvas */}
        <main className="flex-1 overflow-y-auto p-6 md:p-10 flex flex-col justify-center relative">
          {/* Header on slide */}
          {currentSlideIndex > 0 && (
            <div className="text-center mb-6 max-w-4xl mx-auto space-y-1">
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                {currentSlide.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-400 font-medium">
                {currentSlide.subtitle}
              </p>
            </div>
          )}

          {/* Dynamic Content */}
          <div className="w-full">
            {currentSlide.renderContent({
              speak,
              stopSpeaking,
              isSpeaking,
              selectedGuide,
              setSelectedGuide,
            })}
          </div>
        </main>

        {/* Presenter Notes Drawer (Right Side) */}
        {showNotes && (
          <aside className="w-80 border-l border-white/10 bg-slate-950/95 p-5 flex flex-col justify-between shrink-0 overflow-y-auto z-20 animate-fade-in">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <span className="text-xs font-bold uppercase tracking-wider text-purple-400 flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4" /> Speaker Script & Notes
                </span>
                <button
                  onClick={() => setShowNotes(false)}
                  className="text-slate-500 hover:text-white text-xs cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                  What to Say to Students (Age 13–19):
                </h4>
                <p className="text-xs text-slate-200 leading-relaxed bg-white/5 p-3 rounded-xl border border-white/5">
                  &ldquo;{currentSlide.speakerScript}&rdquo;
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Interactive Engagement Cue:
                </h4>
                <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-200 text-xs space-y-1">
                  <p className="font-semibold text-purple-300">💡 Ask the Audience:</p>
                  <p className="text-[11px] text-slate-300">
                    &quot;Who has noticed that their voice assistant sometimes mishears them? Why do you think that happens based on what we just saw?&quot;
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 text-[11px] text-slate-500 font-mono">
              Keyboard: [← / →] Navigate, [N] Notes, [F] Fullscreen
            </div>
          </aside>
        )}

        {/* Slide Grid Drawer Modal */}
        {showSlideNav && (
          <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-xl z-40 p-6 overflow-y-auto flex flex-col">
            <div className="flex items-center justify-between mb-6 max-w-6xl mx-auto w-full">
              <div>
                <h3 className="text-xl font-bold text-white">Slide Catalog</h3>
                <p className="text-xs text-slate-400">Jump directly to any topic or mode</p>
              </div>
              <button
                onClick={() => setShowSlideNav(false)}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold cursor-pointer"
              >
                Close Catalog ✕
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 max-w-6xl mx-auto w-full">
              {SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  onClick={() => {
                    setCurrentSlideIndex(idx);
                    setShowSlideNav(false);
                  }}
                  className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                    currentSlideIndex === idx
                      ? "border-purple-500 bg-purple-600/20 shadow-lg shadow-purple-500/20"
                      : "border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10"
                  }`}
                >
                  <div>
                    <span className="text-[10px] font-mono font-bold text-slate-400 block mb-1">
                      {String(slide.id).padStart(2, "0")} • {slide.category}
                    </span>
                    <h4 className="text-xs font-bold text-white line-clamp-2">{slide.title}</h4>
                  </div>
                  <span className="text-[10px] text-purple-300 mt-2 truncate">{slide.tag}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Floating Navigation Dock */}
      <footer className="px-6 py-4 border-t border-white/10 bg-slate-950/80 backdrop-blur-md flex items-center justify-between shrink-0">
        <button
          onClick={() => setCurrentSlideIndex((prev) => Math.max(prev - 1, 0))}
          disabled={currentSlideIndex === 0}
          className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-slate-300 hover:text-white font-medium text-xs flex items-center gap-1.5 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" /> Previous
        </button>

        {/* Slide Indicator Dots */}
        <div className="hidden sm:flex items-center gap-1.5">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlideIndex(i)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                i === currentSlideIndex
                  ? "w-6 bg-purple-500"
                  : "w-2 bg-white/20 hover:bg-white/40"
              }`}
              title={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        <button
          onClick={() => setCurrentSlideIndex((prev) => Math.min(prev + 1, SLIDES.length - 1))}
          disabled={currentSlideIndex === SLIDES.length - 1}
          className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs flex items-center gap-1.5 disabled:opacity-30 disabled:pointer-events-none transition-all shadow-lg shadow-purple-600/30 cursor-pointer"
        >
          Next <ChevronRight className="w-4 h-4" />
        </button>
      </footer>
    </div>
  );
}

// ── Interactive Mode Component for Slides 7–11 and 13–17 ──────────────

function InteractiveModeSlide({
  modeId,
  concept,
  codeSnippet,
}: {
  modeId: number;
  concept: string;
  codeSnippet: string;
}) {
  const mode = LEARNING_MODES.find((m) => m.id === modeId);
  const [activeNode, setActiveNode] = useState(0);
  const [activeTab, setActiveTab] = useState<"pipeline" | "concept" | "code">("pipeline");

  if (!mode) return null;

  const nodeDescriptions = getNodeDescriptions(modeId);

  return (
    <div className="max-w-5xl mx-auto space-y-4">
      {/* Tab Switcher */}
      <div className="flex justify-center">
        <div className="inline-flex p-1 rounded-xl bg-white/5 border border-white/10 text-xs">
          <button
            onClick={() => setActiveTab("pipeline")}
            className={`px-4 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
              activeTab === "pipeline" ? "bg-purple-600 text-white font-bold" : "text-slate-400 hover:text-white"
            }`}
          >
            🔄 Pipeline Step-by-Step
          </button>
          <button
            onClick={() => setActiveTab("concept")}
            className={`px-4 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
              activeTab === "concept" ? "bg-purple-600 text-white font-bold" : "text-slate-400 hover:text-white"
            }`}
          >
            🧠 Core Science
          </button>
          <button
            onClick={() => setActiveTab("code")}
            className={`px-4 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
              activeTab === "code" ? "bg-purple-600 text-white font-bold" : "text-slate-400 hover:text-white"
            }`}
          >
            💻 JavaScript Code
          </button>
        </div>
      </div>

      {/* Tab 1: Interactive Pipeline Flow */}
      {activeTab === "pipeline" && (
        <div className="glass-card p-6 rounded-2xl border border-white/10 space-y-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Click Any Node to Inspect What it Does:
            </span>
            <span className="text-xs font-mono text-purple-400">
              {mode.type} Mode • {mode.pipelineSteps.length} Processing Stages
            </span>
          </div>

          {/* Node Flow Horizontal / Vertical */}
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3">
            {mode.pipelineSteps.map((step, idx) => (
              <button
                key={idx}
                onClick={() => setActiveNode(idx)}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  activeNode === idx
                    ? "border-purple-500 bg-purple-600/20 scale-[1.03] shadow-lg shadow-purple-500/20"
                    : "border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10"
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold ${
                      activeNode === idx ? "bg-purple-500 text-white" : "bg-white/10 text-slate-400"
                    }`}
                  >
                    {idx + 1}
                  </span>
                  {activeNode === idx && <Sparkles className="w-3.5 h-3.5 text-purple-400" />}
                </div>
                <h4 className="text-xs font-bold text-white leading-tight">{step}</h4>
              </button>
            ))}
          </div>

          {/* Active Node Detail Card */}
          <div className="p-4 rounded-xl bg-slate-950 border border-purple-500/30 space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold px-2 py-0.5 rounded bg-purple-500/20 text-purple-300">
                Stage {activeNode + 1} of {mode.pipelineSteps.length}
              </span>
              <h4 className="text-sm font-bold text-white">{mode.pipelineSteps[activeNode]}</h4>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              {nodeDescriptions[activeNode] || "Transforms the stream data into the next processing layer."}
            </p>
          </div>
        </div>
      )}

      {/* Tab 2: Core Science */}
      {activeTab === "concept" && (
        <div className="glass-card p-6 rounded-2xl border border-white/10 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-purple-500/20 text-purple-400">
              <Lightbulb className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white">How {mode.name} Works in Plain English</h4>
              <p className="text-xs text-slate-400">{mode.description}</p>
            </div>
          </div>
          <p className="text-sm text-slate-200 leading-relaxed bg-white/5 p-4 rounded-xl border border-white/5">
            {concept}
          </p>
        </div>
      )}

      {/* Tab 3: Code Peek */}
      {activeTab === "code" && (
        <div className="glass-card p-5 rounded-2xl border border-white/10 space-y-3 bg-slate-950/80 font-mono text-xs">
          <div className="flex items-center justify-between text-slate-400 pb-2 border-b border-white/10">
            <span className="text-[11px] flex items-center gap-1.5 text-purple-300 font-bold">
              <Terminal className="w-3.5 h-3.5" /> JavaScript Implementation
            </span>
            <span className="text-[10px]">Browser-Compatible Code</span>
          </div>
          <pre className="text-slate-200 overflow-x-auto p-2 leading-relaxed">{codeSnippet}</pre>
        </div>
      )}

      <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
        <span>🎮 Mode {mode.id} is live and playable in the app.</span>
        <Link href={`/learn/${mode.id}`} className="text-purple-400 hover:text-purple-300 font-bold flex items-center gap-1">
          Open Mode {mode.id} in Game <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}

// ── Node Explanations Helper ───────────────────────────────────────────

function getNodeDescriptions(modeId: number): string[] {
  switch (modeId) {
    case 1: // Keyword Spotter
      return [
        "Microphone Capture: Samples sound vibrations at 16kHz from your device hardware.",
        "Feature Extraction (MFCC): Computes 13-40 Mel-Frequency Cepstral Coefficients summarizing spectral shape.",
        "Keyword Model Matching: A convolutional neural network outputs a confidence score for 'Hey Craft'.",
        "Command Trigger: If confidence score exceeds the 0.85 threshold, triggers an event listener to wake the guide.",
      ];
    case 2: // Streaming Scribe
      return [
        "Audio Stream Input: Feeds live audio buffers continuously into memory.",
        "Voice Activity Detection: Detects speech vs silence, preventing wasted computations during pauses.",
        "Acoustic Model: Maps raw spectral energy chunks into probabilistic phonemes.",
        "Language Model: Applies an n-gram or transformer model to predict valid English sentence structure.",
        "Text Output: Renders finalized, punctuated words directly to the screen.",
      ];
    case 3: // Multilingual Translator
      return [
        "Multilingual Audio Input: Captures audio containing varying international accents and dialects.",
        "Language Detection: Classifies the spoken tongue (e.g., Spanish, French, Japanese, Yoruba).",
        "Language-Specific Acoustic Model: Loads the tailored phoneme inventory for the detected language.",
        "Cross-Language Mapping: Maps words across multilingual lexical vocabularies.",
        "Translated Text: Emits accurate translated text in real-time.",
      ];
    case 4: // Sound Filter
      return [
        "Raw Audio Signal: Unfiltered input with background room noise, traffic hum, and microphone hiss.",
        "Noise Gate / Filter: Mutes audio below a certain decibel threshold so quiet room hum is silenced.",
        "Gain Normalization: Automatically boosts quiet speakers and dampens loud shouts to a uniform level.",
        "Band-Pass Filter: Isolates human vocal frequencies (300Hz–3400Hz) and cuts extreme rumble.",
        "Clean Audio Output: Clean, noise-free sound stream ready for high-accuracy recognition.",
      ];
    case 5: // Phonetic Builder
      return [
        "Speech Waveform: Raw time-domain sound amplitude graph.",
        "Spectrogram Generation: Fast Fourier Transform (FFT) converts wave into time-vs-frequency visual heatmap.",
        "Phoneme Segmentation: Slices the spectrogram at points of rapid acoustic transition.",
        "Phoneme Classification: Deep neural net identifies individual sound tokens like /s/, /p/, /iː/, /tʃ/.",
        "Word Assembly: Assembles phonemes through pronunciation dictionary lookup into complete spelled words.",
      ];
    case 6: // Robot Voice
      return [
        "Text Input: Raw text string provided by the game or user.",
        "Text Normalization: Expands digits, acronyms, and abbreviations into full words.",
        "Prosody Generation: Sets monotone pitch (0.5) and rigid duration across all syllables.",
        "Waveform Synthesis: Generates square or saw-tooth synthetic waveform audio chunks.",
        "Audio Output: Robotic speech streams to computer speakers.",
      ];
    case 7: // Neural Expresser
      return [
        "Text Analysis: Scans punctuation (!, ?), emoji, and sentiment keywords.",
        "Emotion Detection: Predicts emotional tone: joyful, sorrowful, eager, or urgent.",
        "Neural Prosody Model: Neural network predicts dynamic pitch curves and volume accents.",
        "Mel Spectrogram: High-fidelity 80-band mel spectrogram representing expressive human voice.",
        "Expressive Audio: Synthesizes rich, emotive human speech.",
      ];
    case 8: // Vocoder Synthesizer
      return [
        "Mel Spectrogram Input: 2D matrix of acoustic frequencies over time.",
        "Vocoder Processing: Neural vocoder (like HiFi-GAN) predicts audio phase alignment.",
        "Phase Reconstruction: Solves the missing phase data mathematically.",
        "Waveform Generation: Produces 24,000 analog sample points per second.",
        "Speaker Output: Drives the physical speaker cone to vibrate air molecules.",
      ];
    case 9: // Voice Cloner
      return [
        "Voice Sample Recording: User records 3 seconds of reference speech via microphone.",
        "Speaker Embedding Extraction: Deep neural net extracts a 512-dimension voiceprint vector.",
        "Voice Feature Mapping: Aligns the vector with vocal tract resonance, pitch, and timbre.",
        "Synthesis with Cloned Profile: Generates mel-spectrogram conditioning on the speaker vector.",
        "Cloned Voice Output: The target sentence is spoken in the user's exact cloned voice.",
      ];
    case 10: // Style Controller
      return [
        "Style Selection: User chooses between whisper, shout, question, or excited modes.",
        "Parameter Adjustment: Adjusts volume (0.2 vs 1.0), rate (0.7 vs 1.5), and pitch modulation.",
        "Text Processing: Modulates syllable stress according to chosen acting style.",
        "Styled Synthesis: Synthesizes audio stream with the tailored acoustic parameters.",
        "Expressive Output: Speaks the styled dialogue with true theatrical flair.",
      ];
    default:
      return [];
  }
}
