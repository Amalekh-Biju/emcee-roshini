"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { SITE_CONTENT } from "@/data/content";
import { MagneticWrapper } from "@/components/InteractivePrimitives";

const NAV_LINKS = [
  { num: "01", label: "Story", href: "#story", sectionId: "story" },
  {
    num: "02",
    label: "Celebrations",
    href: "#celebrations",
    sectionId: "celebrations",
  },
  { num: "03", label: "Moments", href: "#moments", sectionId: "moments" },
  { num: "04", label: "Notes", href: "#notes", sectionId: "notes" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const ids = ["story", "celebrations", "moments", "notes", "book"];
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 220 && rect.bottom >= 180) {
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
      className={`fixed top-0 left-0 right-0 z-40 bg-[#FAF8F5]/90 backdrop-blur-md transition-all duration-500 ${
        scrolled
          ? "border-b border-[#22201E]/10 py-3"
          : "border-b border-transparent py-4 sm:py-5"
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 flex items-center justify-between">
        {/* Monogram & Editorial Wordmark */}
        <a
          id="nav-brand-home"
          href="#top"
          className="group inline-flex items-center gap-3.5 focus:outline-none"
        >
          <span
            className="relative flex h-9 w-9 items-center justify-center rounded-full border text-sm font-editorial italic font-semibold transition-transform duration-500 group-hover:rotate-[-8deg]"
            style={{
              borderColor: "var(--accent-line)",
              color: "#22201E",
              backgroundColor: "var(--accent-soft)",
            }}
          >
            R
          </span>
          <span className="flex flex-col">
            <span className="font-editorial text-xl sm:text-[22px] font-medium tracking-[-0.01em] text-[#22201E] leading-none">
              {SITE_CONTENT.brand.name}
            </span>
            <span className="text-[9.5px] uppercase tracking-[0.24em] text-[#6E675F] mt-1">
              English &amp; മലയാളം
            </span>
          </span>
        </a>

        {/* Desktop Navigation with Active Section Indicator */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 lg:gap-9"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.sectionId;
            return (
              <a
                key={item.sectionId}
                id={`nav-${item.sectionId}`}
                href={item.href}
                className={`relative text-[12.5px] font-medium tracking-[0.06em] uppercase py-1.5 transition-colors duration-300 group ${
                  isActive
                    ? "text-[#22201E]"
                    : "text-[#6E675F] hover:text-[#22201E]"
                }`}
              >
                <span className="inline-flex items-baseline gap-1.5">
                  <span
                    className="font-editorial italic text-[11px] opacity-65"
                    style={{
                      color: isActive ? "var(--accent-line)" : undefined,
                    }}
                  >
                    {item.num}
                  </span>
                  <span>{item.label}</span>
                </span>

                {isActive ? (
                  <motion.span
                    layoutId="nav-active-line"
                    transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-0 right-0 -bottom-0.5 h-[1.5px]"
                    style={{ backgroundColor: "var(--accent-line)" }}
                  />
                ) : (
                  <span
                    className="absolute left-0 right-0 -bottom-0.5 h-[1px] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
                    style={{ backgroundColor: "var(--accent-line)" }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Magnetic Desktop CTA */}
        <div className="hidden md:block">
          <MagneticWrapper strength={0.22}>
            <a
              id="nav-book-cta"
              href="#book"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#22201E] text-[#FAF8F5] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em]"
            >
              <span
                className="pointer-events-none absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{ backgroundColor: "var(--accent-line)" }}
              />
              <span className="relative z-10 transition-colors duration-300">
                Save the Date
              </span>
              <ArrowUpRight className="relative z-10 w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </MagneticWrapper>
        </div>

        {/* Mobile Toggle */}
        <button
          id="nav-mobile-toggle"
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="md:hidden p-2 rounded-full text-[#22201E] hover:bg-[#F3EFEA] transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Staggered Editorial Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden bg-[#FAF8F5] border-b border-[#22201E]/12"
          >
            <div className="px-6 py-7 flex flex-col gap-3">
              {NAV_LINKS.map((item, idx) => (
                <motion.a
                  key={item.sectionId}
                  href={item.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: idx * 0.05,
                    duration: 0.35,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onClick={() => setMobileOpen(false)}
                  className="py-2.5 border-b border-[#22201E]/8 flex items-baseline justify-between"
                >
                  <span className="inline-flex items-baseline gap-3">
                    <span
                      className="font-editorial italic text-base"
                      style={{ color: "var(--accent-line)" }}
                    >
                      {item.num}
                    </span>
                    <span className="font-editorial text-2xl text-[#22201E]">
                      {item.label}
                    </span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#6E675F]" />
                </motion.a>
              ))}

              <a
                href="#book"
                onClick={() => setMobileOpen(false)}
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-[#22201E] text-[#FAF8F5] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em]"
              >
                <span>Hold Your Date</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
