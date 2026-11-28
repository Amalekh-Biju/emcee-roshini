"use client";

import React, { useRef, useEffect, useState, useCallback } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from "framer-motion";

/**
 * 1. Native IntersectionObserver Hook
 */
export function useNativeInView<T extends Element>(
  options: { once?: boolean; threshold?: number; rootMargin?: string } = {}
) {
  const { once = true, threshold = 0.08, rootMargin = "0px" } = options;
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
 * 2. Reveal — GPU-Composited Scroll Entrance
 */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  yOffset?: number;
  className?: string;
}) {
  const { ref, inView } = useNativeInView<HTMLDivElement>({
    once: true,
    threshold: 0.06,
  });

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: delay ? `${Math.round(delay * 1000)}ms` : undefined,
      }}
      className={`transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform] ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * 3. ParallaxWindow — 120fps GPU Window-in-Frame Scroll Parallax
 * Translates an oversized inner layer purely via compositor `translate3d` without React re-renders.
 */
export function ParallaxWindow({
  children,
  offset = 24,
  className = "",
}: {
  children: React.ReactNode;
  offset?: number;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <motion.div
        style={{ y, scale: 1.1 }}
        className="relative h-full w-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * 4. TiltCard — Subtle 3D Perspective Hover Tilt (Local to hovered card only — zero global listeners!)
 */
export function TiltCard({
  children,
  maxTilt = 3.5,
  className = "",
}: {
  children: React.ReactNode;
  maxTilt?: number;
  className?: string;
}) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const springRX = useSpring(rotateX, { stiffness: 220, damping: 22, mass: 0.2 });
  const springRY = useSpring(rotateY, { stiffness: 220, damping: 22, mass: 0.2 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateX.set(-py * maxTilt * 2);
    rotateY.set(px * maxTilt * 2);
  };

  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        rotateX: springRX,
        rotateY: springRY,
        transformPerspective: 900,
      }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * 4b. ParallaxFloat — Multi-Depth Counter-Parallax Layer (Pure GPU translate3d, zero re-renders)
 */
export function ParallaxFloat({
  children,
  offset = -18,
  className = "",
}: {
  children: React.ReactNode;
  offset?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <motion.div ref={ref} style={{ y }} className={`will-change-transform ${className}`}>
      {children}
    </motion.div>
  );
}

/**
 * 4c. MagneticButton — Subtle Spring Magnetic Pull on Primary CTAs (Local pointer only — zero global listeners)
 */
export function MagneticButton({
  children,
  strength = 0.18,
  className = "",
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.15 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.15 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: springX, y: springY }}
      className={`inline-flex will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * 5. PluckableString — Interactive Harmonic Acoustic Thread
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
    if (Math.abs(displacementRef.current) < 1) {
      updateCurve(0);
      return;
    }
    phaseRef.current = 0;

    const tick = () => {
      phaseRef.current += 0.36;
      displacementRef.current *= 0.88;
      updateCurve(displacementRef.current * Math.cos(phaseRef.current));

      if (Math.abs(displacementRef.current) > 0.5) {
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
    displacementRef.current = Math.max(-44, Math.min(44, rawOffset));
    updateCurve(displacementRef.current);
  };

  return (
    <div className={`relative w-full py-2 select-none ${className}`}>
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
        className="relative h-12 w-full flex items-center cursor-ns-resize"
      >
        <svg
          viewBox="0 0 1000 56"
          preserveAspectRatio="none"
          className="w-full h-12 overflow-visible pointer-events-none"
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
          <circle cx="0" cy="28" r="2" fill="var(--accent-line)" fillOpacity="0.7" />
          <circle cx="1000" cy="28" r="2" fill="var(--accent-line)" fillOpacity="0.7" />
        </svg>

        {label && (
          <span
            className="pointer-events-none absolute right-0 -bottom-0.5 text-[11px] italic font-editorial tracking-wide opacity-75"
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
 * 6. AnimatedCounter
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
  });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView) return;
    let stepCount = 0;
    const totalSteps = 22;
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
    }, 24);

    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <span ref={ref} className="inline-block tabular-nums">
      {display}
      {suffix}
    </span>
  );
}
