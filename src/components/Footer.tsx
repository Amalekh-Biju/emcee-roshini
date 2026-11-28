"use client";

import React from "react";
import { Mail, ArrowUp } from "lucide-react";
import { SITE_CONTENT } from "@/data/content";
import { InstagramIcon } from "@/components/SvgMotifs";

export function Footer() {
  const { brand, contact } = SITE_CONTENT;

  return (
    <footer className="border-t border-[#22201E]/10 bg-[#F3EFEA] py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10 border-b border-[#22201E]/8">
          <div className="space-y-2">
            <p className="font-editorial text-3xl text-[#22201E]">
              {brand.name}
            </p>
            <p className="font-editorial italic text-lg text-[#6E675F]">
              “{brand.tagline}.”
            </p>
            <p className="text-xs uppercase tracking-[0.18em] text-[#6E675F] pt-1">
              {brand.locationBase}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              id="footer-email"
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#FAF8F5] px-4 py-2.5 text-xs font-medium text-[#22201E] border border-[#22201E]/12 hover:border-[#22201E]/30 transition-colors"
            >
              <Mail
                className="w-3.5 h-3.5"
                style={{ color: "var(--accent-line)" }}
              />
              <span>{contact.email}</span>
            </a>

            <a
              id="footer-instagram"
              href={contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#FAF8F5] px-4 py-2.5 text-xs font-medium text-[#22201E] border border-[#22201E]/12 hover:border-[#22201E]/30 transition-colors"
            >
              <InstagramIcon
                className="w-3.5 h-3.5"
                style={{ color: "var(--accent-line)" }}
              />
              <span>{contact.instagramHandle}</span>
            </a>

            <a
              id="footer-back-to-top"
              href="#top"
              aria-label="Back to top"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF8F5] text-[#22201E] border border-[#22201E]/12 hover:border-[#22201E]/30 transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6E675F]">
          <p>
            &copy; 2026 {brand.fullName} ({brand.name}). All rights reserved.
          </p>
          <p className="font-ml text-[11px] text-[#6E675F]/90">
            സ്നേഹത്തോടെയും പ്രാർത്ഥനയോടെയും • English &amp; മലയാളം
          </p>
        </div>
      </div>
    </footer>
  );
}
