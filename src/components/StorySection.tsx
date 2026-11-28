"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SITE_CONTENT } from "@/data/content";
import { useAccent } from "@/context/AccentContext";
import {
  AnimatedCounter,
  ScrollIlluminatedQuote,
} from "@/components/InteractivePrimitives";

type StoryLang = "en" | "ml";

export function StorySection() {
  const [lang, setLang] = useState<StoryLang>("en");
  const [activeChapter, setActiveChapter] = useState<number>(0);
  const { setActiveCategory } = useAccent();

  const currentStory = SITE_CONTENT.story[lang];
  const isMalayalam = lang === "ml";

  return (
    <motion.section
      id="story"
      onViewportEnter={() => setActiveCategory("weddings")}
      viewport={{ amount: 0.3 }}
      className="relative bg-[#F3EFEA] border-y border-[#22201E]/10 py-22 sm:py-30"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Header Bar + Bilingual [ English | മലയാളം ] Switch */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10 border-b border-[#22201E]/10">
          <div className="space-y-2">
            <p
              className="text-[11px] font-semibold uppercase tracking-[0.22em]"
              style={{ color: "var(--accent-line)" }}
            >
              {SITE_CONTENT.story.sectionLabel}
            </p>
            <AnimatePresence mode="wait">
              <motion.h2
                key={`title-${lang}`}
                initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -6, filter: "blur(4px)" }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className={`${
                  isMalayalam
                    ? "font-ml text-3xl sm:text-[2.65rem] leading-[1.35]"
                    : "font-editorial text-4xl sm:text-5xl leading-[1.08]"
                } font-medium text-[#22201E] tracking-[-0.015em]`}
              >
                {currentStory.title}
              </motion.h2>
            </AnimatePresence>
          </div>

          {/* Tactile Language Toggle */}
          <div
            role="group"
            aria-label="Story Language Selector"
            className="inline-flex self-start sm:self-auto items-center rounded-full bg-[#FAF8F5] p-1 border border-[#22201E]/12"
          >
            <button
              id="story-lang-en"
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={`relative px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors cursor-pointer ${
                lang === "en"
                  ? "text-[#FAF8F5]"
                  : "text-[#6E675F] hover:text-[#22201E]"
              }`}
            >
              {lang === "en" && (
                <motion.span
                  layoutId="story-lang-pill"
                  transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 rounded-full bg-[#22201E]"
                />
              )}
              <span className="relative z-10">English</span>
            </button>

            <button
              id="story-lang-ml"
              type="button"
              onClick={() => setLang("ml")}
              aria-pressed={lang === "ml"}
              className={`relative px-4 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer font-ml ${
                lang === "ml"
                  ? "text-[#FAF8F5]"
                  : "text-[#6E675F] hover:text-[#22201E]"
              }`}
            >
              {lang === "ml" && (
                <motion.span
                  layoutId="story-lang-pill"
                  transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 rounded-full bg-[#22201E]"
                />
              )}
              <span className="relative z-10">മലയാളം</span>
            </button>
          </div>
        </div>

        {/* Scroll-Illuminated Lead Statement */}
        <div className="py-12 sm:py-16 border-b border-[#22201E]/10">
          <AnimatePresence mode="wait">
            <motion.div
              key={`quote-${lang}`}
              initial={{ opacity: 0, filter: "blur(4px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, filter: "blur(4px)" }}
              transition={{ duration: 0.4 }}
            >
              <ScrollIlluminatedQuote
                text={currentStory.leadQuote}
                className={`${
                  isMalayalam
                    ? "font-ml text-xl sm:text-[1.75rem] leading-[1.85]"
                    : "font-editorial text-3xl sm:text-[2.35rem] leading-[1.32] tracking-[-0.01em]"
                } text-[#22201E] max-w-4xl`}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Interactive 3-Chapter Timeline Narrative */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`chapters-${lang}`}
            initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12"
          >
            {/* Left Margin Chapter Index */}
            <div className="lg:col-span-4 space-y-2">
              <p
                className={`text-sm text-[#6E675F] mb-6 ${
                  isMalayalam ? "font-ml" : "font-editorial italic text-xl"
                }`}
              >
                {currentStory.subtitle}
              </p>

              <div className="space-y-1 border-l border-[#22201E]/12 pl-4">
                {currentStory.chapters.map((ch, idx) => {
                  const active = activeChapter === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveChapter(idx)}
                      onMouseEnter={() => setActiveChapter(idx)}
                      className="relative block w-full text-left py-2 transition-colors cursor-pointer"
                    >
                      {active && (
                        <motion.span
                          layoutId="story-chapter-marker"
                          transition={{
                            duration: 0.35,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="absolute -left-[17px] top-2 bottom-2 w-[2px]"
                          style={{ backgroundColor: "var(--accent-line)" }}
                        />
                      )}
                      <span className="block text-[10px] uppercase tracking-[0.2em] text-[#6E675F]">
                        0{idx + 1}
                      </span>
                      <span
                        className={`block mt-0.5 text-sm font-medium transition-colors ${
                          isMalayalam ? "font-ml" : ""
                        } ${active ? "text-[#22201E]" : "text-[#6E675F]"}`}
                      >
                        {ch.marker}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Narrative Columns */}
            <div className="lg:col-span-8 space-y-9">
              {currentStory.chapters.map((ch, idx) => {
                const active = activeChapter === idx;
                return (
                  <motion.div
                    key={idx}
                    onMouseEnter={() => setActiveChapter(idx)}
                    onViewportEnter={() => setActiveChapter(idx)}
                    viewport={{ amount: 0.7 }}
                    animate={{ opacity: active ? 1 : 0.62 }}
                    transition={{ duration: 0.35 }}
                    className="space-y-2 transition-opacity"
                  >
                    <h3
                      className={`${
                        isMalayalam
                          ? "font-ml text-lg font-medium"
                          : "font-editorial text-2xl font-medium"
                      } text-[#22201E] flex items-center gap-3`}
                    >
                      <span
                        className="font-editorial italic text-base"
                        style={{ color: "var(--accent-line)" }}
                      >
                        0{idx + 1}.
                      </span>
                      <span>{ch.heading}</span>
                    </h3>
                    <p
                      className={`text-[#22201E]/85 ${
                        isMalayalam
                          ? "font-ml text-[16.5px] leading-[2.0]"
                          : "text-base leading-[1.82]"
                      }`}
                    >
                      {ch.body}
                    </p>
                  </motion.div>
                );
              })}

              {/* Personal Sign-Off */}
              <div className="pt-5 border-t border-[#22201E]/10 flex items-center justify-between">
                <div>
                  <p
                    className={`${
                      isMalayalam
                        ? "font-ml text-lg font-medium"
                        : "font-editorial italic text-2xl"
                    } text-[#22201E]`}
                  >
                    {currentStory.signature}
                  </p>
                  <p
                    className={`text-xs text-[#6E675F] mt-0.5 ${
                      isMalayalam ? "font-ml" : "uppercase tracking-[0.16em]"
                    }`}
                  >
                    {currentStory.signatureRole}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Minimalist Typography Stat Bar with Spring Counters (Zero Boxy Cards) */}
        <div className="pt-10 border-t border-[#22201E]/12 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#22201E]/12">
          {currentStory.stats.map((stat, idx) => (
            <div
              key={idx}
              className={`py-5 sm:py-2 ${
                idx === 0 ? "sm:pr-8" : idx === 1 ? "sm:px-8" : "sm:pl-8"
              }`}
            >
              <p className="font-editorial text-4xl sm:text-[2.75rem] font-medium tracking-[-0.02em] text-[#22201E] leading-none">
                <AnimatedCounter value={stat.number} suffix={stat.suffix} />
              </p>
              <p
                className={`mt-2 text-sm font-medium text-[#22201E] ${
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
    </motion.section>
  );
}
