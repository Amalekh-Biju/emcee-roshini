"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { SITE_CONTENT } from "@/data/content";
import { useAccent } from "@/context/AccentContext";
import { ArchedPortraitOverlay } from "@/components/SvgMotifs";
import { VoiceGreetingButton } from "@/components/VoiceGreetingButton";
import {
  MagneticWrapper,
  PluckableString,
} from "@/components/InteractivePrimitives";

export function HeroSection() {
  const { setActiveCategory } = useAccent();
  const { hero, brand } = SITE_CONTENT;

  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Subtle counter-parallax on portrait & text as user scrolls
  const imageParallaxY = useTransform(scrollYProgress, [0, 1], ["-3%", "9%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.11]);
  const copyParallaxY = useTransform(scrollYProgress, [0, 1], ["0px", "28px"]);

  return (
    <motion.section
      ref={sectionRef}
      id="top"
      onViewportEnter={() => setActiveCategory("weddings")}
      viewport={{ amount: 0.45 }}
      className="relative pt-28 pb-8 sm:pt-34 sm:pb-12 lg:pt-38 lg:pb-14 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Masked Typography Reveal + Magnetic Controls */}
          <motion.div
            style={{ y: copyParallaxY }}
            className="lg:col-span-7 space-y-6 sm:space-y-7"
          >
            {/* Eyebrow */}
            <div className="overflow-hidden">
              <motion.div
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-3"
              >
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-block h-[1px] w-8 origin-left"
                  style={{ backgroundColor: "var(--accent-line)" }}
                  aria-hidden="true"
                />
                <p
                  className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em]"
                  style={{ color: "var(--accent-line)" }}
                >
                  {hero.eyebrowPrefix} &bull; {brand.eventsHostedNumber}
                  {brand.eventsHostedSuffix} {hero.eyebrowSuffix}
                </p>
              </motion.div>
            </div>

            {/* Masked Line-by-Line H1 Editorial Headline */}
            <div className="space-y-3">
              <h1 className="font-editorial text-[2.85rem] sm:text-6xl lg:text-[4.35rem] font-medium leading-[1.04] tracking-[-0.022em] text-[#22201E]">
                {hero.headlineLines.map((line, idx) => (
                  <span key={idx} className="block overflow-hidden pb-1">
                    <motion.span
                      className="block"
                      initial={{ y: "110%", rotate: 1.2 }}
                      animate={{ y: "0%", rotate: 0 }}
                      transition={{
                        duration: 0.95,
                        delay: 0.08 + idx * 0.11,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      {line}
                    </motion.span>
                  </span>
                ))}
              </h1>

              <div className="overflow-hidden pt-0.5">
                <motion.p
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.85,
                    delay: 0.28,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="font-editorial italic text-2xl sm:text-[1.7rem] text-[#6E675F] leading-snug"
                >
                  {hero.subheadline}
                </motion.p>
              </div>
            </div>

            {/* Grounded Human Intro */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.85,
                delay: 0.36,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="max-w-xl text-base sm:text-[16.5px] leading-[1.78] text-[#6E675F]"
            >
              {hero.description}
            </motion.p>

            {/* Magnetic Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.85,
                delay: 0.44,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-1"
            >
              <MagneticWrapper strength={0.24}>
                <a
                  id="hero-book-cta"
                  href="#book"
                  className="group relative inline-flex w-full sm:w-auto items-center justify-center gap-3 overflow-hidden rounded-full bg-[#22201E] text-[#FAF8F5] px-8 py-4 text-xs font-medium tracking-[0.14em] uppercase"
                >
                  <span
                    className="pointer-events-none absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{ backgroundColor: "var(--accent-line)" }}
                  />
                  <span className="relative z-10">{hero.primaryCta}</span>
                  <ArrowRight className="relative z-10 w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </MagneticWrapper>

              <MagneticWrapper strength={0.18}>
                <a
                  id="hero-watch-cta"
                  href="#moments"
                  className="group inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-transparent text-[#22201E] px-6 py-4 text-xs font-medium tracking-[0.14em] uppercase border border-[#22201E]/20 transition-colors duration-300 hover:border-[#22201E]/55 hover:bg-[#F3EFEA]/70"
                >
                  <span
                    className="flex h-5 w-5 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110"
                    style={{
                      backgroundColor: "var(--accent-soft)",
                      color: "var(--accent-line)",
                    }}
                  >
                    <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                  </span>
                  <span>{hero.secondaryCta}</span>
                </a>
              </MagneticWrapper>
            </motion.div>

            {/* Voice Cue Signature */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.85,
                delay: 0.54,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <VoiceGreetingButton />
            </motion.div>
          </motion.div>

          {/* Right Column: Curtain-Revealed Parallax Arch Portrait */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
            <div className="w-full max-w-[390px] sm:max-w-[410px]">
              <div className="relative">
                <ArchedPortraitOverlay />

                <motion.div
                  initial={{ clipPath: "inset(100% 0% 0% 0% round 999px 999px 14px 14px)" }}
                  animate={{ clipPath: "inset(0% 0% 0% 0% round 999px 999px 14px 14px)" }}
                  transition={{
                    duration: 1.25,
                    delay: 0.14,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[999px] rounded-b-[14px] bg-[#EAE3DA]"
                >
                  <motion.div
                    style={{ y: imageParallaxY, scale: imageScale }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={hero.portraitSrc}
                      alt={hero.portraitAlt}
                      fill
                      priority
                      sizes="(max-width: 768px) 90vw, 420px"
                      className="object-cover object-top"
                    />
                  </motion.div>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#22201E]/22 to-transparent" />
                </motion.div>
              </div>

              {/* Editorial Colophon Below Gold Arch */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.85 }}
                className="mt-7 flex items-center justify-between gap-4 px-1 text-xs text-[#6E675F]"
              >
                <span className="font-editorial italic text-lg text-[#22201E]/90 shrink-0">
                  {brand.fullName}
                </span>
                <span className="uppercase tracking-[0.16em] text-[10px] text-right">
                  {hero.portraitCaption}
                </span>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Interactive Pluckable Soundwave Bridge */}
        <div className="mt-10 sm:mt-14">
          <PluckableString label="Interactive Thread — Brush to Strum" />
        </div>
      </div>
    </motion.section>
  );
}
