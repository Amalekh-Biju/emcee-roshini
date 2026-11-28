"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, Pause } from "lucide-react";
import { SITE_CONTENT } from "@/data/content";

const WAVE_HEIGHTS = [35, 65, 48, 88, 100, 62, 78, 95, 52, 84, 68, 42, 74, 46];

/**
 * Interactive Hero Voice Cue Control
 * - Plays `greetingAudioSrc` MP3 if Roshni drops a voice note in `public/audio/`.
 * - Otherwise plays a warm, inviting Web Audio stage chime (gentle harp-like Cmaj9 chord)
 *   paired with live animated metallic gold waveform bars & her spoken greeting preview.
 */
export function VoiceGreetingButton() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const { label, playingLabel, greetingAudioSrc, transcript } =
    SITE_CONTENT.hero.voiceGreeting;

  const stopPlayback = useCallback(() => {
    if (audioElRef.current) {
      audioElRef.current.pause();
      audioElRef.current.currentTime = 0;
    }
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setIsPlaying(false);
  }, []);

  useEffect(() => {
    return () => {
      stopPlayback();
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, [stopPlayback]);

  const playWarmStageChime = useCallback(() => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;

      if (!audioCtxRef.current || audioCtxRef.current.state === "closed") {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        ctx.resume();
      }

      // Gentle warm acoustic stage cue arpeggio (C4, E4, G4, B4, D5)
      const notes = [261.63, 329.63, 392.0, 493.88, 587.33];
      const now = ctx.currentTime;

      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + idx * 0.14);

        gain.gain.setValueAtTime(0.0001, now + idx * 0.14);
        gain.gain.exponentialRampToValueAtTime(0.045, now + idx * 0.14 + 0.06);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.14 + 2.4);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.14);
        osc.stop(now + idx * 0.14 + 2.5);
      });
    } catch {
      // Gracefully continue visual waveform animation even if browser blocks Web Audio
    }
  }, []);

  const handleToggle = () => {
    if (isPlaying) {
      stopPlayback();
      return;
    }

    setShowTranscript(true);
    setIsPlaying(true);

    if (greetingAudioSrc) {
      if (!audioElRef.current) {
        audioElRef.current = new Audio(greetingAudioSrc);
        audioElRef.current.onended = () => setIsPlaying(false);
      }
      audioElRef.current.play().catch(() => {
        playWarmStageChime();
        timerRef.current = setTimeout(() => setIsPlaying(false), 5500);
      });
    } else {
      playWarmStageChime();
      timerRef.current = setTimeout(() => {
        setIsPlaying(false);
      }, 5500);
    }
  };

  return (
    <div className="pt-2">
      <button
        id="hero-voice-greeting"
        type="button"
        onClick={handleToggle}
        aria-pressed={isPlaying}
        className="group inline-flex items-center gap-3.5 rounded-full bg-[#F3EFEA]/90 hover:bg-[#EFE9E1] px-4 py-2.5 border transition-all duration-300 cursor-pointer"
        style={{
          borderColor: isPlaying
            ? "var(--accent-line)"
            : "rgba(197, 155, 95, 0.34)",
        }}
      >
        <span
          className="flex h-7 w-7 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-105"
          style={{
            backgroundColor: "var(--accent-soft)",
            color: "var(--accent-line)",
          }}
        >
          {isPlaying ? (
            <Pause className="w-3.5 h-3.5" />
          ) : (
            <Volume2 className="w-3.5 h-3.5" />
          )}
        </span>

        {/* Minimal 14-bar metallic gold soundwave */}
        <span
          className="flex items-center gap-[2.5px] h-4"
          aria-hidden="true"
        >
          {WAVE_HEIGHTS.map((h, idx) => (
            <motion.span
              key={idx}
              className="w-[1.5px] rounded-full"
              style={{ backgroundColor: "var(--accent-line)" }}
              animate={
                isPlaying
                  ? {
                      height: [
                        `${Math.max(22, h * 0.4)}%`,
                        `${h}%`,
                        `${Math.max(26, h * 0.55)}%`,
                      ],
                      opacity: [0.65, 1, 0.7],
                    }
                  : {
                      height: `${Math.max(24, h * 0.48)}%`,
                      opacity: 0.65,
                    }
              }
              transition={
                isPlaying
                  ? {
                      duration: 0.75 + (idx % 4) * 0.14,
                      repeat: Infinity,
                      repeatType: "mirror",
                      ease: "easeInOut",
                      delay: idx * 0.04,
                    }
                  : { duration: 0.3 }
              }
            />
          ))}
        </span>

        <span className="text-xs font-medium tracking-wide text-[#22201E]/85 pr-1">
          {isPlaying ? playingLabel : label}
        </span>
      </button>

      <AnimatePresence>
        {showTranscript && (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 max-w-md font-editorial italic text-[17px] leading-relaxed text-[#6E675F] pl-3 border-l"
            style={{ borderColor: "var(--accent-line)" }}
          >
            {transcript}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
