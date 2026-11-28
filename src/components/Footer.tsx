import React from "react";
import { ArrowUp } from "lucide-react";
import { SITE_CONTENT } from "@/data/content";
import { InstagramIcon } from "@/components/SvgMotifs";

export function Footer() {
  const { brand, contact } = SITE_CONTENT;

  return (
    <footer className="border-t border-[#22201E]/12 bg-[#F3EFEA] py-14">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 pb-10 border-b border-[#22201E]/10">
          <div className="space-y-2">
            <p className="font-editorial text-3xl text-[#22201E]">
              {brand.name}
            </p>
            <p className="font-editorial italic text-xl text-[#6E675F]">
              “{brand.tagline}.”
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-8 text-xs uppercase tracking-[0.18em]">
            <a
              id="footer-email"
              href={`mailto:${contact.email}`}
              className="text-[#22201E] border-b border-[#22201E]/25 pb-1 hover:border-[#22201E] transition-colors"
            >
              {contact.email}
            </a>

            <a
              id="footer-instagram"
              href={contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#22201E] border-b border-[#22201E]/25 pb-1 hover:border-[#22201E] transition-colors"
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
              className="inline-flex h-9 w-9 items-center justify-center border border-[#22201E]/20 text-[#22201E] hover:bg-[#FAF8F5] transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6E675F]">
          <p>
            &copy; 2026 {brand.fullName} &bull; {brand.locationBase}
          </p>
          <p className="font-ml text-[11px] text-[#6E675F]">
            സ്നേഹത്തോടെയും പ്രാർത്ഥനയോടെയും &bull; English &amp; മലയാളം
          </p>
        </div>
      </div>
    </footer>
  );
}
