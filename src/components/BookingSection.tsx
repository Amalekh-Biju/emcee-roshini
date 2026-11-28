"use client";

import React, { useState, useMemo } from "react";
import { Mail, MessageCircle, Copy, Check } from "lucide-react";
import { SITE_CONTENT } from "@/data/content";
import { useAccent } from "@/context/AccentContext";
import { CornerFlourishes, InstagramIcon } from "@/components/SvgMotifs";
import { Reveal } from "@/components/InteractivePrimitives";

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
    <section id="book" className="relative py-14 sm:py-22">
      <Reveal className="mx-auto max-w-6xl px-5 sm:px-8 lg:pl-14">
        <div className="relative rounded-[32px] sm:rounded-[40px] bg-[#F3EFEA] p-6 sm:p-10 lg:p-14 shadow-[0_16px_50px_-20px_rgba(34,32,30,0.08)]">
          <CornerFlourishes insetClass="inset-3.5 sm:inset-5" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column (5 cols): Warm Invitation Intro + Rounded Preview Card */}
            <div className="lg:col-span-5 space-y-7">
              <div className="space-y-3">
                <p
                  className="text-[11px] uppercase tracking-[0.22em] font-semibold transition-colors duration-300"
                  style={{ color: activeChipObj.accentHex }}
                >
                  {booking.eyebrow} &bull; {matchedCelebration.metallicName}
                </p>
                <h2 className="font-editorial text-4xl sm:text-5xl font-medium text-[#22201E] leading-[1.08]">
                  {booking.title}
                </h2>
                <p className="text-[15.5px] text-[#6E675F] leading-[1.78]">
                  {booking.subtitle}
                </p>
              </div>

              {/* Soft Rounded-[28px] Live Invitation Note */}
              <div className="rounded-[28px] bg-[#FAF8F5] p-6 sm:p-7 shadow-[0_8px_28px_-14px_rgba(34,32,30,0.08)] space-y-4">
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

                <div className="space-y-2.5 text-sm">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-xs text-[#6E675F]">Occasion</span>
                    <span className="font-editorial text-2xl font-medium text-[#22201E]">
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

                  {note.trim() && (
                    <p className="pt-2.5 border-t border-[#22201E]/[0.06] font-editorial italic text-lg text-[#6E675F] leading-snug">
                      “{note.trim()}”
                    </p>
                  )}
                </div>

                <div className="pt-3 border-t border-[#22201E]/[0.07] flex items-center justify-between text-xs text-[#6E675F]">
                  <span>From</span>
                  <span className="font-medium text-[#22201E]">
                    {guestName.trim() || "Your Name"}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column (7 cols): Friendly Rounded Form Controls */}
            <div className="lg:col-span-7 space-y-6">
              {/* Celebration Rounded-Full Chips */}
              <div className="space-y-2.5">
                <label className="block text-xs font-medium text-[#6E675F] pl-1">
                  What are we celebrating?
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
                        className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs sm:text-[13px] font-medium transition-all duration-200 cursor-pointer ${
                          selected
                            ? "bg-[#22201E] text-[#FAF8F5] shadow-[0_6px_18px_-6px_rgba(34,32,30,0.3)]"
                            : "bg-[#FAF8F5] text-[#22201E]/85 hover:bg-[#FAF8F5]/70"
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

              {/* Timing Pills */}
              <div className="space-y-2.5">
                <label className="block text-xs font-medium text-[#6E675F] pl-1">
                  Preferred time of day
                </label>
                <div className="flex flex-wrap gap-2">
                  {TIMING_CHIPS.map((opt) => {
                    const active = timing === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setTiming(opt)}
                        className={`rounded-full px-4 py-2 text-xs font-medium transition-all duration-200 cursor-pointer ${
                          active
                            ? "bg-[#FAF8F5] text-[#22201E] shadow-sm ring-1"
                            : "bg-[#FAF8F5]/55 text-[#6E675F] hover:bg-[#FAF8F5]"
                        }`}
                        style={
                          active
                            ? { ["--tw-ring-color" as string]: activeChipObj.accentHex }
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
                    className="w-full rounded-2xl bg-[#FAF8F5] px-4 py-3.5 text-sm text-[#22201E] border border-transparent focus:border-[#22201E]/25 focus:outline-none transition-colors"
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
                    className="w-full rounded-2xl bg-[#FAF8F5] px-4 py-3.5 text-sm text-[#22201E] placeholder:text-[#6E675F]/60 border border-transparent focus:border-[#22201E]/25 focus:outline-none transition-colors"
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
                    className="w-full rounded-2xl bg-[#FAF8F5] px-4 py-3.5 text-sm text-[#22201E] placeholder:text-[#6E675F]/60 border border-transparent focus:border-[#22201E]/25 focus:outline-none transition-colors"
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
                    className="w-full rounded-2xl bg-[#FAF8F5] px-4 py-3.5 text-sm text-[#22201E] placeholder:text-[#6E675F]/60 border border-transparent focus:border-[#22201E]/25 focus:outline-none transition-colors"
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
                  className="w-full rounded-2xl bg-[#FAF8F5] px-4 py-3.5 text-sm text-[#22201E] placeholder:text-[#6E675F]/60 border border-transparent focus:border-[#22201E]/25 focus:outline-none transition-colors resize-none"
                />
              </div>

              {/* Rounded-Full Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch gap-3.5">
                <a
                  id="booking-send-email"
                  href={mailtoHref}
                  className="flex-1 inline-flex items-center justify-center gap-2.5 rounded-full bg-[#22201E] text-[#FAF8F5] px-7 py-4 text-[13px] font-medium tracking-wide hover:bg-[#35312D] transition-colors shadow-[0_10px_28px_-10px_rgba(34,32,30,0.35)]"
                >
                  <Mail
                    className="w-4 h-4 shrink-0"
                    style={{ color: activeChipObj.accentHex }}
                  />
                  <span>Send Inquiry via Email</span>
                </a>

                <button
                  id="booking-send-social"
                  type="button"
                  onClick={handleSocialSend}
                  className="flex-1 inline-flex items-center justify-center gap-2.5 rounded-full bg-[#FAF8F5] text-[#22201E] px-7 py-4 text-[13px] font-medium tracking-wide hover:bg-[#EAE3DA] transition-colors cursor-pointer ring-1"
                  style={{
                    ["--tw-ring-color" as string]: activeChipObj.accentHex,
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
