"use client";

import React, { useState, useRef, useEffect } from "react";
import { SITE_CONTENT } from "@/data/content";
import { useAccent } from "@/context/AccentContext";
import {
  SoundwaveDivider,
  CornerFlourishes,
  AnimatedMicCrest,
  ScriptFlourishSvg,
} from "@/components/SvgMotifs";
import { AnimatedCounter, Reveal } from "@/components/InteractivePrimitives";

type StoryLang = "en" | "ml";

export function StorySection() {
  const [lang, setLang] = useState<StoryLang>("en");
  const { setActiveCategory } = useAccent();
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) setActiveCategory("weddings");
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [setActiveCategory]);

  const currentStory = SITE_CONTENT.story[lang];
  const isMalayalam = lang === "ml";

  return (
    <section ref={sectionRef} id="story" className="relative py-12 sm:py-16">
      <Reveal className="mx-auto max-w-6xl px-5 sm:px-8 lg:pl-16 lg:pr-8">
        {/* Soft Rounded-[36px] Linen Invitation Card — Aligned with All Sections */}
        <div className="relative rounded-[32px] sm:rounded-[36px] bg-[#F3EFEA] px-6 py-12 sm:px-12 lg:px-16 sm:py-16 border border-[#22201E]/[0.05] shadow-[0_14px_45px_-20px_rgba(34,32,30,0.08)]">
          <CornerFlourishes insetClass="inset-3.5 sm:inset-5" />

          {/* Top Bar: Animated Mic Crest + Eyebrow + Uniform [ English | മലയാളം ] Pill Toggle */}
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-[#22201E]/[0.07]">
            <div className="inline-flex items-center gap-3">
              <AnimatedMicCrest className="w-9 h-9 shrink-0" />
              <p
                className="text-[11px] uppercase tracking-[0.22em] font-semibold transition-colors duration-500"
                style={{ color: "var(--accent-line)" }}
              >
                {SITE_CONTENT.story.eyebrow}
              </p>
            </div>

            {/* Equal-Width Rounded Pill Toggle */}
            <div
              role="group"
              aria-label="Story Language Selector"
              className="grid grid-cols-2 self-start sm:self-auto rounded-full bg-[#FAF8F5] p-1 border border-[#22201E]/[0.05] shadow-[0_2px_10px_rgba(34,32,30,0.04)] min-w-[208px]"
            >
              <button
                id="story-lang-en"
                type="button"
                onClick={() => setLang("en")}
                aria-pressed={lang === "en"}
                className={`px-4 py-1.5 rounded-full text-xs font-medium text-center transition-all duration-250 cursor-pointer ${
                  lang === "en"
                    ? "bg-[#22201E] text-[#FAF8F5]"
                    : "text-[#6E675F] hover:text-[#22201E]"
                }`}
              >
                English
              </button>

              <button
                id="story-lang-ml"
                type="button"
                onClick={() => setLang("ml")}
                aria-pressed={lang === "ml"}
                className={`px-4 py-1.5 rounded-full text-xs font-medium font-ml text-center transition-all duration-250 cursor-pointer ${
                  lang === "ml"
                    ? "bg-[#22201E] text-[#FAF8F5]"
                    : "text-[#6E675F] hover:text-[#22201E]"
                }`}
              >
                മലയാളം
              </button>
            </div>
          </div>

          {/* Heartfelt Narrative */}
          <div
            key={lang}
            className="relative z-10 mt-9 sm:mt-11 max-w-3xl mx-auto animate-[fadeIn_320ms_ease-out]"
          >
            <div className="space-y-2 mb-7">
              <h2
                className={`${
                  isMalayalam
                    ? "font-ml text-3xl sm:text-[2.5rem] leading-[1.35]"
                    : "font-editorial text-4xl sm:text-5xl leading-[1.1]"
                } font-medium text-[#22201E]`}
              >
                {currentStory.title}
              </h2>
              <p
                className={`${
                  isMalayalam
                    ? "font-ml text-sm sm:text-base"
                    : "font-editorial italic text-xl sm:text-2xl"
                } text-[#6E675F]`}
              >
                {currentStory.subtitle}
              </p>
            </div>

            <blockquote
              className={`my-7 rounded-2xl bg-[#FAF8F5]/85 border border-[#22201E]/[0.04] px-5 py-4 sm:px-7 sm:py-5 ${
                isMalayalam
                  ? "font-ml text-base sm:text-lg leading-[1.9]"
                  : "font-editorial italic text-2xl sm:text-[1.65rem] leading-[1.42]"
              } text-[#22201E]`}
            >
              “{currentStory.leadQuote}”
            </blockquote>

            <div
              className={`space-y-5 text-[#22201E]/88 min-h-[250px] ${
                isMalayalam
                  ? "font-ml text-[16px] sm:text-[17px] leading-[2.05]"
                  : "text-[16px] sm:text-[16.5px] leading-[1.85]"
              }`}
            >
              {currentStory.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className={idx === 0 && !isMalayalam ? "story-dropcap" : ""}
                >
                  {para}
                </p>
              ))}
            </div>

            <div className="mt-8 flex flex-col items-end gap-1.5">
              <p
                className={`${
                  isMalayalam
                    ? "font-ml text-base font-medium"
                    : "font-editorial italic text-2xl"
                } text-[#22201E]`}
              >
                &mdash; {currentStory.signature}
              </p>
              <ScriptFlourishSvg className="w-28 h-5" />
            </div>

            <SoundwaveDivider className="my-8" />

            {/* 3 Equal-Height Uniform Rounded Alabaster Stat Boxes */}
            <div className="grid grid-cols-1 sm:grid-cols-3 auto-rows-fr gap-3.5">
              {currentStory.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="h-full min-h-[118px] rounded-2xl bg-[#FAF8F5] border border-[#22201E]/[0.04] px-5 py-5 flex flex-col items-center justify-center text-center"
                >
                  <p className="font-editorial text-3xl sm:text-4xl font-medium text-[#22201E]">
                    <AnimatedCounter value={stat.number} suffix={stat.suffix} />
                  </p>
                  <p
                    className={`mt-1.5 text-sm font-medium text-[#22201E] ${
                      isMalayalam ? "font-ml" : ""
                    }`}
                  >
                    {stat.label}
                  </p>
                  <p
                    className={`mt-0.5 text-xs text-[#6E675F] ${
                      isMalayalam ? "font-ml" : ""
                    }`}
                  >
                    {stat.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
