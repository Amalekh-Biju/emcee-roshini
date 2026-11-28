"use client";

import React from "react";
import { motion, useScroll } from "framer-motion";

/**
 * Ultra-lightweight 120fps GPU Story Thread
 * Uses pure compositor `scaleX` / `scaleY` transforms directly bound to `scrollYProgress`
 * (zero SVG stroke-dashoffset recalculation, zero JS spring ticks, zero distorted curves).
 */
export function StoryThread() {
  const { scrollYProgress } = useScroll();

  return (
    <>
      {/* Top 2px metallic reading thread */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-50 origin-left pointer-events-none will-change-transform transition-colors duration-500"
        style={{
          scaleX: scrollYProgress,
          backgroundColor: "var(--accent-line)",
        }}
      />

      {/* Clean architectural left-gutter margin rule on wide desktop */}
      <div
        aria-hidden="true"
        className="hidden 2xl:flex fixed top-28 bottom-12 left-7 z-30 flex-col items-center pointer-events-none select-none"
      >
        <span
          className="h-1.5 w-1.5 rotate-45 mb-2 transition-colors duration-500"
          style={{ backgroundColor: "var(--accent-line)" }}
        />
        <div className="relative flex-1 w-[1px] bg-[#22201E]/8 overflow-hidden">
          <motion.div
            className="absolute inset-0 origin-top will-change-transform transition-colors duration-500"
            style={{
              scaleY: scrollYProgress,
              backgroundColor: "var(--accent-line)",
            }}
          />
        </div>
        <span
          className="h-1.5 w-1.5 rotate-45 mt-2 opacity-50 transition-colors duration-500"
          style={{ backgroundColor: "var(--accent-line)" }}
        />
      </div>
    </>
  );
}
