"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause } from "lucide-react";
import { SITE_CONTENT } from "@/data/content";

/**
 * Circular Editorial Voice Stamp + CSS GPU Soundbars
 * Zero idle JS requestAnimationFrame loops — uses pure CSS compositor transforms when playing!
 */
export function VoiceGreetingStamp() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const { greetingAudioSrc, transcript } = SITE_CONTENT.hero.voiceGreeting;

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
      if (ctx.state === "suspended") ctx.resume();

      const notes = [261.63, 329.63, 392.0, 493.88, 587.33];
      const now = ctx.currentTime;

      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + idx * 0.14);

        gain.gain.setValueAtTime(0.0001, now + idx * 0.14);
        gain.gain.exponentialRampToValueAtTime(0.04, now + idx * 0.14 + 0.06);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.14 + 2.3);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.14);
        osc.stop(now + idx * 0.14 + 2.4);
      });
    } catch {
      // Ignore if browser audio policy blocks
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
        timerRef.current = setTimeout(() => setIsPlaying(false), 5200);
      });
    } else {
      playWarmStageChime();
      timerRef.current = setTimeout(() => setIsPlaying(false), 5200);
    }
  };

  return (
    <div className="inline-flex flex-col items-start">
      <button
        id="hero-voice-greeting"
        type="button"
        onClick={handleToggle}
        aria-pressed={isPlaying}
        className="group inline-flex items-center gap-4 py-2 text-left cursor-pointer focus:outline-none"
      >
        {/* Tactile Rotating Circular Seal */}
        <span className="relative flex h-12 w-12 items-center justify-center">
          <svg
            viewBox="0 0 80 80"
            className={`absolute inset-0 h-full w-full ${
              isPlaying ? "spin-slow" : "transition-transform duration-700 group-hover:rotate-45"
            }`}
          >
            <defs>
              <path
                id="sealCircle"
                d="M 40,40 m -30,0 a 30,30 0 1,1 60,0 a 30,30 0 1,1 -60,0"
              />
            </defs>
            <circle
              cx="40"
              cy="40"
              r="38"
              fill="#FAF8F5"
              stroke="var(--accent-line)"
              strokeWidth="1"
              strokeOpacity="0.6"
            />
            <text
              fill="#6E675F"
              fontSize="7.2"
              letterSpacing="2.4"
              className="uppercase font-sans"
            >
              <textPath href="#sealCircle">
                VOICE SIGNATURE • HEAR ROSHNI •
              </textPath>
            </text>
          </svg>

          <span
            className="relative z-10 flex h-6 w-6 items-center justify-center"
            style={{ color: "#22201E" }}
          >
            {isPlaying ? (
              <Pause className="w-3 h-3 fill-current" />
            ) : (
              <Play className="w-3 h-3 fill-current ml-0.5" />
            )}
          </span>
        </span>

        {/* Editorial Label + CSS Soundwave */}
        <span className="flex flex-col">
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#22201E] font-medium group-hover:underline underline-offset-4">
            {isPlaying ? "Playing stage cue" : "Listen to stage greeting"}
          </span>
          <span className="mt-1.5 flex items-end gap-[3px] h-3" aria-hidden="true">
            {[45, 90, 60, 100, 70, 85, 50, 95, 65, 40].map((h, i) => (
              <span
                key={i}
                className={`w-[1.5px] ${isPlaying ? "eq-bar" : ""}`}
                style={{
                  height: `${isPlaying ? 100 : h * 0.55}%`,
                  backgroundColor: "var(--accent-line)",
                  animationDelay: `${i * 0.08}s`,
                  opacity: isPlaying ? 0.95 : 0.5,
                }}
              />
            ))}
          </span>
        </span>
      </button>

      <AnimatePresence>
        {showTranscript && (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-2 max-w-md font-editorial italic text-lg leading-relaxed text-[#6E675F] pl-3.5 border-l"
            style={{ borderColor: "var(--accent-line)" }}
          >
            {transcript}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
