"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SITE_CONTENT } from "@/data/content";
import { useAccent } from "@/context/AccentContext";
import { CornerFlourishes, EditorialQuoteSvg } from "@/components/SvgMotifs";
import { Reveal } from "@/components/InteractivePrimitives";

export function TestimonialsSection() {
  const { setActiveCategory } = useAccent();
  const { testimonials } = SITE_CONTENT;

  const [activeIndex, setActiveIndex] = useState(0);

  const handleSelectNote = (index: number) => {
    const safeIndex =
      (index + testimonials.notes.length) % testimonials.notes.length;
    setActiveIndex(safeIndex);
    setActiveCategory(testimonials.notes[safeIndex].category);
  };

  const currentNote = testimonials.notes[activeIndex];

  return (
    <section id="notes" className="relative py-14 sm:py-20">
      <Reveal className="mx-auto max-w-6xl px-5 sm:px-8 lg:pl-16 lg:pr-8">
        <div className="relative rounded-[32px] sm:rounded-[36px] bg-[#F3EFEA] px-6 py-12 sm:px-12 lg:px-16 sm:py-16 border border-[#22201E]/[0.05] shadow-[0_14px_45px_-20px_rgba(34,32,30,0.08)]">
          <CornerFlourishes insetClass="inset-3.5 sm:inset-5" />

          {/* Header + Rounded Prev/Next Buttons */}
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#22201E]/[0.07]">
            <div>
              <p
                className="text-[11px] uppercase tracking-[0.22em] font-semibold mb-2 transition-colors duration-500"
                style={{ color: "var(--accent-line)" }}
              >
                {testimonials.eyebrow}
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-medium text-[#22201E]">
                {testimonials.title}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                id="notes-prev"
                type="button"
                onClick={() => handleSelectNote(activeIndex - 1)}
                aria-label="Previous note"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF8F5] border border-[#22201E]/[0.05] text-[#22201E] hover:bg-[#EAE3DA] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                id="notes-next"
                type="button"
                onClick={() => handleSelectNote(activeIndex + 1)}
                aria-label="Next note"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF8F5] border border-[#22201E]/[0.05] text-[#22201E] hover:bg-[#EAE3DA] transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Warm Pull-Quote Stage — Locked Height to Prevent Option Jumping */}
          <div className="relative z-10 min-h-[245px] sm:min-h-[225px] flex items-center py-9 sm:py-11">
            <blockquote
              key={currentNote.id}
              className="w-full animate-[fadeIn_300ms_ease-out]"
            >
              <EditorialQuoteSvg
                color={currentNote.accentHex}
                animKey={currentNote.id}
                className="w-12 h-9 mb-3"
              />

              <p className="font-editorial text-2xl sm:text-[2.05rem] leading-[1.44] text-[#22201E]">
                “{currentNote.quote}”
              </p>

              <footer className="mt-7 flex items-center gap-3.5">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-full text-xs font-semibold border border-[#22201E]/[0.05]"
                  style={{
                    backgroundColor: "#FAF8F5",
                    color: currentNote.accentHex,
                  }}
                >
                  {currentNote.initials}
                </span>
                <div>
                  <p className="text-sm font-medium text-[#22201E]">
                    {currentNote.author}
                  </p>
                  <p className="text-xs text-[#6E675F]">
                    {currentNote.celebration} &bull; {currentNote.location}
                  </p>
                </div>
              </footer>
            </blockquote>
          </div>

          {/* 4 Equal-Width, Equal-Height Family Option Boxes */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-fr gap-3 pt-2">
            {testimonials.notes.map((note, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={note.id}
                  id={`note-tab-${idx + 1}`}
                  type="button"
                  onClick={() => handleSelectNote(idx)}
                  className={`h-full min-h-[84px] rounded-2xl px-4 py-3.5 text-left flex flex-col justify-between transition-all duration-250 cursor-pointer border ${
                    isActive
                      ? "bg-[#FAF8F5] border-[#22201E]/15 shadow-[0_8px_22px_-10px_rgba(34,32,30,0.12)]"
                      : "bg-[#FAF8F5]/55 border-[#22201E]/[0.04] hover:bg-[#FAF8F5]"
                  }`}
                >
                  <span className="flex items-center justify-between gap-2 w-full">
                    <span
                      className="text-[10px] uppercase tracking-[0.16em] font-semibold"
                      style={{ color: note.accentHex }}
                    >
                      {note.location}
                    </span>
                    <span
                      className="h-2 w-2 rounded-full shrink-0"
                      style={{
                        backgroundColor: note.accentHex,
                        opacity: isActive ? 1 : 0.4,
                      }}
                    />
                  </span>
                  <span
                    className={`block mt-1.5 font-editorial text-lg leading-tight ${
                      isActive
                        ? "text-[#22201E] font-medium"
                        : "text-[#6E675F]"
                    }`}
                  >
                    {note.author}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
