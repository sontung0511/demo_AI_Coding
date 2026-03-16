"use client";

import { Loader2, GitBranch, Cpu, FileSearch, Sparkles } from "lucide-react";

const steps = [
  { icon: GitBranch, label: "Cloning repository...", delay: "0s" },
  { icon: FileSearch, label: "Analyzing structure & signal files...", delay: "0.5s" },
  { icon: Cpu, label: "Building context for AI model...", delay: "1s" },
  { icon: Sparkles, label: "Generating explanation with OpenAI...", delay: "1.5s" },
];

export function LoadingState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 space-y-8">
      <div className="relative">
        <div className="w-20 h-20 rounded-full border-2 border-sky-500/20 flex items-center justify-center">
          <Loader2 className="w-10 h-10 text-sky-500 animate-spin" />
        </div>
        <div className="absolute inset-0 rounded-full border-2 border-sky-500/40 animate-ping" />
      </div>

      <div className="text-center space-y-2">
        <h3 className="text-xl font-bold text-white">Analyzing Repository</h3>
        <p className="text-slate-400 text-sm">
          This may take 15–30 seconds depending on repository size.
        </p>
      </div>

      <div className="space-y-3 w-full max-w-sm">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          return (
            <div
              key={idx}
              className="flex items-center gap-3 text-slate-500 animate-pulse"
              style={{ animationDelay: step.delay }}
            >
              <Icon className="w-4 h-4 flex-shrink-0 text-sky-500/60" />
              <span className="text-sm">{step.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
