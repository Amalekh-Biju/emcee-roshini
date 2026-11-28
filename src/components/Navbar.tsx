"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sparkles } from "lucide-react";
import { SITE_CONTENT } from "@/data/content";

const NAV_LINKS = [
  { label: "My Story", href: "#story", id: "nav-story" },
  { label: "Celebrations", href: "#celebrations", id: "nav-celebrations" },
  { label: "Stage Moments", href: "#moments", id: "nav-moments" },
  { label: "Client Love", href: "#notes", id: "nav-notes" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 bg-[#FAF8F5]/92 backdrop-blur-md transition-all duration-500 ${
        scrolled
          ? "border-b border-[#22201E]/8 py-3.5"
          : "border-b border-transparent py-5 sm:py-5"
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 flex items-center justify-between">
        {/* Brand Wordmark */}
        <a
          id="nav-brand-home"
          href="#top"
          className="group inline-flex items-center gap-3 focus:outline-none"
        >
          <span
            className="flex h-9 w-9 items-center justify-center rounded-full border text-sm font-editorial italic font-semibold transition-colors duration-500"
            style={{
              borderColor: "var(--accent-line)",
              color: "#22201E",
              backgroundColor: "var(--accent-soft)",
            }}
          >
            R
          </span>
          <span className="flex flex-col">
            <span className="font-editorial text-xl sm:text-2xl font-medium tracking-[-0.01em] text-[#22201E] leading-none">
              {SITE_CONTENT.brand.name}
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#6E675F] mt-1">
              English &amp; മലയാളം
            </span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.id}
              id={item.id}
              href={item.href}
              className="relative text-[13px] font-medium tracking-[0.04em] text-[#6E675F] hover:text-[#22201E] transition-colors py-1 group"
            >
              {item.label}
              <span
                className="absolute left-0 right-0 bottom-0 h-[1px] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
                style={{ backgroundColor: "var(--accent-line)" }}
              />
            </a>
          ))}
        </nav>

        {/* Desktop Save the Date CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a
            id="nav-book-cta"
            href="#book"
            className="inline-flex items-center gap-2 rounded-full bg-[#22201E] text-[#FAF8F5] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] hover:bg-[#36322E] transition-all duration-300"
          >
            <span>Save the Date</span>
            <span
              className="inline-block h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: "var(--accent-line)" }}
            />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          id="nav-mobile-toggle"
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="md:hidden p-2 rounded-full text-[#22201E] hover:bg-[#F3EFEA] transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Invitation Sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden bg-[#FAF8F5] border-b border-[#22201E]/10"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-editorial text-2xl text-[#22201E] py-1 border-b border-[#22201E]/6 flex items-center justify-between"
                >
                  <span>{item.label}</span>
                  <span
                    className="text-xs font-sans uppercase tracking-[0.18em]"
                    style={{ color: "var(--accent-line)" }}
                  >
                    Explore
                  </span>
                </a>
              ))}

              <a
                href="#book"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#22201E] text-[#FAF8F5] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em]"
              >
                <Sparkles
                  className="w-3.5 h-3.5"
                  style={{ color: "var(--accent-line)" }}
                />
                <span>Book Roshni for Your Date</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
