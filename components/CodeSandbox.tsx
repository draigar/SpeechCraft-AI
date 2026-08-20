"use client";

import { useState, useMemo, useCallback } from "react";
import {
  CheckCircle,
  XCircle,
  Play,
  RotateCcw,
  GripHorizontal,
  X,
  Sparkles,
  Layers,
  HelpCircle,
} from "lucide-react";
import type { LearningMode } from "@/lib/constants";

interface CodeSandboxProps {
  mode: LearningMode;
}

function shuffle<T>(arr: T[]): T[] {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function fireConfetti() {
  const colors = [
    "#8b5cf6",
    "#22d3ee",
    "#34d399",
    "#f472b6",
    "#fbbf24",
    "#fb7185",
  ];
  for (let i = 0; i < 50; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDuration = `${2 + Math.random() * 2}s`;
    piece.style.animationDelay = `${Math.random() * 0.4}s`;
    piece.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
    piece.style.width = `${6 + Math.random() * 8}px`;
    piece.style.height = `${6 + Math.random() * 8}px`;
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 3500);
  }
}

export default function CodeSandbox({ mode }: CodeSandboxProps) {
  const { codeChallenge } = mode;

  // Blanks state
  const [answers, setAnswers] = useState<string[]>(
    new Array(codeChallenge.blanks.length).fill("")
  );
  const [verified, setVerified] = useState<boolean[]>(
    new Array(codeChallenge.blanks.length).fill(false)
  );
  const [showResults, setShowResults] = useState(false);

  // Drag & selection state
  const [draggedOption, setDraggedOption] = useState<string | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  // Available options bank (shuffled once per mode)
  const availableOptions = useMemo(() => {
    const answersList = codeChallenge.blanks.map((b) => b.answer);
    return shuffle(answersList);
  }, [codeChallenge.blanks]);

  // Handle setting a blank's answer
  const handleSetAnswer = useCallback(
    (index: number, value: string) => {
      setAnswers((prev) => {
        const next = [...prev];
        next[index] = value;
        return next;
      });
      setShowResults(false);
      setSelectedOption(null);
    },
    []
  );

  // Handle clearing a single blank
  const handleClearBlank = useCallback(
    (index: number, e?: React.MouseEvent) => {
      e?.stopPropagation();
      setAnswers((prev) => {
        const next = [...prev];
        next[index] = "";
        return next;
      });
      setShowResults(false);
    },
    []
  );

  // Reset all blanks
  const handleReset = useCallback(() => {
    setAnswers(new Array(codeChallenge.blanks.length).fill(""));
    setVerified(new Array(codeChallenge.blanks.length).fill(false));
    setShowResults(false);
    setSelectedOption(null);
  }, [codeChallenge.blanks.length]);

  // Verify answers
  const handleVerify = () => {
    const results = answers.map(
      (ans, i) =>
        ans.trim().toLowerCase() ===
        codeChallenge.blanks[i].answer.toLowerCase()
    );
    setVerified(results);
    setShowResults(true);

    const isAllCorrect = results.length > 0 && results.every(Boolean);
    if (isAllCorrect) {
      fireConfetti();
    }
  };

  // Click on an option chip
  const handleOptionClick = (option: string) => {
    if (selectedOption === option) {
      setSelectedOption(null);
    } else {
      setSelectedOption(option);
      // Auto-place into first empty blank if available
      const firstEmptyIndex = answers.findIndex((ans) => !ans);
      if (firstEmptyIndex !== -1) {
        handleSetAnswer(firstEmptyIndex, option);
      }
    }
  };

  // Render the interactive code template with drop zones
  const renderCode = () => {
    let blankIndex = 0;
    const parts = codeChallenge.template.split("________");

    return parts.map((part, i) => {
      const elements = [
        <span key={`text-${i}`} className="text-slate-300 whitespace-pre">
          {part}
        </span>,
      ];

      if (i < parts.length - 1) {
        const idx = blankIndex;
        blankIndex++;

        const currentAnswer = answers[idx];
        const isDragOver = dragOverIndex === idx;
        const isBlankVerified = showResults && verified[idx];
        const isBlankIncorrect = showResults && !verified[idx] && currentAnswer;

        elements.push(
          <span
            key={`blank-container-${idx}`}
            id={`code-blank-zone-${idx}`}
            onDragOver={(e) => {
              e.preventDefault();
              e.dataTransfer.dropEffect = "copy";
              setDragOverIndex(idx);
            }}
            onDragLeave={() => {
              setDragOverIndex(null);
            }}
            onDrop={(e) => {
              e.preventDefault();
              const droppedValue =
                e.dataTransfer.getData("text/plain") || draggedOption;
              if (droppedValue) {
                handleSetAnswer(idx, droppedValue);
              }
              setDragOverIndex(null);
              setDraggedOption(null);
            }}
            onClick={() => {
              if (selectedOption) {
                handleSetAnswer(idx, selectedOption);
              }
            }}
            className={`code-blank group inline-flex items-center gap-1.5 cursor-pointer select-none transition-all my-0.5 ${
              isDragOver ? "code-blank-drop-hover ring-2 ring-purple-400" : ""
            } ${
              showResults
                ? isBlankVerified
                  ? "code-blank-correct"
                  : isBlankIncorrect
                    ? "code-blank-incorrect"
                    : ""
                : currentAnswer
                  ? "border-purple-400/60 bg-purple-500/25 text-purple-200"
                  : selectedOption
                    ? "border-cyan-400/50 bg-cyan-500/10 text-cyan-300 ring-1 ring-cyan-400/30"
                    : ""
            }`}
            style={{
              minWidth: `${Math.max(
                codeChallenge.blanks[idx].answer.length * 10 + 50,
                140
              )}px`,
            }}
            title={codeChallenge.blanks[idx].hint}
          >
            {currentAnswer ? (
              <>
                <span className="font-mono font-bold text-sm tracking-wide">
                  {currentAnswer}
                </span>
                <button
                  type="button"
                  onClick={(e) => handleClearBlank(idx, e)}
                  className="w-4 h-4 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white flex items-center justify-center transition-all ml-1 shrink-0"
                  title="Remove this token"
                >
                  <X className="w-2.5 h-2.5" />
                </button>
              </>
            ) : (
              <span className="text-slate-500/80 text-xs italic font-sans flex items-center gap-1">
                <span>Blank {idx + 1}</span>
                <span className="text-[10px] text-purple-400/70">
                  (Drop here)
                </span>
              </span>
            )}
          </span>
        );
      }

      return elements;
    });
  };

  const allCorrect = showResults && verified.every(Boolean);

  return (
    <div className="space-y-5">
      {/* Header & Instructions */}
      <div>
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <Layers className="w-4 h-4 text-purple-400" />
            Interactive Code Sandbox
          </h3>
          <span className="text-xs text-purple-400 font-medium bg-purple-500/10 border border-purple-500/20 px-2.5 py-1 rounded-full">
            {answers.filter(Boolean).length} / {codeChallenge.blanks.length} Filled
          </span>
        </div>
        <p className="text-sm text-slate-400 mt-1">
          Drag options from the tray below into the code blanks, or click an
          option to place it.
        </p>
      </div>

      {/* ─── Available Options Tray ─── */}
      <div className="glass-card-elevated p-4 rounded-xl border border-white/10 space-y-2.5">
        <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
          <span className="flex items-center gap-1.5 text-purple-300">
            <GripHorizontal className="w-3.5 h-3.5" />
            Drag or Tap Tokens:
          </span>
          <span className="text-slate-500 text-[11px]">
            Drag to blank or click to auto-fill
          </span>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {availableOptions.map((option, idx) => {
            const isUsed = answers.includes(option);
            const isSelected = selectedOption === option;

            return (
              <div
                key={`option-${option}-${idx}`}
                draggable={true}
                onDragStart={(e) => {
                  e.dataTransfer.setData("text/plain", option);
                  setDraggedOption(option);
                }}
                onDragEnd={() => {
                  setDraggedOption(null);
                }}
                onClick={() => handleOptionClick(option)}
                className={`code-token ${
                  isUsed ? "code-token-placed" : ""
                } ${isSelected ? "code-token-selected" : ""}`}
                title={`Drag '${option}' to a blank in the code`}
              >
                <GripHorizontal className="w-3.5 h-3.5 opacity-60 shrink-0" />
                <span>{option}</span>
                {isUsed && (
                  <span className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded text-slate-400">
                    used
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ─── Code Block Editor ─── */}
      <div className="glass-card p-5 overflow-x-auto rounded-xl border border-white/10 bg-slate-950/60 shadow-inner">
        <pre className="code-editor whitespace-pre-wrap leading-relaxed">
          {renderCode()}
        </pre>
      </div>

      {/* ─── Action Controls ─── */}
      <div className="flex items-center justify-between gap-3 pt-1">
        <div className="flex items-center gap-3">
          <button
            type="button"
            id="verify-code"
            onClick={handleVerify}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-medium shadow-md shadow-purple-600/20 transition-all text-sm flex items-center gap-2 cursor-pointer hover:scale-105 active:scale-95"
          >
            <Play className="w-4 h-4 fill-white" />
            Verify Code
          </button>

          <button
            type="button"
            id="reset-code"
            onClick={handleReset}
            className="px-4 py-2.5 rounded-xl bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10 hover:text-white transition-all text-sm flex items-center gap-1.5 cursor-pointer"
            title="Clear all blanks"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Clear
          </button>
        </div>

        {/* Results Banner */}
        {showResults && (
          <div className="flex items-center gap-2 text-sm animate-fade-in">
            {allCorrect ? (
              <div className="flex items-center gap-2 text-emerald-400 font-semibold bg-emerald-500/10 border border-emerald-500/30 px-3.5 py-2 rounded-xl">
                <CheckCircle className="w-4 h-4 shrink-0" />
                <span>All correct! Code verified! 🎉</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-rose-400 font-medium bg-rose-500/10 border border-rose-500/30 px-3.5 py-2 rounded-xl">
                <XCircle className="w-4 h-4 shrink-0" />
                <span>
                  {verified.filter(Boolean).length}/{verified.length} correct — check hints!
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ─── Success Celebration Card ─── */}
      {allCorrect && (
        <div className="glass-card-elevated p-5 text-center animate-slide-up bg-emerald-500/[0.08] border border-emerald-500/30">
          <Sparkles className="w-8 h-8 mx-auto text-emerald-400 mb-2 animate-bounce" />
          <h4 className="text-base font-bold text-white mb-1">
            Challenge Mastered! 🚀
          </h4>
          <p className="text-xs text-slate-300">
            You successfully completed the JavaScript speech pipeline implementation for{" "}
            <span className="text-white font-medium">{mode.name}</span>.
          </p>
        </div>
      )}

      {/* ─── Hints Section ─── */}
      <div className="space-y-2 mt-4 pt-3 border-t border-white/5">
        <div className="flex items-center gap-1.5 text-xs text-slate-500 uppercase tracking-wider font-semibold">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Blank Hints</span>
        </div>
        <div className="grid grid-cols-1 gap-2">
          {codeChallenge.blanks.map((blank, i) => {
            const isFilled = Boolean(answers[i]);
            const isCorrect = showResults && verified[i];
            const isWrong = showResults && !verified[i] && isFilled;

            return (
              <div
                key={i}
                className={`flex items-start gap-2.5 p-2.5 rounded-lg border text-xs transition-all ${
                  showResults
                    ? isCorrect
                      ? "border-emerald-500/30 bg-emerald-500/5 text-emerald-300"
                      : isWrong
                        ? "border-rose-500/30 bg-rose-500/5 text-rose-300"
                        : "border-white/5 bg-white/[0.02] text-slate-400"
                    : "border-white/5 bg-white/[0.02] text-slate-400"
                }`}
              >
                <span
                  className={`shrink-0 w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-bold ${
                    showResults && verified[i]
                      ? "bg-emerald-500/20 text-emerald-400"
                      : showResults && isWrong
                        ? "bg-rose-500/20 text-rose-400"
                        : isFilled
                          ? "bg-purple-500/20 text-purple-300"
                          : "bg-white/5 text-slate-500"
                  }`}
                >
                  {i + 1}
                </span>
                <div className="flex-1">
                  <span>{blank.hint}</span>
                  {showResults && isWrong && (
                    <span className="block mt-0.5 text-[11px] text-rose-400">
                      Expected: <code className="font-mono">{blank.answer}</code>
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
