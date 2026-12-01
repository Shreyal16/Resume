"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Expand } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { cn, isValidUrl } from "@/lib/utils";
import ProjectPreviewFallback from "./ProjectPreviewFallback";

const STATUS_STYLES = {
  Completed: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
  "In Progress": "border-cyan-400/30 bg-cyan-400/10 text-cyan-300",
  Concept: "border-violet-400/30 bg-violet-400/10 text-violet-300",
};

export default function ProjectCard({ project, index, onSelect }) {
  const hasImage = isValidUrl(project.image);
  const hasLiveUrl = isValidUrl(project.liveUrl);
  const hasGithubUrl = isValidUrl(project.githubUrl);
  const isReversed = index % 2 === 1;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.24) }}
      className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111115] transition-colors duration-300 hover:border-white/15"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Visual Preview Container */}
        <div
          className={cn(
            "relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-[#0c0c10] lg:col-span-6 lg:aspect-auto lg:min-h-[340px] lg:border-b-0",
            isReversed ? "lg:order-2 lg:border-l" : "lg:border-r"
          )}
        >
          {hasImage ? (
            <Image
              src={project.image}
              alt={`${project.title} interface screenshot`}
              fill
              loading="lazy"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          ) : (
            <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]">
              <ProjectPreviewFallback project={project} />
            </div>
          )}

          {/* Quick Expand Button Overlay */}
          <button
            type="button"
            onClick={() => onSelect(project)}
            aria-label={`Inspect details for ${project.title}`}
            className="absolute right-3.5 bottom-3.5 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/70 px-3 py-1.5 text-xs font-medium text-stone-100 backdrop-blur-md transition hover:border-violet-400/60 hover:bg-violet-600/80 cursor-pointer"
          >
            <Expand className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Details</span>
          </button>
        </div>

        {/* Editorial Content Container */}
        <div
          className={cn(
            "flex flex-col justify-between p-6 sm:p-8 lg:col-span-6",
            isReversed && "lg:order-1"
          )}
        >
          <div>
            {/* Top Meta Row */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-medium tracking-wider text-violet-400 uppercase">
                {project.domainLabel || project.category}
              </span>
              <span
                className={cn(
                  "rounded-full border px-2.5 py-0.5 text-[11px] font-medium",
                  STATUS_STYLES[project.status] || STATUS_STYLES["In Progress"]
                )}
              >
                {project.status}
              </span>
            </div>

            {/* Title & Subtitle */}
            <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-stone-50">
              <button
                type="button"
                onClick={() => onSelect(project)}
                className="text-left transition hover:text-violet-300 focus-visible:outline-none cursor-pointer"
              >
                {project.title}
              </button>
            </h3>
            {project.subtitle && (
              <p className="mt-1 text-xs font-medium text-zinc-500">
                {project.subtitle}
              </p>
            )}

            {/* Description */}
            <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-[0.9375rem]">
              {project.description}
            </p>

            {/* Key Features Preview */}
            {project.features?.length > 0 && (
              <ul className="mt-4 space-y-1.5 border-l border-white/10 pl-3.5 text-xs leading-relaxed text-zinc-400">
                {project.features.slice(0, 2).map((feat) => (
                  <li key={feat}>{feat}</li>
                ))}
              </ul>
            )}
          </div>

          {/* Bottom Tech Stack & Links */}
          <div className="mt-6 pt-5 border-t border-white/[0.06]">
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onSelect(project)}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-stone-100 transition hover:border-violet-400/50 hover:bg-violet-500/15 cursor-pointer"
              >
                <span>View Details</span>
              </button>

              {hasLiveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-violet-600 px-4 py-2 text-xs font-medium text-white transition hover:bg-violet-500"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}

              {hasGithubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-xs font-medium text-zinc-200 transition hover:border-white/30 hover:text-white"
                >
                  <FaGithub className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
