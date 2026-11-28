"use client";

import React, { useState, useEffect, useRef } from "react";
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
  const lastScrolledRef = useRef(false);

  useEffect(() => {
    // Only triggers setState when crossing y=20 threshold (0 re-renders while scrolling!)
    const onScroll = () => {
      const isPast = window.scrollY > 20;
      if (isPast !== lastScrolledRef.current) {
        lastScrolledRef.current = isPast;
        setScrolled(isPast);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Zero-reflow IntersectionObserver for active section highlight (replaces getBoundingClientRect loop!)
    const ids = ["story", "celebrations", "moments", "notes", "book"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 bg-[#FAF8F5]/97 transition-[padding,border-color] duration-300 border-b ${
        scrolled
          ? "border-[#22201E]/12 py-3.5"
          : "border-[#22201E]/6 py-4 sm:py-5"
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 grid grid-cols-2 md:grid-cols-12 items-center">
        {/* Left Dateline */}
        <div className="hidden md:flex md:col-span-4 items-center gap-2.5 text-[10.5px] uppercase tracking-[0.22em] text-[#6E675F]">
          <span
            className="inline-block h-1.5 w-1.5 rotate-45 transition-colors duration-500"
            style={{ backgroundColor: "var(--accent-line)" }}
          />
          <span>Kerala &bull; English &amp; മലയാളം</span>
        </div>

        {/* Center Masthead */}
        <div className="md:col-span-4 flex md:justify-center">
          <a
            id="nav-brand-home"
            href="#top"
            className="font-editorial text-2xl sm:text-[1.7rem] tracking-[0.04em] text-[#22201E] leading-none"
          >
            {SITE_CONTENT.brand.name}
          </a>
        </div>

        {/* Right Links */}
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
                    ? "text-[#22201E] font-semibold"
                    : isActive
                      ? "text-[#22201E]"
                      : "text-[#6E675F] hover:text-[#22201E]"
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`absolute left-0 right-0 bottom-0 h-[1.5px] transition-transform duration-300 origin-left ${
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

        {/* Mobile Toggle */}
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

      {/* Lightweight CSS Mobile Sheet */}
      {mobileOpen && (
        <div className="md:hidden bg-[#FAF8F5] border-b border-[#22201E]/15 px-6 py-5 flex flex-col divide-y divide-[#22201E]/10">
          {NAV_LINKS.map((item, idx) => (
            <a
              key={item.sectionId}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="py-3 flex items-baseline justify-between"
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
      )}
    </header>
  );
}
