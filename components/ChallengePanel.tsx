"use client";

import { useState, useCallback, useEffect } from "react";
import {
  DragDropContext,
  Droppable,
  Draggable,
  type DropResult,
} from "@hello-pangea/dnd";
import { CheckCircle, RotateCcw, Trophy, Sparkles } from "lucide-react";
import type { LearningMode } from "@/lib/constants";
import { updateChallengeProgress } from "@/lib/actions";

interface ChallengePanelProps {
  mode: LearningMode;
  userId: string | null;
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
  for (let i = 0; i < 60; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDuration = `${2 + Math.random() * 2}s`;
    piece.style.animationDelay = `${Math.random() * 0.5}s`;
    piece.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
    piece.style.width = `${6 + Math.random() * 8}px`;
    piece.style.height = `${6 + Math.random() * 8}px`;
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 4000);
  }
}

export default function ChallengePanel({ mode, userId }: ChallengePanelProps) {
  const [shuffledSteps, setShuffledSteps] = useState<string[]>([]);
  const [isCorrect, setIsCorrect] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [showResult, setShowResult] = useState(false);

  // Shuffle on mount
  useEffect(() => {
    setShuffledSteps(shuffle(mode.pipelineSteps));
  }, [mode.pipelineSteps]);

  const handleDragEnd = useCallback(
    (result: DropResult) => {
      if (!result.destination) return;
      const items = [...shuffledSteps];
      const [reordered] = items.splice(result.source.index, 1);
      items.splice(result.destination.index, 0, reordered);
      setShuffledSteps(items);
      setShowResult(false);
    },
    [shuffledSteps]
  );

  const handleCheck = useCallback(async () => {
    const correct = shuffledSteps.every(
      (step, i) => step === mode.pipelineSteps[i]
    );
    setIsCorrect(correct);
    setShowResult(true);
    setAttempts((prev) => prev + 1);

    if (correct) {
      fireConfetti();
    }

    if (userId) {
      await updateChallengeProgress({
        userId,
        modeName: mode.name,
        challengeType: "DRAG_DROP",
        status: correct ? "SUCCESS" : "IN_PROGRESS",
        attempts: attempts + 1,
      });
    }
  }, [shuffledSteps, mode, userId, attempts]);

  const handleReset = useCallback(() => {
    setShuffledSteps(shuffle(mode.pipelineSteps));
    setIsCorrect(false);
    setShowResult(false);
  }, [mode.pipelineSteps]);

  return (
    <div className="flex-1 overflow-y-auto p-4">
      <div className="space-y-6">
        {/* Challenge header */}
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-600/20 flex items-center justify-center shrink-0">
            <Trophy className="w-5 h-5 text-purple-400" />
          </div>
          <div>
            <h3 className="font-semibold text-white">
              Pipeline Challenge: {mode.name}
            </h3>
            <p className="text-sm text-slate-400 mt-1">
              Drag and drop the pipeline steps into the correct order. Arrange
              them from first to last.
            </p>
          </div>
        </div>

        {/* Drag and drop area */}
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="pipeline">
            {(provided, snapshot) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className={`space-y-2 p-4 rounded-xl border-2 transition-all ${
                  snapshot.isDraggingOver
                    ? "drop-zone-active"
                    : isCorrect && showResult
                      ? "drop-zone-correct"
                      : "border-white/5"
                }`}
              >
                {shuffledSteps.map((step, index) => {
                  const correctPosition = mode.pipelineSteps.indexOf(step);
                  const isInRightSpot =
                    showResult && correctPosition === index;
                  const isWrongSpot =
                    showResult && correctPosition !== index;

                  return (
                    <Draggable
                      key={step}
                      draggableId={step}
                      index={index}
                    >
                      {(provided, snapshot) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          className={`glass-card p-4 flex items-center gap-3 transition-all ${
                            snapshot.isDragging
                              ? "ring-2 ring-purple-500/50 scale-105 shadow-2xl"
                              : ""
                          } ${
                            isInRightSpot
                              ? "border-emerald-500/50 bg-emerald-500/10"
                              : isWrongSpot
                                ? "border-red-500/50 bg-red-500/10"
                                : ""
                          }`}
                        >
                          <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-xs font-bold text-slate-500 shrink-0">
                            {index + 1}
                          </div>
                          <span className="text-sm font-medium text-slate-200 flex-1">
                            {step}
                          </span>
                          {showResult && (
                            <span className="text-xs shrink-0">
                              {isInRightSpot ? (
                                <CheckCircle className="w-4 h-4 text-emerald-400" />
                              ) : (
                                <span className="text-red-400">
                                  → #{correctPosition + 1}
                                </span>
                              )}
                            </span>
                          )}
                        </div>
                      )}
                    </Draggable>
                  );
                })}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>

        {/* Action buttons */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            id="check-pipeline"
            onClick={handleCheck}
            disabled={isCorrect && showResult}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-600 text-white text-sm font-medium hover:opacity-90 transition-all disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-2"
          >
            <CheckCircle className="w-4 h-4" />
            Check Order
          </button>
          <button
            type="button"
            id="reset-pipeline"
            onClick={handleReset}
            className="px-5 py-2.5 rounded-xl bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10 hover:text-white text-sm font-medium transition-all flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            Shuffle
          </button>
          <span className="text-xs text-slate-600 ml-auto">
            Attempts: {attempts}
          </span>
        </div>

        {/* Success state */}
        {isCorrect && showResult && (
          <div className="glass-card-elevated p-6 text-center animate-slide-up">
            <Sparkles className="w-10 h-10 mx-auto text-amber-400 mb-3" />
            <h4 className="text-lg font-bold text-white mb-1">
              Pipeline Mastered! 🎉
            </h4>
            <p className="text-sm text-slate-400">
              You correctly ordered the {mode.name} pipeline in {attempts}{" "}
              {attempts === 1 ? "attempt" : "attempts"}.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
