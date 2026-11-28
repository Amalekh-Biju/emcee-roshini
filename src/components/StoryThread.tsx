"use client";

import React from "react";
import { motion, useScroll, useTransform, useMotionTemplate } from "framer-motion";
import { useNativeInView } from "@/components/InteractivePrimitives";

/**
 * Signature Element: Continuous Flowing Story Thread + Botanical Loop Inflections
 * Visible on all laptop/desktop screens (`lg:block`) with zero-lag GPU clip-path reveal.
 */
const WAVE_PATH =
  "M 20 0 C 32 50, 8 100, 20 150 C 28 182, 10 192, 20 210 C 32 260, 8 315, 20 370 C 32 425, 8 480, 20 535 C 28 565, 10 578, 20 595 C 32 650, 8 710, 20 770 C 30 825, 12 865, 20 900";

export function StoryThread() {
  const { scrollYProgress } = useScroll();
  const clipBottom = useTransform(scrollYProgress, [0, 1], [93, 0]);
  const clipPath = useMotionTemplate`inset(0% 0% ${clipBottom}% 0%)`;
  const beadTop = useTransform(scrollYProgress, [0, 1], ["7%", "100%"]);

  return (
    <>
      {/* Top 2.5px metallic scroll ribbon */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2.5px] z-50 origin-left pointer-events-none will-change-transform transition-colors duration-500"
        style={{
          scaleX: scrollYProgress,
          backgroundColor: "var(--accent-line)",
        }}
      />

      {/* Flowing Left-Margin Story Thread (lg:block = 1024px+ laptops & desktops) */}
      <div
        aria-hidden="true"
        className="hidden lg:block fixed top-24 bottom-10 left-3 xl:left-6 w-10 z-30 pointer-events-none select-none"
      >
        <div className="relative h-full w-full">
          {/* Faint un-scrolled guide thread */}
          <svg
            viewBox="0 0 40 900"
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
            <circle cx="20" cy="200" r="2.2" stroke="var(--accent-line)" strokeOpacity="0.28" strokeWidth="1" />
            <circle cx="20" cy="585" r="2.2" stroke="var(--accent-line)" strokeOpacity="0.28" strokeWidth="1" />
          </svg>

          {/* Live GPU clip-path revealed metallic thread */}
          <motion.div
            style={{ clipPath }}
            className="absolute inset-0 will-change-[clip-path]"
          >
            <svg viewBox="0 0 40 900" fill="none" className="h-full w-full">
              <path
                d={WAVE_PATH}
                stroke="var(--accent-line)"
                strokeOpacity="0.9"
                strokeWidth="1.55"
                strokeLinecap="round"
              />
              <circle cx="20" cy="200" r="2.6" fill="#FAF8F5" stroke="var(--accent-line)" strokeWidth="1.3" />
              <circle cx="20" cy="585" r="2.6" fill="#FAF8F5" stroke="var(--accent-line)" strokeWidth="1.3" />
            </svg>
          </motion.div>

          {/* Traveling metallic bead with soft pulse ring */}
          <motion.span
            style={{
              top: beadTop,
              backgroundColor: "var(--accent-line)",
            }}
            className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full transition-colors duration-500"
          />
        </div>
      </div>
    </>
  );
}

/**
 * Self-Drawing S-Curve & Botanical Loop Connector Between Sections
 * Animates its stroke live as each section boundary scrolls into view!
 */
export function SectionThreadConnector({ flip = false }: { flip?: boolean }) {
  const { ref, inView } = useNativeInView<HTMLDivElement>({
    once: true,
    threshold: 0.15,
  });

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="w-full flex justify-center py-1 pointer-events-none select-none overflow-hidden"
    >
      <svg
        viewBox="0 0 140 88"
        fill="none"
        className={`w-28 h-20 overflow-visible ${flip ? "-scale-x-100" : ""}`}
      >
        {/* Faint background track */}
        <path
          d="M 70 0 C 70 26, 28 24, 28 44 C 28 64, 112 48, 112 66 C 112 78, 70 76, 70 88"
          stroke="var(--accent-line)"
          strokeWidth="1.1"
          strokeOpacity="0.18"
          strokeLinecap="round"
        />

        {/* Self-drawing live metallic thread */}
        <path
          d="M 70 0 C 70 26, 28 24, 28 44 C 28 64, 112 48, 112 66 C 112 78, 70 76, 70 88"
          pathLength={1}
          stroke="var(--accent-line)"
          strokeWidth="1.45"
          strokeLinecap="round"
          style={{
            strokeDasharray: 1,
            strokeDashoffset: inView ? 0 : 1,
            transition:
              "stroke-dashoffset 1.15s cubic-bezier(0.22, 1, 0.36, 1), stroke 0.5s ease",
          }}
        />

        {/* Center diamond spark */}
        <path
          d="M 70 40 L 73 44 L 70 48 L 67 44 Z"
          fill="var(--accent-line)"
          className="ripple-pulse"
          style={{
            opacity: inView ? 0.85 : 0,
            transition: "opacity 0.6s ease 0.4s",
          }}
        />
      </svg>
    </div>
  );
}
