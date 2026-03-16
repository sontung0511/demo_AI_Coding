"use client";

import { useState } from "react";
import { FileCode2, ChevronDown, ChevronRight, Info, Lightbulb, Terminal } from "lucide-react";
import type { ImportantFile } from "@/types/analysis";
import { cn } from "@/lib/utils";

interface ImportantFilesSectionProps {
  files: ImportantFile[];
}

export function ImportantFilesSection({ files }: ImportantFilesSectionProps) {
  const [expandedFile, setExpandedFile] = useState<number | null>(0); // open first by default

  if (!files || files.length === 0) return null;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <FileCode2 className="w-5 h-5 text-amber-400" />
        <h3 className="text-xl font-bold text-white">Important Files</h3>
        <span className="text-xs text-slate-500 bg-slate-700 px-2 py-0.5 rounded-full">
          {files.length} files
        </span>
      </div>

      <div className="space-y-2">
        {files.map((file, idx) => (
          <div
            key={idx}
            className={cn(
              "rounded-xl border overflow-hidden transition-all duration-200",
              expandedFile === idx
                ? "border-amber-500/40 bg-slate-800/70"
                : "border-slate-700 bg-slate-800/40 hover:border-slate-600"
            )}
          >
            {/* File header */}
            <button
              onClick={() => setExpandedFile(expandedFile === idx ? null : idx)}
              className="w-full flex items-center justify-between p-4 text-left"
            >
              <div className="flex items-center gap-3 min-w-0">
                <FileCode2 className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <code className="text-sm font-mono text-amber-300 truncate">{file.path}</code>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0 ml-3">
                <span className="hidden sm:block text-xs text-slate-500 max-w-xs truncate text-right">
                  {file.reason}
                </span>
                {expandedFile === idx ? (
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                )}
              </div>
            </button>

            {/* File details */}
            {expandedFile === idx && (
              <div className="px-4 pb-5 space-y-4 border-t border-slate-700/50">
                {/* Reason tag */}
                <div className="pt-3">
                  <span className="inline-block text-xs text-amber-300 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full">
                    {file.reason}
                  </span>
                </div>

                {/* What it does */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Info className="w-4 h-4 text-sky-400 flex-shrink-0" />
                    <h4 className="text-xs font-semibold text-sky-400 uppercase tracking-wider">
                      What it does
                    </h4>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed pl-6">{file.what_it_does}</p>
                </div>

                {/* Why it matters */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Lightbulb className="w-4 h-4 text-yellow-400 flex-shrink-0" />
                    <h4 className="text-xs font-semibold text-yellow-400 uppercase tracking-wider">
                      Why it matters
                    </h4>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed pl-6">{file.why_it_matters}</p>
                </div>

                {/* Example usage */}
                {file.example_usage && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Terminal className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <h4 className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                        Example usage
                      </h4>
                    </div>
                    <div className="pl-6">
                      <div className="bg-slate-900 rounded-lg border border-slate-700 overflow-hidden">
                        <div className="flex items-center gap-2 px-4 py-2 bg-slate-800/60 border-b border-slate-700">
                          <div className="w-2 h-2 rounded-full bg-emerald-500" />
                          <span className="text-xs text-slate-500 font-mono">usage example</span>
                        </div>
                        <pre className="p-4 text-sm text-emerald-300 font-mono whitespace-pre-wrap overflow-x-auto">
                          {file.example_usage}
                        </pre>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
