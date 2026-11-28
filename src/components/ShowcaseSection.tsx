"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Volume2,
  VolumeX,
  ArrowUpRight,
  X,
} from "lucide-react";
import { SITE_CONTENT, type ShowcaseItem } from "@/data/content";
import { CornerFlourishes, InstagramIcon } from "@/components/SvgMotifs";

function ReelCard({
  item,
  onSelect,
}: {
  item: ShowcaseItem;
  onSelect: (item: ShowcaseItem) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const [muted, setMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const handleMouseEnter = () => {
    setHovered(true);
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    setHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  const toggleSound = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !muted;
      setMuted(!muted);
    } else {
      onSelect(item);
    }
  };

  return (
    <motion.div
      id={`showcase-${item.id}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect(item)}
      className="group relative cursor-pointer"
    >
      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl bg-[#EAE3DA] border border-[#22201E]/10">
        {item.videoSrc ? (
          <video
            ref={videoRef}
            src={item.videoSrc}
            poster={item.posterSrc}
            muted={muted}
            loop
            playsInline
            className="h-full w-full object-cover"
          />
        ) : (
          <motion.div
            animate={
              hovered
                ? { scale: 1.055, y: -4 }
                : { scale: 1.01, y: 0 }
            }
            transition={{ duration: 3.6, ease: "easeOut" }}
            className="relative h-full w-full"
          >
            <Image
              src={item.posterSrc}
              alt={item.title}
              fill
              sizes="(max-width: 768px) 92vw, 360px"
              className="object-cover"
            />
          </motion.div>
        )}

        {/* Top Reel Pill & Sound Control */}
        <div className="absolute inset-x-3.5 top-3.5 z-10 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#22201E]/65 backdrop-blur-md px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#FAF8F5]">
            <Play className="w-2.5 h-2.5 fill-current" />
            <span>{item.eventTag}</span>
          </span>

          <button
            type="button"
            onClick={toggleSound}
            aria-label={muted ? "Open reel preview" : "Mute reel"}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#22201E]/65 backdrop-blur-md text-[#FAF8F5] hover:bg-[#22201E] transition-colors"
          >
            {item.videoSrc && !muted ? (
              <Volume2 className="w-3.5 h-3.5" />
            ) : item.videoSrc ? (
              <VolumeX className="w-3.5 h-3.5" />
            ) : (
              <ArrowUpRight className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        {/* Bottom Warm Gradient + Live Motion Progress Bar + Caption */}
        <div className="absolute inset-x-0 bottom-0 p-5 pt-16 bg-gradient-to-t from-[#22201E]/85 via-[#22201E]/35 to-transparent text-[#FAF8F5]">
          {/* Subtle Reel Timeline Hairline */}
          <div className="mb-3 h-[1.5px] w-full bg-[#FAF8F5]/25 overflow-hidden rounded-full">
            <motion.div
              className="h-full rounded-full"
              style={{ backgroundColor: item.accentHex }}
              animate={hovered ? { width: ["18%", "92%"] } : { width: "28%" }}
              transition={
                hovered
                  ? { duration: 4.5, repeat: Infinity, ease: "linear" }
                  : { duration: 0.4 }
              }
            />
          </div>

          <h3 className="font-editorial text-2xl leading-snug font-medium">
            {item.title}
          </h3>
          <p className="mt-1 text-xs text-[#FAF8F5]/80 leading-relaxed">
            {item.subtitle}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export function ShowcaseSection() {
  const [selectedItem, setSelectedItem] = useState<ShowcaseItem | null>(null);
  const { showcase, contact } = SITE_CONTENT;

  const reelLeft = showcase.items[0];
  const stillScript = showcase.items[1];
  const reelRight = showcase.items[2];
  const stillGrandStage = showcase.items[3];

  return (
    <section
      id="moments"
      className="relative py-20 sm:py-28 border-t border-[#22201E]/8"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-xl space-y-3">
            <div className="flex items-center gap-3">
              <span
                className="inline-block h-[1px] w-7"
                style={{ backgroundColor: "var(--accent-line)" }}
                aria-hidden="true"
              />
              <p
                className="text-[11px] font-semibold uppercase tracking-[0.22em]"
                style={{ color: "var(--accent-line)" }}
              >
                {showcase.eyebrow}
              </p>
            </div>
            <h2 className="font-editorial text-4xl sm:text-5xl font-medium tracking-[-0.015em] text-[#22201E] leading-[1.1]">
              {showcase.title}
            </h2>
            <p className="text-base sm:text-[17px] leading-[1.75] text-[#6E675F]">
              {showcase.subtitle}
            </p>
          </div>

          <a
            id="showcase-instagram-link"
            href={contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start md:self-auto inline-flex items-center gap-2.5 rounded-full bg-[#F3EFEA] hover:bg-[#EAE3DA] px-5 py-2.5 text-xs font-medium tracking-[0.08em] text-[#22201E] border border-[#22201E]/10 transition-colors"
          >
            <InstagramIcon
              className="w-3.5 h-3.5"
              style={{ color: "var(--accent-line)" }}
            />
            <span>More Highlights on {contact.instagramHandle}</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#6E675F]" />
          </a>
        </div>

        {/* Asymmetric Editorial Photo & Vertical Reel Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-7 lg:gap-8 items-start">
          {/* Column 1 (4 cols): Vertical Reel #1 */}
          <div className="md:col-span-4">
            <ReelCard item={reelLeft} onSelect={setSelectedItem} />
          </div>

          {/* Column 2 (4 cols): Script Folio Still + Editorial Stage Craft Note */}
          <div className="md:col-span-4 flex flex-col gap-7">
            <motion.div
              id={`showcase-${stillScript.id}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setSelectedItem(stillScript)}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-[#F3EFEA] border border-[#22201E]/10">
                <Image
                  src={stillScript.posterSrc}
                  alt={stillScript.title}
                  fill
                  sizes="(max-width: 768px) 92vw, 360px"
                  className="object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-3.5 space-y-1 px-0.5">
                <p
                  className="text-[10px] font-semibold uppercase tracking-[0.2em]"
                  style={{ color: "var(--accent-line)" }}
                >
                  {stillScript.eventTag}
                </p>
                <h3 className="font-editorial text-2xl text-[#22201E]">
                  {stillScript.title}
                </h3>
                <p className="text-xs text-[#6E675F] leading-relaxed">
                  {stillScript.subtitle}
                </p>
              </div>
            </motion.div>

            {/* Quiet Linen Cue Card */}
            <div className="rounded-2xl bg-[#F3EFEA] p-6 border border-[#22201E]/8 space-y-2.5">
              <p
                className="text-[10px] font-semibold uppercase tracking-[0.2em]"
                style={{ color: "var(--accent-line)" }}
              >
                Preparation Ritual
              </p>
              <p className="font-editorial italic text-xl leading-relaxed text-[#22201E]">
                “Before every stage, every family name is phonetic-checked, and
                every cue is aligned with your photographer and sound team.”
              </p>
            </div>
          </div>

          {/* Column 3 (4 cols): Vertical Reel #2 */}
          <div className="md:col-span-4 md:mt-10">
            <ReelCard item={reelRight} onSelect={setSelectedItem} />
          </div>

          {/* Bottom Editorial Spread (12 cols): Grand Floral Stage */}
          <motion.div
            id={`showcase-${stillGrandStage.id}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setSelectedItem(stillGrandStage)}
            className="md:col-span-12 mt-4 cursor-pointer group"
          >
            <div className="relative mx-1 sm:mx-2">
              <CornerFlourishes insetClass="-inset-2.5" />
              <div className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-2xl bg-[#F3EFEA] border border-[#22201E]/10">
                <div className="lg:col-span-8 relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden">
                  <Image
                    src={stillGrandStage.posterSrc}
                    alt={stillGrandStage.title}
                    fill
                    sizes="(max-width: 1024px) 96vw, 760px"
                    className="object-cover transition-transform duration-1000 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="lg:col-span-4 p-7 sm:p-9 flex flex-col justify-center space-y-4">
                  <p
                    className="text-[11px] font-semibold uppercase tracking-[0.2em]"
                    style={{ color: "var(--accent-line)" }}
                  >
                    {stillGrandStage.eventTag} &bull; Scale &amp; Poise
                  </p>
                  <h3 className="font-editorial text-3xl text-[#22201E] leading-tight">
                    {stillGrandStage.title}
                  </h3>
                  <p className="text-sm leading-[1.8] text-[#6E675F]">
                    From intimate 60-guest courtyard blessings to 800-guest
                    luxury convention stages, Roshni arrives early for
                    soundcheck so the moment doors open, everything feels calm,
                    unrushed, and celebratory.
                  </p>
                  <span
                    className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.15em] pt-1"
                    style={{ color: "var(--accent-line)" }}
                  >
                    <span>View Full Frame</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Editorial Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#22201E]/80 backdrop-blur-sm p-4 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-[#FAF8F5] border border-[#22201E]/15"
            >
              <button
                id="showcase-modal-close"
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close preview"
                className="absolute top-3.5 right-3.5 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF8F5]/90 text-[#22201E] hover:bg-[#F3EFEA] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-12">
                <div
                  className={`sm:col-span-7 relative bg-[#22201E] ${
                    selectedItem.aspect === "vertical"
                      ? "aspect-[9/13]"
                      : "aspect-[4/3]"
                  } w-full`}
                >
                  <Image
                    src={selectedItem.posterSrc}
                    alt={selectedItem.title}
                    fill
                    sizes="(max-width: 768px) 95vw, 520px"
                    className="object-cover"
                  />
                </div>

                <div className="sm:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <p
                      className="text-[10px] font-semibold uppercase tracking-[0.2em]"
                      style={{ color: selectedItem.accentHex }}
                    >
                      {selectedItem.eventTag}
                    </p>
                    <h3 className="font-editorial text-2xl sm:text-3xl text-[#22201E] leading-snug">
                      {selectedItem.title}
                    </h3>
                    <p className="text-sm text-[#6E675F] leading-relaxed">
                      {selectedItem.subtitle}
                    </p>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-[#22201E]/10">
                    <a
                      href={selectedItem.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#22201E] text-[#FAF8F5] px-5 py-3 text-xs font-medium uppercase tracking-[0.14em] hover:bg-[#35312D] transition-colors"
                    >
                      <InstagramIcon className="w-3.5 h-3.5" />
                      <span>Watch on {contact.instagramHandle}</span>
                    </a>
                    <a
                      href="#book"
                      onClick={() => setSelectedItem(null)}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#22201E]/20 text-[#22201E] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] hover:bg-[#F3EFEA] transition-colors"
                    >
                      <span>Inquire About Your Date</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
