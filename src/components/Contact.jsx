"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { portfolioData } from "@/data/portfolio";
import { isValidUrl } from "@/lib/utils";

export default function Contact() {
  const { contact, personal } = portfolioData;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    if (!personal.email) return;
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback for older browsers or restricted clipboard contexts
      const textarea = document.createElement("textarea");
      textarea.value = personal.email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section
      id="contact"
      className="relative border-t border-white/[0.06] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#111115] p-8 sm:p-12 lg:p-16"
        >
          {/* Subtle radial accent */}
          <div
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-violet-600/15 blur-[100px]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-cyan-500/10 blur-[100px]"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-violet-400 uppercase">
              {contact.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl leading-tight font-semibold tracking-tight text-stone-50 sm:text-5xl">
              {contact.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-zinc-400 sm:text-lg">
              {contact.description}
            </p>

            {/* Primary Email & Copy Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={`mailto:${personal.email}`}
                className="inline-flex items-center gap-2.5 rounded-full bg-violet-600 px-6 py-3.5 text-sm font-medium text-white shadow-lg shadow-violet-600/20 transition hover:bg-violet-500"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{contact.ctaLabel}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={`Copy email address ${personal.email}`}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3.5 text-sm font-medium text-stone-100 transition hover:border-cyan-400/50 hover:bg-cyan-500/10 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    <span className="text-emerald-300">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                    <span>{personal.email}</span>
                  </>
                )}
              </button>
            </div>

            {/* Social Links */}
            {(isValidUrl(personal.social?.github) ||
              isValidUrl(personal.social?.linkedin) ||
              isValidUrl(personal.social?.x)) && (
              <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-6">
                <span className="mr-2 text-xs font-medium tracking-wider text-zinc-500 uppercase">
                  Elsewhere
                </span>
                {isValidUrl(personal.social?.github) && (
                  <a
                    href={personal.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-zinc-300 transition hover:border-violet-400/40 hover:text-stone-50"
                  >
                    <FaGithub className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                )}
                {isValidUrl(personal.social?.linkedin) && (
                  <a
                    href={personal.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-zinc-300 transition hover:border-violet-400/40 hover:text-stone-50"
                  >
                    <FaLinkedinIn className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                )}
                {isValidUrl(personal.social?.x) && (
                  <a
                    href={personal.social.x}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-zinc-300 transition hover:border-violet-400/40 hover:text-stone-50"
                  >
                    <FaXTwitter className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>X</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
