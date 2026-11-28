"use client";

import React, { useRef, useEffect, useState, useCallback } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";

/**
 * Native React 19-safe IntersectionObserver Hook
 * Replaces Framer Motion 14's `useInView` / `whileInView` which fails to attach
 * observers reliably on React 19.3 DOM refs.
 */
export function useNativeInView<T extends HTMLElement>(
  options: { once?: boolean; threshold?: number; rootMargin?: string } = {}
) {
  const { once = true, threshold = 0.12, rootMargin = "0px 0px -40px 0px" } =
    options;
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      const id = requestAnimationFrame(() => setInView(true));
      return () => cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            if (once) observer.unobserve(el);
          } else if (!once) {
            setInView(false);
          }
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once, threshold, rootMargin]);

  return { ref, inView };
}

/**
 * Reveal — Butter-smooth GPU entrance driven by native IntersectionObserver
 */
export function Reveal({
  children,
  delay = 0,
  yOffset = 24,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  yOffset?: number;
  className?: string;
}) {
  const { ref, inView } = useNativeInView<HTMLDivElement>({
    once: true,
    threshold: 0.08,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: yOffset }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: yOffset }}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * 1. MagneticWrapper
 */
export function MagneticWrapper({
  children,
  strength = 0.22,
  className = "inline-block",
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 200, damping: 18, mass: 0.15 });
  const springY = useSpring(y, { stiffness: 200, damping: 18, mass: 0.15 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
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
 * 2. PluckableString — 1:1 Pointer-Tracking Acoustic String with Harmonic Release
 */
export function PluckableString({
  className = "",
  label,
}: {
  className?: string;
  label?: string;
}) {
  const pathRef = useRef<SVGPathElement | null>(null);
  const displacementRef = useRef(0);
  const xRatioRef = useRef(0.5);
  const phaseRef = useRef(0);
  const reqIdRef = useRef<number | null>(null);

  const updateCurve = useCallback((offsetY: number) => {
    if (!pathRef.current) return;
    const cx = 1000 * xRatioRef.current;
    const cy = 28 + offsetY;
    pathRef.current.setAttribute("d", `M 0 28 Q ${cx} ${cy} 1000 28`);
  }, []);

  useEffect(() => {
    updateCurve(0);
    return () => {
      if (reqIdRef.current) cancelAnimationFrame(reqIdRef.current);
    };
  }, [updateCurve]);

  const releaseSpring = useCallback(() => {
    if (reqIdRef.current) cancelAnimationFrame(reqIdRef.current);
    const amplitudeStart = displacementRef.current;
    if (Math.abs(amplitudeStart) < 1) {
      updateCurve(0);
      return;
    }
    phaseRef.current = 0;

    const tick = () => {
      phaseRef.current += 0.34;
      displacementRef.current *= 0.89;
      const y = displacementRef.current * Math.cos(phaseRef.current);
      updateCurve(y);

      if (Math.abs(displacementRef.current) > 0.45) {
        reqIdRef.current = requestAnimationFrame(tick);
      } else {
        displacementRef.current = 0;
        updateCurve(0);
      }
    };
    reqIdRef.current = requestAnimationFrame(tick);
  }, [updateCurve]);

  const handlePointerMove = (
    clientX: number,
    clientY: number,
    el: HTMLDivElement
  ) => {
    if (reqIdRef.current) {
      cancelAnimationFrame(reqIdRef.current);
      reqIdRef.current = null;
    }
    const rect = el.getBoundingClientRect();
    xRatioRef.current = Math.max(
      0.06,
      Math.min(0.94, (clientX - rect.left) / rect.width)
    );
    const rawOffset = (clientY - (rect.top + rect.height / 2)) * 1.45;
    displacementRef.current = Math.max(-46, Math.min(46, rawOffset));
    updateCurve(displacementRef.current);
  };

  return (
    <div
      data-cursor="PLUCK"
      className={`relative w-full py-2 select-none ${className}`}
    >
      <div
        onMouseMove={(e) =>
          handlePointerMove(e.clientX, e.clientY, e.currentTarget)
        }
        onMouseLeave={releaseSpring}
        onTouchMove={(e) => {
          const t = e.touches[0];
          if (t) handlePointerMove(t.clientX, t.clientY, e.currentTarget);
        }}
        onTouchEnd={releaseSpring}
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
            strokeWidth="1.25"
            strokeOpacity="0.72"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 0 24 L 0 32"
            stroke="var(--accent-line)"
            strokeWidth="1"
            strokeOpacity="0.6"
          />
          <path
            d="M 1000 24 L 1000 32"
            stroke="var(--accent-line)"
            strokeWidth="1"
            strokeOpacity="0.6"
          />
        </svg>

        {label && (
          <span
            className="pointer-events-none absolute right-0 bottom-0 text-[11px] italic font-editorial tracking-wide opacity-80"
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
 * 3. AnimatedCounter — Powered by native IntersectionObserver so React 19 always triggers!
 */
export function AnimatedCounter({
  value,
  suffix = "",
}: {
  value: number;
  suffix?: string;
}) {
  const { ref, inView } = useNativeInView<HTMLSpanElement>({
    once: true,
    threshold: 0.05,
    rootMargin: "0px",
  });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView) return;
    let stepCount = 0;
    const totalSteps = 28;
    const timer = setInterval(() => {
      stepCount += 1;
      const t = stepCount / totalSteps;
      const eased = 1 - Math.pow(1 - t, 3);
      if (stepCount >= totalSteps) {
        setDisplay(value);
        clearInterval(timer);
      } else {
        setDisplay(Math.max(1, Math.round(value * eased)));
      }
    }, 22);

    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <span ref={ref} className="inline-block tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

/**
 * 4. StageCursorFollower — Minimal Editorial Lens on Desktop
 */
export function StageCursorFollower() {
  const [label, setLabel] = useState<string | null>(null);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const springX = useSpring(mouseX, { stiffness: 380, damping: 30, mass: 0.18 });
  const springY = useSpring(mouseY, { stiffness: 380, damping: 30, mass: 0.18 });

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
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="bg-[#22201E] text-[#FAF8F5] px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.22em] whitespace-nowrap"
      >
        {label}
      </motion.div>
    </motion.div>
  );
}
