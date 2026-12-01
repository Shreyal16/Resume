"use client";

import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { isValidUrl } from "@/lib/utils";

export default function Certifications() {
  const { certifications } = portfolioData;

  if (!certifications?.items?.length) return null;

  return (
    <section
      id="certifications"
      className="relative border-t border-white/[0.06] py-24 sm:py-28"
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
            {certifications.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-stone-50 sm:text-4xl">
            {certifications.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-400">
            {certifications.subheading}
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {certifications.items.map((item, idx) => {
            const hasUrl = isValidUrl(item.credentialUrl);
            const hasId = item.credentialId && item.credentialId.trim().length > 0;

            return (
              <motion.article
                key={`${item.title}-${idx}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#111115] p-6 transition hover:border-violet-400/35"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-500/25 bg-violet-500/10 text-violet-300">
                      <Award className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="flex items-center gap-2">
                      {item.type && (
                        <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-zinc-300">
                          {item.type}
                        </span>
                      )}
                      {item.date && (
                        <span className="font-mono text-xs text-zinc-500">
                          {item.date}
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold text-stone-50">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-cyan-300">
                    {item.issuer}
                  </p>

                  {item.description && (
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      {item.description}
                    </p>
                  )}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {item.skills?.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 text-[11px] text-zinc-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {hasUrl && (
                    <a
                      href={item.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-violet-300 transition hover:text-violet-200"
                    >
                      <span>Verify Certificate</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}

                  {!hasUrl && hasId && (
                    <span className="font-mono text-[11px] text-zinc-500">
                      ID: {item.credentialId}
                    </span>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
