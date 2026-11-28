"use client";

import React, { useState, useMemo } from "react";
import { Mail, MessageCircle, Copy, Check, ArrowUpRight } from "lucide-react";
import { SITE_CONTENT } from "@/data/content";
import { useAccent } from "@/context/AccentContext";
import { CornerFlourishes, InstagramIcon } from "@/components/SvgMotifs";
import { Reveal } from "@/components/InteractivePrimitives";

const SESSION_OPTIONS = [
  "Evening Reception",
  "Morning Ceremony",
  "Full Day",
  "Date Flexible",
] as const;

const GUEST_RANGES = ["Under 150", "150 – 350", "350 – 600", "600+ Guests"] as const;

export function BookingSection() {
  const { selectedBookingChip, setSelectedBookingChip } = useAccent();

  const [sessionType, setSessionType] =
    useState<(typeof SESSION_OPTIONS)[number]>("Evening Reception");
  const [guestRange, setGuestRange] =
    useState<(typeof GUEST_RANGES)[number]>("150 – 350");
  const [eventDate, setEventDate] = useState("");
  const [venue, setVenue] = useState("");
  const [guestName, setGuestName] = useState("");
  const [contactBack, setContactBack] = useState("");
  const [note, setNote] = useState("");
  const [copiedState, setCopiedState] = useState<"idle" | "copied" | "dm">(
    "idle"
  );

  const { booking, contact, celebrations } = SITE_CONTENT;

  // Always 100% synced with the selected celebration chip (zero color/label mismatch!)
  const activeChipObj =
    booking.chips.find((c) => c.label === selectedBookingChip) ??
    booking.chips[0];
  const matchedCelebration =
    celebrations.find((c) => c.id === activeChipObj.category) ??
    celebrations[0];

  const formattedDateText = useMemo(() => {
    if (!eventDate) {
      return sessionType === "Date Flexible"
        ? "Flexible / Tentative Date"
        : `Date TBC (${sessionType})`;
    }
    try {
      const parsed = new Date(`${eventDate}T00:00:00`);
      const readable = parsed.toLocaleDateString("en-IN", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
      });
      return `${readable} • ${sessionType}`;
    } catch {
      return `${eventDate} • ${sessionType}`;
    }
  }, [eventDate, sessionType]);

  const composedInquiry = useMemo(() => {
    const sender = guestName.trim() || "Host Inquiry";
    const place = venue.trim() || "Kerala (venue TBC)";
    const lines = [
      `Hi Roshni,`,
      ``,
      `We would love to check your availability to host our upcoming ${selectedBookingChip}.`,
      ``,
      `• Celebration: ${selectedBookingChip}`,
      `• Date & Timing: ${formattedDateText}`,
      `• Venue / Town: ${place}`,
      `• Approx. Guests: ${guestRange}`,
      `• Name: ${sender}`,
    ];
    if (contactBack.trim()) {
      lines.push(`• Reply Contact: ${contactBack.trim()}`);
    }
    if (note.trim()) {
      lines.push(``, `Notes: ${note.trim()}`);
    }
    lines.push(``, `Warm regards,`, sender);
    return lines.join("\n");
  }, [
    selectedBookingChip,
    formattedDateText,
    venue,
    guestRange,
    guestName,
    contactBack,
    note,
  ]);

  const mailtoHref = useMemo(() => {
    const subject = `Booking Inquiry — ${selectedBookingChip}${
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
    <section id="book" className="relative py-22 sm:py-30">
      <Reveal className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column (5 cols): Editorial Stage Brief + Live Invitation Ticket */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <p
                className="text-[11px] uppercase tracking-[0.24em] font-semibold transition-colors duration-300"
                style={{ color: activeChipObj.accentHex }}
              >
                Save the Date &bull; {matchedCelebration.metallicName}
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-normal text-[#22201E] leading-[1.06]">
                Shall We Hold <em className="italic">Your Date?</em>
              </h2>
              <p className="text-[15.5px] text-[#6E675F] leading-[1.78]">
                Pick your celebration details and send a clean, pre-written note
                straight to Roshni’s inbox or Instagram DM—no portals or
                waiting rooms.
              </p>
            </div>

            {/* Live Invitation Ticket Preview */}
            <div className="relative mx-1.5">
              <CornerFlourishes insetClass="-inset-2" />
              <div
                className="bg-[#F3EFEA] p-6 sm:p-7 border transition-colors duration-300 space-y-5"
                style={{ borderColor: matchedCelebration.accentBorderRgba }}
              >
                <div className="flex items-center justify-between pb-4 border-b border-[#22201E]/10">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-2 w-2 rotate-45 transition-colors duration-300"
                      style={{ backgroundColor: activeChipObj.accentHex }}
                    />
                    <span className="text-[10.5px] uppercase tracking-[0.22em] font-semibold text-[#22201E]">
                      Live Inquiry Summary
                    </span>
                  </div>

                  <button
                    id="booking-copy-message"
                    type="button"
                    onClick={() => copyToClipboard("copied")}
                    className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#22201E] hover:opacity-70 cursor-pointer"
                  >
                    {copiedState === "copied" ? (
                      <>
                        <Check
                          className="w-3.5 h-3.5"
                          style={{ color: activeChipObj.accentHex }}
                        />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#6E675F]" />
                        <span>Copy Text</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="space-y-3.5 text-sm">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-[11px] uppercase tracking-[0.16em] text-[#6E675F]">
                      Celebration
                    </span>
                    <span className="font-editorial text-2xl text-[#22201E] font-medium text-right">
                      {selectedBookingChip}
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-[11px] uppercase tracking-[0.16em] text-[#6E675F]">
                      When
                    </span>
                    <span className="text-xs font-medium text-[#22201E] text-right">
                      {formattedDateText}
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-[11px] uppercase tracking-[0.16em] text-[#6E675F]">
                      Where &amp; Scale
                    </span>
                    <span className="text-xs font-medium text-[#22201E] text-right">
                      {venue.trim() || "Venue TBC"} &bull; {guestRange}
                    </span>
                  </div>

                  {note.trim() && (
                    <p
                      className="pt-3 border-t border-[#22201E]/10 font-editorial italic text-lg text-[#22201E]/90 leading-snug"
                    >
                      “{note.trim()}”
                    </p>
                  )}
                </div>

                <div className="pt-3 border-t border-[#22201E]/10 flex items-center justify-between text-xs text-[#6E675F]">
                  <span>Host</span>
                  <span className="font-medium text-[#22201E]">
                    {guestName.trim() || "Your Name"}
                  </span>
                </div>
              </div>
            </div>

            {/* Direct Quick-Reach Links */}
            <div className="pt-1 flex flex-wrap items-center gap-6 text-xs text-[#6E675F]">
              <a
                href={`mailto:${contact.email}`}
                className="group inline-flex items-center gap-1.5 text-[#22201E] font-medium hover:underline underline-offset-4"
              >
                <span>{contact.email}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#6E675F]" />
              </a>
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-[#22201E] font-medium hover:underline underline-offset-4"
              >
                <span>Instagram {contact.instagramHandle}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#6E675F]" />
              </a>
            </div>
          </div>

          {/* Right Column (7 cols): Crisp High-Contrast Inquiry Builder */}
          <div className="lg:col-span-7 bg-[#F3EFEA] border border-[#22201E]/12 p-6 sm:p-10 space-y-7">
            {/* 1. Celebration Selector */}
            <div className="space-y-3">
              <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#22201E]">
                1. Celebration Type
              </label>
              <div
                role="radiogroup"
                aria-label="Select Celebration Type"
                className="flex flex-wrap gap-2"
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
                      className={`px-4 py-2.5 text-xs font-medium tracking-wide transition-colors duration-200 cursor-pointer border flex items-center gap-2 ${
                        selected
                          ? "bg-[#22201E] text-[#FAF8F5] border-[#22201E]"
                          : "bg-[#FAF8F5] text-[#22201E] border-[#22201E]/15 hover:border-[#22201E]/45"
                      }`}
                    >
                      <span
                        className="h-2 w-2 rounded-full shrink-0"
                        style={{ backgroundColor: chip.accentHex }}
                      />
                      <span>{chip.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Event Timing / Session Pills (Replaces tiny browser checkbox) */}
            <div className="space-y-3">
              <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#22201E]">
                2. Session &amp; Schedule
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {SESSION_OPTIONS.map((opt) => {
                  const active = sessionType === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSessionType(opt)}
                      className={`px-3 py-2 text-xs font-medium border text-center transition-colors duration-200 cursor-pointer ${
                        active
                          ? "bg-[#FAF8F5] text-[#22201E] font-semibold"
                          : "bg-[#FAF8F5]/55 text-[#6E675F] border-[#22201E]/12 hover:text-[#22201E]"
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

            {/* 3. Date & Guest Scale */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label
                  htmlFor="booking-date"
                  className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#22201E]"
                >
                  3. Event Date
                </label>
                <input
                  id="booking-date"
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full bg-[#FAF8F5] px-3.5 py-3 text-sm text-[#22201E] border border-[#22201E]/18 focus:border-[#22201E] focus:outline-none transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="booking-guests"
                  className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#22201E]"
                >
                  Approx. Crowd Size
                </label>
                <select
                  id="booking-guests"
                  value={guestRange}
                  onChange={(e) =>
                    setGuestRange(
                      e.target.value as (typeof GUEST_RANGES)[number]
                    )
                  }
                  className="w-full bg-[#FAF8F5] px-3.5 py-3 text-sm text-[#22201E] border border-[#22201E]/18 focus:border-[#22201E] focus:outline-none transition-colors cursor-pointer"
                >
                  {GUEST_RANGES.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* 4. Venue & Host Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label
                  htmlFor="booking-location"
                  className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#22201E]"
                >
                  4. Venue or Town
                </label>
                <input
                  id="booking-location"
                  type="text"
                  value={venue}
                  onChange={(e) => setVenue(e.target.value)}
                  placeholder="e.g., Bolgatty Palace, Kochi"
                  className="w-full bg-[#FAF8F5] px-3.5 py-3 text-sm text-[#22201E] placeholder:text-[#6E675F]/70 border border-[#22201E]/18 focus:border-[#22201E] focus:outline-none transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="booking-name"
                  className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#22201E]"
                >
                  Your Name
                </label>
                <input
                  id="booking-name"
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Couple, family, or organiser"
                  className="w-full bg-[#FAF8F5] px-3.5 py-3 text-sm text-[#22201E] placeholder:text-[#6E675F]/70 border border-[#22201E]/18 focus:border-[#22201E] focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* 5. Optional Phone + Stage Note */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5">
              <div className="sm:col-span-5 space-y-2">
                <label
                  htmlFor="booking-contact"
                  className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#22201E]"
                >
                  Phone / WhatsApp{" "}
                  <span className="font-normal text-[#6E675F] normal-case tracking-normal">
                    (opt.)
                  </span>
                </label>
                <input
                  id="booking-contact"
                  type="tel"
                  value={contactBack}
                  onChange={(e) => setContactBack(e.target.value)}
                  placeholder="+91 98XXXXXXXX"
                  className="w-full bg-[#FAF8F5] px-3.5 py-3 text-sm text-[#22201E] placeholder:text-[#6E675F]/70 border border-[#22201E]/18 focus:border-[#22201E] focus:outline-none transition-colors"
                />
              </div>

              <div className="sm:col-span-7 space-y-2">
                <label
                  htmlFor="booking-note"
                  className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#22201E]"
                >
                  5. Stage Notes{" "}
                  <span className="font-normal text-[#6E675F] normal-case tracking-normal">
                    (special moments or vibe)
                  </span>
                </label>
                <input
                  id="booking-note"
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Grand entry, couple games, bilingual welcome…"
                  className="w-full bg-[#FAF8F5] px-3.5 py-3 text-sm text-[#22201E] placeholder:text-[#6E675F]/70 border border-[#22201E]/18 focus:border-[#22201E] focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Action Bar */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <a
                id="booking-send-email"
                href={mailtoHref}
                className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden bg-[#22201E] text-[#FAF8F5] px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em]"
              >
                <span
                  className="pointer-events-none absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"
                  style={{ backgroundColor: activeChipObj.accentHex }}
                />
                <Mail className="relative z-10 w-4 h-4 shrink-0" />
                <span className="relative z-10">Send Formatted Email</span>
              </a>

              <button
                id="booking-send-social"
                type="button"
                onClick={handleSocialSend}
                className="inline-flex items-center justify-center gap-2.5 bg-[#FAF8F5] text-[#22201E] px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] border hover:bg-[#EAE3DA]/70 transition-colors cursor-pointer"
                style={{ borderColor: activeChipObj.accentHex }}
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
              <p className="text-center text-xs text-[#22201E] bg-[#FAF8F5] py-2.5 px-4 border border-[#22201E]/15 animate-[fadeIn_250ms_ease-out]">
                Inquiry copied to clipboard — simply paste &amp; send inside{" "}
                <strong>{contact.instagramHandle}</strong>’s DM!
              </p>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
