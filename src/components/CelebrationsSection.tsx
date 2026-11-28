"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONTENT, type CelebrationCategoryId } from "@/data/content";
import { useAccent } from "@/context/AccentContext";
import { CornerFlourishes } from "@/components/SvgMotifs";
import { Reveal } from "@/components/InteractivePrimitives";

export function CelebrationsSection() {
  const { activeCategory, setActiveCategory, inquireForCategory } = useAccent();

  const currentCat =
    SITE_CONTENT.celebrations.find((c) => c.id === activeCategory) ??
    SITE_CONTENT.celebrations[0];

  const handleSelect = (id: CelebrationCategoryId) => {
    setActiveCategory(id);
  };

  return (
    <section id="celebrations" className="relative py-14 sm:py-20">
      <Reveal className="mx-auto max-w-6xl px-5 sm:px-8 lg:pl-14">
        {/* Warm Section Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-9">
          <p
            className="text-[11px] uppercase tracking-[0.22em] font-semibold transition-colors duration-500"
            style={{ color: "var(--accent-line)" }}
          >
            CELEBRATIONS &amp; SERVICES &bull; {currentCat.metallicName}
          </p>
          <h2 className="font-editorial text-4xl sm:text-5xl font-medium text-[#22201E] leading-[1.08]">
            Tailored for Every Milestone
          </h2>
          <p className="text-[15.5px] text-[#6E675F] leading-relaxed">
            Tap an occasion to explore how Roshni shapes the flow, energy, and
            moments on stage.
          </p>
        </div>

        {/* Rounded-Full Category Pill Tabs */}
        <div
          role="tablist"
          aria-label="Celebration Categories"
          className="flex flex-wrap items-center justify-center gap-2.5 mb-10"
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
                className={`inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-xs sm:text-[13px] font-medium transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? "bg-[#22201E] text-[#FAF8F5] shadow-[0_8px_24px_-8px_rgba(34,32,30,0.3)]"
                    : "bg-[#F3EFEA] text-[#6E675F] hover:text-[#22201E] hover:bg-[#EAE3DA]"
                }`}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: cat.accentHex }}
                />
                <span>{cat.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Soft Rounded-[36px] Linen Showcase Card */}
        <div
          key={currentCat.id}
          className="relative rounded-[32px] sm:rounded-[36px] bg-[#F3EFEA] p-6 sm:p-10 lg:p-12 shadow-[0_14px_45px_-20px_rgba(34,32,30,0.07)] animate-[fadeIn_340ms_ease-out]"
        >
          <CornerFlourishes insetClass="inset-3.5 sm:inset-5" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Rounded-[24px] Stage Photo */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[24px] bg-[#EAE3DA]">
                <Image
                  src={currentCat.image}
                  alt={currentCat.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 92vw, 540px"
                  className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
              </div>
              <div className="mt-3.5 flex items-center justify-between px-1 text-xs text-[#6E675F]">
                <span
                  className="font-medium"
                  style={{ color: currentCat.accentHex }}
                >
                  {currentCat.atmosphereTag}
                </span>
                <span className="font-ml text-xs">
                  {currentCat.malayalamSubtitle}
                </span>
              </div>
            </div>

            {/* Warm Editorial Copy & Soft Highlight Pills */}
            <div className="lg:col-span-6 space-y-6">
              <h3 className="font-editorial text-3xl sm:text-4xl font-medium text-[#22201E] leading-tight">
                {currentCat.title}
              </h3>

              <p className="text-[16px] leading-[1.82] text-[#6E675F]">
                {currentCat.description}
              </p>

              {/* Soft Rounded Highlight Rows */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentCat.highlights.map((item, i) => (
                  <div
                    key={i}
                    className="rounded-2xl bg-[#FAF8F5] px-4 py-3.5 flex items-start gap-2.5"
                  >
                    <span
                      className="mt-1.5 h-1.5 w-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: currentCat.accentHex }}
                    />
                    <span className="text-[13.5px] leading-snug text-[#22201E]/90">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-1">
                <button
                  id={`inquire-${currentCat.id}`}
                  type="button"
                  onClick={() => inquireForCategory(currentCat.id)}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#22201E] text-[#FAF8F5] px-6 py-3.5 text-xs font-medium tracking-wide hover:bg-[#35312D] transition-colors cursor-pointer"
                >
                  <span>Inquire for {currentCat.shortLabel}</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    style={{ color: currentCat.accentHex }}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
