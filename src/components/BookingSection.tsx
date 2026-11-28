"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  MessageCircle,
  Copy,
  Check,
  Sparkles,
} from "lucide-react";
import { SITE_CONTENT } from "@/data/content";
import { useAccent } from "@/context/AccentContext";
import { CornerFlourishes, InstagramIcon } from "@/components/SvgMotifs";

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
    if (!eventDate && dateFlexible) return "Tentative / Flexible Date";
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
    const sender = guestName.trim() || "A prospective host";
    const place = venue.trim() || "Kerala (venue TBC)";
    const lines = [
      `Hello Roshni! ✨`,
      ``,
      `We would love to check your availability to host our upcoming ${selectedBookingChip}.`,
      ``,
      `• Celebration: ${selectedBookingChip}`,
      `• Event Date: ${formattedDateText}`,
      `• Venue / Town: ${place}`,
      `• Name: ${sender}`,
    ];
    if (contactBack.trim()) {
      lines.push(`• Best Contact: ${contactBack.trim()}`);
    }
    if (note.trim()) {
      lines.push(``, `Note:`, `${note.trim()}`);
    }
    lines.push(``, `Looking forward to hearing from you!`);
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
    const subject = `Stage Booking Inquiry: ${selectedBookingChip}${
      venue.trim() ? ` in ${venue.trim()}` : ""
    }${eventDate ? ` (${formattedDateText})` : ""}`;
    return `mailto:${contact.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(composedInquiry)}`;
  }, [
    contact.email,
    selectedBookingChip,
    venue,
    eventDate,
    formattedDateText,
    composedInquiry,
  ]);

  const copyToClipboard = async (mode: "copied" | "dm") => {
    try {
      await navigator.clipboard.writeText(composedInquiry);
      setCopiedState(mode);
      setTimeout(() => setCopiedState("idle"), 4500);
    } catch {
      // Fallback textarea copy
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

    // Copy pre-written inquiry & open @emcee.roshni Instagram DM directly
    await copyToClipboard("dm");
    window.open(contact.instagramDmUrl, "_blank", "noopener,noreferrer");
  };

  const hasWhatsApp = contact.whatsappNumber.replace(/\D/g, "").length >= 10;

  return (
    <section id="book" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12 sm:mb-14">
          <p
            className="text-[11px] font-semibold uppercase tracking-[0.22em] accent-transition"
            style={{ color: "var(--accent-line)" }}
          >
            {booking.eyebrow}
          </p>
          <h2 className="font-editorial text-4xl sm:text-5xl font-medium tracking-[-0.015em] text-[#22201E]">
            {booking.title}
          </h2>
          <p className="text-base text-[#6E675F] leading-relaxed">
            {booking.subtitle}
          </p>
        </div>

        {/* Custom Invitation RSVP Sheet */}
        <div className="relative mx-1 sm:mx-3">
          <CornerFlourishes insetClass="-inset-3" />

          <div
            className="rounded-2xl bg-[#F3EFEA]/85 border p-6 sm:p-10 lg:p-12 transition-colors duration-700"
            style={{ borderColor: "var(--accent-border)" }}
          >
            {/* Step 1: Celebration Type Chips */}
            <div className="space-y-3.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold uppercase tracking-[0.18em] text-[#22201E]">
                  1. Celebration Type
                </label>
                <span
                  className="text-[11px] italic font-editorial"
                  style={{ color: "var(--accent-line)" }}
                >
                  {activeMetallicName} Theme
                </span>
              </div>

              <div
                role="radiogroup"
                aria-label="Select Celebration Type"
                className="flex flex-wrap gap-2.5"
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
                      className={`px-4 py-2.5 rounded-full text-xs sm:text-[13px] font-medium transition-all duration-300 cursor-pointer border ${
                        selected
                          ? "bg-[#22201E] text-[#FAF8F5] border-[#22201E]"
                          : "bg-[#FAF8F5] text-[#22201E]/85 border-[#22201E]/12 hover:border-[#22201E]/30"
                      }`}
                    >
                      <span className="inline-flex items-center gap-2">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: chip.accentHex }}
                        />
                        <span>{chip.label}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Date & Venue */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="booking-date"
                    className="text-xs font-semibold uppercase tracking-[0.18em] text-[#22201E]"
                  >
                    2. Event Date
                  </label>
                  <label className="inline-flex items-center gap-1.5 text-xs text-[#6E675F] cursor-pointer">
                    <input
                      id="booking-date-flexible"
                      type="checkbox"
                      checked={dateFlexible}
                      onChange={(e) => setDateFlexible(e.target.checked)}
                      className="rounded accent-[#22201E]"
                    />
                    <span>Flexible</span>
                  </label>
                </div>
                <input
                  id="booking-date"
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full rounded-xl bg-[#FAF8F5] px-4 py-3 text-sm text-[#22201E] border border-[#22201E]/14 focus:border-[#22201E] focus:outline-none transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="booking-location"
                  className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#22201E]"
                >
                  Venue / Town
                </label>
                <input
                  id="booking-location"
                  type="text"
                  value={venue}
                  onChange={(e) => setVenue(e.target.value)}
                  placeholder="e.g., Kochi, Kottayam, Thrissur…"
                  className="w-full rounded-xl bg-[#FAF8F5] px-4 py-3 text-sm text-[#22201E] placeholder:text-[#6E675F]/60 border border-[#22201E]/14 focus:border-[#22201E] focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Step 3: Name, Optional Contact & Note */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label
                  htmlFor="booking-name"
                  className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#22201E]"
                >
                  3. Your Name
                </label>
                <input
                  id="booking-name"
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Your name or couple / family name"
                  className="w-full rounded-xl bg-[#FAF8F5] px-4 py-3 text-sm text-[#22201E] placeholder:text-[#6E675F]/60 border border-[#22201E]/14 focus:border-[#22201E] focus:outline-none transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="booking-contact"
                  className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#22201E]"
                >
                  Your Phone / WhatsApp{" "}
                  <span className="font-normal text-[#6E675F] lowercase tracking-normal">
                    (optional)
                  </span>
                </label>
                <input
                  id="booking-contact"
                  type="tel"
                  value={contactBack}
                  onChange={(e) => setContactBack(e.target.value)}
                  placeholder="+91 98XXXXXXXX"
                  className="w-full rounded-xl bg-[#FAF8F5] px-4 py-3 text-sm text-[#22201E] placeholder:text-[#6E675F]/60 border border-[#22201E]/14 focus:border-[#22201E] focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="mt-6 space-y-2">
              <label
                htmlFor="booking-note"
                className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#22201E]"
              >
                Celebration Note{" "}
                <span className="font-normal text-[#6E675F] lowercase tracking-normal">
                  (timings, guest count, or special moments)
                </span>
              </label>
              <textarea
                id="booking-note"
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Tell Roshni a little about the vibe you’re envisioning…"
                className="w-full rounded-xl bg-[#FAF8F5] px-4 py-3 text-sm text-[#22201E] placeholder:text-[#6E675F]/60 border border-[#22201E]/14 focus:border-[#22201E] focus:outline-none transition-colors resize-none"
              />
            </div>

            {/* Live Ready-to-Send Preview */}
            <div className="mt-7 rounded-xl bg-[#FAF8F5] p-4 sm:p-5 border border-[#22201E]/10">
              <div className="flex items-center justify-between mb-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#6E675F] font-medium">
                  <Sparkles
                    className="w-3 h-3"
                    style={{ color: "var(--accent-line)" }}
                  />
                  <span>Ready-to-Send Inquiry Preview</span>
                </span>

                <button
                  id="booking-copy-message"
                  type="button"
                  onClick={() => copyToClipboard("copied")}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#22201E] hover:opacity-75 cursor-pointer"
                >
                  {copiedState === "copied" ? (
                    <>
                      <Check
                        className="w-3.5 h-3.5"
                        style={{ color: "var(--accent-line)" }}
                      />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#6E675F]" />
                      <span>Copy text</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="whitespace-pre-wrap font-sans text-xs sm:text-[13px] leading-relaxed text-[#6E675F]">
                {composedInquiry}
              </pre>
            </div>

            {/* Smart Action Buttons: Direct Email OR Pre-filled WhatsApp / Instagram DM */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <a
                id="booking-send-email"
                href={mailtoHref}
                className="flex-1 inline-flex items-center justify-center gap-2.5 rounded-full bg-[#22201E] text-[#FAF8F5] px-6 py-4 text-xs sm:text-[13px] font-medium uppercase tracking-[0.12em] hover:bg-[#35312D] transition-all duration-300 text-center"
              >
                <Mail
                  className="w-4 h-4 shrink-0"
                  style={{ color: "var(--accent-line)" }}
                />
                <span>Send Inquiry via Email</span>
              </a>

              <button
                id="booking-send-social"
                type="button"
                onClick={handleSocialSend}
                className="flex-1 inline-flex items-center justify-center gap-2.5 rounded-full bg-[#FAF8F5] text-[#22201E] px-6 py-4 text-xs sm:text-[13px] font-medium uppercase tracking-[0.12em] border hover:bg-[#EAE3DA]/60 transition-all duration-300 cursor-pointer"
                style={{ borderColor: "var(--accent-line)" }}
              >
                {hasWhatsApp ? (
                  <>
                    <MessageCircle
                      className="w-4 h-4 shrink-0"
                      style={{ color: "var(--accent-line)" }}
                    />
                    <span>Send on WhatsApp</span>
                  </>
                ) : (
                  <>
                    <InstagramIcon
                      className="w-4 h-4 shrink-0"
                      style={{ color: "var(--accent-line)" }}
                    />
                    <span>Copy &amp; DM {contact.instagramHandle}</span>
                  </>
                )}
              </button>
            </div>

            {/* Subtle Confirmation Toast for Instagram DM Copy */}
            <AnimatePresence>
              {copiedState === "dm" && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="mt-4 text-center text-xs text-[#22201E] bg-[#FAF8F5] py-2.5 px-4 rounded-full border border-[#22201E]/12"
                >
                  Your formatted inquiry is copied to clipboard — simply paste &amp;
                  send inside <strong>{contact.instagramHandle}</strong>’s DM!
                </motion.p>
              )}
            </AnimatePresence>

            {/* Direct Contact Footer Line */}
            <p className="mt-6 text-center text-xs text-[#6E675F]">
              Prefer writing directly? Reach Roshni at{" "}
              <a
                href={`mailto:${contact.email}`}
                className="underline underline-offset-4 text-[#22201E] hover:opacity-80"
              >
                {contact.email}
              </a>{" "}
              or on Instagram{" "}
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 text-[#22201E] hover:opacity-80"
              >
                {contact.instagramHandle}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
