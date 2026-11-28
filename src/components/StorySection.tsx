"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SITE_CONTENT } from "@/data/content";
import { useAccent } from "@/context/AccentContext";
import { SoundwaveDivider, CornerFlourishes } from "@/components/SvgMotifs";
import {
  AnimatedCounter,
  Reveal,
} from "@/components/InteractivePrimitives";

type StoryLang = "en" | "ml";

export function StorySection() {
  const [lang, setLang] = useState<StoryLang>("en");
  const { setActiveCategory } = useAccent();
  const sectionRef = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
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
    <section
      ref={sectionRef}
      id="story"
      className="relative py-20 sm:py-28"
    >
      <Reveal className="mx-auto max-w-4xl px-5 sm:px-8">
        {/* Printed Cotton-Linen Programme Sheet */}
        <div className="relative bg-[#F3EFEA] px-6 py-14 sm:px-14 sm:py-20 border border-[#22201E]/10">
          <CornerFlourishes insetClass="inset-3 sm:inset-4" />

          {/* Top Centered Ornament + Typographic Language Switch */}
          <div className="relative z-10 flex flex-col items-center text-center space-y-5">
            <p
              className="text-[10.5px] uppercase tracking-[0.26em] font-medium"
              style={{ color: "var(--accent-line)" }}
            >
              Behind the Microphone
            </p>

            {/* Clean Typographic Switch: [ English  /  മലയാളം ] */}
            <div
              role="group"
              aria-label="Choose story language"
              className="inline-flex items-center gap-4 text-sm border-y border-[#22201E]/12 px-5 py-2"
            >
              <button
                id="story-lang-en"
                type="button"
                onClick={() => setLang("en")}
                aria-pressed={lang === "en"}
                className={`relative py-0.5 transition-colors cursor-pointer font-editorial text-lg ${
                  lang === "en"
                    ? "text-[#22201E] font-semibold"
                    : "text-[#6E675F] hover:text-[#22201E]"
                }`}
              >
                <span>English</span>
                {lang === "en" && (
                  <motion.span
                    layoutId="story-lang-underline"
                    className="absolute inset-x-0 -bottom-1 h-[1.5px]"
                    style={{ backgroundColor: "var(--accent-line)" }}
                  />
                )}
              </button>

              <span className="text-[#22201E]/25 select-none">/</span>

              <button
                id="story-lang-ml"
                type="button"
                onClick={() => setLang("ml")}
                aria-pressed={lang === "ml"}
                className={`relative py-0.5 transition-colors cursor-pointer font-ml text-sm ${
                  lang === "ml"
                    ? "text-[#22201E] font-semibold"
                    : "text-[#6E675F] hover:text-[#22201E]"
                }`}
              >
                <span>മലയാളം</span>
                {lang === "ml" && (
                  <motion.span
                    layoutId="story-lang-underline"
                    className="absolute inset-x-0 -bottom-1 h-[1.5px]"
                    style={{ backgroundColor: "var(--accent-line)" }}
                  />
                )}
              </button>
            </div>
          </div>

          {/* Personal Letter Prose */}
          <AnimatePresence mode="wait">
            <motion.div
              key={lang}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 mt-10 sm:mt-12 max-w-2xl mx-auto"
            >
              <div className="text-center space-y-2.5 mb-10">
                <h2
                  className={`${
                    isMalayalam
                      ? "font-ml text-3xl sm:text-[2.5rem] leading-[1.35]"
                      : "font-editorial text-4xl sm:text-5xl leading-[1.08]"
                  } font-normal text-[#22201E]`}
                >
                  {currentStory.title}
                </h2>
                <p
                  className={`${
                    isMalayalam
                      ? "font-ml text-sm sm:text-base"
                      : "font-editorial italic text-xl"
                  } text-[#6E675F]`}
                >
                  {currentStory.subtitle}
                </p>
              </div>

              <blockquote
                className={`text-center mb-10 px-2 sm:px-6 ${
                  isMalayalam
                    ? "font-ml text-lg sm:text-xl leading-[1.9]"
                    : "font-editorial italic text-2xl sm:text-[1.7rem] leading-[1.42]"
                } text-[#22201E]`}
              >
                “{currentStory.leadQuote}”
              </blockquote>

              <div
                className={`space-y-6 text-[#22201E]/88 ${
                  isMalayalam
                    ? "font-ml text-[16px] sm:text-[17px] leading-[2.05]"
                    : "text-[16px] sm:text-[16.5px] leading-[1.88]"
                }`}
              >
                {currentStory.chapters.map((ch, idx) => (
                  <p
                    key={idx}
                    className={idx === 0 && !isMalayalam ? "story-dropcap" : ""}
                  >
                    {ch.body}
                  </p>
                ))}
              </div>

              {/* Handwritten-Style Italic Sign-Off */}
              <div className="mt-10 text-right">
                <p
                  className={`${
                    isMalayalam
                      ? "font-ml text-lg font-medium"
                      : "font-editorial italic text-3xl"
                  } text-[#22201E]`}
                >
                  &mdash; {currentStory.signature}
                </p>
                <p
                  className={`text-[11px] text-[#6E675F] mt-1 ${
                    isMalayalam ? "font-ml" : "uppercase tracking-[0.2em]"
                  }`}
                >
                  {currentStory.signatureRole}
                </p>
              </div>

              <SoundwaveDivider className="my-10" />

              {/* Minimalist Hairline Ledger */}
              <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#22201E]/12 text-center">
                {currentStory.stats.map((stat, idx) => (
                  <div key={idx} className="py-4 sm:py-1 sm:px-4">
                    <p className="font-editorial text-4xl font-normal text-[#22201E]">
                      <AnimatedCounter
                        value={stat.number}
                        suffix={stat.suffix}
                      />
                    </p>
                    <p
                      className={`mt-1 text-xs uppercase tracking-[0.16em] font-medium text-[#22201E] ${
                        isMalayalam ? "font-ml normal-case tracking-normal text-sm" : ""
                      }`}
                    >
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Reveal>
    </section>
  );
}
