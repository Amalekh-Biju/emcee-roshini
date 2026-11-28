"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONTENT, type CelebrationCategoryId } from "@/data/content";
import { useAccent } from "@/context/AccentContext";
import { CornerFlourishes } from "@/components/SvgMotifs";
import { Reveal } from "@/components/InteractivePrimitives";

/**
 * CelebrationsSection — Stable-Height Split Showcase (Zero Height-Reflow Stutter!)
 * Switching between I, II, III, IV crossfades a stable-height two-column stage
 * with zero layout shift (CLS = 0) and zero accordion page-pushing lag.
 */
export function CelebrationsSection() {
  const { activeCategory, setActiveCategory, inquireForCategory } = useAccent();

  const currentCat =
    SITE_CONTENT.celebrations.find((c) => c.id === activeCategory) ??
    SITE_CONTENT.celebrations[0];

  const handleSelect = (id: CelebrationCategoryId) => {
    setActiveCategory(id);
  };

  return (
    <section id="celebrations" className="relative py-20 sm:py-28">
      <Reveal className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#22201E]/15">
          <div>
            <p
              className="text-[10.5px] uppercase tracking-[0.24em] font-medium mb-2.5 transition-colors duration-500"
              style={{ color: "var(--accent-line)" }}
            >
              Celebrations &amp; Stage Formats
            </p>
            <h2 className="font-editorial text-4xl sm:text-6xl font-normal tracking-[-0.02em] text-[#22201E] leading-[1.02]">
              The Stages She <em className="italic">Hosts.</em>
            </h2>
          </div>

          <p className="max-w-sm text-sm text-[#6E675F] leading-relaxed">
            Choose an occasion below to view Roshni’s run-of-show structure and
            stage approach.
          </p>
        </div>

        {/* 4-Column Stage Format Selector Bar (Zero Reflow) */}
        <div
          role="tablist"
          aria-label="Celebration Formats"
          className="grid grid-cols-2 lg:grid-cols-4 border-b border-[#22201E]/12 divide-y lg:divide-y-0 divide-x divide-[#22201E]/10"
        >
          {SITE_CONTENT.celebrations.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`tab-${cat.id}`}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => handleSelect(cat.id)}
                className={`relative px-4 sm:px-6 py-5 text-left transition-colors duration-300 cursor-pointer focus:outline-none ${
                  isSelected
                    ? "bg-[#F3EFEA]"
                    : "bg-transparent hover:bg-[#F3EFEA]/55"
                }`}
              >
                <span
                  className="absolute inset-x-0 bottom-0 h-[2px] transition-transform duration-300 origin-left"
                  style={{
                    backgroundColor: cat.accentHex,
                    transform: isSelected ? "scaleX(1)" : "scaleX(0)",
                  }}
                />
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="font-editorial italic text-base"
                    style={{ color: cat.accentHex }}
                  >
                    {cat.roman}.
                  </span>
                  <span className="font-ml text-[11px] text-[#6E675F] hidden sm:inline">
                    {cat.malayalamSubtitle.split("•")[0]}
                  </span>
                </div>
                <p
                  className={`mt-1.5 font-editorial text-xl sm:text-2xl leading-tight ${
                    isSelected ? "text-[#22201E]" : "text-[#6E675F]"
                  }`}
                >
                  {cat.shortLabel}
                </p>
              </button>
            );
          })}
        </div>

        {/* Stable Two-Column Stage Spread */}
        <div
          key={currentCat.id}
          className="pt-12 sm:pt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center animate-[fadeIn_350ms_ease-out]"
        >
          {/* Left: Matted Stage Photograph */}
          <div className="lg:col-span-6">
            <div className="relative mx-2">
              <CornerFlourishes insetClass="-inset-2.5" />
              <div className="bg-[#F3EFEA] p-2.5 border border-[#22201E]/10">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAE3DA]">
                  <Image
                    src={currentCat.image}
                    alt={currentCat.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 92vw, 540px"
                    className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                  />
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between text-[10.5px] uppercase tracking-[0.2em]">
                <span style={{ color: currentCat.accentHex }}>
                  {currentCat.metallicName} Palette
                </span>
                <span className="font-ml normal-case tracking-normal text-xs text-[#6E675F]">
                  {currentCat.malayalamSubtitle}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Editorial Copy & Run-of-Show Cues */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p
                className="text-[11px] uppercase tracking-[0.2em] font-medium mb-2"
                style={{ color: currentCat.accentHex }}
              >
                {currentCat.venueAtmosphere}
              </p>
              <h3 className="font-editorial text-3xl sm:text-4xl text-[#22201E] leading-tight">
                {currentCat.title}
              </h3>
            </div>

            <p className="text-[16px] leading-[1.82] text-[#6E675F]">
              {currentCat.description}
            </p>

            <div className="border-t border-[#22201E]/12 divide-y divide-[#22201E]/10">
              {currentCat.cues.map((cue) => (
                <div
                  key={cue.code}
                  className="py-3.5 grid grid-cols-12 gap-3 items-baseline"
                >
                  <span
                    className="col-span-3 sm:col-span-2 text-[10.5px] font-semibold uppercase tracking-[0.18em]"
                    style={{ color: currentCat.accentHex }}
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
                id={`inquire-${currentCat.id}`}
                type="button"
                onClick={() => inquireForCategory(currentCat.id)}
                className="group inline-flex items-center gap-2.5 bg-[#22201E] text-[#FAF8F5] px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] hover:bg-[#35312D] transition-colors cursor-pointer"
              >
                <span>Hold Date for {currentCat.shortLabel}</span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  style={{ color: currentCat.accentHex }}
                />
              </button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
