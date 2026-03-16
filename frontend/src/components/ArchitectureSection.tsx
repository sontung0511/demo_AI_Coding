"use client";

import { useEffect, useRef, useState } from "react";
import { Network, ChevronDown, ChevronRight } from "lucide-react";
import type { Architecture } from "@/types/analysis";

interface ArchitectureSectionProps {
  architecture: Architecture;
}

export function ArchitectureSection({ architecture }: ArchitectureSectionProps) {
  const mermaidRef = useRef<HTMLDivElement>(null);
  const [expandedComponent, setExpandedComponent] = useState<number | null>(null);
  const [diagramError, setDiagramError] = useState(false);

  useEffect(() => {
    if (!architecture.mermaid || !mermaidRef.current) return;

    const renderDiagram = async () => {
      try {
        const mermaid = (await import("mermaid")).default;
        mermaid.initialize({
          startOnLoad: false,
          theme: "dark",
          themeVariables: {
            background: "#0f172a",
            primaryColor: "#0ea5e9",
            primaryTextColor: "#e2e8f0",
            primaryBorderColor: "#334155",
            lineColor: "#64748b",
            secondaryColor: "#1e293b",
            tertiaryColor: "#0f172a",
            edgeLabelBackground: "#1e293b",
            clusterBkg: "#1e293b",
            titleColor: "#e2e8f0",
            nodeTextColor: "#e2e8f0",
            noteBkgColor: "#1e293b",
            noteTextColor: "#94a3b8",
          },
          fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
          securityLevel: "loose",
        });

        const id = `mermaid-${Date.now()}`;
        const { svg } = await mermaid.render(id, architecture.mermaid);
        if (mermaidRef.current) {
          mermaidRef.current.innerHTML = svg;
        }
      } catch {
        setDiagramError(true);
      }
    };

    renderDiagram();
  }, [architecture.mermaid]);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Network className="w-5 h-5 text-violet-400" />
        <h3 className="text-xl font-bold text-white">Architecture</h3>
      </div>

      {/* Overview */}
      <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
        <p className="text-slate-200 text-base leading-relaxed">{architecture.overview}</p>
      </div>

      {/* Mermaid Diagram */}
      {architecture.mermaid && (
        <div className="bg-slate-900 rounded-xl border border-slate-700 overflow-hidden">
          <div className="px-5 py-3 border-b border-slate-700 bg-slate-800/60 flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="ml-3 text-xs text-slate-500 font-mono">architecture-diagram</span>
          </div>
          {diagramError ? (
            <div className="p-5">
              <pre className="text-sm text-slate-400 font-mono whitespace-pre-wrap overflow-x-auto">
                {architecture.mermaid}
              </pre>
            </div>
          ) : (
            <div
              ref={mermaidRef}
              className="p-6 overflow-x-auto flex justify-center [&>svg]:max-w-full [&>svg]:h-auto"
            />
          )}
        </div>
      )}

      {/* Components */}
      {architecture.components && architecture.components.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">
            System Components
          </h4>
          {architecture.components.map((comp, idx) => (
            <div
              key={idx}
              className="bg-slate-800/50 rounded-xl border border-slate-700 overflow-hidden"
            >
              <button
                onClick={() => setExpandedComponent(expandedComponent === idx ? null : idx)}
                className="w-full flex items-center justify-between p-4 text-left hover:bg-slate-700/30 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-violet-400 flex-shrink-0" />
                  <div>
                    <span className="font-semibold text-white">{comp.name}</span>
                    {comp.path && (
                      <span className="ml-3 text-xs text-slate-500 font-mono bg-slate-700/50 px-2 py-0.5 rounded">
                        {comp.path}
                      </span>
                    )}
                  </div>
                </div>
                {expandedComponent === idx ? (
                  <ChevronDown className="w-4 h-4 text-slate-400 flex-shrink-0" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-slate-400 flex-shrink-0" />
                )}
              </button>

              {expandedComponent === idx && (
                <div className="px-4 pb-4 space-y-3 border-t border-slate-700/50 pt-3">
                  <p className="text-slate-300 text-sm">{comp.description}</p>
                  {comp.responsibilities && comp.responsibilities.length > 0 && (
                    <ul className="space-y-1">
                      {comp.responsibilities.map((r, rIdx) => (
                        <li key={rIdx} className="flex items-start gap-2 text-sm text-slate-400">
                          <span className="text-violet-400 mt-0.5 flex-shrink-0">→</span>
                          {r}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
