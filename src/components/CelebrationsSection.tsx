"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { SITE_CONTENT, type CelebrationCategoryId } from "@/data/content";
import { useAccent } from "@/context/AccentContext";
import { CornerFlourishes } from "@/components/SvgMotifs";

export function CelebrationsSection() {
  const {
    activeCategory,
    activeMetallicName,
    setActiveCategory,
    inquireForCategory,
  } = useAccent();

  const handleTabClick = (id: CelebrationCategoryId) => {
    setActiveCategory(id);
    const chapterEl = document.getElementById(`celebration-${id}`);
    if (chapterEl) {
      chapterEl.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <section id="celebrations" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl space-y-3 mb-10 sm:mb-12">
          <div className="flex items-center gap-3">
            <span
              className="inline-block h-[1px] w-7 accent-transition"
              style={{ backgroundColor: "var(--accent-line)" }}
              aria-hidden="true"
            />
            <p
              className="text-[11px] font-semibold uppercase tracking-[0.22em] accent-transition"
              style={{ color: "var(--accent-line)" }}
            >
              CELEBRATIONS &amp; SERVICES &bull; {activeMetallicName} PALETTE
            </p>
          </div>
          <h2 className="font-editorial text-4xl sm:text-5xl font-medium tracking-[-0.015em] text-[#22201E] leading-[1.1]">
            Every Gathering Has Its Own Rhythm.
          </h2>
          <p className="text-base sm:text-[17px] leading-[1.75] text-[#6E675F]">
            Scroll through or tap any celebration below—notice how the metallic
            thread adapts its tone to match the mood of each stage.
          </p>
        </div>

        {/* Sticky Interactive Category Bar */}
        <div className="sticky top-[61px] sm:top-[68px] z-30 -mx-5 px-5 sm:mx-0 sm:px-0 bg-[#FAF8F5]/95 backdrop-blur-md border-y border-[#22201E]/8 mb-14">
          <div
            role="tablist"
            aria-label="Celebration Categories"
            className="flex items-center gap-2 sm:gap-6 overflow-x-auto overflow-y-hidden no-scrollbar"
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
                  className={`relative shrink-0 py-3.5 px-3 sm:px-4 text-xs sm:text-[13px] font-medium tracking-[0.04em] transition-colors cursor-pointer ${
                    isActive
                      ? "text-[#22201E]"
                      : "text-[#6E675F] hover:text-[#22201E]"
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <span
                      className="h-2 w-2 rounded-full transition-transform duration-300"
                      style={{
                        backgroundColor: cat.accentHex,
                        transform: isActive ? "scale(1.2)" : "scale(0.85)",
                        opacity: isActive ? 1 : 0.55,
                      }}
                    />
                    <span>{cat.shortLabel}</span>
                  </span>

                  {isActive && (
                    <motion.span
                      layoutId="active-celebration-underline"
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-x-2 bottom-0 h-[2px]"
                      style={{ backgroundColor: "var(--accent-line)" }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scroll-Observed & Click-Navigable Editorial Celebration Chapters */}
        <div className="space-y-24 sm:space-y-32">
          {SITE_CONTENT.celebrations.map((cat, idx) => {
            const isEven = idx % 2 === 0;
            const isActive = activeCategory === cat.id;

            return (
              <motion.article
                key={cat.id}
                id={`celebration-${cat.id}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="relative scroll-mt-36 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
              >
                {/* Invisible center-band scroll sentinel that shifts metallic accent in both scroll directions */}
                <motion.div
                  aria-hidden="true"
                  onViewportEnter={() => setActiveCategory(cat.id)}
                  viewport={{ amount: "some", margin: "-38% 0px -38% 0px" }}
                  className="pointer-events-none absolute inset-x-0 top-1/2 h-6 -translate-y-1/2"
                />
                {/* Featured Photograph with Fine Metallic Corner Flourishes */}
                <div
                  className={`lg:col-span-6 ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="relative mx-2 sm:mx-3">
                    {isActive && <CornerFlourishes insetClass="-inset-3" />}

                    <div
                      className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F3EFEA] border transition-colors duration-700"
                      style={{
                        borderColor: isActive
                          ? cat.accentBorderRgba
                          : "rgba(34, 32, 30, 0.08)",
                      }}
                    >
                      <Image
                        src={cat.image}
                        alt={cat.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 95vw, 540px"
                        className="object-cover transition-transform duration-1000 hover:scale-[1.03]"
                      />
                    </div>

                    <div className="mt-3.5 flex items-center justify-between text-[11px] text-[#6E675F] px-0.5">
                      <span
                        className="uppercase tracking-[0.18em] font-medium"
                        style={{ color: cat.accentHex }}
                      >
                        0{idx + 1} &bull; {cat.metallicName}
                      </span>
                      <span className="font-ml text-xs text-[#6E675F]">
                        {cat.malayalamSubtitle}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Editorial Copy & Tailored Stage Moments */}
                <div
                  className={`lg:col-span-6 space-y-5 ${
                    isEven ? "lg:order-2 lg:pl-4" : "lg:order-1 lg:pr-4"
                  }`}
                >
                  <p
                    className="text-[11px] uppercase tracking-[0.2em] font-semibold"
                    style={{ color: cat.accentHex }}
                  >
                    {cat.captionNote}
                  </p>

                  <h3 className="font-editorial text-3xl sm:text-4xl font-medium text-[#22201E] leading-[1.15]">
                    {cat.title}
                  </h3>

                  <p className="text-base leading-[1.8] text-[#6E675F]">
                    {cat.description}
                  </p>

                  {/* Signature Cues List */}
                  <ul className="space-y-2.5 pt-2 border-t border-[#22201E]/10">
                    {cat.signatureMoments.map((moment, mIdx) => (
                      <li
                        key={mIdx}
                        className="flex items-start gap-3 text-sm sm:text-[15px] text-[#22201E]/88 leading-relaxed"
                      >
                        <span
                          className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full"
                          style={{
                            backgroundColor: cat.accentSoftRgba,
                            color: cat.accentHex,
                          }}
                        >
                          <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                        </span>
                        <span>{moment}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Direct Pre-Selected Inquiry Action */}
                  <div className="pt-3">
                    <button
                      id={`inquire-${cat.id}`}
                      type="button"
                      onClick={() => inquireForCategory(cat.id)}
                      className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] py-2 border-b transition-colors cursor-pointer"
                      style={{
                        color: "#22201E",
                        borderColor: cat.accentHex,
                      }}
                    >
                      <span>Check Availability for {cat.shortLabel}</span>
                      <ArrowUpRight
                        className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        style={{ color: cat.accentHex }}
                      />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
