"use client";

import React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, ArrowUpRight } from "lucide-react";
import { SITE_CONTENT, type CelebrationCategoryId } from "@/data/content";
import { useAccent } from "@/context/AccentContext";
import { CornerFlourishes } from "@/components/SvgMotifs";

export function CelebrationsSection() {
  const { activeCategory, setActiveCategory, inquireForCategory } = useAccent();

  const handleSelect = (id: CelebrationCategoryId) => {
    setActiveCategory(id);
  };

  return (
    <section id="celebrations" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Centered Programme Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#22201E]/15">
          <div>
            <p
              className="text-[10.5px] uppercase tracking-[0.24em] font-medium mb-2.5"
              style={{ color: "var(--accent-line)" }}
            >
              Celebrations &amp; Stage Formats
            </p>
            <h2 className="font-editorial text-4xl sm:text-6xl font-normal tracking-[-0.02em] text-[#22201E] leading-[1.02]">
              The Stages She <em className="italic">Hosts.</em>
            </h2>
          </div>

          <p className="max-w-sm text-sm text-[#6E675F] leading-relaxed">
            Select an occasion below to preview Roshni’s stage approach, cue
            structure, and bespoke palette.
          </p>
        </div>

        {/* Interactive Full-Width Editorial Stage Index Accordion */}
        <div className="divide-y divide-[#22201E]/12 border-b border-[#22201E]/15">
          {SITE_CONTENT.celebrations.map((cat) => {
            const isOpen = activeCategory === cat.id;

            return (
              <div key={cat.id} id={`celebration-${cat.id}`}>
                {/* Tactile Index Row Header */}
                <button
                  id={`tab-${cat.id}`}
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => handleSelect(cat.id)}
                  className="group w-full py-6 sm:py-8 flex items-baseline justify-between gap-4 text-left cursor-pointer focus:outline-none"
                >
                  <div className="flex items-baseline gap-4 sm:gap-8">
                    <span
                      className="font-editorial italic text-xl sm:text-2xl w-7 shrink-0 transition-colors"
                      style={{
                        color: isOpen ? cat.accentHex : "#6E675F",
                      }}
                    >
                      {cat.roman}.
                    </span>
                    <div>
                      <h3
                        className={`font-editorial text-2xl sm:text-4xl lg:text-[2.65rem] font-normal tracking-[-0.015em] transition-colors ${
                          isOpen
                            ? "text-[#22201E]"
                            : "text-[#22201E]/72 group-hover:text-[#22201E]"
                        }`}
                      >
                        {cat.title}
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 shrink-0">
                    <span className="hidden md:inline font-ml text-xs text-[#6E675F]">
                      {cat.malayalamSubtitle}
                    </span>
                    <span
                      className="flex h-8 w-8 items-center justify-center border transition-colors"
                      style={{
                        borderColor: isOpen
                          ? cat.accentHex
                          : "rgba(34,32,30,0.18)",
                        color: isOpen ? cat.accentHex : "#22201E",
                      }}
                    >
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" />
                      )}
                    </span>
                  </div>
                </button>

                {/* Smooth GPU Accordion Spread */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        height: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
                        opacity: { duration: 0.35 },
                      }}
                      className="overflow-hidden"
                    >
                      <div className="pb-12 pt-2 pl-0 sm:pl-15 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                        {/* Sharp Matted Photograph */}
                        <div className="lg:col-span-6">
                          <div className="relative mx-2">
                            <CornerFlourishes insetClass="-inset-2.5" />
                            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAE3DA] p-2 border border-[#22201E]/10">
                              <div className="relative h-full w-full overflow-hidden">
                                <Image
                                  src={cat.image}
                                  alt={cat.imageAlt}
                                  fill
                                  sizes="(max-width: 1024px) 92vw, 520px"
                                  className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                                />
                              </div>
                            </div>
                            <p
                              className="mt-3 text-[10px] uppercase tracking-[0.22em]"
                              style={{ color: cat.accentHex }}
                            >
                              {cat.metallicName} Ink &bull; {cat.venueAtmosphere}
                            </p>
                          </div>
                        </div>

                        {/* Editorial Run-of-Show Details */}
                        <div className="lg:col-span-6 space-y-6">
                          <p className="text-[16px] leading-[1.82] text-[#6E675F]">
                            {cat.description}
                          </p>

                          <div className="border-t border-[#22201E]/10 divide-y divide-[#22201E]/10">
                            {cat.cues.map((cue) => (
                              <div
                                key={cue.code}
                                className="py-3.5 grid grid-cols-12 gap-3 items-baseline"
                              >
                                <span
                                  className="col-span-3 sm:col-span-2 text-[10px] font-semibold uppercase tracking-[0.18em]"
                                  style={{ color: cat.accentHex }}
                                >
                                  {cue.code}
                                </span>
                                <div className="col-span-9 sm:col-span-10">
                                  <p className="text-sm font-medium text-[#22201E]">
                                    {cue.title}
                                  </p>
                                  <p className="text-xs text-[#6E675F] mt-0.5 leading-relaxed">
                                    {cue.detail}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>

                          <div className="pt-2">
                            <button
                              id={`inquire-${cat.id}`}
                              type="button"
                              onClick={() => inquireForCategory(cat.id)}
                              className="group inline-flex items-center gap-2 text-[11.5px] font-medium uppercase tracking-[0.18em] py-1.5 border-b text-[#22201E] cursor-pointer"
                              style={{ borderColor: cat.accentHex }}
                            >
                              <span>Inquire for {cat.shortLabel}</span>
                              <ArrowUpRight
                                className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                style={{ color: cat.accentHex }}
                              />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
