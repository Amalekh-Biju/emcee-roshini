"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, MessageCircle, Copy, Check } from "lucide-react";
import { SITE_CONTENT } from "@/data/content";
import { useAccent } from "@/context/AccentContext";
import { CornerFlourishes, InstagramIcon } from "@/components/SvgMotifs";
import {
  MagneticWrapper,
  Reveal,
} from "@/components/InteractivePrimitives";

export function BookingSection() {
  const { selectedBookingChip, setSelectedBookingChip, activeMetallicName } =
    useAccent();

  const [eventDate, setEventDate] = useState("");
  const [dateFlexible, setDateFlexible] = useState(false);
  const [venue, setVenue] = useState("");
  const [guestName, setGuestName] = useState("");
  const [contactBack, setContactBack] = useState("");
  const [note, setNote] = useState("");
  const [copiedState, setCopiedState] = useState<"idle" | "copied" | "dm">(
    "idle"
  );

  const { booking, contact } = SITE_CONTENT;

  const formattedDateText = useMemo(() => {
    if (!eventDate && dateFlexible) return "Flexible / Tentative Date";
    if (!eventDate) return "Date to be confirmed";
    try {
      const parsed = new Date(`${eventDate}T00:00:00`);
      const readable = parsed.toLocaleDateString("en-IN", {
        weekday: "short",
        day: "numeric",
        month: "long",
        year: "numeric",
      });
      return dateFlexible ? `${readable} (Flexible)` : readable;
    } catch {
      return eventDate;
    }
  }, [eventDate, dateFlexible]);

  const composedInquiry = useMemo(() => {
    const sender = guestName.trim() || "Host Inquiry";
    const place = venue.trim() || "Kerala (venue TBC)";
    const lines = [
      `Hi Roshni,`,
      ``,
      `We would love to check your availability to host our upcoming ${selectedBookingChip}.`,
      ``,
      `Celebration: ${selectedBookingChip}`,
      `Date: ${formattedDateText}`,
      `Venue / Town: ${place}`,
      `From: ${sender}`,
    ];
    if (contactBack.trim()) {
      lines.push(`Contact: ${contactBack.trim()}`);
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
    const subject = `Stage Booking Inquiry — ${selectedBookingChip}${
      venue.trim() ? ` (${venue.trim()})` : ""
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
    <section id="book" className="relative py-24 sm:py-32">
      <Reveal className="mx-auto max-w-4xl px-5 sm:px-8">
        {/* Tactile Physical RSVP Card Framed by Metallic Corner Ticks */}
        <div className="relative bg-[#F3EFEA] p-3 sm:p-5 border border-[#22201E]/10">
          <div className="relative bg-[#FAF8F5] px-6 py-12 sm:px-14 sm:py-16 border border-[#22201E]/12">
            <CornerFlourishes insetClass="inset-3 sm:inset-4" />

            {/* Centered Invitation Header */}
            <div className="relative z-10 text-center max-w-xl mx-auto space-y-3 pb-10 border-b border-[#22201E]/12">
              <p
                className="text-[10.5px] uppercase tracking-[0.26em] font-medium"
                style={{ color: "var(--accent-line)" }}
              >
                Save the Date &bull; {activeMetallicName}
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-normal text-[#22201E]">
                Shall We Hold <em className="italic">Your Date?</em>
              </h2>
              <p className="text-sm text-[#6E675F] leading-relaxed">
                Fill in the lines below to compose a ready-to-send note directly
                to Roshni’s email or Instagram DM.
              </p>
            </div>

            {/* Stationery Form */}
            <div className="relative z-10 mt-10 space-y-9">
              {/* 1. Typographic Occasion Selector */}
              <div className="space-y-3 text-center">
                <label className="block text-[10.5px] uppercase tracking-[0.22em] text-[#6E675F]">
                  Select Celebration
                </label>
                <div
                  role="radiogroup"
                  aria-label="Select Celebration Type"
                  className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 pt-1"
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
                        className={`relative py-1 font-editorial text-xl sm:text-2xl transition-colors cursor-pointer ${
                          selected
                            ? "text-[#22201E]"
                            : "text-[#6E675F]/75 hover:text-[#22201E]"
                        }`}
                      >
                        <span>{chip.label}</span>
                        {selected && (
                          <motion.span
                            layoutId="rsvp-occasion-line"
                            transition={{
                              duration: 0.35,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className="absolute inset-x-0 bottom-0 h-[1.5px]"
                            style={{ backgroundColor: chip.accentHex }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Stationery Lines: Date & Venue */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-2">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="booking-date"
                      className="text-[10.5px] uppercase tracking-[0.2em] text-[#6E675F]"
                    >
                      Event Date
                    </label>
                    <label className="inline-flex items-center gap-1.5 text-xs text-[#6E675F] cursor-pointer">
                      <input
                        id="booking-date-flexible"
                        type="checkbox"
                        checked={dateFlexible}
                        onChange={(e) => setDateFlexible(e.target.checked)}
                        className="accent-[#22201E]"
                      />
                      <span>Tentative</span>
                    </label>
                  </div>
                  <input
                    id="booking-date"
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full bg-transparent pb-2.5 pt-1 font-editorial text-xl text-[#22201E] border-b border-[#22201E]/22 focus:border-[#22201E] focus:outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="booking-location"
                    className="block text-[10.5px] uppercase tracking-[0.2em] text-[#6E675F]"
                  >
                    Venue or Town
                  </label>
                  <input
                    id="booking-location"
                    type="text"
                    value={venue}
                    onChange={(e) => setVenue(e.target.value)}
                    placeholder="Kochi, Kottayam, Thrissur…"
                    className="w-full bg-transparent pb-2.5 pt-1 font-editorial text-xl text-[#22201E] placeholder:text-[#6E675F]/45 border-b border-[#22201E]/22 focus:border-[#22201E] focus:outline-none"
                  />
                </div>
              </div>

              {/* 3. Stationery Lines: Name & Contact */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label
                    htmlFor="booking-name"
                    className="block text-[10.5px] uppercase tracking-[0.2em] text-[#6E675F]"
                  >
                    Your Name
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Couple, family, or organiser"
                    className="w-full bg-transparent pb-2.5 pt-1 font-editorial text-xl text-[#22201E] placeholder:text-[#6E675F]/45 border-b border-[#22201E]/22 focus:border-[#22201E] focus:outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="booking-contact"
                    className="block text-[10.5px] uppercase tracking-[0.2em] text-[#6E675F]"
                  >
                    Phone / WhatsApp (Optional)
                  </label>
                  <input
                    id="booking-contact"
                    type="tel"
                    value={contactBack}
                    onChange={(e) => setContactBack(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full bg-transparent pb-2.5 pt-1 font-editorial text-xl text-[#22201E] placeholder:text-[#6E675F]/45 border-b border-[#22201E]/22 focus:border-[#22201E] focus:outline-none"
                  />
                </div>
              </div>

              {/* 4. Note */}
              <div className="space-y-2">
                <label
                  htmlFor="booking-note"
                  className="block text-[10.5px] uppercase tracking-[0.2em] text-[#6E675F]"
                >
                  A Note About Your Celebration
                </label>
                <textarea
                  id="booking-note"
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Timings, approximate guest count, or moments you have in mind…"
                  className="w-full bg-transparent pb-2.5 pt-1 font-editorial text-xl text-[#22201E] placeholder:text-[#6E675F]/45 border-b border-[#22201E]/22 focus:border-[#22201E] focus:outline-none resize-none"
                />
              </div>

              {/* Architectural Invitation Dispatch Buttons */}
              <div className="pt-4 flex flex-col sm:flex-row items-stretch justify-center gap-4">
                <MagneticWrapper strength={0.18} className="flex-1">
                  <a
                    id="booking-send-email"
                    href={mailtoHref}
                    className="group relative w-full inline-flex items-center justify-center gap-3 overflow-hidden bg-[#22201E] text-[#FAF8F5] px-7 py-4 text-[11.5px] font-medium uppercase tracking-[0.2em]"
                  >
                    <span
                      className="pointer-events-none absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                      style={{ backgroundColor: "var(--accent-line)" }}
                    />
                    <Mail className="relative z-10 w-3.5 h-3.5 shrink-0" />
                    <span className="relative z-10">Send via Email</span>
                  </a>
                </MagneticWrapper>

                <MagneticWrapper strength={0.18} className="flex-1">
                  <button
                    id="booking-send-social"
                    type="button"
                    onClick={handleSocialSend}
                    className="w-full inline-flex items-center justify-center gap-3 bg-transparent text-[#22201E] px-7 py-4 text-[11.5px] font-medium uppercase tracking-[0.2em] border hover:bg-[#F3EFEA] transition-colors cursor-pointer"
                    style={{ borderColor: "var(--accent-line)" }}
                  >
                    {hasWhatsApp ? (
                      <>
                        <MessageCircle
                          className="w-3.5 h-3.5 shrink-0"
                          style={{ color: "var(--accent-line)" }}
                        />
                        <span>Send on WhatsApp</span>
                      </>
                    ) : (
                      <>
                        <InstagramIcon
                          className="w-3.5 h-3.5 shrink-0"
                          style={{ color: "var(--accent-line)" }}
                        />
                        <span>Copy &amp; DM {contact.instagramHandle}</span>
                      </>
                    )}
                  </button>
                </MagneticWrapper>
              </div>

              {/* Copy Link + Direct Contact Colophon */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6E675F] border-t border-[#22201E]/10">
                <span>
                  Direct:{" "}
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-[#22201E] underline underline-offset-4"
                  >
                    {contact.email}
                  </a>
                </span>

                <button
                  id="booking-copy-message"
                  type="button"
                  onClick={() => copyToClipboard("copied")}
                  className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-[#22201E] hover:opacity-75 cursor-pointer"
                >
                  {copiedState === "copied" ? (
                    <>
                      <Check
                        className="w-3.5 h-3.5"
                        style={{ color: "var(--accent-line)" }}
                      />
                      <span>Copied Note</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#6E675F]" />
                      <span>Copy Inquiry Text</span>
                    </>
                  )}
                </button>
              </div>

              <AnimatePresence>
                {copiedState === "dm" && (
                  <motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="text-center text-xs text-[#22201E] bg-[#F3EFEA] py-2.5 px-4 border border-[#22201E]/12"
                  >
                    Your inquiry is copied — paste &amp; send inside{" "}
                    <strong>{contact.instagramHandle}</strong>’s Instagram DM.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
