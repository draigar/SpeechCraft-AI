"use client";

import { useRouter } from "next/navigation";
import {
  Search,
  FileText,
  Languages,
  SlidersHorizontal,
  Puzzle,
  Bot,
  Brain,
  Activity,
  Copy,
  Palette,
  ArrowLeft,
  Zap,
} from "lucide-react";
import { useGame } from "@/lib/game-context";
import { LEARNING_MODES } from "@/lib/constants";
import { useEffect } from "react";

const MODE_ICONS: Record<string, React.ReactNode> = {
  Search: <Search className="w-6 h-6" />,
  FileText: <FileText className="w-6 h-6" />,
  Languages: <Languages className="w-6 h-6" />,
  SlidersHorizontal: <SlidersHorizontal className="w-6 h-6" />,
  Puzzle: <Puzzle className="w-6 h-6" />,
  Bot: <Bot className="w-6 h-6" />,
  Brain: <Brain className="w-6 h-6" />,
  Activity: <Activity className="w-6 h-6" />,
  Copy: <Copy className="w-6 h-6" />,
  Palette: <Palette className="w-6 h-6" />,
};

export default function HubPage() {
  const router = useRouter();
  const { userName, guideConfig, setCurrentMode } = useGame();

  // Redirect if no user
  useEffect(() => {
    if (!userName) {
      router.replace("/");
    }
  }, [userName, router]);

  if (!userName) return null;

  const sttModes = LEARNING_MODES.filter((m) => m.type === "STT");
  const ttsModes = LEARNING_MODES.filter((m) => m.type === "TTS");

  const handleModeSelect = (modeId: number) => {
    setCurrentMode(modeId);
    router.push(`/learn/${modeId}`);
  };

  return (
    <main className="flex-1 flex flex-col">
      {/* Header */}
      <header className="px-6 py-5 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => router.push("/")}
            id="back-button"
            className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-bold flex items-center gap-2">
              <Zap className="w-5 h-5 text-purple-400" />
              Speech AI Hub
            </h1>
            <p className="text-sm text-slate-500">
              Welcome back,{" "}
              <span className="text-slate-300">{userName}</span>
              {guideConfig && (
                <>
                  {" "}
                  · Guided by{" "}
                  <span style={{ color: guideConfig.color }}>
                    {guideConfig.name}
                  </span>
                </>
              )}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => router.push("/slides")}
          className="px-4 py-2 rounded-xl bg-purple-600/20 hover:bg-purple-600/30 text-purple-300 border border-purple-500/30 text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer shadow-lg shadow-purple-500/10"
        >
          <span>🎤 Masterclass Slides</span>
        </button>
      </header>

      {/* Mode Grid */}
      <div className="flex-1 p-6 md:p-10 overflow-y-auto">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* STT Column */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-purple-500/15 flex items-center justify-center">
                <Search className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-white">
                  Speech-to-Text (STT)
                </h2>
                <p className="text-sm text-slate-500">
                  How machines hear and understand
                </p>
              </div>
            </div>
            <div className="space-y-4 stagger-children">
              {sttModes.map((mode) => (
                <button
                  type="button"
                  key={mode.id}
                  id={`mode-${mode.id}`}
                  onClick={() => handleModeSelect(mode.id)}
                  className="w-full glass-card p-5 flex items-start gap-4 text-left group hover:scale-[1.01] transition-all duration-200 cursor-pointer animate-slide-up"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110"
                    style={{
                      background: `${mode.color}15`,
                      color: mode.color,
                    }}
                  >
                    {MODE_ICONS[mode.icon]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-white group-hover:text-purple-300 transition-colors">
                      {mode.id}. {mode.name}
                    </h3>
                    <p className="text-sm text-slate-400 mt-1 line-clamp-2">
                      {mode.description}
                    </p>
                  </div>
                  <div className="text-slate-600 group-hover:text-slate-400 transition-colors shrink-0 mt-1">
                    <ArrowLeft className="w-4 h-4 rotate-180" />
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* TTS Column */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/15 flex items-center justify-center">
                <Activity className="w-5 h-5 text-cyan-400" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-white">
                  Text-to-Speech (TTS)
                </h2>
                <p className="text-sm text-slate-500">
                  How machines speak and express
                </p>
              </div>
            </div>
            <div className="space-y-4 stagger-children">
              {ttsModes.map((mode) => (
                <button
                  type="button"
                  key={mode.id}
                  id={`mode-${mode.id}`}
                  onClick={() => handleModeSelect(mode.id)}
                  className="w-full glass-card p-5 flex items-start gap-4 text-left group hover:scale-[1.01] transition-all duration-200 cursor-pointer animate-slide-up"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110"
                    style={{
                      background: `${mode.color}15`,
                      color: mode.color,
                    }}
                  >
                    {MODE_ICONS[mode.icon]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-white group-hover:text-cyan-300 transition-colors">
                      {mode.id}. {mode.name}
                    </h3>
                    <p className="text-sm text-slate-400 mt-1 line-clamp-2">
                      {mode.description}
                    </p>
                  </div>
                  <div className="text-slate-600 group-hover:text-slate-400 transition-colors shrink-0 mt-1">
                    <ArrowLeft className="w-4 h-4 rotate-180" />
                  </div>
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
