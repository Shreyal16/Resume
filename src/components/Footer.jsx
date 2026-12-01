"use client";

import { ArrowUp, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { portfolioData } from "@/data/portfolio";
import { isValidUrl } from "@/lib/utils";

export default function Footer() {
  const { personal, footer } = portfolioData;
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#070709] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
        <div className="flex items-center gap-3.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] font-display text-xs font-bold tracking-wider text-stone-100">
            {personal.monogram}
          </span>
          <div>
            <p className="text-sm font-medium text-stone-200">
              {personal.name}
            </p>
            <p className="text-xs text-zinc-500">
              &copy; {currentYear} · {footer.note}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {isValidUrl(personal.social?.github) && (
            <a
              href={personal.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-400 transition hover:border-white/25 hover:text-stone-100"
            >
              <FaGithub className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
          {isValidUrl(personal.social?.linkedin) && (
            <a
              href={personal.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-400 transition hover:border-white/25 hover:text-stone-100"
            >
              <FaLinkedinIn className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
          {personal.email && (
            <a
              href={`mailto:${personal.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-400 transition hover:border-white/25 hover:text-stone-100"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          )}

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="ml-2 inline-flex h-9 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 text-xs font-medium text-zinc-300 transition hover:border-violet-400/50 hover:text-stone-50 cursor-pointer"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
