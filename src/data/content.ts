/**
 * ============================================================================
 * EMCEE ROSHNI — SINGLE SOURCE OF TRUTH (POST-SURPRISE HANDOFF FILE)
 * ============================================================================
 * Quick 2-Minute Edits After the Surprise:
 * 1. Event Count: Update `eventsHostedNumber` (65) & `eventsHostedSuffix` ("+").
 * 2. Photos & Reels: Drop `.jpg`/`.webp` files into `public/images/` or `.mp4`
 *    vertical Reels into `public/videos/` and update the paths below.
 * 3. Voice Greeting: Drop an audio clip at `public/audio/greeting.mp3` and set
 *    `greetingAudioSrc: "/audio/greeting.mp3"`.
 * 4. Direct WhatsApp: Add Roshni's number with country code (digits only, e.g.
 *    "9198XXXXXXXX") in `contact.whatsappNumber`.
 * ============================================================================
 */

export type CelebrationCategoryId =
  | "weddings"
  | "communion"
  | "milestones"
  | "corporate";

export interface CelebrationCategory {
  id: CelebrationCategoryId;
  shortLabel: string;
  title: string;
  malayalamSubtitle: string;
  metallicName: string;
  accentHex: string;
  accentSoftRgba: string;
  accentBorderRgba: string;
  bookingChipLabel: BookingChipOption["label"];
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  atmosphereTag: string;
}

export interface ShowcaseItem {
  id: string;
  type: "reel" | "still";
  aspect: "vertical" | "portrait" | "landscape";
  title: string;
  subtitle: string;
  locationTag: string;
  eventTag: string;
  accentHex: string;
  posterSrc: string;
  /** Optional MP4 path in `public/videos/...` — autoplays muted on hover & toggles audio on tap */
  videoSrc?: string;
  duration?: string;
  instagramUrl: string;
}

export interface ClientNote {
  id: string;
  quote: string;
  author: string;
  initials: string;
  celebration: string;
  location: string;
  category: CelebrationCategoryId;
  accentHex: string;
}

export interface BookingChipOption {
  id: string;
  label:
    | "Wedding"
    | "Engagement"
    | "Baptism / Communion"
    | "Birthday / Private"
    | "Anniversary / Jubilee"
    | "Corporate / Conference";
  category: CelebrationCategoryId;
  accentHex: string;
}

export const SITE_CONTENT = {
  brand: {
    name: "Emcee Roshni",
    fullName: "Roshni Karimpani",
    tagline: "Your Trusted Voice for Special Moments",
    eventsHostedNumber: 65,
    eventsHostedSuffix: "+",
    languagesNumber: 2,
    tailoredNumber: 100,
    locationBase: "Kerala, India • Available Across India & Beyond",
  },

  contact: {
    email: "roshnikarimpani@gmail.com",
    instagramHandle: "@emcee.roshni",
    instagramUsername: "emcee.roshni",
    instagramUrl: "https://www.instagram.com/emcee.roshni/",
    instagramDmUrl: "https://ig.me/m/emcee.roshni",
    whatsappNumber: "",
  },

  hero: {
    eyebrowPrefix: "PROFESSIONAL EMCEE",
    eyebrowSuffix: "CELEBRATIONS HOSTED",
    headline: "Turning Special Moments Into Shared Joy.",
    subheadline: "Your Trusted Voice for Special Moments.",
    description:
      "Charming, dynamic, and naturally warm on stage—hosting family milestones and grand celebrations in effortless English and Malayalam.",
    primaryCta: "Book Roshni for Your Date",
    secondaryCta: "Watch Stage Moments",
    portraitSrc: "/images/hero-roshni.jpg",
    portraitAlt:
      "Emcee Roshni smiling warmly on stage with microphone in hand",
    portraitCaption: "English & മലയാളം • 65+ Celebrations",
    voiceGreeting: {
      label: "Tap to hear Roshni’s greeting",
      playingLabel: "Playing Roshni’s stage cue…",
      greetingAudioSrc: "",
      transcript:
        "“Good evening & namaskaram everyone — I’m Roshni! Settle in with your favourite people, and let’s make tonight unforgettable together.”",
    },
  },

  story: {
    eyebrow: "MY JOURNEY • BEHIND THE MIC",
    en: {
      title: "My Emcee Story",
      subtitle: "From early campus stages to 65+ joyful celebrations.",
      leadQuote:
        "Hosting isn’t about standing in a spotlight—it’s about making a hall full of guests feel like one warm family.",
      paragraphs: [
        "My time with the microphone started quietly on college and youth fellowship stages—standing backstage with fluttering nerves, saying a small prayer before stepping out, and learning how much warmth a steady voice can bring to a room.",
        "With faith anchoring my steps and mentors, friends, and family cheering me on before I fully believed in myself, stage fright slowly turned into pure joy. Every small gathering taught me how to read a crowd—when to spark laughter, and when to let a tender family moment breathe.",
        "Over 65 celebrations later—from wedding receptions and sacred Holy Communions to milestone birthdays and youth conferences—I still write every script fresh. Moving naturally between English and Malayalam means grandparents, little ones, and friends all feel right at home.",
      ],
      signature: "With love & gratitude, Roshni",
      stats: [
        {
          number: 65,
          suffix: "+",
          label: "Events Hosted",
          detail: "Weddings, family milestones & stages",
        },
        {
          number: 2,
          suffix: " Languages",
          label: "English & Malayalam",
          detail: "Warm, natural bilingual flow",
        },
        {
          number: 100,
          suffix: "%",
          label: "Tailored Scripts",
          detail: "Written personally for your day",
        },
      ],
    },
    ml: {
      title: "എൻ്റെ Emcee കഥ",
      subtitle: "ചെറിയ കലാലയ വേദികളിൽ തുടങ്ങി, ഇന്ന് 65-ലധികം പ്രിയപ്പെട്ട ആഘോഷങ്ങളിലേക്ക്.",
      leadQuote:
        "ഒരു അവതാരകയുടെ ഭംഗി വേദിയിൽ തിളങ്ങുന്നതിലല്ല, അവിടെ ഒത്തുകൂടിയ ഓരോരുത്തരെയും ഒരേ കുടുംബമായി ചേർത്തുനിർത്തുന്നതിലാണ്.",
      paragraphs: [
        "വലിയ അലങ്കാര വേദികളിലായിരുന്നില്ല എൻ്റെ തുടക്കം. കോളേജ് ഓഡിറ്റോറിയങ്ങളിലും യൂത്ത് മീറ്റിംഗുകളിലും ചെറിയൊരു നെഞ്ചിടിപ്പോടെ മൈക്ക് കയ്യിലെടുക്കുമ്പോൾ, ചെറിയൊരു പ്രാർത്ഥനയോടെയാണ് ഞാൻ ഓരോ വാക്കും തുടങ്ങിയിരുന്നത്.",
        "എന്നിലെ ശബ്ദത്തെ എന്നെക്കാൾ മുൻപേ തിരിച്ചറിഞ്ഞ അധ്യാപകരുടെയും സുഹൃത്തുക്കളുടെയും കുടുംബത്തിൻ്റെയും പ്രോത്സാഹനവും ദൈവകൃപയുമാണ് ആ ഭയത്തെ ആത്മവിശ്വാസമാക്കി മാറ്റിയത്. സദസ്സിനോട് സംസാരിക്കാനല്ല, അവരുടെ സന്തോഷത്തിൽ ഒരാളായി മാറാനാണ് ഓരോ വേദിയും എന്നെ പഠിപ്പിച്ചത്.",
        "ഇന്ന് 65-ലധികം വേദികൾ പിന്നിടുമ്പോൾ—വിവാഹ സൽക്കാരങ്ങളും വിശുദ്ധ കുർബാന സ്വീകരണങ്ങളും ജന്മദിനങ്ങളും വലിയ കോൺഫറൻസുകളുമെല്ലാം—ഓരോ ആഘോഷത്തിനും വേണ്ടി ഞാൻ പുതുതായി സ്ക്രിപ്റ്റുകൾ തയ്യാറാക്കുന്നു. മലയാളത്തിൻ്റെ സ്നേഹവും ഇംഗ്ലീഷിൻ്റെ ഒഴുക്കും ചേർത്ത് നിങ്ങളുടെ പ്രിയപ്പെട്ട നിമിഷങ്ങളെ എന്നും ഓർമ്മയിൽ തങ്ങിനിൽക്കുന്നതാക്കാൻ എനിക്ക് സന്തോഷമേയുള്ളൂ.",
      ],
      signature: "സ്നേഹത്തോടെ, റോഷ്നി",
      stats: [
        {
          number: 65,
          suffix: "+",
          label: "ആഘോഷ വേദികൾ",
          detail: "കുടുംബ സംഗമങ്ങൾ മുതൽ വലിയ സദസ്സുകൾ വരെ",
        },
        {
          number: 2,
          suffix: " ഭാഷകൾ",
          label: "ഇംഗ്ലീഷ് & മലയാളം",
          detail: "ഹൃദ്യമായ ശൈലിയും തനിമയാർന്ന ഒഴുക്കും",
        },
        {
          number: 100,
          suffix: "%",
          label: "വ്യക്തിഗത സ്ക്രിപ്റ്റുകൾ",
          detail: "ഓരോ ആഘോഷത്തിനും പ്രത്യേകം ഒരുക്കുന്നവ",
        },
      ],
    },
  },

  celebrations: [
    {
      id: "weddings",
      shortLabel: "Weddings & Engagements",
      title: "Weddings & Engagement Receptions",
      malayalamSubtitle: "വിവാഹം • മനസ്സമ്മതം",
      metallicName: "Champagne Gold",
      accentHex: "#C59B5F",
      accentSoftRgba: "rgba(197, 155, 95, 0.13)",
      accentBorderRgba: "rgba(197, 155, 95, 0.36)",
      bookingChipLabel: "Wedding",
      description:
        "From the excitement of the couple’s grand entry to lighthearted stage games like ‘Serenade the Groom’, Roshni keeps the evening joyful, personal, and unhurried—so both families can relax and soak in every moment.",
      highlights: [
        "Grand couple entries & warm bilingual welcomes",
        "Playful couple games & interactive crowd prompts",
        "Toasts, cake cutting & smooth family photo pacing",
        "Calm coordination with your photo & music teams",
      ],
      image: "/images/celebration-wedding.jpg",
      imageAlt:
        "Emcee Roshni laughing with bride and groom on a floral wedding reception stage",
      atmosphereTag: "Receptions • Ring Exchanges • Sangeet",
    },
    {
      id: "communion",
      shortLabel: "Holy Communion & Baptisms",
      title: "Holy Communion & Baptisms",
      malayalamSubtitle: "ആദ്യകുർബാന • മാമോദീസ",
      metallicName: "Warm Silver",
      accentHex: "#8E9AAF",
      accentSoftRgba: "rgba(142, 154, 175, 0.15)",
      accentBorderRgba: "rgba(142, 154, 175, 0.4)",
      bookingChipLabel: "Baptism / Communion",
      description:
        "Graceful, faith-honouring hosting that respects sacred family traditions while keeping grandparents, godparents, cousins, and little ones smiling and engaged throughout the celebration.",
      highlights: [
        "Gentle prayerful openings & candle/cake blessings",
        "Affectionate Malayalam & English tributes for elders",
        "Relaxed, child-friendly moments with zero stage pressure",
        "Unhurried family luncheon & portrait flow",
      ],
      image: "/images/celebration-communion.jpg",
      imageAlt:
        "Emcee Roshni welcoming a multi-generational family at a sunlit Holy Communion reception",
      atmosphereTag: "First Holy Communions • Baptisms • Family Blessings",
    },
    {
      id: "milestones",
      shortLabel: "Private Parties & Milestones",
      title: "Birthdays, Anniversaries & Showers",
      malayalamSubtitle: "ജന്മദിനം • വിവാഹവാർഷികം",
      metallicName: "Rose Gold",
      accentHex: "#C87D65",
      accentSoftRgba: "rgba(200, 125, 101, 0.14)",
      accentBorderRgba: "rgba(200, 125, 101, 0.38)",
      bookingChipLabel: "Birthday / Private",
      description:
        "Intimate celebrations come alive through personal stories and easy laughter. Roshni brings custom family trivia, sweet toasts, and warm conversational energy to milestone birthdays, jubilees, and baby showers.",
      highlights: [
        "Custom memory-lane trivia built around your family",
        "25th & 50th wedding anniversary storytelling & toasts",
        "1st birthday & baby-shower interactive games",
        "Warm, personal tone that feels like a close friend hosting",
      ],
      image: "/images/celebration-milestone.jpg",
      imageAlt:
        "Emcee Roshni hosting an outdoor golden-hour milestone anniversary party",
      atmosphereTag: "Birthdays • Silver & Golden Jubilees • Baby Showers",
    },
    {
      id: "corporate",
      shortLabel: "Conferences & Youth",
      title: "Launches, Conferences & Youth Gatherings",
      malayalamSubtitle: "കോൺഫറൻസുകൾ • യുവജന സംഗമങ്ങൾ",
      metallicName: "Antique Bronze",
      accentHex: "#8C6D46",
      accentSoftRgba: "rgba(140, 109, 70, 0.14)",
      accentBorderRgba: "rgba(140, 109, 70, 0.38)",
      bookingChipLabel: "Corporate / Conference",
      description:
        "Crisp diction, composed stage command, and vibrant audience connection for brand launches, leadership summits, college fests, and large youth conventions.",
      highlights: [
        "Articulate keynote introductions & formal protocols",
        "High-spirit crowd icebreakers for youth conventions",
        "Brand launches, award nights & panel moderation",
        "Calm real-time adaptability when live schedules shift",
      ],
      image: "/images/celebration-corporate.jpg",
      imageAlt:
        "Emcee Roshni speaking confidently on a conference auditorium stage",
      atmosphereTag: "Conferences • Brand Launches • Youth Conventions",
    },
  ] satisfies CelebrationCategory[],

  showcase: {
    eyebrow: "MOMENTS IN MOTION",
    title: "Live From the Stage",
    subtitle:
      "Vertical stage reels, handwritten cue folders, and candid moments of shared joy.",
    items: [
      {
        id: "reel-serenade",
        type: "reel",
        aspect: "vertical",
        title: "“Serenade the Groom”",
        subtitle: "Playful couple prompt that had the whole front row cheering",
        locationTag: "Kochi",
        eventTag: "Stage Reel • 0:28",
        accentHex: "#C59B5F",
        posterSrc: "/images/reel-serenade-game.jpg",
        duration: "0:28",
        instagramUrl: "https://www.instagram.com/emcee.roshni/",
      },
      {
        id: "reel-crowd",
        type: "reel",
        aspect: "vertical",
        title: "600 Guests, One Warm Room",
        subtitle: "Effortless Malayalam & English crowd interaction",
        locationTag: "Thrissur",
        eventTag: "Stage Reel • 0:34",
        accentHex: "#C87D65",
        posterSrc: "/images/reel-crowd-energy.jpg",
        duration: "0:34",
        instagramUrl: "https://www.instagram.com/emcee.roshni/",
      },
      {
        id: "still-script",
        type: "still",
        aspect: "portrait",
        title: "Roshni’s Linen Script Folder",
        subtitle: "Every celebration written fresh with family name checks & cues",
        locationTag: "Behind the Scenes",
        eventTag: "Tailored Script",
        accentHex: "#C59B5F",
        posterSrc: "/images/showcase-script-folder.jpg",
        instagramUrl: "https://www.instagram.com/emcee.roshni/",
      },
      {
        id: "still-grand-stage",
        type: "still",
        aspect: "landscape",
        title: "Quiet Soundcheck Before Doors Open",
        subtitle: "Arriving early to align audio levels, lighting cues, and stage flow",
        locationTag: "Kottayam",
        eventTag: "Evening Reception Stage",
        accentHex: "#8C6D46",
        posterSrc: "/images/showcase-grand-stage.jpg",
        instagramUrl: "https://www.instagram.com/emcee.roshni/",
      },
    ] satisfies ShowcaseItem[],
  },

  testimonials: {
    eyebrow: "CLIENT LOVE & STAGE NOTES",
    title: "Kind Words From Families",
    subtitle:
      "Messages from couples, parents, and organisers after the lights dimmed.",
    notes: [
      {
        id: "note-1",
        quote:
          "From our very first call, Roshni asked about the little stories between our two families. At the reception she kept 550 guests smiling and engaged right until dinner—warm, witty, and both sets of grandparents couldn’t stop praising her.",
        author: "Anoop & Merin",
        initials: "AM",
        celebration: "Wedding Reception",
        location: "Kochi",
        category: "weddings",
        accentHex: "#C59B5F",
      },
      {
        id: "note-2",
        quote:
          "For our daughter’s First Holy Communion, we wanted someone graceful who respected the sacredness of the day while keeping lunch warm and lively. Her blend of Malayalam and English made every elder and child feel included.",
        author: "Jijo & Rincy Mathew",
        initials: "JR",
        celebration: "First Holy Communion",
        location: "Kottayam",
        category: "communion",
        accentHex: "#8E9AAF",
      },
      {
        id: "note-3",
        quote:
          "Even when rain delayed our outdoor cake-cutting by twenty minutes, nobody in the crowd felt a pause. Roshni improvised the sweetest family trivia round for my parents’ 25th anniversary.",
        author: "Sneha Kurian",
        initials: "SK",
        celebration: "Silver Jubilee Party",
        location: "Thrissur",
        category: "milestones",
        accentHex: "#C87D65",
      },
      {
        id: "note-4",
        quote:
          "Clear diction, zero awkwardness, and wonderful command of a 700-seat hall. She transitioned from formal keynote introductions to lively youth crowd icebreakers effortlessly.",
        author: "Program Committee",
        initials: "PC",
        celebration: "Annual Youth Conference",
        location: "Ernakulam",
        category: "corporate",
        accentHex: "#8C6D46",
      },
    ] satisfies ClientNote[],
  },

  booking: {
    eyebrow: "SAVE THE DATE",
    title: "Book Roshni for Your Celebration",
    subtitle:
      "Pick your occasion and share a few details—your inquiry is pre-written and ready to send via Email or Instagram DM in one tap.",
    chips: [
      {
        id: "chip-wedding",
        label: "Wedding",
        category: "weddings",
        accentHex: "#C59B5F",
      },
      {
        id: "chip-engagement",
        label: "Engagement",
        category: "weddings",
        accentHex: "#C59B5F",
      },
      {
        id: "chip-communion",
        label: "Baptism / Communion",
        category: "communion",
        accentHex: "#8E9AAF",
      },
      {
        id: "chip-private",
        label: "Birthday / Private",
        category: "milestones",
        accentHex: "#C87D65",
      },
      {
        id: "chip-anniversary",
        label: "Anniversary / Jubilee",
        category: "milestones",
        accentHex: "#C87D65",
      },
      {
        id: "chip-corporate",
        label: "Corporate / Conference",
        category: "corporate",
        accentHex: "#8C6D46",
      },
    ] satisfies BookingChipOption[],
  },
} as const;
