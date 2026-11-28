"use client";

import React, { useState, useMemo } from "react";
import { Mail, MessageCircle, Copy, Check } from "lucide-react";
import { SITE_CONTENT } from "@/data/content";
import { useAccent } from "@/context/AccentContext";
import {
  CornerFlourishes,
  InstagramIcon,
  AnimatedMicCrest,
  ScriptFlourishSvg,
} from "@/components/SvgMotifs";
import { Reveal, MagneticButton } from "@/components/InteractivePrimitives";

const TIMING_CHIPS = [
  "Evening",
  "Morning / Lunch",
  "Full Day",
  "Date Flexible",
] as const;

export function BookingSection() {
  const { selectedBookingChip, setSelectedBookingChip } = useAccent();

  const [timing, setTiming] =
    useState<(typeof TIMING_CHIPS)[number]>("Evening");
  const [eventDate, setEventDate] = useState("");
  const [venue, setVenue] = useState("");
  const [guestName, setGuestName] = useState("");
  const [contactBack, setContactBack] = useState("");
  const [note, setNote] = useState("");
  const [copiedState, setCopiedState] = useState<"idle" | "copied" | "dm">(
    "idle"
  );

  const { booking, contact, celebrations } = SITE_CONTENT;

  // Always 100% locked to the selected celebration chip
  const activeChipObj =
    booking.chips.find((c) => c.label === selectedBookingChip) ??
    booking.chips[0];
  const matchedCelebration =
    celebrations.find((c) => c.id === activeChipObj.category) ??
    celebrations[0];

  const formattedDateText = useMemo(() => {
    if (!eventDate) {
      return timing === "Date Flexible"
        ? "Flexible / Tentative Date"
        : `Date TBC (${timing})`;
    }
    try {
      const parsed = new Date(`${eventDate}T00:00:00`);
      const readable = parsed.toLocaleDateString("en-IN", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
      });
      return `${readable} • ${timing}`;
    } catch {
      return `${eventDate} • ${timing}`;
    }
  }, [eventDate, timing]);

  const composedInquiry = useMemo(() => {
    const sender = guestName.trim() || "Host Inquiry";
    const place = venue.trim() || "Kerala (venue TBC)";
    const lines = [
      `Hi Roshni,`,
      ``,
      `We would love to check your availability to host our upcoming ${selectedBookingChip}!`,
      ``,
      `• Celebration: ${selectedBookingChip}`,
      `• Date & Timing: ${formattedDateText}`,
      `• Venue / Town: ${place}`,
      `• Name: ${sender}`,
    ];
    if (contactBack.trim()) {
      lines.push(`• Phone / Contact: ${contactBack.trim()}`);
    }
    if (note.trim()) {
      lines.push(``, `Note: ${note.trim()}`);
    }
    lines.push(``, `Warm regards,`, sender);
    return lines.join("\n");
  }, [
    selectedBookingChip,
    formattedDateText,
    venue,
    guestName,
    contactBack,
    note,
  ]);

  const mailtoHref = useMemo(() => {
    const subject = `Booking Inquiry: ${selectedBookingChip}${
      venue.trim() ? ` in ${venue.trim()}` : ""
    }`;
    return `mailto:${contact.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(composedInquiry)}`;
  }, [contact.email, selectedBookingChip, venue, composedInquiry]);

  const copyToClipboard = async (mode: "copied" | "dm") => {
    try {
      await navigator.clipboard.writeText(composedInquiry);
      setCopiedState(mode);
      setTimeout(() => setCopiedState("idle"), 4500);
    } catch {
      const area = document.createElement("textarea");
      area.value = composedInquiry;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      document.body.removeChild(area);
      setCopiedState(mode);
      setTimeout(() => setCopiedState("idle"), 4500);
    }
  };

  const handleSocialSend = async () => {
    const cleanPhone = contact.whatsappNumber.replace(/\D/g, "");
    if (cleanPhone.length >= 10) {
      const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
        composedInquiry
      )}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");
      return;
    }

    await copyToClipboard("dm");
    window.open(contact.instagramDmUrl, "_blank", "noopener,noreferrer");
  };

  const hasWhatsApp = contact.whatsappNumber.replace(/\D/g, "").length >= 10;

  return (
    <section id="book" className="relative py-14 sm:py-20">
      <Reveal className="mx-auto max-w-6xl px-5 sm:px-8 lg:pl-16 lg:pr-8">
        <div className="relative rounded-[32px] sm:rounded-[36px] bg-[#F3EFEA] p-6 sm:p-10 lg:p-14 border border-[#22201E]/[0.05] shadow-[0_16px_50px_-20px_rgba(34,32,30,0.08)]">
          <CornerFlourishes insetClass="inset-3.5 sm:inset-5" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Column (5 cols): Warm Invitation Intro + Stretched Live Preview Card */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-7">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-3">
                  <AnimatedMicCrest className="w-9 h-9 shrink-0" />
                  <p
                    className="text-[11px] uppercase tracking-[0.22em] font-semibold transition-colors duration-300"
                    style={{ color: activeChipObj.accentHex }}
                  >
                    {booking.eyebrow} &bull; {matchedCelebration.metallicName}
                  </p>
                </div>
                <h2 className="font-editorial text-4xl sm:text-5xl font-medium text-[#22201E] leading-[1.08]">
                  {booking.title}
                </h2>
                <p className="text-[15.5px] text-[#6E675F] leading-[1.78]">
                  {booking.subtitle}
                </p>
              </div>

              {/* Soft Rounded-[28px] Live Invitation Note — Stretches Cleanly to Match Right Column */}
              <div className="flex-1 rounded-[28px] bg-[#FAF8F5] border border-[#22201E]/[0.05] p-6 sm:p-7 shadow-[0_8px_28px_-14px_rgba(34,32,30,0.08)] flex flex-col justify-between gap-5">
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-3.5 border-b border-[#22201E]/[0.07]">
                    <span className="inline-flex items-center gap-2 text-xs font-medium text-[#22201E]">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: activeChipObj.accentHex }}
                      />
                      <span>Ready-to-Send Note</span>
                    </span>

                    <button
                      id="booking-copy-message"
                      type="button"
                      onClick={() => copyToClipboard("copied")}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#F3EFEA] px-3 py-1 text-[11px] font-medium text-[#22201E] hover:bg-[#EAE3DA] transition-colors cursor-pointer"
                    >
                      {copiedState === "copied" ? (
                        <>
                          <Check
                            className="w-3 h-3"
                            style={{ color: activeChipObj.accentHex }}
                          />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3 text-[#6E675F]" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="space-y-3 text-sm pt-1">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-xs text-[#6E675F]">Occasion</span>
                      <span className="font-editorial text-2xl font-medium text-[#22201E] text-right">
                        {selectedBookingChip}
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-xs text-[#6E675F]">Date</span>
                      <span className="text-xs font-medium text-[#22201E] text-right">
                        {formattedDateText}
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-xs text-[#6E675F]">Venue</span>
                      <span className="text-xs font-medium text-[#22201E] text-right">
                        {venue.trim() || "Kerala (venue TBC)"}
                      </span>
                    </div>

                    <div className="pt-3 border-t border-[#22201E]/[0.06]">
                      <p className="font-editorial italic text-lg text-[#6E675F] leading-snug">
                        “
                        {note.trim() ||
                          "Warm bilingual hosting tailored around our family’s special moments."}
                        ”
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-3.5 border-t border-[#22201E]/[0.07] flex items-center justify-between gap-3 text-xs text-[#6E675F]">
                  <div className="flex flex-col">
                    <span className="text-[10.5px] uppercase tracking-wider text-[#6E675F]">
                      From
                    </span>
                    <span className="font-medium text-[#22201E] mt-0.5">
                      {guestName.trim() || "Your Name"}
                    </span>
                  </div>
                  <ScriptFlourishSvg
                    color={activeChipObj.accentHex}
                    className="w-24 h-4 shrink-0"
                  />
                </div>
              </div>
            </div>

            {/* Right Column (7 cols): Uniform Grid Option Boxes & Form Controls */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-5">
              {/* Symmetric 2x3 Celebration Option Boxes */}
              <div className="space-y-2.5">
                <label className="block text-xs font-medium text-[#6E675F] pl-1">
                  What are we celebrating?
                </label>
                <div
                  role="radiogroup"
                  aria-label="Select Celebration Type"
                  className="grid grid-cols-2 sm:grid-cols-3 auto-rows-fr gap-2.5"
                >
                  {booking.chips.map((chip) => {
                    const selected = selectedBookingChip === chip.label;
                    return (
                      <button
                        key={chip.id}
                        id={chip.id}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => setSelectedBookingChip(chip.label)}
                        className={`h-full min-h-[50px] rounded-2xl px-3.5 py-2.5 text-left flex items-center gap-2.5 text-[12px] font-medium transition-all duration-200 cursor-pointer border ${
                          selected
                            ? "bg-[#22201E] text-[#FAF8F5] border-[#22201E] shadow-[0_6px_18px_-6px_rgba(34,32,30,0.3)]"
                            : "bg-[#FAF8F5] text-[#22201E]/88 border-[#22201E]/[0.05] hover:bg-[#FAF8F5]/75"
                        }`}
                      >
                        <span
                          className="h-2 w-2 rounded-full shrink-0"
                          style={{ backgroundColor: chip.accentHex }}
                        />
                        <span className="leading-snug">{chip.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Symmetric 1x4 Timing Option Boxes */}
              <div className="space-y-2.5">
                <label className="block text-xs font-medium text-[#6E675F] pl-1">
                  Preferred time of day
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 auto-rows-fr gap-2.5">
                  {TIMING_CHIPS.map((opt) => {
                    const active = timing === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setTiming(opt)}
                        className={`h-full min-h-[42px] rounded-2xl px-3 py-2 text-xs font-medium text-center flex items-center justify-center transition-all duration-200 cursor-pointer border ${
                          active
                            ? "bg-[#FAF8F5] text-[#22201E] shadow-sm"
                            : "bg-[#FAF8F5]/55 text-[#6E675F] border-[#22201E]/[0.04] hover:bg-[#FAF8F5]"
                        }`}
                        style={
                          active
                            ? { borderColor: activeChipObj.accentHex }
                            : undefined
                        }
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Date & Venue Rounded-2xl Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="booking-date"
                    className="block text-xs font-medium text-[#6E675F] pl-1"
                  >
                    Event date
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full h-[48px] rounded-2xl bg-[#FAF8F5] px-4 text-sm text-[#22201E] border border-[#22201E]/[0.05] focus:border-[#22201E]/25 focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="booking-location"
                    className="block text-xs font-medium text-[#6E675F] pl-1"
                  >
                    Venue or town
                  </label>
                  <input
                    id="booking-location"
                    type="text"
                    value={venue}
                    onChange={(e) => setVenue(e.target.value)}
                    placeholder="e.g., Kochi, Kottayam, Thrissur…"
                    className="w-full h-[48px] rounded-2xl bg-[#FAF8F5] px-4 text-sm text-[#22201E] placeholder:text-[#6E675F]/60 border border-[#22201E]/[0.05] focus:border-[#22201E]/25 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Name & Phone Rounded-2xl Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="booking-name"
                    className="block text-xs font-medium text-[#6E675F] pl-1"
                  >
                    Your name
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Couple, family, or organiser"
                    className="w-full h-[48px] rounded-2xl bg-[#FAF8F5] px-4 text-sm text-[#22201E] placeholder:text-[#6E675F]/60 border border-[#22201E]/[0.05] focus:border-[#22201E]/25 focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="booking-contact"
                    className="block text-xs font-medium text-[#6E675F] pl-1"
                  >
                    Phone or WhatsApp (optional)
                  </label>
                  <input
                    id="booking-contact"
                    type="tel"
                    value={contactBack}
                    onChange={(e) => setContactBack(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full h-[48px] rounded-2xl bg-[#FAF8F5] px-4 text-sm text-[#22201E] placeholder:text-[#6E675F]/60 border border-[#22201E]/[0.05] focus:border-[#22201E]/25 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Note */}
              <div className="space-y-1.5">
                <label
                  htmlFor="booking-note"
                  className="block text-xs font-medium text-[#6E675F] pl-1"
                >
                  Tell Roshni a little about your celebration
                </label>
                <textarea
                  id="booking-note"
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Guest count, vibe, or favourite moments you’d love to include…"
                  className="w-full rounded-2xl bg-[#FAF8F5] px-4 py-3 text-sm text-[#22201E] placeholder:text-[#6E675F]/60 border border-[#22201E]/[0.05] focus:border-[#22201E]/25 focus:outline-none transition-colors resize-none"
                />
              </div>

              {/* Equal-Width Rounded-Full Action Buttons */}
              <div className="pt-1 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <MagneticButton className="w-full">
                  <a
                    id="booking-send-email"
                    href={mailtoHref}
                    className="w-full h-[52px] inline-flex items-center justify-center gap-2.5 rounded-full bg-[#22201E] text-[#FAF8F5] px-6 text-[13px] font-medium tracking-wide hover:bg-[#35312D] transition-colors shadow-[0_10px_28px_-10px_rgba(34,32,30,0.35)]"
                  >
                    <Mail
                      className="w-4 h-4 shrink-0"
                      style={{ color: activeChipObj.accentHex }}
                    />
                    <span>Send Inquiry via Email</span>
                  </a>
                </MagneticButton>

                <button
                  id="booking-send-social"
                  type="button"
                  onClick={handleSocialSend}
                  className="w-full h-[52px] inline-flex items-center justify-center gap-2.5 rounded-full bg-[#FAF8F5] text-[#22201E] px-6 text-[13px] font-medium tracking-wide hover:bg-[#EAE3DA] transition-colors cursor-pointer border"
                  style={{
                    borderColor: activeChipObj.accentHex,
                  }}
                >
                  {hasWhatsApp ? (
                    <>
                      <MessageCircle
                        className="w-4 h-4 shrink-0"
                        style={{ color: activeChipObj.accentHex }}
                      />
                      <span>Send on WhatsApp</span>
                    </>
                  ) : (
                    <>
                      <InstagramIcon
                        className="w-4 h-4 shrink-0"
                        style={{ color: activeChipObj.accentHex }}
                      />
                      <span>Copy &amp; DM {contact.instagramHandle}</span>
                    </>
                  )}
                </button>
              </div>

              {copiedState === "dm" && (
                <p className="text-center text-xs text-[#22201E] rounded-full bg-[#FAF8F5] py-2.5 px-5 animate-[fadeIn_220ms_ease-out]">
                  Inquiry copied — simply paste &amp; send inside{" "}
                  <strong>{contact.instagramHandle}</strong>’s Instagram DM!
                </p>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
