"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  Play,
  Volume2,
  VolumeX,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { SITE_CONTENT, type ShowcaseItem } from "@/data/content";
import { CornerFlourishes, InstagramIcon } from "@/components/SvgMotifs";
import { MagneticWrapper } from "@/components/InteractivePrimitives";

const EQUALIZER_BARS = [40, 85, 55, 100, 68];

function DeckCard({
  item,
  isExpanded,
  onHover,
  onOpen,
}: {
  item: ShowcaseItem;
  isExpanded: boolean;
  onHover: () => void;
  onOpen: () => void;
}) {
  const [muted, setMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const handleEnter = () => {
    onHover();
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  };

  const handleLeave = () => {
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
      onOpen();
    }
  };

  return (
    <motion.div
      id={`showcase-${item.id}`}
      data-cursor={item.type === "reel" ? "WATCH REEL" : "INSPECT FOLIO"}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onClick={onOpen}
      animate={{
        flex: isExpanded ? 1.38 : 1,
      }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="group relative cursor-pointer min-w-0"
    >
      <div className="relative h-[440px] sm:h-[500px] w-full overflow-hidden rounded-xl bg-[#EAE3DA] border border-[#22201E]/10">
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
              isExpanded ? { scale: 1.05 } : { scale: 1.0 }
            }
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative h-full w-full"
          >
            <Image
              src={item.posterSrc}
              alt={item.title}
              fill
              sizes="(max-width: 768px) 94vw, 480px"
              className="object-cover"
            />
          </motion.div>
        )}

        {/* Subtle Top Metadata Bar */}
        <div className="absolute inset-x-4 top-4 z-10 flex items-center justify-between">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#22201E]/68 backdrop-blur-md px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#FAF8F5]">
            {item.type === "reel" && (
              <span className="flex items-end gap-[2px] h-2.5" aria-hidden="true">
                {EQUALIZER_BARS.map((h, i) => (
                  <motion.span
                    key={i}
                    className="w-[1.5px] rounded-full"
                    style={{ backgroundColor: item.accentHex }}
                    animate={
                      isExpanded
                        ? { height: [`${h * 0.4}%`, `${h}%`, `${h * 0.55}%`] }
                        : { height: `${h * 0.5}%` }
                    }
                    transition={
                      isExpanded
                        ? {
                            duration: 0.65 + i * 0.1,
                            repeat: Infinity,
                            repeatType: "mirror",
                          }
                        : { duration: 0.25 }
                    }
                  />
                ))}
              </span>
            )}
            <span>{item.eventTag}</span>
          </span>

          {item.type === "reel" && (
            <button
              type="button"
              onClick={toggleSound}
              aria-label={muted ? "Open reel preview" : "Mute reel"}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#22201E]/68 backdrop-blur-md text-[#FAF8F5] hover:bg-[#22201E] transition-colors cursor-pointer"
            >
              {item.videoSrc && !muted ? (
                <Volume2 className="w-3.5 h-3.5" />
              ) : item.videoSrc ? (
                <VolumeX className="w-3.5 h-3.5" />
              ) : (
                <Play className="w-3 h-3 fill-current ml-0.5" />
              )}
            </button>
          )}
        </div>

        {/* Bottom Gradient & Kinetic Caption */}
        <div className="absolute inset-x-0 bottom-0 p-5 pt-20 bg-gradient-to-t from-[#22201E]/88 via-[#22201E]/38 to-transparent text-[#FAF8F5]">
          <p
            className="text-[10px] uppercase tracking-[0.2em] font-semibold mb-1"
            style={{ color: item.accentHex }}
          >
            {item.locationTag}
          </p>
          <h3 className="font-editorial text-2xl sm:text-[1.65rem] leading-tight font-medium">
            {item.title}
          </h3>
          <motion.p
            animate={{
              opacity: isExpanded ? 0.92 : 0.72,
              y: isExpanded ? 0 : 2,
            }}
            transition={{ duration: 0.35 }}
            className="mt-1.5 text-xs text-[#FAF8F5]/85 leading-relaxed line-clamp-2"
          >
            {item.subtitle}
          </motion.p>
        </div>
      </div>
    </motion.div>
  );
}

export function ShowcaseSection() {
  const { showcase, contact } = SITE_CONTENT;
  const [expandedId, setExpandedId] = useState<string>(showcase.items[0].id);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const wideSpreadRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: wideSpreadRef,
    offset: ["start end", "end start"],
  });
  const wideParallaxY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  const deckItems = showcase.items.slice(0, 3);
  const grandStage = showcase.items[3];

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);
  const stepLightbox = useCallback(
    (dir: 1 | -1) => {
      setSelectedIndex((prev) => {
        if (prev === null) return null;
        return (prev + dir + showcase.items.length) % showcase.items.length;
      });
    },
    [showcase.items.length]
  );

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") stepLightbox(1);
      if (e.key === "ArrowLeft") stepLightbox(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedIndex, closeLightbox, stepLightbox]);

  const selectedItem =
    selectedIndex !== null ? showcase.items[selectedIndex] : null;

  return (
    <section
      id="moments"
      className="relative py-24 sm:py-32 border-t border-[#22201E]/10"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-xl space-y-2.5">
            <p
              className="text-[11px] font-semibold uppercase tracking-[0.22em]"
              style={{ color: "var(--accent-line)" }}
            >
              {showcase.eyebrow}
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-medium tracking-[-0.015em] text-[#22201E] leading-[1.08]">
              {showcase.title}
            </h2>
            <p className="text-base text-[#6E675F] leading-relaxed">
              {showcase.subtitle}
            </p>
          </div>

          <MagneticWrapper strength={0.2}>
            <a
              id="showcase-instagram-link"
              href={contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="self-start md:self-auto inline-flex items-center gap-2.5 rounded-full bg-[#F3EFEA] hover:bg-[#EAE3DA] px-5 py-2.5 text-xs font-medium tracking-[0.08em] text-[#22201E] border border-[#22201E]/12 transition-colors"
            >
              <InstagramIcon
                className="w-3.5 h-3.5"
                style={{ color: "var(--accent-line)" }}
              />
              <span>Reels on {contact.instagramHandle}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#6E675F]" />
            </a>
          </MagneticWrapper>
        </div>

        {/* Interactive Expanding Filmstrip Deck (Desktop Flex Accordion, Mobile Stack) */}
        <div className="flex flex-col md:flex-row gap-5 lg:gap-6">
          {deckItems.map((item, idx) => (
            <DeckCard
              key={item.id}
              item={item}
              isExpanded={expandedId === item.id}
              onHover={() => setExpandedId(item.id)}
              onOpen={() => setSelectedIndex(idx)}
            />
          ))}
        </div>

        {/* Bottom Parallax Editorial Spread: Soundcheck Pavilion */}
        <div
          ref={wideSpreadRef}
          id={`showcase-${grandStage.id}`}
          data-cursor="OPEN FRAME"
          onClick={() => setSelectedIndex(3)}
          className="mt-10 cursor-pointer group"
        >
          <div className="relative mx-1 sm:mx-2">
            <CornerFlourishes insetClass="-inset-2.5" />
            <div className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-xl bg-[#F3EFEA] border border-[#22201E]/10">
              <div className="lg:col-span-8 relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden">
                <motion.div
                  style={{ y: wideParallaxY, scale: 1.1 }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={grandStage.posterSrc}
                    alt={grandStage.title}
                    fill
                    sizes="(max-width: 1024px) 96vw, 760px"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </motion.div>
              </div>

              <div className="lg:col-span-4 p-7 sm:p-9 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <p
                    className="text-[10.5px] font-semibold uppercase tracking-[0.2em]"
                    style={{ color: "var(--accent-line)" }}
                  >
                    {grandStage.eventTag} &bull; {grandStage.locationTag}
                  </p>
                  <h3 className="font-editorial text-3xl text-[#22201E] leading-tight">
                    {grandStage.title}
                  </h3>
                  <p className="text-sm leading-[1.8] text-[#6E675F]">
                    Roshni arrives well before guest seating to walk the floor,
                    test wireless mic gain across the hall, and sync cues with
                    the console engineer and lead photographer.
                  </p>
                </div>

                <span
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em]"
                  style={{ color: "#22201E" }}
                >
                  <span>Inspect Stage Frame</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    style={{ color: "var(--accent-line)" }}
                  />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Cinema Lightbox with Keyboard & Arrow Navigation */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#22201E]/85 backdrop-blur-md p-4 sm:p-6"
          >
            <motion.div
              key={selectedItem.id}
              initial={{ scale: 0.96, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.97, opacity: 0 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-xl bg-[#FAF8F5] border border-[#22201E]/15"
            >
              <button
                id="showcase-modal-close"
                type="button"
                onClick={closeLightbox}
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
                      {selectedItem.eventTag} &bull; {selectedItem.locationTag}
                    </p>
                    <h3 className="font-editorial text-2xl sm:text-3xl text-[#22201E] leading-snug">
                      {selectedItem.title}
                    </h3>
                    <p className="text-sm text-[#6E675F] leading-relaxed">
                      {selectedItem.subtitle}
                    </p>
                  </div>

                  <div className="space-y-4">
                    {/* Prev / Next Controls */}
                    <div className="flex items-center justify-between border-y border-[#22201E]/10 py-2.5 text-xs text-[#6E675F]">
                      <button
                        type="button"
                        onClick={() => stepLightbox(-1)}
                        className="inline-flex items-center gap-1 hover:text-[#22201E] cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        <span>Prev</span>
                      </button>
                      <span className="tabular-nums text-[11px]">
                        {(selectedIndex ?? 0) + 1} / {showcase.items.length}
                      </span>
                      <button
                        type="button"
                        onClick={() => stepLightbox(1)}
                        className="inline-flex items-center gap-1 hover:text-[#22201E] cursor-pointer"
                      >
                        <span>Next</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    <a
                      href={selectedItem.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#22201E] text-[#FAF8F5] px-5 py-3 text-xs font-medium uppercase tracking-[0.14em] hover:bg-[#35312D] transition-colors"
                    >
                      <InstagramIcon className="w-3.5 h-3.5" />
                      <span>View on {contact.instagramHandle}</span>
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
