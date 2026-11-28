"use client";

import React, { useRef, useEffect, useState, useCallback } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
  useInView,
  animate,
  type MotionValue,
} from "framer-motion";

/**
 * 1. MagneticWrapper
 * Gives tactile weighted-paper cursor attraction to primary CTAs and controls.
 */
export function MagneticWrapper({
  children,
  strength = 0.26,
  className = "inline-block",
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 180, damping: 16, mass: 0.15 });
  const springY = useSpring(y, { stiffness: 180, damping: 16, mass: 0.15 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * strength);
    y.set((e.clientY - centerY) * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * 2. PluckableString — Live Interactive Acoustic Thread
 * Brush your cursor or finger across the metallic line and watch it bend and
 * oscillate back to rest with damped harmonic spring physics.
 */
export function PluckableString({
  className = "",
  label,
}: {
  className?: string;
  label?: string;
}) {
  const pathRef = useRef<SVGPathElement | null>(null);
  const progressRef = useRef(0);
  const xRatioRef = useRef(0.5);
  const timeRef = useRef(Math.PI / 2);
  const reqIdRef = useRef<number | null>(null);

  const setPath = useCallback((progress: number) => {
    if (!pathRef.current) return;
    const width = 1000;
    const controlX = width * xRatioRef.current;
    const controlY = 28 + progress;
    pathRef.current.setAttribute(
      "d",
      `M 0 28 Q ${controlX} ${controlY} ${width} 28`
    );
  }, []);

  useEffect(() => {
    setPath(0);
    return () => {
      if (reqIdRef.current) cancelAnimationFrame(reqIdRef.current);
    };
  }, [setPath]);

  const animateOut = useCallback(() => {
    const step = () => {
      const newProgress = progressRef.current * Math.sin(timeRef.current);
      progressRef.current = progressRef.current * 0.91;
      setPath(newProgress);
      timeRef.current += 0.26;

      if (Math.abs(progressRef.current) > 0.35) {
        reqIdRef.current = requestAnimationFrame(step);
      } else {
        timeRef.current = Math.PI / 2;
        progressRef.current = 0;
        setPath(0);
      }
    };
    reqIdRef.current = requestAnimationFrame(step);
  }, [setPath]);

  const handleMouseEnter = () => {
    if (reqIdRef.current) {
      cancelAnimationFrame(reqIdRef.current);
      reqIdRef.current = null;
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    xRatioRef.current = Math.max(
      0.08,
      Math.min(0.92, (e.clientX - rect.left) / rect.width)
    );
    progressRef.current = Math.max(-52, Math.min(52, progressRef.current + e.movementY * 0.95));
    setPath(progressRef.current);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    const rect = e.currentTarget.getBoundingClientRect();
    xRatioRef.current = Math.max(
      0.1,
      Math.min(0.9, (touch.clientX - rect.left) / rect.width)
    );
    const offsetY = touch.clientY - (rect.top + rect.height / 2);
    progressRef.current = Math.max(-44, Math.min(44, offsetY * 1.2));
    setPath(progressRef.current);
  };

  const handleRelease = () => {
    animateOut();
  };

  return (
    <div
      data-cursor="STRUM THREAD"
      className={`relative w-full py-3 select-none ${className}`}
    >
      <div
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleRelease}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleRelease}
        className="relative h-14 w-full flex items-center cursor-ns-resize"
      >
        <svg
          viewBox="0 0 1000 56"
          preserveAspectRatio="none"
          className="w-full h-14 overflow-visible pointer-events-none"
        >
          <path
            ref={pathRef}
            d="M 0 28 Q 500 28 1000 28"
            fill="none"
            stroke="var(--accent-line)"
            strokeWidth="1.35"
            strokeOpacity="0.72"
            vectorEffect="non-scaling-stroke"
          />
          <circle cx="0" cy="28" r="2" fill="var(--accent-line)" fillOpacity="0.7" />
          <circle cx="1000" cy="28" r="2" fill="var(--accent-line)" fillOpacity="0.7" />
        </svg>

        {label && (
          <span
            className="pointer-events-none absolute right-0 -bottom-1 text-[9px] uppercase tracking-[0.24em] opacity-55"
            style={{ color: "var(--accent-line)" }}
          >
            {label}
          </span>
        )}
      </div>
    </div>
  );
}

/**
 * 3. AnimatedCounter — Smooth Editorial Number Roll
 */
export function AnimatedCounter({
  value,
  suffix = "",
}: {
  value: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, value, {
      duration: 1.45,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [isInView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

/**
 * 4. ScrollIlluminatedQuote — Progressive Ink Illumination Linked to Scroll
 */
function WordSpan({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.24, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.26em]">
      {word}
    </motion.span>
  );
}

export function ScrollIlluminatedQuote({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLQuoteElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.86", "end 0.45"],
  });

  const words = text.split(" ");

  return (
    <blockquote ref={containerRef} className={className}>
      “
      {words.map((word, idx) => {
        const start = idx / words.length;
        const end = Math.min(1, start + 1 / words.length + 0.08);
        return (
          <WordSpan
            key={`${word}-${idx}`}
            word={word}
            progress={scrollYProgress}
            range={[start, end]}
          />
        );
      })}
      ”
    </blockquote>
  );
}

/**
 * 5. StageCursorFollower — Contextual Studio Cursor Pill on Desktop
 * Activates smoothly whenever hovering over any element with `data-cursor="..."`.
 */
export function StageCursorFollower() {
  const [label, setLabel] = useState<string | null>(null);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const springX = useSpring(mouseX, { stiffness: 360, damping: 28, mass: 0.2 });
  const springY = useSpring(mouseY, { stiffness: 360, damping: 28, mass: 0.2 });

  useEffect(() => {
    const media = window.matchMedia("(pointer: fine)");
    if (!media.matches) return;

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      const target = e.target as HTMLElement | null;
      const cursorHost = target?.closest("[data-cursor]") as HTMLElement | null;
      setLabel(cursorHost ? cursorHost.getAttribute("data-cursor") : null);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: springX, y: springY }}
      className="pointer-events-none fixed top-0 left-0 z-50 -translate-x-1/2 -translate-y-1/2 hidden lg:flex items-center justify-center"
    >
      <motion.div
        initial={false}
        animate={{
          scale: label ? 1 : 0,
          opacity: label ? 1 : 0,
        }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-full bg-[#22201E]/92 backdrop-blur-md text-[#FAF8F5] px-3.5 py-1.5 text-[9.5px] font-medium uppercase tracking-[0.2em] whitespace-nowrap shadow-sm border border-[#FAF8F5]/15"
      >
        {label}
      </motion.div>
    </motion.div>
  );
}
