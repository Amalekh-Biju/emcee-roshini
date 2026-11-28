"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import { ArrowRight, Play } from "lucide-react";
import { SITE_CONTENT } from "@/data/content";
import { useAccent } from "@/context/AccentContext";
import { ArchedPortraitOverlay } from "@/components/SvgMotifs";
import { VoiceGreetingStamp } from "@/components/VoiceGreetingButton";
import { PluckableString } from "@/components/InteractivePrimitives";

export function HeroSection() {
  const { setActiveCategory } = useAccent();
  const { hero, brand } = SITE_CONTENT;
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) setActiveCategory("weddings");
      },
      { threshold: 0.45 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [setActiveCategory]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative pt-28 pb-6 sm:pt-34 sm:pb-10 lg:pt-36 lg:pb-12 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:pl-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Warm Invitation Opening Copy */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-7 animate-[fadeIn_500ms_ease-out]">
            <p
              className="text-[11px] sm:text-xs uppercase tracking-[0.2em] font-semibold transition-colors duration-500"
              style={{ color: "var(--accent-line)" }}
            >
              {hero.eyebrowPrefix} &bull; {brand.eventsHostedNumber}
              {brand.eventsHostedSuffix} {hero.eyebrowSuffix}
            </p>

            <div className="space-y-3">
              <h1 className="font-editorial text-[2.85rem] sm:text-6xl lg:text-[4.35rem] font-medium leading-[1.06] tracking-[-0.02em] text-[#22201E]">
                Turning Special Moments Into{" "}
                <em
                  className="italic font-normal transition-colors duration-500"
                  style={{ color: "var(--accent-line)" }}
                >
                  Shared Joy.
                </em>
              </h1>

              <p className="font-editorial italic text-2xl sm:text-[1.7rem] text-[#6E675F]">
                “{hero.subheadline}”
              </p>
            </div>

            <p className="max-w-xl text-base sm:text-[16.5px] leading-[1.8] text-[#6E675F]">
              {hero.description}
            </p>

            {/* Soft Rounded-Full CTAs */}
            <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <a
                id="hero-book-cta"
                href="#book"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#22201E] text-[#FAF8F5] px-7 py-4 text-[13px] font-medium tracking-wide hover:bg-[#35312D] transition-all duration-300 shadow-[0_10px_28px_-10px_rgba(34,32,30,0.35)]"
              >
                <span>{hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                id="hero-watch-cta"
                href="#moments"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#F3EFEA] hover:bg-[#EAE3DA] text-[#22201E] px-6 py-4 text-[13px] font-medium tracking-wide transition-colors duration-300"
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
            </div>

            {/* Rounded Voice Greeting Pill */}
            <VoiceGreetingStamp />
          </div>

          {/* Right Column: Soft Arched Stage Portrait + Champagne Gold SVG Trace */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
            <div className="w-full max-w-[385px] sm:max-w-[400px]">
              <div className="relative">
                <ArchedPortraitOverlay />

                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[999px] rounded-b-[28px] bg-[#F3EFEA] shadow-[0_18px_50px_-20px_rgba(34,32,30,0.16)]">
                  <Image
                    src={hero.portraitSrc}
                    alt={hero.portraitAlt}
                    fill
                    priority
                    sizes="(max-width: 768px) 90vw, 400px"
                    className="object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.03]"
                  />
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 px-2 text-xs text-[#6E675F]">
                <span className="font-editorial italic text-lg text-[#22201E]">
                  {brand.fullName}
                </span>
                <span className="text-[11px] tracking-wide">
                  {hero.portraitCaption}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Pluckable Soundwave Thread */}
        <div className="mt-10 sm:mt-12">
          <PluckableString label="Pluck the golden thread" />
        </div>
      </div>
    </section>
  );
}
