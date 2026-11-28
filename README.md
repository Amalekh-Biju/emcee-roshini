# Emcee Roshni — Official Portfolio Website

> *“Your Trusted Voice for Special Moments.”*

A bespoke, invitation-inspired portfolio website built as a surprise gift for **Emcee Roshni (Roshni Karimpani)** — featuring a warm Alabaster & Soft Linen stationery aesthetic, a continuous scroll-driven SVG **Story Thread**, dynamic metallic palette transitions across celebration types, a bilingual **[ English | മലയാളം ]** story toggle, and a zero-dashboard **Save the Date** booking composer.

---

## ✨ Quick 2-Minute Post-Surprise Handoff Guide

Everything on the website—copy, event count (`65+`), Malayalam & English story, photos, Reels, client quotes, and contact details—is stored in **one single file**:

👉 **[`src/data/content.ts`](src/data/content.ts)**

### 1. Update Event Count (`65+` → `75+`)
Open `src/data/content.ts` and change `brand.eventsHostedCount` (and `story.en.stats[0].value` / `story.ml.stats[0].value`).

### 2. Swap in Real Photos & Vertical Video Reels
- Drop full-resolution stage portraits into `public/images/` and update the image paths in `src/data/content.ts`.
- To use real Instagram Reel `.mp4` clips in **Moments in Motion**, drop `.mp4` files into `public/videos/` and add `videoSrc: "/videos/your-reel.mp4"` on any `type: "reel"` item in `SITE_CONTENT.showcase.items`. Reels will automatically muted-autoplay on hover and toggle sound on tap!

### 3. Add Roshni’s Real Voice Greeting (Hero Pill)
- Drop a 10–15 second voice clip at `public/audio/greeting.mp3` and set:
  ```ts
  greetingAudioSrc: "/audio/greeting.mp3"
  ```
  inside `SITE_CONTENT.hero.voiceGreeting`.

### 4. Enable Direct WhatsApp Booking (Optional)
- In `SITE_CONTENT.contact`, set `whatsappNumber` (digits only, with country code, e.g., `"9198XXXXXXXX"`).
- Once added, the secondary booking button automatically switches from **Copy & DM `@emcee.roshni`** to **Send on WhatsApp** with the visitor's entire inquiry pre-written!

---

## 🛠️ Tech Stack & Local Development

- **Framework**: Next.js (App Router) + TypeScript
- **Styling**: Tailwind CSS v4 + Custom Editorial CSS Tokens (`--accent-line` smooth metallic interpolation)
- **Motion**: Framer Motion (`pathLength` SVG drawing & calm editorial reveals)
- **Typography**: `Cormorant Garamond`, `Plus Jakarta Sans`, and `Noto Serif Malayalam`

```bash
npm install
npm run dev
```
