"use client";

import React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONTENT, type CelebrationCategoryId } from "@/data/content";
import { useAccent } from "@/context/AccentContext";
import { CornerFlourishes } from "@/components/SvgMotifs";

export function CelebrationsSection() {
  const { activeCategory, setActiveCategory, inquireForCategory } = useAccent();

  const currentCat =
    SITE_CONTENT.celebrations.find((c) => c.id === activeCategory) ??
    SITE_CONTENT.celebrations[0];

  const handleTabClick = (id: CelebrationCategoryId) => {
    setActiveCategory(id);
    const el = document.getElementById(`celebration-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <section id="celebrations" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#22201E]/10">
          <div className="space-y-2.5 max-w-xl">
            <p
              className="text-[11px] font-semibold uppercase tracking-[0.22em] accent-transition"
              style={{ color: "var(--accent-line)" }}
            >
              02 / CELEBRATIONS &amp; RUN-OF-SHOW
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-medium tracking-[-0.015em] text-[#22201E] leading-[1.08]">
              Four Stages, Tailored Tone.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#6E675F]">
            From sacred morning blessings to high-energy evening receptions,
            each format gets its own pacing, script voice, and cue sheet.
          </p>
        </div>

        {/* Sticky Roman-Numeral Category Bar */}
        <div className="sticky top-[57px] sm:top-[64px] z-30 -mx-5 px-5 sm:mx-0 sm:px-0 bg-[#FAF8F5]/94 backdrop-blur-md border-b border-[#22201E]/10 mb-14 lg:mb-20">
          <div
            role="tablist"
            aria-label="Celebration Categories"
            className="flex items-center gap-1 sm:gap-5 overflow-x-auto overflow-y-hidden no-scrollbar"
          >
            {SITE_CONTENT.celebrations.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  id={`tab-${cat.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => handleTabClick(cat.id)}
                  className={`relative shrink-0 py-3.5 px-3 sm:px-4 text-xs font-medium tracking-[0.05em] transition-colors cursor-pointer ${
                    isActive
                      ? "text-[#22201E]"
                      : "text-[#6E675F] hover:text-[#22201E]"
                  }`}
                >
                  <span className="inline-flex items-baseline gap-2">
                    <span
                      className="font-editorial italic text-sm"
                      style={{ color: cat.accentHex }}
                    >
                      {cat.roman}.
                    </span>
                    <span>{cat.shortLabel}</span>
                  </span>

                  {isActive && (
                    <motion.span
                      layoutId="active-celebration-underline"
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-x-2 bottom-0 h-[2px]"
                      style={{ backgroundColor: "var(--accent-line)" }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Split-Screen Sticky Stage Viewport (Desktop) + Tactile Chapters */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column (Desktop Pinned Curtain-Wipe Stage Frame) */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-36">
            <div className="relative mx-2">
              <CornerFlourishes insetClass="-inset-3" />

              <div
                className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#EAE3DA] border transition-colors duration-700"
                style={{ borderColor: "var(--accent-border)" }}
              >
                <AnimatePresence mode="popLayout">
                  <motion.div
                    key={currentCat.id}
                    initial={{
                      clipPath: "inset(100% 0% 0% 0%)",
                      scale: 1.08,
                    }}
                    animate={{
                      clipPath: "inset(0% 0% 0% 0%)",
                      scale: 1,
                    }}
                    exit={{
                      opacity: 0.35,
                      scale: 0.98,
                    }}
                    transition={{
                      duration: 0.8,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={currentCat.image}
                      alt={currentCat.imageAlt}
                      fill
                      sizes="460px"
                      className="object-cover"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#22201E]/55 to-transparent" />
                  </motion.div>
                </AnimatePresence>

                {/* Live Stage Plate Overlay */}
                <div className="absolute inset-x-5 bottom-4 z-10 flex items-end justify-between text-[#FAF8F5]">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] opacity-80">
                      Stage {currentCat.roman} &bull; {currentCat.metallicName}
                    </p>
                    <p className="font-ml text-xs mt-0.5 opacity-95">
                      {currentCat.malayalamSubtitle}
                    </p>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-[11px] uppercase tracking-[0.16em] text-[#6E675F] px-1">
                {currentCat.venueAtmosphere}
              </p>
            </div>
          </div>

          {/* Right Column: Scroll-Synced Run-of-Show Chapters */}
          <div className="lg:col-span-7 space-y-24 lg:space-y-32">
            {SITE_CONTENT.celebrations.map((cat) => {
              const isActive = activeCategory === cat.id;

              return (
                <motion.article
                  key={cat.id}
                  id={`celebration-${cat.id}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative scroll-mt-36 transition-opacity duration-500 ${
                    isActive ? "opacity-100" : "lg:opacity-55 hover:opacity-90"
                  }`}
                >
                  {/* Bidirectional Scroll Sentinel */}
                  <motion.div
                    aria-hidden="true"
                    onViewportEnter={() => setActiveCategory(cat.id)}
                    viewport={{ amount: "some", margin: "-38% 0px -38% 0px" }}
                    className="pointer-events-none absolute inset-x-0 top-1/2 h-8 -translate-y-1/2"
                  />

                  {/* Mobile Image Frame */}
                  <div className="lg:hidden relative mb-6 mx-1">
                    {isActive && <CornerFlourishes insetClass="-inset-2.5" />}
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#EAE3DA]">
                      <Image
                        src={cat.image}
                        alt={cat.imageAlt}
                        fill
                        sizes="94vw"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  {/* Chapter Eyebrow */}
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <span
                      className="text-[11px] font-semibold uppercase tracking-[0.2em]"
                      style={{ color: cat.accentHex }}
                    >
                      {cat.roman} &bull; {cat.venueAtmosphere}
                    </span>
                    <span className="font-ml text-xs text-[#6E675F]">
                      {cat.malayalamSubtitle}
                    </span>
                  </div>

                  <h3 className="font-editorial text-3xl sm:text-4xl font-medium text-[#22201E] leading-[1.12]">
                    {cat.title}
                  </h3>

                  <p className="mt-4 text-base leading-[1.8] text-[#6E675F]">
                    {cat.description}
                  </p>

                  {/* Interactive Run-of-Show Cue Sheet (Replaces SaaS Checkmarks) */}
                  <div className="mt-7 border-t border-[#22201E]/12 divide-y divide-[#22201E]/10">
                    {cat.cues.map((cue) => (
                      <div
                        key={cue.code}
                        className="group relative py-4 flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-6 overflow-hidden"
                      >
                        <span
                          className="pointer-events-none absolute left-0 top-0 h-[1px] w-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                          style={{ backgroundColor: cat.accentHex }}
                        />
                        <span
                          className="text-[10.5px] font-semibold uppercase tracking-[0.2em] shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                          style={{ color: cat.accentHex }}
                        >
                          {cue.code}
                        </span>
                        <div className="flex-1">
                          <p className="text-sm sm:text-[15px] font-medium text-[#22201E]">
                            {cue.title}
                          </p>
                          <p className="text-xs sm:text-[13.5px] text-[#6E675F] mt-0.5 leading-relaxed">
                            {cue.detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Direct Pre-Selected Inquiry Trigger */}
                  <div className="pt-5">
                    <button
                      id={`inquire-${cat.id}`}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        inquireForCategory(cat.id);
                      }}
                      className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] py-1.5 border-b transition-colors cursor-pointer text-[#22201E]"
                      style={{ borderColor: cat.accentHex }}
                    >
                      <span>Book {cat.shortLabel}</span>
                      <ArrowUpRight
                        className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        style={{ color: cat.accentHex }}
                      />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
