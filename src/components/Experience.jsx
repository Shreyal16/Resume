"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function Experience() {
  const { timeline } = portfolioData;
  const hasExperience = timeline.experience && timeline.experience.length > 0;

  return (
    <section
      id="experience"
      className="relative border-t border-white/[0.06] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold tracking-[0.22em] text-violet-400 uppercase">
            {timeline.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-stone-50 sm:text-4xl">
            {timeline.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-400">
            {timeline.subheading}
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Education Timeline */}
          <div className={hasExperience ? "lg:col-span-6" : "lg:col-span-10"}>
            <div className="mb-6 flex items-center gap-2.5 text-xs font-semibold tracking-[0.18em] text-zinc-400 uppercase">
              <GraduationCap className="h-4 w-4 text-violet-400" aria-hidden="true" />
              <span>Education</span>
            </div>

            <div className="relative space-y-6 pl-6 sm:pl-8">
              {/* Neon themed vertical timeline stick */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-2 bottom-2 left-0 w-[2px] rounded-full bg-gradient-to-b from-violet-500 via-cyan-400 to-violet-500/40 shadow-[0_0_12px_rgba(139,92,246,0.85),0_0_24px_rgba(34,211,238,0.45)]"
              />
              {timeline.education.map((edu, idx) => (
                <motion.div
                  key={`${edu.degree}-${idx}`}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="relative rounded-2xl border border-white/[0.08] bg-[#111115] p-6 transition hover:border-white/15 sm:p-7"
                >
                  {/* Neon Timeline Node */}
                  <span
                    className="absolute top-7 -left-[30px] flex h-3.5 w-3.5 items-center justify-center rounded-full border border-cyan-300 bg-[#09090b] shadow-[0_0_10px_rgba(34,211,238,0.85)] sm:-left-[38px]"
                    aria-hidden="true"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                  </span>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-cyan-300">
                      {edu.period}
                    </span>
                    {edu.status && (
                      <span className="rounded-full border border-violet-400/25 bg-violet-500/10 px-2.5 py-0.5 text-[11px] font-medium text-violet-300">
                        {edu.status}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 font-display text-xl font-semibold text-stone-50">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-zinc-300">
                    {edu.institution}
                    {edu.location ? ` · ${edu.location}` : ""}
                  </p>

                  {edu.description && (
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      {edu.description}
                    </p>
                  )}

                  {edu.coursework?.length > 0 && (
                    <div className="mt-5 border-t border-white/[0.06] pt-4">
                      <p className="text-[11px] font-semibold tracking-wider text-zinc-500 uppercase">
                        Relevant Coursework
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {edu.coursework.map((course) => (
                          <span
                            key={course}
                            className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] text-zinc-300"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Experience Timeline (rendered only when entries exist) */}
          {hasExperience && (
            <div className="lg:col-span-6">
              <div className="mb-6 flex items-center gap-2.5 text-xs font-semibold tracking-[0.18em] text-zinc-400 uppercase">
                <Briefcase className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                <span>Experience & Leadership</span>
              </div>

              <div className="relative space-y-6 border-l border-white/10 pl-6 sm:pl-8">
                {timeline.experience.map((exp, idx) => (
                  <motion.div
                    key={`${exp.role}-${idx}`}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="relative rounded-2xl border border-white/[0.08] bg-[#111115] p-6 transition hover:border-white/15 sm:p-7"
                  >
                    <span
                      className="absolute top-7 -left-[31px] flex h-3.5 w-3.5 items-center justify-center rounded-full border border-cyan-400 bg-[#09090b] sm:-left-[39px]"
                      aria-hidden="true"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                    </span>

                    <span className="font-mono text-xs text-cyan-300">
                      {exp.period}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-semibold text-stone-50">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-zinc-300">
                      {exp.organization}
                    </p>
                    {exp.description && (
                      <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                        {exp.description}
                      </p>
                    )}
                    {exp.highlights?.length > 0 && (
                      <ul className="mt-3 space-y-1.5 border-l border-white/10 pl-3.5 text-xs text-zinc-400">
                        {exp.highlights.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
