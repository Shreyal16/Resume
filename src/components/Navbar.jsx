"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import ResumeButton from "./ResumeButton";

export default function Navbar({ hasResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const { personal, navigation } = portfolioData;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navigation.map((item) => item.href.replace("#", ""));
    const observers = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, [navigation]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={cn(
        "fixed top-0 right-0 left-0 z-40 transition-all duration-300",
        scrolled
          ? "border-b border-white/[0.08] bg-[#09090b]/85 py-3 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent py-5"
      )}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        {/* Left: Personal Monogram & Name */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className="group flex items-center gap-3 focus-visible:outline-none"
          aria-label="Go to top of page"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] font-display text-sm font-bold tracking-wider text-stone-50 transition group-hover:border-violet-400/60 group-hover:bg-violet-500/15">
            {personal.monogram}
          </span>
          <span className="hidden whitespace-nowrap text-sm font-medium text-zinc-300 transition group-hover:text-stone-50 sm:inline-block">
            {personal.name}
          </span>
        </a>

        {/* Right: Desktop Links & Resume CTA */}
        <div className="hidden items-center gap-1 md:flex">
          <ul className="flex items-center gap-1">
            {navigation.map((item) => {
              const id = item.href.replace("#", "");
              const isActive = activeSection === id;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={cn(
                      "relative rounded-full px-3.5 py-2 text-xs font-medium transition-colors",
                      isActive
                        ? "text-stone-50"
                        : "text-zinc-400 hover:text-stone-100"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/[0.07]"
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="ml-3 pl-3 border-l border-white/10">
            <ResumeButton
              resumePath={personal.resumePath}
              hasResume={hasResume}
              label="Resume"
              variant="nav"
            />
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-menu"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-stone-100 transition hover:border-white/20 md:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden border-b border-white/10 bg-[#09090b]/95 backdrop-blur-xl md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-5">
              {navigation.map((item) => {
                const id = item.href.replace("#", "");
                const isActive = activeSection === id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={handleLinkClick}
                    className={cn(
                      "rounded-xl px-4 py-3 text-base font-medium transition",
                      isActive
                        ? "bg-violet-500/15 text-stone-50"
                        : "text-zinc-400 hover:bg-white/[0.04] hover:text-stone-100"
                    )}
                  >
                    {item.label}
                  </a>
                );
              })}

              <div className="mt-3 pt-4 border-t border-white/10">
                <ResumeButton
                  resumePath={personal.resumePath}
                  hasResume={hasResume}
                  label="Download Resume"
                  variant="secondary"
                  className="w-full"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
