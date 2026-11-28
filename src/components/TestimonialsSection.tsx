"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SITE_CONTENT } from "@/data/content";
import { useAccent } from "@/context/AccentContext";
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
      <Reveal className="mx-auto max-w-5xl px-5 sm:px-8 lg:pl-14">
        <div className="rounded-[32px] sm:rounded-[40px] bg-[#F3EFEA] px-6 py-12 sm:px-14 sm:py-16 shadow-[0_14px_45px_-20px_rgba(34,32,30,0.07)]">
          {/* Header + Rounded Prev/Next Buttons */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#22201E]/[0.07]">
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
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF8F5] text-[#22201E] hover:bg-[#EAE3DA] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                id="notes-next"
                type="button"
                onClick={() => handleSelectNote(activeIndex + 1)}
                aria-label="Next note"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF8F5] text-[#22201E] hover:bg-[#EAE3DA] transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Warm Pull-Quote */}
          <div className="min-h-[210px] flex items-center py-10 sm:py-12">
            <blockquote
              key={currentNote.id}
              className="w-full animate-[fadeIn_300ms_ease-out]"
            >
              <p className="font-editorial text-2xl sm:text-[2.1rem] leading-[1.44] text-[#22201E]">
                “{currentNote.quote}”
              </p>

              <footer className="mt-7 flex items-center gap-3.5">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-full text-xs font-semibold"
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

          {/* Soft Rounded Family Selector Pills */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 pt-4">
            {testimonials.notes.map((note, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={note.id}
                  id={`note-tab-${idx + 1}`}
                  type="button"
                  onClick={() => handleSelectNote(idx)}
                  className={`rounded-2xl px-4 py-3 text-left transition-all duration-250 cursor-pointer ${
                    isActive
                      ? "bg-[#FAF8F5] shadow-[0_6px_20px_-10px_rgba(34,32,30,0.12)]"
                      : "bg-[#FAF8F5]/45 hover:bg-[#FAF8F5]/80"
                  }`}
                >
                  <span
                    className="block text-[10px] uppercase tracking-[0.16em] font-medium"
                    style={{ color: note.accentHex }}
                  >
                    {note.location}
                  </span>
                  <span
                    className={`block mt-0.5 font-editorial text-lg leading-tight ${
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
