"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import {
  Play,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { SITE_CONTENT, type ShowcaseItem } from "@/data/content";
import {
  CornerFlourishes,
  InstagramIcon,
  ScriptFlourishSvg,
} from "@/components/SvgMotifs";
import {
  Reveal,
  ParallaxWindow,
  TiltCard,
} from "@/components/InteractivePrimitives";

function MomentCard({
  item,
  heightClass,
  parallaxOffset = 18,
  delay = 0,
  onOpen,
  className = "",
}: {
  item: ShowcaseItem;
  heightClass: string;
  parallaxOffset?: number;
  delay?: number;
  onOpen: () => void;
  className?: string;
}) {
  return (
    <Reveal delay={delay} className={className}>
      <TiltCard maxTilt={3} className="h-full">
        <div
          id={`showcase-${item.id}`}
          onClick={onOpen}
          className={`group relative ${heightClass} w-full overflow-hidden rounded-[28px] bg-[#EAE3DA] shadow-[0_14px_38px_-18px_rgba(34,32,30,0.14)] cursor-pointer`}
        >
          <ParallaxWindow offset={parallaxOffset} className="h-full w-full">
            <Image
              src={item.posterSrc}
              alt={item.title}
              fill
              sizes="(max-width: 768px) 92vw, 400px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          </ParallaxWindow>

          {/* Top Rounded Reel Pill */}
          <div className="pointer-events-none absolute inset-x-4 top-4 z-10 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#22201E]/65 backdrop-blur-sm px-3.5 py-1.5 text-[11px] font-medium text-[#FAF8F5]">
              {item.type === "reel" && (
                <Play className="w-2.5 h-2.5 fill-current" />
              )}
              <span>{item.eventTag}</span>
            </span>

            {item.type === "reel" && (
              <span
                className="flex items-end gap-[2px] h-4 rounded-full px-2.5 py-1 bg-[#22201E]/65 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                aria-hidden="true"
              >
                {[50, 95, 65, 100].map((h, i) => (
                  <span
                    key={i}
                    className="w-[2px] rounded-full eq-bar"
                    style={{
                      height: `${h}%`,
                      backgroundColor: item.accentHex,
                      animationDelay: `${i * 0.12}s`,
                    }}
                  />
                ))}
              </span>
            )}
          </div>

          {/* Warm Soft Bottom Caption Overlay */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-5 pt-16 bg-gradient-to-t from-[#22201E]/88 via-[#22201E]/40 to-transparent text-[#FAF8F5]">
            <p
              className="text-[11px] font-medium tracking-wide mb-0.5"
              style={{ color: item.accentHex }}
            >
              {item.locationTag}
            </p>
            <h3 className="font-editorial text-2xl font-medium leading-snug">
              {item.title}
            </h3>
            <p className="mt-1 text-xs text-[#FAF8F5]/80 leading-relaxed line-clamp-2">
              {item.subtitle}
            </p>
          </div>
        </div>
      </TiltCard>
    </Reveal>
  );
}

export function ShowcaseSection() {
  const { showcase, contact } = SITE_CONTENT;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);
  const stepLightbox = useCallback(
    (dir: 1 | -1) => {
      setSelectedIndex((prev) => {
        if (prev === null) return null;
        return (prev + dir + showcase.items.length) % showcase.items.length;
      });
    },
    [showcase.items.length]
  );

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") stepLightbox(1);
      if (e.key === "ArrowLeft") stepLightbox(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedIndex, closeLightbox, stepLightbox]);

  const selectedItem =
    selectedIndex !== null ? showcase.items[selectedIndex] : null;

  const [reelOne, reelTwo, folioStill, grandStage] = showcase.items;

  return (
    <section id="moments" className="relative py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:pl-16 lg:pr-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2.5 max-w-xl">
            <p
              className="text-[11px] uppercase tracking-[0.22em] font-semibold transition-colors duration-500"
              style={{ color: "var(--accent-line)" }}
            >
              {showcase.eyebrow}
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-medium text-[#22201E] leading-[1.08]">
              {showcase.title}
            </h2>
            <p className="text-[15.5px] text-[#6E675F] leading-relaxed">
              {showcase.subtitle}
            </p>
          </div>

          <a
            id="showcase-instagram-link"
            href={contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start md:self-auto inline-flex items-center gap-2.5 rounded-full bg-[#F3EFEA] hover:bg-[#EAE3DA] border border-[#22201E]/[0.05] px-5 py-3 text-xs font-medium text-[#22201E] transition-colors"
          >
            <InstagramIcon
              className="w-3.5 h-3.5"
              style={{ color: "var(--accent-line)" }}
            />
            <span>More Reels on {contact.instagramHandle}</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#6E675F]" />
          </a>
        </div>

        {/* Architecturally Aligned 3-Column Bento Grid (Flush Top & Bottom at 560px on Desktop!) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          <div className="md:col-span-4">
            <MomentCard
              item={reelOne}
              heightClass="h-[460px] md:h-[560px]"
              parallaxOffset={22}
              delay={0}
              onOpen={() => setSelectedIndex(0)}
              className="h-full"
            />
          </div>

          <div className="md:col-span-4">
            <MomentCard
              item={reelTwo}
              heightClass="h-[460px] md:h-[560px]"
              parallaxOffset={-22}
              delay={0.08}
              onOpen={() => setSelectedIndex(1)}
              className="h-full"
            />
          </div>

          <div className="md:col-span-4 flex flex-col gap-6 md:h-[560px]">
            <MomentCard
              item={folioStill}
              heightClass="h-[340px] md:h-[344px]"
              parallaxOffset={16}
              delay={0.14}
              onOpen={() => setSelectedIndex(2)}
              className="shrink-0"
            />

            <Reveal delay={0.18} className="flex-1">
              <div className="h-full rounded-[28px] bg-[#F3EFEA] border border-[#22201E]/[0.05] p-6 flex flex-col justify-between shadow-[0_14px_38px_-18px_rgba(34,32,30,0.08)]">
                <div className="space-y-2">
                  <p
                    className="text-[11px] uppercase tracking-[0.18em] font-semibold"
                    style={{ color: "var(--accent-line)" }}
                  >
                    Personal Touch
                  </p>
                  <p className="font-editorial italic text-xl leading-relaxed text-[#22201E]">
                    “Every family name is checked ahead of time, and every game
                    or cue is shaped around your crowd.”
                  </p>
                </div>
                <div className="pt-2 flex items-center justify-between">
                  <span className="text-[11px] text-[#6E675F]">
                    100% Tailored Run-of-Show
                  </span>
                  <ScriptFlourishSvg className="w-24 h-4" />
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Wide Rounded-[36px] Floral Stage Card with Parallax Window */}
        <Reveal delay={0.08} className="mt-6 sm:mt-8">
          <div
            id={`showcase-${grandStage.id}`}
            onClick={() => setSelectedIndex(3)}
            className="group relative rounded-[32px] sm:rounded-[36px] bg-[#F3EFEA] p-4 sm:p-6 cursor-pointer border border-[#22201E]/[0.05] shadow-[0_14px_45px_-20px_rgba(34,32,30,0.08)]"
          >
            <CornerFlourishes insetClass="inset-3 sm:inset-4" />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              <ParallaxWindow
                offset={24}
                className="lg:col-span-8 aspect-[16/9] w-full rounded-[24px] bg-[#EAE3DA]"
              >
                <Image
                  src={grandStage.posterSrc}
                  alt={grandStage.title}
                  fill
                  sizes="(max-width: 1024px) 95vw, 760px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </ParallaxWindow>

              <div className="lg:col-span-4 px-2 py-2 sm:px-4 space-y-3.5">
                <span
                  className="inline-block rounded-full px-3.5 py-1 text-[11px] font-medium"
                  style={{
                    backgroundColor: "var(--accent-soft)",
                    color: "var(--accent-line)",
                  }}
                >
                  {grandStage.eventTag} &bull; {grandStage.locationTag}
                </span>
                <h3 className="font-editorial text-3xl font-medium text-[#22201E] leading-tight">
                  {grandStage.title}
                </h3>
                <p className="text-sm leading-[1.8] text-[#6E675F]">
                  From cozy 80-guest blessings to 800-guest reception halls,
                  Roshni arrives early for soundcheck so everything flows
                  warmly from the very first welcome.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Soft Rounded-[28px] Lightbox Modal */}
      {selectedItem && (
        <div
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#22201E]/80 backdrop-blur-sm p-4 sm:p-6 animate-[fadeIn_200ms_ease-out]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-[28px] bg-[#FAF8F5] shadow-2xl"
          >
            <button
              id="showcase-modal-close"
              type="button"
              onClick={closeLightbox}
              aria-label="Close preview"
              className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF8F5]/90 text-[#22201E] hover:bg-[#F3EFEA] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-12">
              <div
                className={`sm:col-span-7 relative bg-[#22201E] ${
                  selectedItem.aspect === "vertical"
                    ? "aspect-[9/13]"
                    : "aspect-[4/3]"
                } w-full`}
              >
                <Image
                  src={selectedItem.posterSrc}
                  alt={selectedItem.title}
                  fill
                  sizes="(max-width: 768px) 95vw, 520px"
                  className="object-cover"
                />
              </div>

              <div className="sm:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <span
                    className="inline-block rounded-full px-3 py-1 text-[11px] font-medium"
                    style={{
                      backgroundColor: "var(--accent-soft)",
                      color: selectedItem.accentHex,
                    }}
                  >
                    {selectedItem.eventTag} &bull; {selectedItem.locationTag}
                  </span>
                  <h3 className="font-editorial text-3xl text-[#22201E] leading-snug">
                    {selectedItem.title}
                  </h3>
                  <p className="text-sm text-[#6E675F] leading-relaxed">
                    {selectedItem.subtitle}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between rounded-full bg-[#F3EFEA] px-4 py-2 text-xs text-[#6E675F]">
                    <button
                      type="button"
                      onClick={() => stepLightbox(-1)}
                      className="inline-flex items-center gap-1 hover:text-[#22201E] cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Prev</span>
                    </button>
                    <span className="tabular-nums text-[11px]">
                      {(selectedIndex ?? 0) + 1} / {showcase.items.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => stepLightbox(1)}
                      className="inline-flex items-center gap-1 hover:text-[#22201E] cursor-pointer"
                    >
                      <span>Next</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <a
                    href={selectedItem.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#22201E] text-[#FAF8F5] px-5 py-3.5 text-xs font-medium tracking-wide hover:bg-[#35312D] transition-colors"
                  >
                    <InstagramIcon className="w-3.5 h-3.5" />
                    <span>Watch on {contact.instagramHandle}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
