"use client";

import { Camera, ChefHat, Cpu, Database, Sun } from "lucide-react";

const DOMAIN_CONFIG = {
  "3d-print-failure-detection": {
    Icon: Camera,
    badge: "CV / Defect Monitor",
    accent: "from-violet-500/20 via-purple-500/10 to-transparent",
    borderAccent: "border-violet-400/25",
    iconColor: "text-violet-300",
    nodes: ["Frame Capture", "Feature Extract", "Anomaly Alert"],
  },
  "recipe-organizer-meal-planner": {
    Icon: ChefHat,
    badge: "Full-Stack Planner",
    accent: "from-cyan-500/20 via-sky-500/10 to-transparent",
    borderAccent: "border-cyan-400/25",
    iconColor: "text-cyan-300",
    nodes: ["Recipe Library", "Weekly Grid", "Grocery List"],
  },
  "enterprise-ai-knowledge-assistant": {
    Icon: Database,
    badge: "RAG Pipeline",
    accent: "from-violet-500/20 via-indigo-500/10 to-transparent",
    borderAccent: "border-violet-400/25",
    iconColor: "text-violet-300",
    nodes: ["Doc Indexing", "Vector Search", "Grounded LLM"],
  },
  "smart-solar-panel-cleaning-robot": {
    Icon: Sun,
    badge: "IoT / Robotics",
    accent: "from-cyan-500/20 via-teal-500/10 to-transparent",
    borderAccent: "border-cyan-400/25",
    iconColor: "text-cyan-300",
    nodes: ["Edge Sensors", "Motor Control", "Auto Cycle"],
  },
};

export default function ProjectPreviewFallback({ project }) {
  const cfg = DOMAIN_CONFIG[project.slug] || {
    Icon: Cpu,
    badge: project.domainLabel || project.category,
    accent: "from-violet-500/20 via-zinc-800/20 to-transparent",
    borderAccent: "border-white/15",
    iconColor: "text-violet-300",
    nodes: ["Input", "Processing", "Output"],
  };

  const { Icon } = cfg;

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0e0e12] p-5 sm:p-6">
      {/* Subtle radial wash */}
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${cfg.accent}`}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-grid-editorial opacity-45"
        aria-hidden="true"
      />

      {/* Top wireframe bar */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>
        <span
          className={`rounded-full border ${cfg.borderAccent} bg-black/40 px-2.5 py-1 font-mono text-[10px] font-medium text-zinc-300`}
        >
          {cfg.badge}
        </span>
      </div>

      {/* Center visual schematic */}
      <div className="relative z-10 my-auto flex flex-col items-center py-4">
        <div
          className={`flex h-14 w-14 items-center justify-center rounded-2xl border ${cfg.borderAccent} bg-black/50 shadow-lg`}
        >
          <Icon className={`h-7 w-7 ${cfg.iconColor}`} aria-hidden="true" />
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          {cfg.nodes.map((node, i) => (
            <div key={node} className="flex items-center gap-2">
              <span className="rounded-lg border border-white/10 bg-black/50 px-2.5 py-1 font-mono text-[11px] text-zinc-300">
                {node}
              </span>
              {i < cfg.nodes.length - 1 && (
                <span className="text-xs text-zinc-600" aria-hidden="true">
                  →
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom editable caption */}
      <div className="relative z-10 flex items-center justify-between border-t border-white/[0.08] pt-3 text-[11px] text-zinc-500">
        <span>Preview placeholder</span>
        <span className="font-mono text-zinc-400">Add screenshot in portfolio.js</span>
      </div>
    </div>
  );
}
