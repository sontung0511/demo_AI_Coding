"use client";

import { Layers3 } from "lucide-react";

interface StackSectionProps {
  stack: string[];
}

const TECH_COLORS: Record<string, string> = {
  go: "bg-sky-500/20 text-sky-300 border-sky-500/30",
  golang: "bg-sky-500/20 text-sky-300 border-sky-500/30",
  typescript: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  javascript: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
  python: "bg-green-500/20 text-green-300 border-green-500/30",
  rust: "bg-orange-500/20 text-orange-300 border-orange-500/30",
  react: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
  nextjs: "bg-slate-400/20 text-slate-200 border-slate-400/30",
  "next.js": "bg-slate-400/20 text-slate-200 border-slate-400/30",
  postgresql: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30",
  postgres: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30",
  docker: "bg-blue-600/20 text-blue-300 border-blue-600/30",
  redis: "bg-red-500/20 text-red-300 border-red-500/30",
  gin: "bg-teal-500/20 text-teal-300 border-teal-500/30",
  tailwind: "bg-cyan-600/20 text-cyan-300 border-cyan-600/30",
  tailwindcss: "bg-cyan-600/20 text-cyan-300 border-cyan-600/30",
  graphql: "bg-pink-500/20 text-pink-300 border-pink-500/30",
  mongodb: "bg-green-600/20 text-green-300 border-green-600/30",
  mysql: "bg-orange-600/20 text-orange-300 border-orange-600/30",
  kubernetes: "bg-blue-400/20 text-blue-300 border-blue-400/30",
  aws: "bg-amber-500/20 text-amber-300 border-amber-500/30",
};

function getBadgeClass(tech: string): string {
  const key = tech.toLowerCase().replace(/[^a-z.]/g, "");
  return (
    TECH_COLORS[key] ||
    "bg-slate-600/20 text-slate-300 border-slate-600/30"
  );
}

export function StackSection({ stack }: StackSectionProps) {
  if (!stack || stack.length === 0) return null;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Layers3 className="w-5 h-5 text-emerald-400" />
        <h3 className="text-xl font-bold text-white">Tech Stack</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {stack.map((tech, idx) => (
          <span
            key={idx}
            className={`inline-flex items-center px-3 py-1.5 rounded-lg text-sm font-medium border ${getBadgeClass(tech)}`}
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}
