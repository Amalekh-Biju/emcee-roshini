import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  Noto_Serif_Malayalam,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const notoMalayalam = Noto_Serif_Malayalam({
  variable: "--font-malayalam",
  subsets: ["malayalam"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FAF8F5",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://emceeroshni.com"
  ),
  title: "Emcee Roshni | Your Trusted Voice for Special Moments",
  description:
    "Official portfolio of Emcee Roshni (Roshni Karimpani) — charming, dynamic bilingual (English & Malayalam) event host with 65+ celebrations hosted across weddings, Holy Communions, private milestones, and conferences.",
  keywords: [
    "Emcee Roshni",
    "Roshni Karimpani",
    "Kerala Wedding Emcee",
    "Malayalam English Anchor",
    "Bilingual Event Host Kerala",
    "Holy Communion Emcee",
    "Corporate Event Anchor",
  ],
  authors: [{ name: "Roshni Karimpani" }],
  openGraph: {
    title: "Emcee Roshni — Your Trusted Voice for Special Moments",
    description:
      "Warm, bilingual (English & Malayalam) stage hosting across 65+ weddings, sacred family milestones, private soirées, and conferences.",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/hero-roshni.jpg",
        width: 900,
        height: 1200,
        alt: "Emcee Roshni smiling on stage with microphone in hand",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Emcee Roshni | Your Trusted Voice for Special Moments",
    description:
      "65+ celebrations hosted in English & Malayalam. Weddings, Holy Communions, Milestones & Conferences.",
    images: ["/images/hero-roshni.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable} ${notoMalayalam.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#FAF8F5] text-[#22201E] selection:bg-[#C59B5F]/20 selection:text-[#22201E]">
        {children}
      </body>
    </html>
  );
}
