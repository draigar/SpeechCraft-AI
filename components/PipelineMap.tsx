"use client";

interface PipelineMapProps {
  steps: string[];
  activeNode: number;
  color: string;
}

export default function PipelineMap({ steps, activeNode, color }: PipelineMapProps) {
  return (
    <div className="space-y-2">
      <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
        Processing Pipeline
      </h3>
      <div className="relative">
        {steps.map((step, i) => {
          const isActive = i === activeNode;
          const isCompleted = i < activeNode;

          return (
            <div key={i} className="flex items-start gap-4 relative">
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div
                  className="absolute left-5 top-10 w-0.5 h-12 transition-colors duration-500"
                  style={{
                    background: isCompleted || isActive
                      ? color
                      : "rgba(255,255,255,0.06)",
                  }}
                />
              )}

              {/* Node circle */}
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-sm font-bold transition-all duration-500 ${
                  isActive ? "node-active scale-110" : ""
                }`}
                style={{
                  background: isActive
                    ? `${color}30`
                    : isCompleted
                      ? `${color}20`
                      : "rgba(255,255,255,0.04)",
                  color: isActive || isCompleted ? color : "rgb(100,116,139)",
                  borderWidth: "2px",
                  borderStyle: "solid",
                  borderColor: isActive
                    ? color
                    : isCompleted
                      ? `${color}60`
                      : "rgba(255,255,255,0.08)",
                }}
              >
                {i + 1}
              </div>

              {/* Step label */}
              <div className={`py-2 pb-14 transition-all duration-500`}>
                <p
                  className={`text-sm font-medium transition-colors duration-500 ${
                    isActive
                      ? "text-white"
                      : isCompleted
                        ? "text-slate-300"
                        : "text-slate-500"
                  }`}
                >
                  {step}
                </p>
                {isActive && (
                  <p className="text-xs mt-1 animate-fade-in" style={{ color }}>
                    Currently processing...
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
