"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { Volume2, Pause } from "lucide-react";
import { SITE_CONTENT } from "@/data/content";

const BARS = [40, 75, 55, 95, 100, 65, 85, 90, 50, 80, 60, 45];

/**
 * Warm Rounded Audio Greeting Pill ("Tap to hear Roshni's greeting")
 * Zero idle JS overhead — animates via pure GPU CSS `.eq-bar` when playing!
 */
export function VoiceGreetingStamp() {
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
      // Ignore if browser blocks audio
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
    <div className="pt-1">
      <button
        id="hero-voice-greeting"
        type="button"
        onClick={handleToggle}
        aria-pressed={isPlaying}
        className="group inline-flex items-center gap-3.5 rounded-full bg-[#F3EFEA] hover:bg-[#ECE6DE] pl-2.5 pr-5 py-2 transition-colors duration-300 cursor-pointer shadow-[0_4px_20px_rgba(34,32,30,0.04)]"
      >
        <span
          className="flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-105"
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

        {/* Gold Soundwave Bars */}
        <span className="flex items-end gap-[2.5px] h-3.5" aria-hidden="true">
          {BARS.map((h, i) => (
            <span
              key={i}
              className={`w-[2px] rounded-full ${isPlaying ? "eq-bar" : ""}`}
              style={{
                height: `${isPlaying ? 100 : h * 0.55}%`,
                backgroundColor: "var(--accent-line)",
                animationDelay: `${i * 0.08}s`,
                opacity: isPlaying ? 0.95 : 0.65,
              }}
            />
          ))}
        </span>

        <span className="text-xs font-medium text-[#22201E]/85">
          {isPlaying ? playingLabel : label}
        </span>
      </button>

      {showTranscript && (
        <p
          className="mt-3 max-w-md rounded-2xl bg-[#F3EFEA]/80 px-4 py-3 font-editorial italic text-lg leading-snug text-[#6E675F] animate-[fadeIn_300ms_ease-out]"
        >
          {transcript}
        </p>
      )}
    </div>
  );
}
