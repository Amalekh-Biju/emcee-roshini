"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SITE_CONTENT } from "@/data/content";
import { useAccent } from "@/context/AccentContext";
import { SoundwaveDivider } from "@/components/SvgMotifs";

type StoryLang = "en" | "ml";

export function StorySection() {
  const [lang, setLang] = useState<StoryLang>("en");
  const { setActiveCategory } = useAccent();

  const currentStory = SITE_CONTENT.story[lang];
  const isMalayalam = lang === "ml";

  return (
    <motion.section
      id="story"
      onViewportEnter={() => setActiveCategory("weddings")}
      viewport={{ amount: 0.35 }}
      className="relative bg-[#F3EFEA] border-y border-[#22201E]/8 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        {/* Top Eyebrow + Interactive [ English | മലയാളം ] Toggle */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 pb-10 border-b border-[#22201E]/10">
          <div className="space-y-1.5">
            <p
              className="text-[11px] font-semibold uppercase tracking-[0.22em]"
              style={{ color: "var(--accent-line)" }}
            >
              {SITE_CONTENT.story.sectionLabel}
            </p>
            <p className="text-xs text-[#6E675F]">
              Read Roshni’s journey in English or in her own Malayalam words
            </p>
          </div>

          {/* Bilingual Pill Toggle */}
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
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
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
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 rounded-full bg-[#22201E]"
                />
              )}
              <span className="relative z-10">മലയാളം</span>
            </button>
          </div>
        </div>

        {/* Animated Narrative Body */}
        <AnimatePresence mode="wait">
          <motion.div
            key={lang}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="pt-10 sm:pt-12"
          >
            {/* Story Title & Subtitle */}
            <div className="space-y-3 mb-8">
              <h2
                className={`${
                  isMalayalam
                    ? "font-ml text-3xl sm:text-[2.65rem] leading-[1.35]"
                    : "font-editorial text-4xl sm:text-5xl leading-[1.12]"
                } font-medium text-[#22201E] tracking-[-0.01em]`}
              >
                {currentStory.title}
              </h2>
              <p
                className={`${
                  isMalayalam
                    ? "font-ml text-base sm:text-lg"
                    : "font-editorial italic text-xl sm:text-2xl"
                } text-[#6E675F]`}
              >
                {currentStory.subtitle}
              </p>
            </div>

            {/* Highlight Pull Quote */}
            <blockquote
              className={`my-8 pl-5 sm:pl-7 border-l-[1.5px] ${
                isMalayalam
                  ? "font-ml text-lg sm:text-xl leading-[1.9]"
                  : "font-editorial italic text-2xl sm:text-[1.7rem] leading-[1.45]"
              } text-[#22201E]`}
              style={{ borderColor: "var(--accent-line)" }}
            >
              {currentStory.leadQuote}
            </blockquote>

            {/* Narrative Paragraphs */}
            <div
              className={`space-y-5 text-[#22201E]/88 ${
                isMalayalam
                  ? "font-ml text-[16.5px] sm:text-[17.5px] leading-[2.0]"
                  : "text-base sm:text-[17px] leading-[1.82]"
              }`}
            >
              {currentStory.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {/* Warm Personal Sign-off */}
            <div className="mt-9 flex items-center gap-3">
              <span
                className="inline-block h-[1px] w-8"
                style={{ backgroundColor: "var(--accent-line)" }}
                aria-hidden="true"
              />
              <p
                className={`${
                  isMalayalam
                    ? "font-ml text-base font-medium"
                    : "font-editorial italic text-2xl"
                } text-[#22201E]`}
              >
                {currentStory.signature}
              </p>
            </div>

            <SoundwaveDivider className="my-8 sm:my-10" />

            {/* Minimalist Typography Stat Bar — Zero Boxy Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#22201E]/12 pt-2">
              {currentStory.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className={`py-5 sm:py-2 ${
                    idx === 0
                      ? "sm:pr-8"
                      : idx === 1
                        ? "sm:px-8"
                        : "sm:pl-8"
                  }`}
                >
                  <p
                    className="font-editorial text-3xl sm:text-4xl font-medium tracking-[-0.02em]"
                    style={{ color: "#22201E" }}
                  >
                    {stat.value}
                  </p>
                  <p
                    className={`mt-1 text-sm font-medium text-[#22201E] ${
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
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
