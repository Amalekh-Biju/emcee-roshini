"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, MessageCircle, Copy, Check } from "lucide-react";
import { SITE_CONTENT } from "@/data/content";
import { useAccent } from "@/context/AccentContext";
import { CornerFlourishes, InstagramIcon } from "@/components/SvgMotifs";
import { MagneticWrapper } from "@/components/InteractivePrimitives";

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

  // Subtle seal rotation angle reacts to typing & selection
  const sealRotation = useMemo(() => {
    const len =
      selectedBookingChip.length +
      venue.length * 2 +
      guestName.length * 2 +
      note.length;
    return (len % 36) - 18;
  }, [selectedBookingChip, venue, guestName, note]);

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
      lines.push(`Reply Contact: ${contactBack.trim()}`);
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
    guestName,
    contactBack,
    note,
  ]);

  const mailtoHref = useMemo(() => {
    const subject = `Booking Inquiry — ${selectedBookingChip}${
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
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Editorial Heading */}
        <div className="max-w-2xl space-y-2.5 mb-14">
          <p
            className="text-[11px] font-semibold uppercase tracking-[0.22em] accent-transition"
            style={{ color: "var(--accent-line)" }}
          >
            {booking.eyebrow} &bull; {activeMetallicName}
          </p>
          <h2 className="font-editorial text-4xl sm:text-5xl font-medium tracking-[-0.015em] text-[#22201E]">
            {booking.title}
          </h2>
          <p className="text-base text-[#6E675F] leading-relaxed">
            {booking.subtitle}
          </p>
        </div>

        {/* Two-Column Stationery Builder + Live Typeset Invitation Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column (7 cols): Tactile Stationery Inputs */}
          <div className="lg:col-span-7 space-y-9">
            {/* 1. Celebration Chips with Animated Sliding Fill */}
            <div className="space-y-3.5">
              <label className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6E675F]">
                01 / Celebration Format
              </label>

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
                      className={`relative px-4 py-2.5 rounded-full text-xs sm:text-[13px] font-medium transition-colors cursor-pointer border ${
                        selected
                          ? "text-[#FAF8F5] border-[#22201E]"
                          : "text-[#22201E]/85 border-[#22201E]/15 hover:border-[#22201E]/40 bg-transparent"
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="booking-chip-active"
                          transition={{
                            duration: 0.38,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="absolute inset-0 rounded-full bg-[#22201E]"
                        />
                      )}
                      <span className="relative z-10 inline-flex items-center gap-2">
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

            {/* 2. Date & Venue (Fine Hairline Stationery Inputs) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="booking-date"
                    className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6E675F]"
                  >
                    02 / Event Date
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
                  className="w-full bg-transparent pb-3 pt-1 text-base text-[#22201E] border-b border-[#22201E]/20 focus:border-[#22201E] focus:outline-none transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="booking-location"
                  className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6E675F]"
                >
                  Venue or Town
                </label>
                <input
                  id="booking-location"
                  type="text"
                  value={venue}
                  onChange={(e) => setVenue(e.target.value)}
                  placeholder="e.g., Bolgatty Palace, Kochi"
                  className="w-full bg-transparent pb-3 pt-1 text-base text-[#22201E] placeholder:text-[#6E675F]/45 border-b border-[#22201E]/20 focus:border-[#22201E] focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* 3. Host Name & Contact */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label
                  htmlFor="booking-name"
                  className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6E675F]"
                >
                  03 / Your Name
                </label>
                <input
                  id="booking-name"
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Couple, family, or organiser name"
                  className="w-full bg-transparent pb-3 pt-1 text-base text-[#22201E] placeholder:text-[#6E675F]/45 border-b border-[#22201E]/20 focus:border-[#22201E] focus:outline-none transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="booking-contact"
                  className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6E675F]"
                >
                  Phone / WhatsApp{" "}
                  <span className="font-normal lowercase tracking-normal opacity-75">
                    (optional)
                  </span>
                </label>
                <input
                  id="booking-contact"
                  type="tel"
                  value={contactBack}
                  onChange={(e) => setContactBack(e.target.value)}
                  placeholder="+91 98XXXXXXXX"
                  className="w-full bg-transparent pb-3 pt-1 text-base text-[#22201E] placeholder:text-[#6E675F]/45 border-b border-[#22201E]/20 focus:border-[#22201E] focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* 4. Personal Note */}
            <div className="space-y-2">
              <label
                htmlFor="booking-note"
                className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6E675F]"
              >
                04 / Stage Details{" "}
                <span className="font-normal lowercase tracking-normal opacity-75">
                  (timings, guest count, or special requests)
                </span>
              </label>
              <textarea
                id="booking-note"
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Evening reception for ~400 guests, bilingual welcome…"
                className="w-full bg-transparent pb-3 pt-1 text-base text-[#22201E] placeholder:text-[#6E675F]/45 border-b border-[#22201E]/20 focus:border-[#22201E] focus:outline-none transition-colors resize-none"
              />
            </div>

            {/* Magnetic Dual-Channel Dispatch */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <MagneticWrapper strength={0.2} className="flex-1">
                <a
                  id="booking-send-email"
                  href={mailtoHref}
                  className="group relative w-full inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full bg-[#22201E] text-[#FAF8F5] px-7 py-4 text-xs font-medium uppercase tracking-[0.14em]"
                >
                  <span
                    className="pointer-events-none absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{ backgroundColor: "var(--accent-line)" }}
                  />
                  <Mail className="relative z-10 w-3.5 h-3.5 shrink-0" />
                  <span className="relative z-10">Send via Email</span>
                </a>
              </MagneticWrapper>

              <MagneticWrapper strength={0.2} className="flex-1">
                <button
                  id="booking-send-social"
                  type="button"
                  onClick={handleSocialSend}
                  className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-transparent text-[#22201E] px-7 py-4 text-xs font-medium uppercase tracking-[0.14em] border transition-colors duration-300 hover:bg-[#F3EFEA] cursor-pointer"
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

            <AnimatePresence>
              {copiedState === "dm" && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="text-xs text-[#22201E] bg-[#F3EFEA] py-2.5 px-4 rounded-full border border-[#22201E]/12 inline-block"
                >
                  Inquiry copied to clipboard — paste &amp; send inside{" "}
                  <strong>{contact.instagramHandle}</strong>’s DM.
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column (5 cols): Live Typeset Invitation Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative mx-2">
              <CornerFlourishes insetClass="-inset-3" />

              <div
                className="relative rounded-xl bg-[#F3EFEA] p-7 sm:p-9 border transition-colors duration-700"
                style={{ borderColor: "var(--accent-border)" }}
              >
                {/* Live Rotating Monogram Seal + Copy Action */}
                <div className="flex items-center justify-between pb-6 border-b border-[#22201E]/10">
                  <div className="flex items-center gap-3">
                    <motion.span
                      animate={{ rotate: sealRotation }}
                      transition={{ type: "spring", stiffness: 140, damping: 14 }}
                      className="flex h-10 w-10 items-center justify-center rounded-full border font-editorial italic text-lg font-medium"
                      style={{
                        borderColor: "var(--accent-line)",
                        backgroundColor: "#FAF8F5",
                        color: "#22201E",
                      }}
                    >
                      R
                    </motion.span>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.22em] text-[#6E675F]">
                        Live Invitation Card
                      </p>
                      <p
                        className="text-xs font-medium accent-transition"
                        style={{ color: "var(--accent-line)" }}
                      >
                        To: Emcee Roshni
                      </p>
                    </div>
                  </div>

                  <button
                    id="booking-copy-message"
                    type="button"
                    onClick={() => copyToClipboard("copied")}
                    className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-[#6E675F] hover:text-[#22201E] transition-colors cursor-pointer"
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
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Typeset Card Body */}
                <div className="py-6 space-y-5">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#6E675F]">
                      Occasion
                    </p>
                    <p className="font-editorial text-3xl text-[#22201E] mt-0.5">
                      {selectedBookingChip}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-2 border-t border-[#22201E]/8">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#6E675F]">
                        Date
                      </p>
                      <p className="font-editorial text-lg text-[#22201E] mt-0.5 leading-snug">
                        {formattedDateText}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#6E675F]">
                        Location
                      </p>
                      <p className="font-editorial text-lg text-[#22201E] mt-0.5 leading-snug">
                        {venue.trim() || "Kerala (TBC)"}
                      </p>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#22201E]/8">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#6E675F]">
                      Personal Note
                    </p>
                    <p className="font-editorial italic text-xl text-[#22201E]/90 mt-1 leading-relaxed">
                      “
                      {note.trim() ||
                        `We would love to check your availability to host our upcoming ${selectedBookingChip.toLowerCase()}.`}
                      ”
                    </p>
                  </div>
                </div>

                {/* Typeset Sign-Off */}
                <div className="pt-5 border-t border-[#22201E]/10 flex items-baseline justify-between text-xs text-[#6E675F]">
                  <span>From</span>
                  <span className="font-editorial italic text-lg text-[#22201E]">
                    {guestName.trim() || "Your Name"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
