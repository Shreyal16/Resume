"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Layers, X } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { isValidUrl } from "@/lib/utils";
import ProjectPreviewFallback from "./ProjectPreviewFallback";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  const hasImage = project && isValidUrl(project.image);
  const hasLiveUrl = project && isValidUrl(project.liveUrl);
  const hasGithubUrl = project && isValidUrl(project.githubUrl);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-white/10 bg-[#0d0d11] shadow-2xl"
          >
            {/* Sticky Modal Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/[0.08] bg-[#0d0d11]/90 px-6 py-4 backdrop-blur-md">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-violet-400 uppercase">
                  {project.domainLabel || project.category}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-0.5 font-display text-lg font-semibold text-stone-50"
                >
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-300 transition hover:border-white/25 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="space-y-7 p-6 sm:p-8">
              {/* Preview Container */}
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-[#09090b]">
                {hasImage ? (
                  <Image
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 640px"
                  />
                ) : (
                  <ProjectPreviewFallback project={project} />
                )}
              </div>

              {/* Overview */}
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-zinc-300">
                    Status: {project.status}
                  </span>
                  {project.subtitle && (
                    <span className="text-xs text-zinc-500">
                      {project.subtitle}
                    </span>
                  )}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {project.description}
                </p>
              </div>

              {/* Key Features */}
              {project.features?.length > 0 && (
                <div>
                  <h4 className="font-display text-sm font-semibold tracking-wide text-stone-100 uppercase">
                    Key Features
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {project.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Architecture Notes */}
              {project.architectureNotes && (
                <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-violet-300 uppercase">
                    <Layers className="h-4 w-4" aria-hidden="true" />
                    <span>Architecture & Design Notes</span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {project.architectureNotes}
                  </p>
                </div>
              )}

              {/* Tech Stack */}
              <div>
                <h4 className="font-display text-sm font-semibold tracking-wide text-stone-100 uppercase">
                  Technologies
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* External Links */}
              <div className="flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-6">
                {hasLiveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-violet-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-violet-500"
                  >
                    <span>Visit Live Demo</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}

                {hasGithubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-stone-100 transition hover:border-white/30"
                  >
                    <FaGithub className="h-4 w-4" aria-hidden="true" />
                    <span>Source Code</span>
                  </a>
                )}

                {!hasLiveUrl && !hasGithubUrl && (
                  <p className="text-xs text-zinc-500">
                    Live demo and repository links can be added anytime in{" "}
                    <code className="text-violet-300">src/data/portfolio.js</code>.
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
