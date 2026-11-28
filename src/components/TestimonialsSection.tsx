"use client";

import React from "react";
import { motion } from "framer-motion";
import { SITE_CONTENT } from "@/data/content";
import { useAccent } from "@/context/AccentContext";
import { SoundwaveDivider } from "@/components/SvgMotifs";

export function TestimonialsSection() {
  const { setActiveCategory } = useAccent();
  const { testimonials } = SITE_CONTENT;

  return (
    <section
      id="notes"
      className="relative bg-[#F3EFEA] border-y border-[#22201E]/8 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Editorial Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12 sm:mb-16">
          <p
            className="text-[11px] font-semibold uppercase tracking-[0.22em]"
            style={{ color: "var(--accent-line)" }}
          >
            {testimonials.eyebrow}
          </p>
          <h2 className="font-editorial text-4xl sm:text-5xl font-medium tracking-[-0.015em] text-[#22201E]">
            {testimonials.title}
          </h2>
          <p className="text-base text-[#6E675F] leading-relaxed">
            {testimonials.subtitle}
          </p>
        </div>

        {/* Large Editorial Pull-Quotes Separated by Fine Metallic Hairlines */}
        <div className="divide-y divide-[#22201E]/10">
          {testimonials.notes.map((note, idx) => (
            <motion.blockquote
              key={note.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.75,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              onMouseEnter={() => setActiveCategory(note.category)}
              className="py-10 sm:py-12 first:pt-4 last:pb-4 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-baseline"
            >
              {/* Left Stage Meta Column */}
              <footer className="md:col-span-4 space-y-1">
                <div className="flex items-center gap-2.5">
                  <span
                    className="inline-block h-2 w-2 rounded-full"
                    style={{ backgroundColor: note.accentHex }}
                    aria-hidden="true"
                  />
                  <cite className="not-italic font-medium text-sm text-[#22201E] tracking-wide">
                    {note.author}
                  </cite>
                </div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#6E675F] pl-4">
                  {note.celebration} &bull; {note.location}
                </p>
              </footer>

              {/* Right Pull-Quote */}
              <div className="md:col-span-8">
                <p className="font-editorial text-2xl sm:text-[1.75rem] leading-[1.48] text-[#22201E] font-normal">
                  “{note.quote}”
                </p>
              </div>
            </motion.blockquote>
          ))}
        </div>

        <SoundwaveDivider className="mt-10 -mb-4" />
      </div>
    </section>
  );
}
