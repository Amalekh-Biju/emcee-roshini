"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { SITE_CONTENT } from "@/data/content";
import { useAccent } from "@/context/AccentContext";
import { ArchedPortraitOverlay } from "@/components/SvgMotifs";
import { VoiceGreetingButton } from "@/components/VoiceGreetingButton";

export function HeroSection() {
  const { setActiveCategory } = useAccent();
  const { hero, brand } = SITE_CONTENT;

  return (
    <motion.section
      id="top"
      onViewportEnter={() => setActiveCategory("weddings")}
      viewport={{ amount: 0.45 }}
      className="relative pt-28 pb-16 sm:pt-34 sm:pb-22 lg:pt-38 lg:pb-26 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Opening Cue Copy */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-7">
            {/* Small uppercase eyebrow in gold (clean typography, no biscuit pill) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3"
            >
              <span
                className="inline-block h-[1px] w-7"
                style={{ backgroundColor: "var(--accent-line)" }}
                aria-hidden="true"
              />
              <p
                className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em]"
                style={{ color: "var(--accent-line)" }}
              >
                {hero.eyebrowPrefix} &bull; {brand.eventsHostedCount}{" "}
                {hero.eyebrowSuffix}
              </p>
            </motion.div>

            {/* Single H1 Editorial Headline */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.85,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="space-y-3"
            >
              <h1 className="font-editorial text-[2.75rem] sm:text-6xl lg:text-[4.15rem] font-medium leading-[1.06] tracking-[-0.02em] text-[#22201E]">
                {hero.headline}
              </h1>
              <p className="font-editorial italic text-2xl sm:text-[1.75rem] text-[#6E675F] leading-snug">
                {hero.poeticSubheadline}
              </p>
            </motion.div>

            {/* 2-line Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.85,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="max-w-xl text-base sm:text-[17px] leading-[1.75] text-[#6E675F]"
            >
              {hero.description}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.85,
                delay: 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1"
            >
              <a
                id="hero-book-cta"
                href="#book"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#22201E] text-[#FAF8F5] px-7 py-4 text-[13px] font-medium tracking-[0.08em] uppercase hover:bg-[#35312D] transition-all duration-300"
              >
                <span>{hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                id="hero-watch-cta"
                href="#moments"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-transparent text-[#22201E] px-6 py-4 text-[13px] font-medium tracking-[0.08em] uppercase border transition-all duration-300 hover:bg-[#F3EFEA]"
                style={{ borderColor: "rgba(34, 32, 30, 0.24)" }}
              >
                <span
                  className="flex h-5 w-5 items-center justify-center rounded-full"
                  style={{
                    backgroundColor: "var(--accent-soft)",
                    color: "var(--accent-line)",
                  }}
                >
                  <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                </span>
                <span>{hero.secondaryCta}</span>
              </a>
            </motion.div>

            {/* Special Touch: Tap to hear Roshni's stage cue */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.85,
                delay: 0.42,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <VoiceGreetingButton />
            </motion.div>
          </div>

          {/* Right Column: Arched Stage Portrait + Animated Champagne Gold SVG Trace */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 1.05,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-5 flex flex-col items-center lg:items-end"
          >
            <div className="w-full max-w-[390px] sm:max-w-[410px]">
              <div className="relative">
                {/* Animated SVG Arch Line & Microphone Soundwave */}
                <ArchedPortraitOverlay />

                {/* Soft Arched Editorial Crop */}
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[999px] rounded-b-[14px] bg-[#F3EFEA]">
                  <Image
                    src={hero.portraitSrc}
                    alt={hero.portraitAlt}
                    fill
                    priority
                    sizes="(max-width: 768px) 90vw, 420px"
                    className="object-cover object-top transition-transform duration-1000 hover:scale-[1.02]"
                  />
                  {/* Subtle warm vignette at bottom edge only */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#22201E]/25 to-transparent" />
                </div>
              </div>

              {/* Quiet Editorial Caption Below Gold Arch Frame */}
              <div className="mt-7 flex items-center justify-between gap-4 px-1 text-xs text-[#6E675F]">
                <span className="font-editorial italic text-lg text-[#22201E]/90 shrink-0">
                  {brand.fullName}
                </span>
                <span className="uppercase tracking-[0.15em] text-[10px] text-right">
                  {hero.portraitCaption}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
