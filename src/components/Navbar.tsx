"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { SITE_CONTENT } from "@/data/content";

const NAV_LINKS = [
  { label: "Story", href: "#story", sectionId: "story" },
  { label: "Stages", href: "#celebrations", sectionId: "celebrations" },
  { label: "Films", href: "#moments", sectionId: "moments" },
  { label: "Notes", href: "#notes", sectionId: "notes" },
  { label: "Inquire", href: "#book", sectionId: "book" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const ids = ["story", "celebrations", "moments", "notes", "book"];
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 160) {
            current = id;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 bg-[#FAF8F5]/94 backdrop-blur-md transition-all duration-300 border-b ${
        scrolled
          ? "border-[#22201E]/12 py-3.5"
          : "border-[#22201E]/6 py-4 sm:py-5"
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 grid grid-cols-2 md:grid-cols-12 items-center">
        {/* Left Dateline (Desktop) */}
        <div className="hidden md:flex md:col-span-4 items-center gap-2.5 text-[10.5px] uppercase tracking-[0.22em] text-[#6E675F]">
          <span
            className="inline-block h-1.5 w-1.5 rotate-45"
            style={{ backgroundColor: "var(--accent-line)" }}
          />
          <span>Kerala &bull; English &amp; മലയാളം</span>
        </div>

        {/* Center Printed Masthead */}
        <div className="md:col-span-4 flex md:justify-center">
          <a
            id="nav-brand-home"
            href="#top"
            className="font-editorial text-2xl sm:text-[1.7rem] tracking-[0.04em] text-[#22201E] leading-none"
          >
            {SITE_CONTENT.brand.name}
          </a>
        </div>

        {/* Right Editorial Index Links (No SaaS Pill Button) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex md:col-span-4 items-center justify-end gap-6"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.sectionId;
            const isInquire = item.sectionId === "book";
            return (
              <a
                key={item.sectionId}
                id={`nav-${item.sectionId}`}
                href={item.href}
                className={`relative text-[11.5px] uppercase tracking-[0.16em] py-1 transition-colors ${
                  isInquire
                    ? "text-[#22201E] font-medium"
                    : isActive
                      ? "text-[#22201E]"
                      : "text-[#6E675F] hover:text-[#22201E]"
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`absolute left-0 right-0 bottom-0 h-[1px] transition-transform duration-300 origin-left ${
                    isActive || isInquire
                      ? "scale-x-100"
                      : "scale-x-0 hover:scale-x-100"
                  }`}
                  style={{ backgroundColor: "var(--accent-line)" }}
                />
              </a>
            );
          })}
        </nav>

        {/* Mobile Menu Trigger */}
        <div className="flex justify-end md:hidden">
          <button
            id="nav-mobile-toggle"
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="p-1.5 text-[#22201E] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Programme Sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden bg-[#FAF8F5] border-b border-[#22201E]/15"
          >
            <div className="px-6 py-6 flex flex-col divide-y divide-[#22201E]/10">
              {NAV_LINKS.map((item, idx) => (
                <a
                  key={item.sectionId}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3.5 flex items-baseline justify-between"
                >
                  <span className="font-editorial text-2xl text-[#22201E]">
                    {item.label}
                  </span>
                  <span
                    className="font-editorial italic text-sm"
                    style={{ color: "var(--accent-line)" }}
                  >
                    0{idx + 1}
                  </span>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
