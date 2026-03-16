"use client";

import { Terminal, CheckCircle } from "lucide-react";

interface RunInstructionsSectionProps {
  instructions: string[];
  risks?: string[];
}

export function RunInstructionsSection({ instructions, risks }: RunInstructionsSectionProps) {
  if (!instructions || instructions.length === 0) return null;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Terminal className="w-5 h-5 text-emerald-400" />
        <h3 className="text-xl font-bold text-white">How to Run</h3>
      </div>

      <div className="bg-slate-900 rounded-xl border border-slate-700 overflow-hidden">
        <div className="px-5 py-3 bg-slate-800/60 border-b border-slate-700 flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <span className="ml-3 text-xs text-slate-500 font-mono">terminal</span>
        </div>
        <div className="p-5 space-y-3">
          {instructions.map((step, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center mt-0.5">
                <span className="text-xs font-bold text-emerald-400">{idx + 1}</span>
              </div>
              <p className="text-sm text-slate-300 font-mono leading-relaxed pt-0.5">{step}</p>
            </div>
          ))}
        </div>
      </div>

      {risks && risks.length > 0 && (
        <div className="bg-amber-500/5 rounded-xl border border-amber-500/20 p-5">
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle className="w-4 h-4 text-amber-400" />
            <h4 className="text-sm font-semibold text-amber-400 uppercase tracking-wider">
              Risks &amp; Unknowns
            </h4>
          </div>
          <ul className="space-y-2">
            {risks.map((risk, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-slate-400">
                <span className="text-amber-400 flex-shrink-0 mt-0.5">⚠</span>
                {risk}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
