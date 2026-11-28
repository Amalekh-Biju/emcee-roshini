"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { SITE_CONTENT, type ShowcaseItem } from "@/data/content";
import { CornerFlourishes, InstagramIcon } from "@/components/SvgMotifs";
import { Reveal } from "@/components/InteractivePrimitives";

function PlateCard({
  item,
  plateNum,
  aspectClass,
  delay = 0,
  onOpen,
  className = "",
}: {
  item: ShowcaseItem;
  plateNum: string;
  aspectClass: string;
  delay?: number;
  onOpen: () => void;
  className?: string;
}) {
  return (
    <Reveal delay={delay}>
      <figure
        id={`showcase-${item.id}`}
        data-cursor={item.type === "reel" ? "WATCH REEL" : "VIEW PLATE"}
        onClick={onOpen}
        className={`group cursor-pointer ${className}`}
      >
      {/* Sharp Matted Frame */}
      <div className="bg-[#F3EFEA] p-2.5 border border-[#22201E]/10 transition-colors duration-500 group-hover:border-[#22201E]/28">
        <div className={`relative ${aspectClass} w-full overflow-hidden bg-[#EAE3DA]`}>
          <Image
            src={item.posterSrc}
            alt={item.title}
            fill
            sizes="(max-width: 768px) 92vw, 400px"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />

          {/* Subtle Reel Badge (CSS-only equalizer on hover) */}
          {item.type === "reel" && (
            <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 bg-[#22201E]/75 backdrop-blur-sm px-2.5 py-1 text-[9.5px] uppercase tracking-[0.18em] text-[#FAF8F5]">
                <Play className="w-2.5 h-2.5 fill-current" />
                <span>{item.duration}</span>
              </span>

              <span
                className="flex items-end gap-[2px] h-3 px-2 py-0.5 bg-[#22201E]/65 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                aria-hidden="true"
              >
                {[50, 95, 65, 100].map((h, i) => (
                  <span
                    key={i}
                    className="w-[1.5px] eq-bar"
                    style={{
                      height: `${h}%`,
                      backgroundColor: item.accentHex,
                      animationDelay: `${i * 0.12}s`,
                    }}
                  />
                ))}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Museum / Editorial Plate Caption Underneath */}
      <figcaption className="mt-3.5 space-y-1 px-0.5">
        <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#6E675F]">
          <span style={{ color: "var(--accent-line)" }}>
            Plate {plateNum} &mdash; {item.locationTag}
          </span>
          <span>{item.eventTag}</span>
        </div>
        <h3 className="font-editorial text-2xl text-[#22201E] group-hover:underline underline-offset-4">
          {item.title}
        </h3>
        <p className="text-xs text-[#6E675F] leading-relaxed">
          {item.subtitle}
        </p>
      </figcaption>
      </figure>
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
    <section id="moments" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Editorial Masthead */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#22201E]/12 mb-14">
          <div>
            <p
              className="text-[10.5px] uppercase tracking-[0.24em] font-medium mb-2.5"
              style={{ color: "var(--accent-line)" }}
            >
              Moments in Motion
            </p>
            <h2 className="font-editorial text-4xl sm:text-6xl font-normal tracking-[-0.02em] text-[#22201E] leading-[1.02]">
              Glimpses <em className="italic">On Stage.</em>
            </h2>
          </div>

          <a
            id="showcase-instagram-link"
            href={contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group self-start md:self-auto inline-flex items-center gap-2.5 py-1.5 border-b border-[#22201E]/25 hover:border-[#22201E] text-xs uppercase tracking-[0.18em] text-[#22201E] transition-colors"
          >
            <InstagramIcon
              className="w-3.5 h-3.5"
              style={{ color: "var(--accent-line)" }}
            />
            <span>Archive on {contact.instagramHandle}</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Staggered Asymmetric Editorial Contact Sheet */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="md:col-span-4">
            <PlateCard
              item={reelOne}
              plateNum="I"
              aspectClass="aspect-[9/15]"
              delay={0}
              onOpen={() => setSelectedIndex(0)}
            />
          </div>

          <div className="md:col-span-4 md:mt-16">
            <PlateCard
              item={reelTwo}
              plateNum="II"
              aspectClass="aspect-[9/15]"
              delay={0.1}
              onOpen={() => setSelectedIndex(1)}
            />
          </div>

          <div className="md:col-span-4 space-y-8">
            <PlateCard
              item={folioStill}
              plateNum="III"
              aspectClass="aspect-[3/4]"
              delay={0.18}
              onOpen={() => setSelectedIndex(2)}
            />

            <div
              className="border-l pl-5 py-1 space-y-2"
              style={{ borderColor: "var(--accent-line)" }}
            >
              <p className="font-editorial italic text-xl leading-relaxed text-[#22201E]">
                “Every family name is phonetic-checked ahead of time, and every
                stage transition is walked through before the doors open.”
              </p>
            </div>
          </div>
        </div>

        {/* Wide Cinema Plate IV */}
        <Reveal delay={0.08} className="mt-16 sm:mt-20">
          <figure
            id={`showcase-${grandStage.id}`}
            data-cursor="OPEN FRAME"
            onClick={() => setSelectedIndex(3)}
            className="group cursor-pointer"
          >
          <div className="relative mx-2">
            <CornerFlourishes insetClass="-inset-2.5" />
            <div className="bg-[#F3EFEA] p-3 border border-[#22201E]/10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-8 relative aspect-[16/9] w-full overflow-hidden bg-[#EAE3DA]">
                <Image
                  src={grandStage.posterSrc}
                  alt={grandStage.title}
                  fill
                  sizes="(max-width: 1024px) 95vw, 760px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <figcaption className="lg:col-span-4 p-4 sm:p-6 space-y-4">
                <p
                  className="text-[10px] uppercase tracking-[0.22em]"
                  style={{ color: "var(--accent-line)" }}
                >
                  Plate IV &mdash; {grandStage.locationTag}
                </p>
                <h3 className="font-editorial text-3xl text-[#22201E] leading-tight">
                  {grandStage.title}
                </h3>
                <p className="text-sm leading-[1.8] text-[#6E675F]">
                  Arriving early for soundcheck means wireless mic gain, walk-up
                  music cues, and spotlight angles are settled calmly before the
                  first guest steps in.
                </p>
                <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#22201E] pt-1 border-b border-[#22201E]/30 pb-0.5">
                  <span>Inspect Full Plate</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </figcaption>
            </div>
          </div>
          </figure>
        </Reveal>
      </div>

      {/* Sharp Editorial Lightbox */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#22201E]/88 backdrop-blur-sm p-4 sm:p-6"
          >
            <motion.div
              key={selectedItem.id}
              initial={{ scale: 0.97, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.98, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl bg-[#FAF8F5] border border-[#22201E]/20"
            >
              <button
                id="showcase-modal-close"
                type="button"
                onClick={closeLightbox}
                aria-label="Close preview"
                className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center bg-[#FAF8F5] text-[#22201E] border border-[#22201E]/15 hover:bg-[#F3EFEA] cursor-pointer"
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
                    <p
                      className="text-[10px] uppercase tracking-[0.22em]"
                      style={{ color: selectedItem.accentHex }}
                    >
                      {selectedItem.eventTag} &bull; {selectedItem.locationTag}
                    </p>
                    <h3 className="font-editorial text-3xl text-[#22201E] leading-snug">
                      {selectedItem.title}
                    </h3>
                    <p className="text-sm text-[#6E675F] leading-relaxed">
                      {selectedItem.subtitle}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-y border-[#22201E]/12 py-2.5 text-xs text-[#6E675F]">
                      <button
                        type="button"
                        onClick={() => stepLightbox(-1)}
                        className="inline-flex items-center gap-1 hover:text-[#22201E] cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        <span>Previous</span>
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
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#22201E] text-[#FAF8F5] px-5 py-3.5 text-[11px] uppercase tracking-[0.18em] hover:bg-[#35312D] transition-colors"
                    >
                      <InstagramIcon className="w-3.5 h-3.5" />
                      <span>Watch on {contact.instagramHandle}</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
