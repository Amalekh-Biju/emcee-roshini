"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONTENT, type CelebrationCategoryId } from "@/data/content";
import { useAccent } from "@/context/AccentContext";
import {
  CornerFlourishes,
  CelebrationSvgEmblem,
} from "@/components/SvgMotifs";
import {
  Reveal,
  ParallaxWindow,
  TiltCard,
  MagneticButton,
} from "@/components/InteractivePrimitives";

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
      <Reveal className="mx-auto max-w-6xl px-5 sm:px-8 lg:pl-16 lg:pr-8">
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

        {/* 4 Equal-Width, Equal-Height Rounded Option Boxes */}
        <div
          role="tablist"
          aria-label="Celebration Categories"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-fr gap-3 mb-8"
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
                className={`h-full min-h-[68px] rounded-2xl px-4 py-3.5 text-left flex items-center justify-between gap-3 transition-all duration-300 cursor-pointer border ${
                  isSelected
                    ? "bg-[#22201E] text-[#FAF8F5] border-[#22201E] shadow-[0_10px_26px_-10px_rgba(34,32,30,0.32)]"
                    : "bg-[#F3EFEA] text-[#22201E] border-[#22201E]/[0.05] hover:bg-[#EAE3DA]"
                }`}
              >
                <span className="flex flex-col min-w-0">
                  <span className="text-[13px] font-medium leading-snug">
                    {cat.shortLabel}
                  </span>
                  <span
                    className={`text-[11px] font-ml mt-0.5 leading-snug ${
                      isSelected ? "text-[#FAF8F5]/75" : "text-[#6E675F]"
                    }`}
                  >
                    {cat.malayalamSubtitle}
                  </span>
                </span>

                <span
                  className="h-2.5 w-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: cat.accentHex }}
                />
              </button>
            );
          })}
        </div>

        {/* Soft Rounded-[36px] Linen Showcase Card — Locked Consistent Geometry Across Options */}
        <div
          key={currentCat.id}
          className="relative rounded-[32px] sm:rounded-[36px] bg-[#F3EFEA] p-6 sm:p-10 lg:p-12 border border-[#22201E]/[0.05] shadow-[0_14px_45px_-20px_rgba(34,32,30,0.08)] animate-[fadeIn_340ms_ease-out]"
        >
          <CornerFlourishes insetClass="inset-3.5 sm:inset-5" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch lg:min-h-[460px]">
            {/* Left Column: Parallax & 3D Tilt Stage Photo Filling Full Column Height */}
            <div className="lg:col-span-6 flex flex-col gap-3.5">
              <TiltCard maxTilt={3} className="w-full flex-1 flex flex-col">
                <ParallaxWindow
                  offset={20}
                  className="flex-1 min-h-[260px] sm:min-h-[340px] w-full rounded-[24px] bg-[#EAE3DA] shadow-[0_14px_35px_-16px_rgba(34,32,30,0.14)]"
                >
                  <Image
                    src={currentCat.image}
                    alt={currentCat.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 92vw, 540px"
                    className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                  />
                </ParallaxWindow>
              </TiltCard>

              <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#FAF8F5]/85 border border-[#22201E]/[0.04] px-4 py-2.5 text-xs text-[#6E675F]">
                <span
                  className="font-medium truncate"
                  style={{ color: currentCat.accentHex }}
                >
                  {currentCat.atmosphereTag}
                </span>
                <span className="font-ml text-xs shrink-0">
                  {currentCat.malayalamSubtitle}
                </span>
              </div>
            </div>

            {/* Right Column: Self-Drawing SVG Emblem + Equal-Height 2x2 Highlight Boxes */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#FAF8F5] border border-[#22201E]/[0.05] shadow-[0_4px_14px_rgba(34,32,30,0.04)]">
                    <CelebrationSvgEmblem
                      category={currentCat.id}
                      color={currentCat.accentHex}
                      className="w-10 h-10"
                    />
                  </div>
                  <div>
                    <p
                      className="text-[10.5px] uppercase tracking-[0.2em] font-semibold"
                      style={{ color: currentCat.accentHex }}
                    >
                      {currentCat.metallicName} Palette
                    </p>
                    <h3 className="font-editorial text-3xl sm:text-[2.2rem] font-medium text-[#22201E] leading-[1.12]">
                      {currentCat.title}
                    </h3>
                  </div>
                </div>

                <p className="text-[15.5px] leading-[1.8] text-[#6E675F] lg:min-h-[86px]">
                  {currentCat.description}
                </p>
              </div>

              {/* 4 Equal-Height Rounded-2xl Highlight Boxes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 auto-rows-fr gap-3">
                {currentCat.highlights.map((item, i) => (
                  <div
                    key={i}
                    className="h-full min-h-[76px] rounded-2xl bg-[#FAF8F5] border border-[#22201E]/[0.04] px-4 py-3.5 flex items-center gap-3"
                  >
                    <span
                      className="h-2 w-2 rounded-full shrink-0"
                      style={{ backgroundColor: currentCat.accentHex }}
                    />
                    <span className="text-[13.5px] leading-snug text-[#22201E]/90">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-1">
                <MagneticButton>
                  <button
                    id={`inquire-${currentCat.id}`}
                    type="button"
                    onClick={() => inquireForCategory(currentCat.id)}
                    className="group inline-flex items-center gap-2.5 rounded-full bg-[#22201E] text-[#FAF8F5] px-6 py-3.5 text-xs font-medium tracking-wide hover:bg-[#35312D] transition-colors cursor-pointer shadow-[0_8px_24px_-8px_rgba(34,32,30,0.3)]"
                  >
                    <span>Inquire for {currentCat.shortLabel}</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      style={{ color: currentCat.accentHex }}
                    />
                  </button>
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
