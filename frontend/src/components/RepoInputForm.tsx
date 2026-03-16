"use client";

import { useState } from "react";
import { Search, Github, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface RepoInputFormProps {
  onSubmit: (repoUrl: string) => void;
  isLoading: boolean;
}

export function RepoInputForm({ onSubmit, isLoading }: RepoInputFormProps) {
  const [url, setUrl] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = url.trim();
    if (!trimmed) return;
    onSubmit(trimmed);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-3xl mx-auto">
      <div className="flex flex-col gap-3">
        <div className="relative flex items-center">
          <Github className="absolute left-4 text-slate-400 w-5 h-5 pointer-events-none" />
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://github.com/owner/repository"
            disabled={isLoading}
            className={cn(
              "w-full pl-12 pr-4 py-4 text-base rounded-xl border bg-white/10 backdrop-blur",
              "border-slate-600 text-white placeholder-slate-400",
              "focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent",
              "disabled:opacity-60 disabled:cursor-not-allowed",
              "transition-all duration-200"
            )}
          />
        </div>
        <button
          type="submit"
          disabled={isLoading || !url.trim()}
          className={cn(
            "flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-semibold text-base",
            "bg-sky-500 hover:bg-sky-400 text-white transition-all duration-200",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            "shadow-lg shadow-sky-500/20 hover:shadow-sky-500/40"
          )}
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Analyzing Repository...
            </>
          ) : (
            <>
              <Search className="w-5 h-5" />
              Explain This Repo
            </>
          )}
        </button>
      </div>
    </form>
  );
}
