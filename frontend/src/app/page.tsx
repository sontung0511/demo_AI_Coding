"use client";

import { useState } from "react";
import { Github, Sparkles, AlertCircle, ExternalLink } from "lucide-react";

import { RepoInputForm } from "@/components/RepoInputForm";
import { AnalysisSummaryCard } from "@/components/AnalysisSummaryCard";
import { ArchitectureSection } from "@/components/ArchitectureSection";
import { ImportantFilesSection } from "@/components/ImportantFilesSection";
import { StackSection } from "@/components/StackSection";
import { RunInstructionsSection } from "@/components/RunInstructionsSection";
import { LoadingState } from "@/components/LoadingState";

import { analyzeRepo } from "@/lib/api";
import type { AnalyzeResponse, AnalysisStatus } from "@/types/analysis";

const DEMO_REPOS = [
  "https://github.com/gin-gonic/gin",
  "https://github.com/vercel/next.js",
  "https://github.com/golang/go",
  "https://github.com/facebook/react",
];

export default function HomePage() {
  const [status, setStatus] = useState<AnalysisStatus>("idle");
  const [result, setResult] = useState<AnalyzeResponse | null>(null);
  const [error, setError] = useState<string>("");
  const [analyzedUrl, setAnalyzedUrl] = useState("");

  const handleAnalyze = async (repoUrl: string) => {
    setStatus("loading");
    setError("");
    setResult(null);
    setAnalyzedUrl(repoUrl);

    try {
      const data = await analyzeRepo({ repo_url: repoUrl });
      setResult(data);
      setStatus("success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred");
      setStatus("error");
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0f1e]">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-sky-500/20 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-sky-400" />
            </div>
            <div>
              <h1 className="text-base font-bold text-white leading-none">AI Repo Explainer</h1>
              <p className="text-xs text-slate-500 mt-0.5">Powered by OpenAI</p>
            </div>
          </div>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm"
          >
            <Github className="w-4 h-4" />
            <span className="hidden sm:block">GitHub</span>
          </a>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        {/* Hero */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-xs text-sky-400 bg-sky-500/10 border border-sky-500/20 px-3 py-1.5 rounded-full mb-6">
            <Sparkles className="w-3 h-3" />
            GPT-4o powered repository analysis
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4 leading-tight">
            Understand any{" "}
            <span className="bg-gradient-to-r from-sky-400 to-violet-400 bg-clip-text text-transparent">
              open source repo
            </span>
            <br />
            in seconds
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-8">
            Paste a GitHub URL. Get instant AI-powered explanation of architecture,
            important files, tech stack, and how to run it.
          </p>

          <RepoInputForm onSubmit={handleAnalyze} isLoading={status === "loading"} />

          {/* Demo repos */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            <span className="text-slate-500 text-xs">Try:</span>
            {DEMO_REPOS.map((url) => {
              const name = url.split("/").slice(-2).join("/");
              return (
                <button
                  key={url}
                  onClick={() => handleAnalyze(url)}
                  disabled={status === "loading"}
                  className="text-xs text-sky-400 hover:text-sky-300 bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/20 px-3 py-1 rounded-full transition-all disabled:opacity-40"
                >
                  {name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Loading */}
        {status === "loading" && <LoadingState />}

        {/* Error */}
        {status === "error" && error && (
          <div className="max-w-2xl mx-auto">
            <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-5 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-semibold text-red-400 mb-1">Analysis failed</h3>
                <p className="text-sm text-slate-400">{error}</p>
                <p className="text-xs text-slate-500 mt-2">
                  Make sure the backend is running and your OPENAI_API_KEY is configured.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Result */}
        {status === "success" && result && (
          <div className="space-y-8">
            {/* Source URL */}
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Github className="w-4 h-4" />
              <a
                href={analyzedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-sky-400 transition-colors flex items-center gap-1"
              >
                {analyzedUrl}
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Divider */}
            <div className="border-b border-slate-800" />

            {/* Summary + Purpose */}
            <AnalysisSummaryCard data={result} />

            {/* Stack */}
            {result.stack && result.stack.length > 0 && (
              <>
                <div className="border-b border-slate-800" />
                <StackSection stack={result.stack} />
              </>
            )}

            {/* Architecture */}
            {result.architecture && (
              <>
                <div className="border-b border-slate-800" />
                <ArchitectureSection architecture={result.architecture} />
              </>
            )}

            {/* Important Files */}
            {result.important_files && result.important_files.length > 0 && (
              <>
                <div className="border-b border-slate-800" />
                <ImportantFilesSection files={result.important_files} />
              </>
            )}

            {/* Run Instructions */}
            {result.run_instructions && result.run_instructions.length > 0 && (
              <>
                <div className="border-b border-slate-800" />
                <RunInstructionsSection
                  instructions={result.run_instructions}
                  risks={result.risks_or_unknowns}
                />
              </>
            )}

            {/* Analyze another */}
            <div className="pt-6 text-center">
              <button
                onClick={() => {
                  setStatus("idle");
                  setResult(null);
                }}
                className="text-sm text-sky-400 hover:text-sky-300 underline underline-offset-4"
              >
                ← Analyze another repository
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-20 border-t border-slate-800 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center text-slate-600 text-xs">
          AI Repo Explainer · Built with Next.js + Go + OpenAI
        </div>
      </footer>
    </div>
  );
}
