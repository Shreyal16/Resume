"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import SkillsCarousel from "./SkillsCarousel";

export default function Skills() {
  const { skills } = portfolioData;
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") return skills.items;
    return skills.items.filter((item) => item.category === activeCategory);
  }, [activeCategory, skills.items]);

  return (
    <section
      id="skills"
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
            {skills.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-stone-50 sm:text-4xl">
            {skills.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-400">
            {skills.subheading}
          </p>
        </motion.div>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mt-8 flex flex-wrap gap-2"
        >
          {skills.categories.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer",
                  isSelected
                    ? "border-violet-400/60 bg-violet-500/15 text-stone-50"
                    : "border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/20 hover:text-stone-200"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Interactive Logo Carousel */}
        <div className="mt-8">
          <SkillsCarousel items={filteredItems} activeCategory={activeCategory} />
        </div>
      </div>
    </section>
  );
}
