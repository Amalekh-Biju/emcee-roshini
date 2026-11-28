"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { SITE_CONTENT } from "@/data/content";
import { useAccent } from "@/context/AccentContext";
import { ArchedPortraitOverlay } from "@/components/SvgMotifs";
import { VoiceGreetingStamp } from "@/components/VoiceGreetingButton";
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

  // GPU-only transform parallax (locked 120fps, zero repaint)
  const portraitY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);

  React.useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) setActiveCategory("weddings");
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [setActiveCategory]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative pt-28 pb-8 sm:pt-34 sm:pb-12 lg:pt-36 lg:pb-14 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-end">
          {/* Left Column: Editorial Poster Typography */}
          <div className="lg:col-span-7 space-y-8 pb-2">
            {/* Quiet Small-Caps Dateline */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="text-[11px] uppercase tracking-[0.24em] font-medium"
              style={{ color: "var(--accent-line)" }}
            >
              {hero.eyebrowPrefix} &mdash; {brand.eventsHostedNumber}
              {brand.eventsHostedSuffix} {hero.eyebrowSuffix}
            </motion.p>

            {/* Expressive Mixed Roman & Italic Editorial H1 */}
            <h1 className="font-editorial text-[3.2rem] sm:text-[4.5rem] lg:text-[5.15rem] font-normal leading-[0.97] tracking-[-0.025em] text-[#22201E]">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                >
                  Your Trusted
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{
                    duration: 0.9,
                    delay: 0.09,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <em className="italic font-normal" style={{ color: "var(--accent-line)" }}>
                    Voice
                  </em>{" "}
                  for Special
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-2">
                <motion.span
                  className="block"
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{
                    duration: 0.9,
                    delay: 0.18,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  Moments.
                </motion.span>
              </span>
            </h1>

            {/* Editorial Lead Copy */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.85,
                delay: 0.28,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="max-w-lg space-y-3 border-l pl-5"
              style={{ borderColor: "var(--accent-line)" }}
            >
              <p className="font-editorial italic text-2xl text-[#22201E]">
                {hero.subheadline}
              </p>
              <p className="text-[15.5px] leading-[1.8] text-[#6E675F]">
                {hero.description}
              </p>
            </motion.div>

            {/* Architectural Stationery Actions + Rotating Voice Seal */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.85,
                delay: 0.38,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="pt-2 flex flex-wrap items-center gap-x-8 gap-y-5"
            >
              <MagneticWrapper strength={0.2}>
                <a
                  id="hero-book-cta"
                  href="#book"
                  className="group relative inline-flex items-center gap-4 overflow-hidden bg-[#22201E] text-[#FAF8F5] px-7 py-4 text-[11.5px] font-medium uppercase tracking-[0.2em]"
                >
                  <span
                    className="pointer-events-none absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{ backgroundColor: "var(--accent-line)" }}
                  />
                  <span className="relative z-10">{hero.primaryCta}</span>
                  <ArrowRight className="relative z-10 w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </MagneticWrapper>

              <a
                id="hero-watch-cta"
                href="#moments"
                className="group inline-flex items-center gap-2 py-2 text-[11.5px] font-medium uppercase tracking-[0.18em] text-[#22201E] border-b border-[#22201E]/30 hover:border-[#22201E] transition-colors"
              >
                <span>{hero.secondaryCta}</span>
                <ArrowDownRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <VoiceGreetingStamp />
            </motion.div>
          </div>

          {/* Right Column: Die-Cut Cathedral Arch Portrait (GPU Curtain Unveil) */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
            <div className="w-full max-w-[390px] sm:max-w-[405px]">
              <div className="relative">
                <ArchedPortraitOverlay />

                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[999px] bg-[#EAE3DA]">
                  {/* GPU scaleY paper curtain — silky 120fps unveil without clipPath rasterization */}
                  <motion.div
                    initial={{ scaleY: 1 }}
                    animate={{ scaleY: 0 }}
                    transition={{
                      duration: 1.1,
                      delay: 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="pointer-events-none absolute inset-0 z-10 origin-top bg-[#FAF8F5]"
                  />

                  <motion.div
                    style={{ y: portraitY }}
                    className="relative h-[108%] -top-[4%] w-full will-change-transform"
                  >
                    <Image
                      src={hero.portraitSrc}
                      alt={hero.portraitAlt}
                      fill
                      priority
                      sizes="(max-width: 768px) 90vw, 410px"
                      className="object-cover object-top"
                    />
                  </motion.div>
                </div>
              </div>

              <div className="mt-6 flex items-baseline justify-between gap-4 px-0.5 text-xs text-[#6E675F]">
                <span className="font-editorial italic text-lg text-[#22201E]">
                  {brand.fullName}
                </span>
                <span className="uppercase tracking-[0.18em] text-[9.5px]">
                  {hero.portraitCaption}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Pluckable Acoustic Thread Bridge */}
        <div className="mt-12 sm:mt-16">
          <PluckableString label="Drag or brush across the thread" />
        </div>
      </div>
    </section>
  );
}
