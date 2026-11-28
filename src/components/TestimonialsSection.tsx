"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SITE_CONTENT } from "@/data/content";
import { useAccent } from "@/context/AccentContext";

export function TestimonialsSection() {
  const { setActiveCategory } = useAccent();
  const { testimonials } = SITE_CONTENT;

  const [activeIndex, setActiveIndex] = useState(0);

  // Pure event-driven selection — NEVER calls setActiveCategory inside a render or setState updater!
  const handleSelectNote = (index: number) => {
    const safeIndex =
      (index + testimonials.notes.length) % testimonials.notes.length;
    setActiveIndex(safeIndex);
    setActiveCategory(testimonials.notes[safeIndex].category);
  };

  const currentNote = testimonials.notes[activeIndex];

  return (
    <section
      id="notes"
      className="relative bg-[#F3EFEA] border-y border-[#22201E]/12 py-22 sm:py-30"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Top Ledger Header */}
        <div className="flex items-end justify-between gap-4 pb-8 border-b border-[#22201E]/12">
          <div>
            <p
              className="text-[10.5px] uppercase tracking-[0.24em] font-medium mb-2"
              style={{ color: "var(--accent-line)" }}
            >
              Client Love &amp; Stage Notes
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-normal tracking-[-0.015em] text-[#22201E]">
              Words After the <em className="italic">Lights Dim.</em>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="notes-prev"
              type="button"
              onClick={() => handleSelectNote(activeIndex - 1)}
              aria-label="Previous note"
              className="flex h-10 w-10 items-center justify-center border border-[#22201E]/18 text-[#22201E] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              id="notes-next"
              type="button"
              onClick={() => handleSelectNote(activeIndex + 1)}
              aria-label="Next note"
              className="flex h-10 w-10 items-center justify-center border border-[#22201E]/18 text-[#22201E] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Editorial Pull-Quote Spread */}
        <div className="min-h-[240px] flex items-center py-12 sm:py-16">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={currentNote.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full"
            >
              <span
                aria-hidden="true"
                className="block font-editorial text-6xl leading-none mb-2 select-none"
                style={{ color: "var(--accent-line)" }}
              >
                &ldquo;
              </span>
              <p className="font-editorial text-2xl sm:text-[2.15rem] leading-[1.42] text-[#22201E] max-w-4xl">
                {currentNote.quote}
              </p>

              <footer className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] uppercase tracking-[0.2em] text-[#6E675F]">
                <span className="text-[#22201E] font-medium">
                  {currentNote.author}
                </span>
                <span style={{ color: "var(--accent-line)" }}>&mdash;</span>
                <span>{currentNote.celebration}</span>
                <span>&bull;</span>
                <span>
                  {currentNote.location} ({currentNote.guestCount})
                </span>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        {/* Bottom 4-Family Index Ledger */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t border-[#22201E]/12">
          {testimonials.notes.map((note, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={note.id}
                id={`note-tab-${idx + 1}`}
                type="button"
                onClick={() => handleSelectNote(idx)}
                className="relative pt-3 text-left cursor-pointer focus:outline-none group"
              >
                {isActive && (
                  <motion.span
                    layoutId="active-note-bar"
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute top-0 left-0 right-0 h-[1.5px]"
                    style={{ backgroundColor: note.accentHex }}
                  />
                )}
                <span className="block text-[10px] uppercase tracking-[0.2em] text-[#6E675F]">
                  {note.location}
                </span>
                <span
                  className={`block mt-1 font-editorial text-xl transition-colors ${
                    isActive
                      ? "text-[#22201E]"
                      : "text-[#6E675F] group-hover:text-[#22201E]"
                  }`}
                >
                  {note.author}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
