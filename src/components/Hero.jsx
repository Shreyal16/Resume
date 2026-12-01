"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { portfolioData } from "@/data/portfolio";
import { isValidUrl } from "@/lib/utils";
import ResumeButton from "./ResumeButton";

export default function Hero({ hasResume }) {
  const { personal, hero } = portfolioData;
  const hasProfileImage = isValidUrl(personal.profileImage);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pt-28 pb-20 sm:pt-32 sm:pb-24"
    >
      {/* Restrained radial lighting & architectural grid */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-grid-editorial opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,#000_45%,transparent_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/4 left-1/2 -z-10 h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/12 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 bottom-1/4 -z-10 h-[280px] w-[340px] rounded-full bg-cyan-500/8 blur-[120px]"
        aria-hidden="true"
      />

      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial Typography & Actions */}
          <div className="lg:col-span-7">
            {personal.availability?.show && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-zinc-300"
              >
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
                </span>
                <span>{personal.availability.text}</span>
              </motion.div>
            )}

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="text-xs font-semibold tracking-[0.22em] text-violet-400 uppercase"
            >
              {hero.eyebrow}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="mt-4 font-display text-4xl leading-[1.08] font-semibold tracking-tight text-stone-50 sm:text-5xl lg:text-[3.5rem]"
            >
              {hero.headline}{" "}
              <span className="bg-gradient-to-r from-violet-400 via-purple-300 to-cyan-300 bg-clip-text text-transparent">
                {hero.headlineAccent}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg"
            >
              {hero.description}
            </motion.p>

            {/* Primary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href={hero.primaryCta.href}
                className="group inline-flex items-center gap-2 rounded-full bg-violet-600 px-6 py-3.5 text-sm font-medium text-white shadow-lg shadow-violet-600/20 transition-all hover:bg-violet-500 hover:shadow-violet-500/30"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <ResumeButton
                resumePath={personal.resumePath}
                hasResume={hasResume}
                label={hero.secondaryCta.label}
                variant="secondary"
              />
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="mt-10 flex items-center gap-5 border-t border-white/[0.08] pt-6"
            >
              <span className="text-xs font-medium tracking-wider text-zinc-500 uppercase">
                Connect
              </span>
              <div className="flex items-center gap-3">
                {isValidUrl(personal.social?.github) && (
                  <a
                    href={personal.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-300 transition hover:border-violet-400/50 hover:bg-violet-500/10 hover:text-stone-50"
                  >
                    <FaGithub className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}

                {isValidUrl(personal.social?.linkedin) && (
                  <a
                    href={personal.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-300 transition hover:border-violet-400/50 hover:bg-violet-500/10 hover:text-stone-50"
                  >
                    <FaLinkedinIn className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}

                {personal.email && (
                  <a
                    href={`mailto:${personal.email}`}
                    aria-label={`Send email to ${personal.email}`}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:text-stone-50"
                  >
                    <Mail className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                    <span>{personal.email}</span>
                  </a>
                )}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Profile Photo OR Architectural Editorial Frame */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="lg:col-span-5"
          >
            {hasProfileImage ? (
              <div className="relative mx-auto aspect-[4/5] w-full max-w-sm">
                <div
                  className="pointer-events-none absolute -inset-2 -z-10 rounded-3xl bg-gradient-to-tr from-violet-600/30 via-fuchsia-500/10 to-cyan-400/25 blur-2xl"
                  aria-hidden="true"
                />
                <div className="glow-profile-frame relative h-full w-full overflow-hidden rounded-2xl border border-violet-400/35 bg-[#111115] p-2">
                  <div className="relative h-full w-full overflow-hidden rounded-xl">
                    <Image
                      src={personal.profileImage}
                      alt={`${personal.name} portrait`}
                      fill
                      priority
                      className="object-cover"
                      sizes="(max-width: 768px) 90vw, 380px"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="relative mx-auto max-w-md">
                <div
                  className="pointer-events-none absolute -inset-2 -z-10 rounded-3xl bg-gradient-to-tr from-violet-600/25 via-purple-500/10 to-cyan-400/20 blur-2xl"
                  aria-hidden="true"
                />
                <div className="glow-profile-frame relative rounded-2xl border border-violet-400/30 bg-[#111115]/90 p-6 backdrop-blur-sm sm:p-7">
                {/* Subtle corner accents */}
                <div
                  className="pointer-events-none absolute -top-px right-10 left-10 h-px bg-gradient-to-r from-transparent via-violet-400/60 to-transparent"
                  aria-hidden="true"
                />

                <div className="flex items-center justify-between border-b border-white/[0.08] pb-5">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/10 font-display text-lg font-bold tracking-wider text-stone-50">
                      {personal.monogram}
                    </div>
                    <div>
                      <p className="font-display text-sm font-semibold text-stone-100">
                        {personal.name}
                      </p>
                      <p className="text-xs text-zinc-400">
                        {personal.tagline}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-cyan-400/25 bg-cyan-400/10 px-2.5 py-1 text-[11px] font-medium text-cyan-300">
                    {hero.editorialFrame.degreeBadge}
                  </span>
                </div>

                <div className="mt-5">
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-zinc-500 uppercase">
                    {hero.editorialFrame.label}
                  </p>
                  <div className="mt-3 space-y-2.5">
                    {hero.editorialFrame.focusAreas.map((area, idx) => (
                      <div
                        key={area.title}
                        className="group flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 transition hover:border-violet-400/35 hover:bg-white/[0.04]"
                      >
                        <div>
                          <p className="text-sm font-medium text-stone-100">
                            {area.title}
                          </p>
                          <p className="mt-0.5 text-xs text-zinc-400">
                            {area.detail}
                          </p>
                        </div>
                        <span className="font-mono text-xs text-zinc-600 transition group-hover:text-violet-400">
                          0{idx + 1}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-4 text-xs text-zinc-500">
                  <span>{personal.location}</span>
                  <span className="font-mono text-zinc-400">Portfolio v1</span>
                </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-14 hidden items-center justify-center sm:flex"
        >
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="group inline-flex flex-col items-center gap-2 text-xs font-medium tracking-widest text-zinc-500 uppercase transition hover:text-zinc-300"
          >
            <span>Scroll</span>
            <ArrowDown
              className="h-4 w-4 transition-transform group-hover:translate-y-1"
              aria-hidden="true"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
