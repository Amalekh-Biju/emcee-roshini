"use client";

import React from "react";
import { useNativeInView } from "@/components/InteractivePrimitives";
import type { CelebrationCategoryId } from "@/data/content";

/**
 * 1. Animated Soundwave-to-Thread Section Divider
 * Draws its horizontal threads outward on scroll while the center acoustic wave gently breathes.
 */
export function SoundwaveDivider({ className = "" }: { className?: string }) {
  const { ref, inView } = useNativeInView<HTMLDivElement>({
    once: true,
    threshold: 0.1,
  });

  return (
    <div
      ref={ref}
      className={`w-full flex items-center justify-center py-4 select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 540 38"
        fill="none"
        className="w-full max-w-lg h-9 overflow-visible"
      >
        {/* Left thread draws outward from center */}
        <path
          d="M 200 19 L 20 19"
          pathLength={1}
          stroke="var(--accent-line)"
          strokeWidth="1"
          strokeOpacity="0.5"
          strokeLinecap="round"
          style={{
            strokeDasharray: 1,
            strokeDashoffset: inView ? 0 : 1,
            transition: "stroke-dashoffset 1.1s cubic-bezier(0.22, 1, 0.36, 1), stroke 0.5s ease",
          }}
        />

        {/* Center breathing acoustic soundwave */}
        <g className="wave-breathe">
          <path
            d="M 210 19 C 218 19, 221 12, 226 12 C 231 12, 234 26, 239 26 C 244 26, 247 7, 253 7 C 259 7, 262 31, 268 31 C 273 31, 276 5, 281 5 C 286 5, 289 29, 295 29 C 301 29, 304 9, 310 9 C 316 9, 319 25, 324 25 C 329 25, 332 19, 338 19"
            pathLength={1}
            stroke="var(--accent-line)"
            strokeWidth="1.35"
            strokeLinecap="round"
            style={{
              strokeDasharray: 1,
              strokeDashoffset: inView ? 0 : 1,
              transition: "stroke-dashoffset 1.3s cubic-bezier(0.22, 1, 0.36, 1) 0.1s, stroke 0.5s ease",
            }}
          />
        </g>

        {/* Right thread draws outward from center */}
        <path
          d="M 348 19 L 520 19"
          pathLength={1}
          stroke="var(--accent-line)"
          strokeWidth="1"
          strokeOpacity="0.5"
          strokeLinecap="round"
          style={{
            strokeDasharray: 1,
            strokeDashoffset: inView ? 0 : 1,
            transition: "stroke-dashoffset 1.1s cubic-bezier(0.22, 1, 0.36, 1), stroke 0.5s ease",
          }}
        />

        <circle cx="204" cy="19" r="2" fill="var(--accent-line)" fillOpacity="0.75" />
        <circle cx="343" cy="19" r="2" fill="var(--accent-line)" fillOpacity="0.75" />
      </svg>
    </div>
  );
}

/**
 * 2. Self-Drawing Botanical Curved Corner Flourishes
 * Draws delicate curved corner frames & leaf curls when the parent card enters view!
 */
export function CornerFlourishes({
  insetClass = "inset-3.5 sm:inset-5",
}: {
  insetClass?: string;
}) {
  const { ref, inView } = useNativeInView<HTMLDivElement>({
    once: true,
    threshold: 0.08,
  });

  const strokeStyle: React.CSSProperties = {
    strokeDasharray: 1,
    strokeDashoffset: inView ? 0 : 1,
    transition:
      "stroke-dashoffset 1.2s cubic-bezier(0.22, 1, 0.36, 1) 0.15s, stroke 0.5s ease",
  };

  return (
    <div
      ref={ref}
      className={`pointer-events-none absolute ${insetClass} z-10`}
      aria-hidden="true"
    >
      {[
        "top-0 left-0",
        "top-0 right-0 -scale-x-100",
        "bottom-0 left-0 -scale-y-100",
        "bottom-0 right-0 -scale-x-100 -scale-y-100",
      ].map((pos, idx) => (
        <svg
          key={idx}
          viewBox="0 0 52 52"
          fill="none"
          className={`absolute ${pos} w-10 h-10 sm:w-11 sm:h-11`}
        >
          <path
            d="M 2 44 L 2 24 C 2 11, 11 2, 24 2 L 44 2"
            pathLength={1}
            stroke="var(--accent-line)"
            strokeWidth="1.25"
            strokeLinecap="round"
            style={strokeStyle}
          />
          {/* Subtle inner botanical petal loop */}
          <path
            d="M 10 18 C 10 12, 12 10, 18 10"
            pathLength={1}
            stroke="var(--accent-line)"
            strokeWidth="0.95"
            strokeOpacity="0.65"
            strokeLinecap="round"
            style={strokeStyle}
          />
          <circle
            cx="7.5"
            cy="7.5"
            r="1.5"
            fill="var(--accent-line)"
            style={{
              opacity: inView ? 0.85 : 0,
              transition: "opacity 0.6s ease 0.45s",
            }}
          />
        </svg>
      ))}
    </div>
  );
}

/**
 * 3. Animated Arched Portrait Trace + Pulsing Microphone Soundwaves + Botanical Crest
 */
export function ArchedPortraitOverlay() {
  return (
    <svg
      viewBox="0 0 420 560"
      fill="none"
      className="pointer-events-none absolute -inset-3 sm:-inset-4 w-[calc(100%+1.5rem)] sm:w-[calc(100%+2rem)] h-[calc(100%+1.5rem)] sm:h-[calc(100%+2rem)] z-20 overflow-visible"
      aria-hidden="true"
    >
      {/* Self-drawing outer arch */}
      <path
        d="M 14 520 L 14 212 C 14 96, 102 10, 210 10 C 318 10, 406 96, 406 212 L 406 520 Q 406 548 378 548 L 42 548 Q 14 548 14 520 Z"
        pathLength={1}
        stroke="var(--accent-line)"
        strokeWidth="1.3"
        strokeOpacity="0.85"
        className="svg-draw-line"
      />

      {/* Secondary offset crown arc */}
      <path
        d="M 38 194 C 48 98, 122 25, 210 25 C 298 25, 372 98, 382 194"
        pathLength={1}
        stroke="var(--accent-line)"
        strokeWidth="0.95"
        strokeOpacity="0.45"
        strokeLinecap="round"
        className="svg-draw-line"
        style={{ animationDelay: "0.25s" }}
      />

      {/* Animated acoustic soundwave & pulsing voice arcs near Roshni's microphone */}
      <g className="hidden lg:block">
        <path
          d="M 14 278 C -4 278, -8 264, -15 264 C -22 264, -26 292, -33 292 C -40 292, -44 256, -52 256 C -60 256, -64 298, -72 298 C -79 298, -84 278, -104 278"
          pathLength={1}
          stroke="var(--accent-line)"
          strokeWidth="1.35"
          strokeOpacity="0.78"
          strokeLinecap="round"
          className="svg-draw-line"
          style={{ animationDelay: "0.45s" }}
        />
        {/* Concentric pulsing acoustic arcs */}
        <path
          d="M 4 260 A 24 24 0 0 0 4 296"
          stroke="var(--accent-line)"
          strokeWidth="1.1"
          strokeLinecap="round"
          className="ripple-pulse"
        />
        <path
          d="M -6 250 A 36 36 0 0 0 -6 306"
          stroke="var(--accent-line)"
          strokeWidth="1"
          strokeLinecap="round"
          className="ripple-pulse"
          style={{ animationDelay: "0.6s" }}
        />
      </g>

      {/* Top botanical starburst crest */}
      <g className="float-slow">
        <path
          d="M 210 -2 L 213 7 L 222 10 L 213 13 L 210 22 L 207 13 L 198 10 L 207 7 Z"
          fill="#FAF8F5"
          stroke="var(--accent-line)"
          strokeWidth="1.15"
        />
      </g>
    </svg>
  );
}

/**
 * 4. Category-Specific Self-Drawing Metallic SVG Emblems
 * Re-draws smoothly every time the user switches between Weddings, Communion, Milestones, or Corporate!
 */
export function CelebrationSvgEmblem({
  category,
  color,
  className = "w-11 h-11",
}: {
  category: CelebrationCategoryId;
  color: string;
  className?: string;
}) {
  return (
    <svg
      key={category}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {category === "weddings" && (
        <>
          {/* Interlocking Wedding Rings + Diamond Spark */}
          <circle
            cx="19"
            cy="27"
            r="10.5"
            pathLength={1}
            stroke={color}
            strokeWidth="1.4"
            className="svg-draw-line"
          />
          <circle
            cx="29"
            cy="27"
            r="10.5"
            pathLength={1}
            stroke={color}
            strokeWidth="1.4"
            className="svg-draw-line"
            style={{ animationDelay: "0.18s" }}
          />
          <path
            d="M 24 7 L 25.8 11.2 L 30 13 L 25.8 14.8 L 24 19 L 22.2 14.8 L 18 13 L 22.2 11.2 Z"
            pathLength={1}
            stroke={color}
            strokeWidth="1.2"
            className="svg-draw-line"
            style={{ animationDelay: "0.32s" }}
          />
        </>
      )}

      {category === "communion" && (
        <>
          {/* Sacred Olive Branch & Radiant Cross Halo */}
          <circle
            cx="24"
            cy="24"
            r="16"
            pathLength={1}
            stroke={color}
            strokeWidth="1.2"
            strokeOpacity="0.55"
            className="svg-draw-line"
          />
          <path
            d="M 24 11 L 24 37 M 15 21 L 33 21"
            pathLength={1}
            stroke={color}
            strokeWidth="1.4"
            strokeLinecap="round"
            className="svg-draw-line"
            style={{ animationDelay: "0.15s" }}
          />
          <path
            d="M 14 34 C 18 31, 20 27, 24 27 C 28 27, 30 31, 34 34"
            pathLength={1}
            stroke={color}
            strokeWidth="1.2"
            strokeLinecap="round"
            className="svg-draw-line"
            style={{ animationDelay: "0.28s" }}
          />
        </>
      )}

      {category === "milestones" && (
        <>
          {/* Celebration Toast Flutes & Effervescent Bubbles */}
          <path
            d="M 15 12 L 21 12 L 19.5 25 C 19.2 28, 16.8 28, 16.5 25 Z M 18 28 L 18 38 M 14 38 L 22 38"
            pathLength={1}
            stroke={color}
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="svg-draw-line"
          />
          <path
            d="M 27 12 L 33 12 L 31.5 25 C 31.2 28, 28.8 28, 28.5 25 Z M 30 28 L 30 38 M 26 38 L 34 38"
            pathLength={1}
            stroke={color}
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="svg-draw-line"
            style={{ animationDelay: "0.16s" }}
          />
          <circle cx="24" cy="8" r="1.5" fill={color} className="ripple-pulse" />
          <circle cx="21" cy="6" r="1" fill={color} className="ripple-pulse" />
        </>
      )}

      {category === "corporate" && (
        <>
          {/* Stage Microphone & Acoustic Broadcast Arcs */}
          <rect
            x="20"
            y="10"
            width="8"
            height="15"
            rx="4"
            pathLength={1}
            stroke={color}
            strokeWidth="1.4"
            className="svg-draw-line"
          />
          <path
            d="M 15 19 A 9 9 0 0 0 33 19 M 24 28 L 24 38 M 18 38 L 30 38"
            pathLength={1}
            stroke={color}
            strokeWidth="1.4"
            strokeLinecap="round"
            className="svg-draw-line"
            style={{ animationDelay: "0.16s" }}
          />
          <path
            d="M 10 14 A 16 16 0 0 0 10 24 M 38 14 A 16 16 0 0 1 38 24"
            pathLength={1}
            stroke={color}
            strokeWidth="1.15"
            strokeLinecap="round"
            className="ripple-pulse"
          />
        </>
      )}
    </svg>
  );
}

/**
 * 5. Delicate Line-Art Microphone & Envelope Seal Emblem
 */
export function AnimatedMicCrest({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
      <circle
        cx="22"
        cy="22"
        r="20"
        pathLength={1}
        stroke="var(--accent-line)"
        strokeWidth="1.1"
        strokeOpacity="0.55"
        className="svg-draw-line"
      />
      <rect
        x="18.5"
        y="11"
        width="7"
        height="13"
        rx="3.5"
        pathLength={1}
        stroke="var(--accent-line)"
        strokeWidth="1.3"
        className="svg-draw-line"
      />
      <path
        d="M 14.5 18.5 A 7.5 7.5 0 0 0 29.5 18.5 M 22 26 L 22 33 M 17.5 33 L 26.5 33"
        pathLength={1}
        stroke="var(--accent-line)"
        strokeWidth="1.3"
        strokeLinecap="round"
        className="svg-draw-line"
        style={{ animationDelay: "0.2s" }}
      />
    </svg>
  );
}

/**
 * 6. Self-Drawing Fine-Line Quotation Flourish (Re-draws on note change in Testimonials)
 */
export function EditorialQuoteSvg({
  color,
  animKey,
  className = "w-12 h-9",
}: {
  color: string;
  animKey: string;
  className?: string;
}) {
  return (
    <svg
      key={animKey}
      viewBox="0 0 64 44"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M 22 10 C 12 12, 7 20, 9 29 C 10.5 35, 16 37, 20 34 C 24 31, 23 24, 17 23 C 14 22.5, 12 24, 11 26"
        pathLength={1}
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        className="svg-draw-line"
      />
      <path
        d="M 44 10 C 34 12, 29 20, 31 29 C 32.5 35, 38 37, 42 34 C 46 31, 45 24, 39 23 C 36 22.5, 34 24, 33 26"
        pathLength={1}
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        className="svg-draw-line"
        style={{ animationDelay: "0.14s" }}
      />
      <path
        d="M 52 16 L 54 20 L 58 22 L 54 24 L 52 28 L 50 24 L 46 22 L 50 20 Z"
        fill={color}
        className="ripple-pulse"
      />
    </svg>
  );
}

/**
 * 7. Delicate Self-Drawing Script Flourish Wave (For Personal Touch & Invitation Note cards)
 */
export function ScriptFlourishSvg({
  color = "var(--accent-line)",
  className = "w-28 h-5",
}: {
  color?: string;
  className?: string;
}) {
  const { ref, inView } = useNativeInView<SVGSVGElement>({
    once: true,
    threshold: 0.1,
  });

  return (
    <svg
      ref={ref}
      viewBox="0 0 140 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M 4 14 C 22 4, 34 20, 52 12 C 66 6, 74 18, 90 12 C 106 6, 118 16, 136 10"
        pathLength={1}
        stroke={color}
        strokeWidth="1.3"
        strokeLinecap="round"
        style={{
          strokeDasharray: 1,
          strokeDashoffset: inView ? 0 : 1,
          transition:
            "stroke-dashoffset 1.2s cubic-bezier(0.22, 1, 0.36, 1), stroke 0.5s ease",
        }}
      />
      <circle cx="4" cy="14" r="1.8" fill={color} fillOpacity="0.75" />
      <circle cx="136" cy="10" r="1.8" fill={color} fillOpacity="0.75" />
    </svg>
  );
}

/**
 * 8. Clean Instagram Icon
 */
export function InstagramIcon({
  className = "w-4 h-4",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}
