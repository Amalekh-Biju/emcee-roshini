"use client";

import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { SITE_CONTENT } from "@/data/content";
import { MagneticButton } from "@/components/InteractivePrimitives";

const NAV_LINKS = [
  { label: "My Story", href: "#story", sectionId: "story" },
  { label: "Celebrations", href: "#celebrations", sectionId: "celebrations" },
  { label: "Stage Moments", href: "#moments", sectionId: "moments" },
  { label: "Client Love", href: "#notes", sectionId: "notes" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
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
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-3 sm:top-4 left-0 right-0 z-40 pointer-events-none">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:pl-16 lg:pr-8">
        <div className="rounded-full bg-[#FAF8F5]/95 backdrop-blur-md px-4 sm:px-6 py-2.5 shadow-[0_10px_35px_-12px_rgba(34,32,30,0.1)] border border-[#22201E]/[0.06] flex items-center justify-between pointer-events-auto">
          {/* Brand Pill */}
          <a
            id="nav-brand-home"
            href="#top"
            className="inline-flex items-center gap-3 group"
          >
            <span
              className="flex h-9 w-9 items-center justify-center rounded-full font-editorial italic text-base font-medium transition-colors duration-500"
              style={{
                backgroundColor: "var(--accent-soft)",
                color: "var(--accent-line)",
              }}
            >
              R
            </span>
            <span className="flex flex-col">
              <span className="font-editorial text-xl sm:text-[22px] font-medium text-[#22201E] leading-none">
                {SITE_CONTENT.brand.name}
              </span>
              <span className="text-[10px] tracking-[0.14em] uppercase text-[#6E675F] mt-0.5">
                English &amp; മലയാളം
              </span>
            </span>
          </a>

          {/* Desktop Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-1.5"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.sectionId;
              return (
                <a
                  key={item.sectionId}
                  id={`nav-${item.sectionId}`}
                  href={item.href}
                  className={`px-4 py-2 rounded-full text-[13px] font-medium transition-colors duration-200 ${
                    isActive
                      ? "bg-[#F3EFEA] text-[#22201E]"
                      : "text-[#6E675F] hover:text-[#22201E] hover:bg-[#F3EFEA]/60"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Save the Date Rounded Pill */}
          <div className="hidden md:block">
            <MagneticButton>
              <a
                id="nav-book-cta"
                href="#book"
                className="inline-flex items-center gap-2 rounded-full bg-[#22201E] text-[#FAF8F5] px-5 py-2.5 text-xs font-medium tracking-wide hover:bg-[#36322E] transition-colors"
              >
                <span>Save the Date</span>
                <span
                  className="h-1.5 w-1.5 rounded-full transition-colors duration-500"
                  style={{ backgroundColor: "var(--accent-line)" }}
                />
              </a>
            </MagneticButton>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            id="nav-mobile-toggle"
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="md:hidden flex h-9 w-9 items-center justify-center rounded-full bg-[#F3EFEA] text-[#22201E] cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>

        {/* Rounded Mobile Dropdown Card */}
        {mobileOpen && (
          <div className="md:hidden pointer-events-auto mt-2 rounded-[28px] bg-[#FAF8F5] p-5 shadow-[0_18px_45px_-12px_rgba(34,32,30,0.14)] border border-[#22201E]/[0.06] flex flex-col gap-1.5 animate-[fadeIn_220ms_ease-out]">
          {NAV_LINKS.map((item) => (
            <a
              key={item.sectionId}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="px-4 py-3 rounded-2xl font-editorial text-2xl text-[#22201E] hover:bg-[#F3EFEA] transition-colors"
            >
              {item.label}
            </a>
          ))}
            <a
              href="#book"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-[#22201E] text-[#FAF8F5] px-6 py-3.5 text-xs font-medium tracking-wide"
            >
              Book Roshni for Your Date
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
