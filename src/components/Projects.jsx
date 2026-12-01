"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";

export default function Projects() {
  const { projectsSection, projects } = portfolioData;
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projects;
    return projects.filter(
      (project) =>
        project.category === activeFilter ||
        project.secondaryCategories?.includes(activeFilter)
    );
  }, [activeFilter, projects]);

  return (
    <section
      id="projects"
      className="relative border-t border-white/[0.06] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <p className="text-xs font-semibold tracking-[0.22em] text-violet-400 uppercase">
              {projectsSection.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-stone-50 sm:text-4xl">
              {projectsSection.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-400">
              {projectsSection.subheading}
            </p>
          </motion.div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {projectsSection.filters.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter)}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer",
                    isSelected
                      ? "border-violet-400/60 bg-violet-500/15 text-stone-50"
                      : "border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/20 hover:text-stone-200"
                  )}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Stack */}
        <div className="mt-12 space-y-8">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={index}
                onSelect={setSelectedProject}
              />
            ))
          ) : (
            <div className="rounded-2xl border border-white/[0.08] bg-[#111115] p-12 text-center">
              <p className="font-display text-lg font-medium text-stone-200">
                No projects in &ldquo;{activeFilter}&rdquo; yet.
              </p>
              <p className="mt-2 text-sm text-zinc-400">
                Select another category or add a project to{" "}
                <code className="text-violet-300">src/data/portfolio.js</code>.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Slide-over Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
