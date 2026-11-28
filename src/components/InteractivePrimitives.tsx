"use client";

import React, { useRef, useEffect, useState, useCallback } from "react";

/**
 * Lightweight Native IntersectionObserver Hook (Zero JS animation overhead)
 */
export function useNativeInView<T extends HTMLElement>(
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
 * Reveal — Pure CSS GPU Compositor Transition (Zero Main-Thread JS Frames!)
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
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * MagneticWrapper — Lightweight CSS-first wrapper (zero global listeners, zero layout thrash)
 */
export function MagneticWrapper({
  children,
  className = "inline-block",
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  return (
    <div className={`transition-transform duration-300 ease-out active:scale-[0.99] ${className}`}>
      {children}
    </div>
  );
}

/**
 * PluckableString — Direct DOM SVG attribute update (only runs while pointer touches the string)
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
    const rawOffset = (clientY - (rect.top + rect.height / 2)) * 1.4;
    displacementRef.current = Math.max(-42, Math.min(42, rawOffset));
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
            strokeWidth="1.2"
            strokeOpacity="0.7"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 0 24 L 0 32"
            stroke="var(--accent-line)"
            strokeWidth="1"
            strokeOpacity="0.55"
          />
          <path
            d="M 1000 24 L 1000 32"
            stroke="var(--accent-line)"
            strokeWidth="1"
            strokeOpacity="0.55"
          />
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
 * AnimatedCounter — Clean, lightweight count-up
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
