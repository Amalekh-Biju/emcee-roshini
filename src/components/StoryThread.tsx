"use client";

import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Signature Element: The "Story Thread" Line Art
 * - A continuous 1.25px vector SVG margin line that weaves gracefully down the outer left
 *   editorial gutter as the visitor scrolls, shifting smoothly in metallic color (--accent-line)
 *   as each celebration section enters view.
 * - Paired with a whisper-thin top scroll hairline for mobile screens so the thread never
 *   clutters narrow viewports.
 */
export function StoryThread() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 28,
    restDelta: 0.0005,
  });

  // Gentle weaving vertical thread with subtle soundwave & botanical loop inflections
  const threadPath = `
    M 28 0
    C 28 110, 42 150, 28 240
    C 14 330, 18 390, 28 470
    C 34 510, 18 520, 28 535
    C 38 550, 22 560, 28 585
    C 36 670, 16 790, 28 920
    C 40 1050, 18 1170, 28 1300
    C 34 1340, 18 1352, 28 1368
    C 38 1384, 22 1396, 28 1420
    C 38 1560, 16 1700, 28 1840
    C 40 1980, 20 2120, 28 2260
    L 28 2400
  `;

  return (
    <>
      {/* Top 1.5px continuous reading hairline (especially helpful on mobile Instagram browsers) */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-50 origin-left pointer-events-none"
        style={{
          scaleX: smoothProgress,
          backgroundColor: "var(--accent-line)",
        }}
      />

      {/* Continuous Margin Story Thread on desktop / wide viewports */}
      <div
        aria-hidden="true"
        className="hidden xl:block fixed top-24 bottom-8 left-4 2xl:left-8 w-14 z-30 pointer-events-none select-none"
      >
        <svg
          viewBox="0 0 56 2400"
          preserveAspectRatio="none"
          fill="none"
          className="w-full h-full overflow-visible"
        >
          {/* Faint stationery guide impression */}
          <path
            d={threadPath}
            stroke="var(--accent-line)"
            strokeOpacity="0.13"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />

          {/* Scroll-drawn live metallic thread */}
          <motion.path
            d={threadPath}
            stroke="var(--accent-line)"
            strokeOpacity="0.78"
            strokeWidth="1.35"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            style={{ pathLength: smoothProgress }}
          />
        </svg>

        {/* Subtle vertical caption whisper in margin */}
        <div
          className="absolute top-6 left-9 origin-top-left rotate-90 text-[9px] uppercase tracking-[0.28em] whitespace-nowrap opacity-55"
          style={{ color: "var(--accent-line)" }}
        >
          Story Thread • Emcee Roshni
        </div>
      </div>
    </>
  );
}
