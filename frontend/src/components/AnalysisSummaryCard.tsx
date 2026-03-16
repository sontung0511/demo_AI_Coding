"use client";

import { BookOpen, Target, Layers } from "lucide-react";
import type { AnalyzeResponse } from "@/types/analysis";

interface AnalysisSummaryCardProps {
  data: AnalyzeResponse;
}

export function AnalysisSummaryCard({ data }: AnalysisSummaryCardProps) {
  return (
    <div className="space-y-4">
      {/* Project Header */}
      <div className="flex items-start gap-3 pb-4 border-b border-slate-700">
        <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-sky-500/20 flex items-center justify-center">
          <Layers className="w-5 h-5 text-sky-400" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">{data.project_name}</h2>
          <p className="text-slate-400 text-sm mt-1">Open Source Repository Analysis</p>
        </div>
      </div>

      {/* Summary */}
      <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
        <div className="flex items-center gap-2 mb-3">
          <BookOpen className="w-4 h-4 text-sky-400" />
          <h3 className="text-sm font-semibold text-sky-400 uppercase tracking-wider">
            Summary
          </h3>
        </div>
        <p className="text-slate-200 text-base leading-relaxed">{data.summary}</p>
      </div>

      {/* Purpose */}
      {data.purpose && (
        <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
          <div className="flex items-center gap-2 mb-3">
            <Target className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-semibold text-emerald-400 uppercase tracking-wider">
              Purpose
            </h3>
          </div>
          <p className="text-slate-200 text-base leading-relaxed">{data.purpose}</p>
        </div>
      )}
    </div>
  );
}
