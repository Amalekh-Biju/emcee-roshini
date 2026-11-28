"use client";

import React from "react";
import { motion, useScroll, useTransform, useMotionTemplate } from "framer-motion";

/**
 * Signature Element: The Continuous "Story Thread" Line Art
 * - Visible on all laptop & desktop screens (`lg:block`) along the left margin!
 * - Uses a true smooth sinusoidal wave (`viewBox="0 0 36 900"` WITHOUT preserveAspectRatio="none",
 *   so curves NEVER get stretched or kinked!)
 * - Reveals smoothly as you scroll via GPU `clip-path: inset(0 0 X% 0)` — zero SVG dashoffset lag!
 */
const WAVE_PATH =
  "M 18 0 C 30 55, 6 110, 18 165 C 30 220, 6 275, 18 330 C 30 385, 6 440, 18 495 C 30 550, 6 605, 18 660 C 30 715, 6 770, 18 825 C 26 862, 14 882, 18 900";

export function StoryThread() {
  const { scrollYProgress } = useScroll();
  const clipBottom = useTransform(scrollYProgress, [0, 1], [94, 0]);
  const clipPath = useMotionTemplate`inset(0% 0% ${clipBottom}% 0%)`;
  const beadTop = useTransform(scrollYProgress, [0, 1], ["6%", "100%"]);

  return (
    <>
      {/* Top 2px metallic scroll progress ribbon (all screens including mobile) */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2.5px] z-50 origin-left pointer-events-none will-change-transform transition-colors duration-500"
        style={{
          scaleX: scrollYProgress,
          backgroundColor: "var(--accent-line)",
        }}
      />

      {/* Flowing Margin Story Thread — Visible on all laptops & desktops (lg:block = 1024px+) */}
      <div
        aria-hidden="true"
        className="hidden lg:block fixed top-24 bottom-10 left-3 xl:left-6 w-9 z-30 pointer-events-none select-none"
      >
        <div className="relative h-full w-full">
          {/* Layer 1: Faint un-scrolled guide wave */}
          <svg
            viewBox="0 0 36 900"
            fill="none"
            className="absolute inset-0 h-full w-full"
          >
            <path
              d={WAVE_PATH}
              stroke="var(--accent-line)"
              strokeOpacity="0.18"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
          </svg>

          {/* Layer 2: Live scroll-revealed metallic wave (GPU clip-path — zero lag!) */}
          <motion.div
            style={{ clipPath }}
            className="absolute inset-0 will-change-[clip-path]"
          >
            <svg
              viewBox="0 0 36 900"
              fill="none"
              className="h-full w-full"
            >
              <path
                d={WAVE_PATH}
                stroke="var(--accent-line)"
                strokeOpacity="0.88"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </motion.div>

          {/* Subtle glowing bead riding the Story Thread tip */}
          <motion.span
            style={{
              top: beadTop,
              backgroundColor: "var(--accent-line)",
            }}
            className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 h-2 w-2 rounded-full shadow-sm transition-colors duration-500"
          />
        </div>
      </div>
    </>
  );
}

/**
 * Flowing S-Curve Section Thread Connector
 * Visually weaves the continuous metallic thread from one section into the next
 * (works on BOTH mobile and desktop!).
 */
export function SectionThreadConnector({
  flip = false,
}: {
  flip?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className="w-full flex justify-center py-1 pointer-events-none select-none overflow-hidden"
    >
      <svg
        viewBox="0 0 120 76"
        fill="none"
        className={`w-24 h-16 ${flip ? "-scale-x-100" : ""}`}
      >
        <path
          d="M 60 0 C 60 22, 26 26, 26 40 C 26 54, 94 46, 94 60 C 94 68, 60 68, 60 76"
          stroke="var(--accent-line)"
          strokeWidth="1.35"
          strokeOpacity="0.72"
          strokeLinecap="round"
        />
        <circle cx="60" cy="38" r="2" fill="var(--accent-line)" fillOpacity="0.75" />
      </svg>
    </div>
  );
}
