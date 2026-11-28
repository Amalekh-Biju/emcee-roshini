"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SITE_CONTENT } from "@/data/content";
import { useAccent } from "@/context/AccentContext";

const AUTOPLAY_MS = 6800;

export function TestimonialsSection() {
  const { setActiveCategory } = useAccent();
  const { testimonials } = SITE_CONTENT;

  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const selectNote = (index: number) => {
    setActiveIndex(index);
    setActiveCategory(testimonials.notes[index].category);
  };

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % testimonials.notes.length;
        setActiveCategory(testimonials.notes[next].category);
        return next;
      });
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, setActiveCategory, testimonials.notes]);

  const currentNote = testimonials.notes[activeIndex];

  return (
    <section
      id="notes"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative bg-[#F3EFEA] border-y border-[#22201E]/10 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Top Row: Eyebrow + Tactile Prev/Next Stepper */}
        <div className="flex items-end justify-between gap-4 pb-8 border-b border-[#22201E]/10">
          <div className="space-y-2">
            <p
              className="text-[11px] font-semibold uppercase tracking-[0.22em] accent-transition"
              style={{ color: "var(--accent-line)" }}
            >
              {testimonials.eyebrow}
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-medium tracking-[-0.015em] text-[#22201E]">
              {testimonials.title}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="notes-prev"
              type="button"
              onClick={() =>
                selectNote(
                  (activeIndex - 1 + testimonials.notes.length) %
                    testimonials.notes.length
                )
              }
              aria-label="Previous client note"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#22201E]/15 text-[#22201E] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              id="notes-next"
              type="button"
              onClick={() =>
                selectNote((activeIndex + 1) % testimonials.notes.length)
              }
              aria-label="Next client note"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#22201E]/15 text-[#22201E] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Active Editorial Pull-Quote Stage */}
        <div className="min-h-[250px] sm:min-h-[230px] flex flex-col justify-between py-12 sm:py-16">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={currentNote.id}
              initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
              transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-8"
            >
              <p className="font-editorial text-2xl sm:text-4xl leading-[1.38] text-[#22201E] tracking-[-0.01em]">
                “{currentNote.quote}”
              </p>

              <footer className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs uppercase tracking-[0.18em] text-[#6E675F]">
                <span className="font-semibold text-[#22201E]">
                  {currentNote.author}
                </span>
                <span
                  aria-hidden="true"
                  style={{ color: currentNote.accentHex }}
                >
                  &bull;
                </span>
                <span>{currentNote.celebration}</span>
                <span
                  aria-hidden="true"
                  style={{ color: currentNote.accentHex }}
                >
                  &bull;
                </span>
                <span>
                  {currentNote.location} ({currentNote.guestCount})
                </span>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        {/* Interactive 4-Tab Client Progress Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-[#22201E]/10">
          {testimonials.notes.map((note, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={note.id}
                id={`note-tab-${idx + 1}`}
                type="button"
                onClick={() => selectNote(idx)}
                className="group text-left pt-3 relative cursor-pointer focus:outline-none"
              >
                {/* Progress Hairline Track */}
                <span className="absolute top-0 left-0 right-0 h-[1.5px] bg-[#22201E]/10 overflow-hidden">
                  {isActive && (
                    <motion.span
                      key={`${note.id}-${paused ? "paused" : "play"}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: paused ? 0.55 : 1 }}
                      transition={{
                        duration: paused ? 0.3 : AUTOPLAY_MS / 1000,
                        ease: "linear",
                      }}
                      className="block h-full w-full origin-left"
                      style={{ backgroundColor: note.accentHex }}
                    />
                  )}
                </span>

                <span className="block text-[10px] uppercase tracking-[0.2em] text-[#6E675F]">
                  0{idx + 1} &bull; {note.location}
                </span>
                <span
                  className={`block mt-1 font-editorial text-lg transition-colors ${
                    isActive
                      ? "text-[#22201E] font-medium"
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
