"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, FileText, X } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ResumeButton({
  resumePath = "/resume.pdf",
  hasResume = false,
  label = "Download Resume",
  variant = "secondary",
  className = "",
}) {
  const [showGuide, setShowGuide] = useState(false);

  useEffect(() => {
    if (!showGuide) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setShowGuide(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showGuide]);

  const baseStyles = cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 cursor-pointer",
    variant === "nav" &&
      "border border-white/15 bg-white/5 px-4 py-2 text-xs text-stone-100 hover:border-violet-400/50 hover:bg-violet-500/15",
    variant === "secondary" &&
      "border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm text-stone-100 hover:border-violet-400/50 hover:bg-violet-500/10",
    variant === "primary" &&
      "bg-violet-600 px-6 py-3.5 text-sm text-white hover:bg-violet-500",
    className
  );

  if (hasResume) {
    return (
      <a href={resumePath} download className={baseStyles}>
        <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setShowGuide(true)}
        className={baseStyles}
      >
        <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </button>

      <AnimatePresence>
        {showGuide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setShowGuide(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-guide-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl border border-white/10 bg-[#111115] p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/10 text-violet-400">
                    <FileText className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3
                      id="resume-guide-title"
                      className="font-display text-lg font-semibold text-stone-50"
                    >
                      Resume PDF Not Added Yet
                    </h3>
                    <p className="text-xs text-zinc-400">
                      Setup required in your local repository
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowGuide(false)}
                  aria-label="Close resume instructions"
                  className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-white/10 hover:text-stone-100"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-300">
                <p>
                  To enable one-click resume downloads without a broken link,
                  place your PDF file at:
                </p>
                <div className="rounded-lg border border-white/10 bg-black/50 px-3.5 py-2.5 font-mono text-xs text-cyan-300">
                  public{resumePath}
                </div>
                <p className="text-xs text-zinc-400">
                  You can also customize the file path anytime in{" "}
                  <code className="text-violet-300">src/data/portfolio.js</code>{" "}
                  under <code className="text-violet-300">personal.resumePath</code>.
                </p>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setShowGuide(false)}
                  className="rounded-full bg-white/10 px-4 py-2 text-xs font-medium text-stone-100 transition hover:bg-white/15"
                >
                  Got it
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
