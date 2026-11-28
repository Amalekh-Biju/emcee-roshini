import React from "react";
import { ArrowUp, Mail } from "lucide-react";
import { SITE_CONTENT } from "@/data/content";
import { InstagramIcon } from "@/components/SvgMotifs";

export function Footer() {
  const { brand, contact } = SITE_CONTENT;

  return (
    <footer className="mt-8 px-4 sm:px-6 pb-6">
      <div className="mx-auto max-w-6xl rounded-[32px] bg-[#F3EFEA] px-6 py-12 sm:px-12 sm:py-14">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-[#22201E]/[0.07]">
          <div className="space-y-1.5">
            <p className="font-editorial text-3xl font-medium text-[#22201E]">
              {brand.name}
            </p>
            <p className="font-editorial italic text-xl text-[#6E675F]">
              “{brand.tagline}.”
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              id="footer-email"
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#FAF8F5] px-4 py-2.5 text-xs font-medium text-[#22201E] hover:bg-[#EAE3DA] transition-colors"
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
              className="inline-flex items-center gap-2 rounded-full bg-[#FAF8F5] px-4 py-2.5 text-xs font-medium text-[#22201E] hover:bg-[#EAE3DA] transition-colors"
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
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF8F5] text-[#22201E] hover:bg-[#EAE3DA] transition-colors"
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
