/**
 * ============================================================================
 * EMCEE ROSHNI — SINGLE SOURCE OF TRUTH (POST-SURPRISE HANDOFF FILE)
 * ============================================================================
 * Updating this website takes under two minutes:
 * 1. Event Count: Change `eventsHostedCount` below (e.g., "75+") and it updates
 *    across the Hero eyebrow and Story stat bar automatically.
 * 2. Photos & Reels: Drop new `.jpg`/`.webp` photos into `public/images/` or
 *    `.mp4` vertical Reels into `public/videos/` and update paths below.
 * 3. Voice Greeting: Drop a short voice clip at `public/audio/greeting.mp3`
 *    and set `greetingAudioSrc: "/audio/greeting.mp3"`.
 * 4. WhatsApp Direct Booking: Add Roshni's number with country code (digits only,
 *    e.g., "9198XXXXXXXX") in `contact.whatsappNumber` to enable instant WhatsApp!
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
  signatureMoments: string[];
  image: string;
  imageAlt: string;
  captionNote: string;
}

export interface ShowcaseItem {
  id: string;
  type: "reel" | "still";
  aspect: "vertical" | "portrait" | "landscape";
  title: string;
  subtitle: string;
  eventTag: string;
  accentHex: string;
  posterSrc: string;
  /** Optional MP4 path in `public/videos/...` — when set, plays real video muted on hover/scroll & unmutes on tap */
  videoSrc?: string;
  duration?: string;
  instagramUrl: string;
}

export interface ClientNote {
  id: string;
  quote: string;
  author: string;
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
    | "Corporate / Conference";
  category: CelebrationCategoryId;
  accentHex: string;
}

export const SITE_CONTENT = {
  brand: {
    name: "Emcee Roshni",
    fullName: "Roshni Karimpani",
    tagline: "Your Trusted Voice for Special Moments",
    eventsHostedCount: "65+",
    languagesCount: "2 Languages",
    tailoredScriptsStat: "100%",
    locationBase: "Kerala, India • Available Across India & Beyond",
  },

  contact: {
    email: "roshnikarimpani@gmail.com",
    instagramHandle: "@emcee.roshni",
    instagramUsername: "emcee.roshni",
    instagramUrl: "https://www.instagram.com/emcee.roshni/",
    instagramDmUrl: "https://ig.me/m/emcee.roshni",
    /**
     * Optional: Add Roshni's WhatsApp number with country code (digits only, no '+'),
     * e.g. "919876543210". When set, the primary WhatsApp button opens a pre-filled
     * chat directly. When empty, visitors can send via Email or copy & open @emcee.roshni DM!
     */
    whatsappNumber: "",
  },

  hero: {
    eyebrowPrefix: "PROFESSIONAL EMCEE",
    eyebrowSuffix: "CELEBRATIONS HOSTED",
    headline: "Your Trusted Voice for Special Moments.",
    poeticSubheadline: "Turning cherished gatherings into shared, unscripted joy.",
    description:
      "Charming, dynamic, and effortlessly warm on stage—weaving heartfelt Malayalam and articulate English to make every wedding, sacred milestone, and formal gathering feel deeply personal.",
    primaryCta: "Book Roshni for Your Date",
    secondaryCta: "Watch Stage Moments",
    portraitSrc: "/images/hero-roshni.jpg",
    portraitAlt:
      "Emcee Roshni smiling warmly on a candlelit floral stage with microphone in hand",
    portraitCaption: "Live on stage • Reception & Milestone Hosting",
    voiceGreeting: {
      label: "Tap to hear Roshni’s stage cue",
      playingLabel: "Playing stage greeting cue…",
      /** Set e.g. "/audio/roshni-greeting.mp3" once Roshni shares a 10s voice note! */
      greetingAudioSrc: "",
      transcript:
        "“Good evening & namaskaram everyone — I’m Roshni. Tonight isn’t just an event on a calendar; it’s a room full of the people who matter most…”",
    },
  },

  story: {
    sectionLabel: "THE HEART • BEHIND THE MICROPHONE",
    en: {
      title: "My Emcee Story",
      subtitle: "From trembling college stages to 65+ unforgettable celebrations.",
      leadQuote:
        "“I realised early on that an emcee’s real gift isn’t commanding a spotlight—it’s helping an entire room feel at home together.”",
      paragraphs: [
        "My journey behind the microphone didn’t begin on grand floral stages. It started in quiet college auditoriums and youth fellowship halls—holding cue cards with slightly trembling hands, whispering a small prayer before stepping into the light, and wondering if my voice could carry the warmth I felt inside.",
        "What changed everything was the gentle encouragement of mentors, friends, and family who saw a spark before I fully trusted it myself. With faith anchoring my nerves and every small stage teaching me how to truly listen to a room, hesitation slowly turned into pure, unmistakable joy.",
        "Over 65 celebrations later—across joyful wedding receptions, sacred Holy Communions, milestone birthdays, and vibrant youth conferences—no two scripts in my folder have ever been the same. Whether welcoming grandparents in tender Malayalam or leading a lively couple game in crisp English, my promise remains simple: to honour your story as carefully as if it were my own family’s.",
      ],
      signature: "With warmth & gratitude, Roshni",
      stats: [
        {
          value: "65+",
          label: "Events Hosted",
          detail: "Intimate soirées to 800+ guest stages",
        },
        {
          value: "2 Languages",
          label: "English & Malayalam",
          detail: "Effortless bilingual warmth & flow",
        },
        {
          value: "100%",
          label: "Tailored Scripts",
          detail: "Written fresh around your story",
        },
      ],
    },
    ml: {
      title: "എൻ്റെ Emcee കഥ",
      subtitle:
        "ചെറിയ കലാലയ വേദികളിൽ തുടങ്ങി, ഇന്ന് 65-ലധികം പ്രിയപ്പെട്ട ആഘോഷങ്ങളുടെ ശബ്ദമായി.",
      leadQuote:
        "“ഒരു നല്ല അവതാരകയുടെ സാന്നിധ്യം വേദിയിൽ തിളങ്ങുന്നതിലല്ല, മറിച്ച് അവിടെ ഒത്തുകൂടിയ ഓരോരുത്തരെയും ഒരേ കുടുംബമായി ചേർത്തുനിർത്തുന്നതിലാണ്.”",
      paragraphs: [
        "വലിയ പൂക്കൾ കൊണ്ടലങ്കരിച്ച വേദികളിലായിരുന്നില്ല എൻ്റെ തുടക്കം. കോളേജ് ഓഡിറ്റോറിയങ്ങളിലും യൂത്ത് മീറ്റിംഗുകളിലും ചെറിയൊരു നെഞ്ചിടിപ്പോടെ മൈക്ക് കയ്യിലെടുക്കുമ്പോൾ, ചെറിയൊരു പ്രാർത്ഥനയോടെയാണ് ഞാൻ ഓരോ വാക്കും തുടങ്ങിയിരുന്നത്.",
        "എന്നിലെ ശബ്ദത്തെ എന്നെക്കാൾ മുൻപേ തിരിച്ചറിഞ്ഞ അധ്യാപകരുടെയും സുഹൃത്തുക്കളുടെയും കുടുംബത്തിൻ്റെയും പ്രോത്സാഹനവും ദൈവകൃപയുമാണ് ആ ഭയത്തെ ആത്മവിശ്വാസമാക്കി മാറ്റിയത്. ഓരോ ചെറിയ വേദിയും എനിക്ക് പഠിപ്പിച്ചു തന്നത് സദസ്സിനോട് സംസാരിക്കാനല്ല, അവരുടെ സന്തോഷത്തിൽ ഒരാളായി മാറാനാണ്.",
        "ഇന്ന് 65-ലധികം വേദികൾ പിന്നിടുമ്പോൾ—വിവാഹ വേദികൾ മുതൽ വിശുദ്ധ കുർബാന സ്വീകരണങ്ങളും ജന്മദിനങ്ങളും വലിയ കോൺഫറൻസുകളും വരെ—ഓരോ പരിപാടിക്കും വേണ്ടി ഞാൻ പ്രത്യേകം സ്ക്രിപ്റ്റുകൾ തയ്യാറാക്കുന്നു. മലയാളത്തിൻ്റെ സ്നേഹവും ഇംഗ്ലീഷിൻ്റെ ഒഴുക്കും ചേർത്ത്, നിങ്ങളുടെ പ്രിയപ്പെട്ട നിമിഷങ്ങളെ എന്നും ഓർമ്മയിൽ തങ്ങിനിൽക്കുന്ന ഒരാഘോഷമാക്കാൻ എനിക്ക് സന്തോഷമേയുള്ളൂ.",
      ],
      signature: "ഹൃദയം നിറഞ്ഞ സ്നേഹത്തോടെ, റോഷ്നി",
      stats: [
        {
          value: "65+",
          label: "ആഘോഷ വേദികൾ",
          detail: "കുടുംബ സംഗമങ്ങൾ മുതൽ വലിയ സദസ്സുകൾ വരെ",
        },
        {
          value: "2 ഭാഷകൾ",
          label: "ഇംഗ്ലീഷ് & മലയാളം",
          detail: "ഹൃദ്യമായ ശൈലിയും തനിമയാർന്ന ഒഴുക്കും",
        },
        {
          value: "100%",
          label: "വ്യക്തിഗത സ്ക്രിപ്റ്റുകൾ",
          detail: "ഓരോ ആഘോഷത്തിനും പ്രത്യേകം തയ്യാറാക്കുന്നവ",
        },
      ],
    },
  },

  celebrations: [
    {
      id: "weddings",
      shortLabel: "Weddings & Engagements",
      title: "Weddings & Betrothal Receptions",
      malayalamSubtitle: "വിവാഹം • മനസ്സമ്മതം",
      metallicName: "Champagne Gold",
      accentHex: "#C59B5F",
      accentSoftRgba: "rgba(197, 155, 95, 0.12)",
      accentBorderRgba: "rgba(197, 155, 95, 0.38)",
      bookingChipLabel: "Wedding",
      description:
        "From the hush before the couple’s grand entry to the laughter of interactive stage games, Roshni balances timeless grace with infectious celebratory energy—keeping timelines effortless so both families can simply savour the evening.",
      signatureMoments: [
        "Warm bilingual family welcomes & grand couple entries",
        "Playful, unforced couple prompts (including her crowd-favourite ‘Serenade the Groom’ cue)",
        "Cake cutting, champagne toasts, bouquet toss & curated family photo flow",
        "Calm backstage coordination with photographers, musicians & planners",
      ],
      image: "/images/celebration-wedding.jpg",
      imageAlt:
        "Emcee Roshni hosting an interactive couple moment on a floral wedding reception stage",
      captionNote: "Champagne Gold Cue • Receptions, Ring Exchanges & Sangeet Soirées",
    },
    {
      id: "communion",
      shortLabel: "Baptisms & Communion",
      title: "Holy Communion & Baptisms",
      malayalamSubtitle: "ആദ്യകുർബാന • മാമോദീസ",
      metallicName: "Brushed Warm Silver",
      accentHex: "#8E9AAF",
      accentSoftRgba: "rgba(142, 154, 175, 0.14)",
      accentBorderRgba: "rgba(142, 154, 175, 0.42)",
      bookingChipLabel: "Baptism / Communion",
      description:
        "Sacred family milestones deserve a gentle, unhurried touch. Roshni brings poised reverence for faith traditions alongside warm, affectionate storytelling that connects grandparents, godparents, cousins, and little ones.",
      signatureMoments: [
        "Graceful prayerful openings & candle/cake blessing introductions",
        "Heartfelt tributes honouring parents, godparents & elders in Malayalam & English",
        "Lighthearted, child-friendly moments that help young celebrants shine without stage pressure",
        "Smooth luncheon & family portrait coordination with zero rush",
      ],
      image: "/images/celebration-communion.jpg",
      imageAlt:
        "Emcee Roshni welcoming a multi-generational family at a sunlit Holy Communion reception",
      captionNote: "Warm Silver Cue • First Holy Communions, Baptisms & Dedications",
    },
    {
      id: "milestones",
      shortLabel: "Milestones & Parties",
      title: "Birthdays, Anniversaries & Baby Showers",
      malayalamSubtitle: "ജന്മദിനം • വിവാഹവാർഷികം",
      metallicName: "Rose Gold & Terracotta",
      accentHex: "#C87D65",
      accentSoftRgba: "rgba(200, 125, 101, 0.13)",
      accentBorderRgba: "rgba(200, 125, 101, 0.40)",
      bookingChipLabel: "Birthday / Private",
      description:
        "Intimate celebrations thrive on personal stories and spontaneous laughter. Roshni turns private garden dinners and banquet halls into cosy, interactive rooms where everyone feels part of the inner circle.",
      signatureMoments: [
        "Custom trivia & memory-lane games tailored around the guest of honour",
        "25th & 50th wedding anniversary storytelling & family toast curation",
        "Joyful first-birthday & baby-shower interactive crowd prompts",
        "Warm, conversational energy—never loud or scripted-sounding",
      ],
      image: "/images/celebration-milestone.jpg",
      imageAlt:
        "Emcee Roshni hosting an outdoor golden-hour milestone anniversary celebration under string lights",
      captionNote: "Rose Gold Cue • Milestone Birthdays, Silver/Golden Jubilees & Showers",
    },
    {
      id: "corporate",
      shortLabel: "Conferences & Youth",
      title: "Corporate Launches & Youth Conferences",
      malayalamSubtitle: "കോൺഫറൻസുകൾ • യുവജന സംഗമങ്ങൾ",
      metallicName: "Antique Bronze",
      accentHex: "#8C6D46",
      accentSoftRgba: "rgba(140, 109, 70, 0.13)",
      accentBorderRgba: "rgba(140, 109, 70, 0.40)",
      bookingChipLabel: "Corporate / Conference",
      description:
        "Born out of campus and youth convention stages, Roshni commands formal auditoriums with crisp diction, sharp timing, and dynamic presence—bridging keynote gravitas with genuine audience vitality.",
      signatureMoments: [
        "Articulate keynote speaker introductions, awards & ceremonial protocols",
        "High-spirit icebreakers & crowd engagement for youth conventions & college fests",
        "Brand launches, inaugurations & moderated fireside conversations",
        "Composed real-time adaptability when live schedules shift",
      ],
      image: "/images/celebration-corporate.jpg",
      imageAlt:
        "Emcee Roshni speaking articulately on a modern conference and launch auditorium stage",
      captionNote: "Antique Bronze Cue • Summits, Brand Launches & Youth Gatherings",
    },
  ] satisfies CelebrationCategory[],

  showcase: {
    eyebrow: "STAGE SHOWCASE • MOMENTS IN MOTION",
    title: "Glimpses From the Stage",
    subtitle:
      "Live microphone energy, handwritten run-of-show folios, and the rooms that came alive together.",
    items: [
      {
        id: "reel-serenade",
        type: "reel",
        aspect: "vertical",
        title: "“Serenade the Groom” — Live Couple Cue",
        subtitle: "Unscripted laughter when the mic turns to the bride & groom",
        eventTag: "Engagement Reel • 0:28",
        accentHex: "#C59B5F",
        posterSrc: "/images/reel-serenade-game.jpg",
        duration: "0:28",
        instagramUrl: "https://www.instagram.com/emcee.roshni/",
      },
      {
        id: "still-script",
        type: "still",
        aspect: "portrait",
        title: "Every Celebration Written From Scratch",
        subtitle: "Custom linen script folio, cue cards & family pronunciation notes",
        eventTag: "Behind the Scenes",
        accentHex: "#C59B5F",
        posterSrc: "/images/showcase-script-folder.jpg",
        instagramUrl: "https://www.instagram.com/emcee.roshni/",
      },
      {
        id: "reel-crowd",
        type: "reel",
        aspect: "vertical",
        title: "Keeping 600 Guests Smiling as One Room",
        subtitle: "Effortless Malayalam & English crowd interaction",
        eventTag: "Reception Reel • 0:34",
        accentHex: "#C87D65",
        posterSrc: "/images/reel-crowd-energy.jpg",
        duration: "0:34",
        instagramUrl: "https://www.instagram.com/emcee.roshni/",
      },
      {
        id: "still-grand-stage",
        type: "still",
        aspect: "landscape",
        title: "Before the Doors Open: Soundcheck & Calm",
        subtitle: "Arriving early to align lighting cues, audio levels & stage flow",
        eventTag: "Reception Pavilion",
        accentHex: "#8C6D46",
        posterSrc: "/images/showcase-grand-stage.jpg",
        instagramUrl: "https://www.instagram.com/emcee.roshni/",
      },
    ] satisfies ShowcaseItem[],
  },

  testimonials: {
    eyebrow: "CLIENT LOVE & STAGE NOTES",
    title: "Words After the Lights Dim",
    subtitle:
      "Notes from couples, parents, and event convenors who trusted Roshni with their milestone.",
    notes: [
      {
        id: "note-1",
        quote:
          "From our very first call, Roshni asked about the little stories between our families. On the reception night she kept 550 guests effortlessly engaged from the grand entry until dinner—funny without ever being over-the-top, and so warm that both sets of grandparents couldn’t stop praising her.",
        author: "Anoop & Merin",
        celebration: "Wedding Reception",
        location: "Kochi",
        category: "weddings",
        accentHex: "#C59B5F",
      },
      {
        id: "note-2",
        quote:
          "For our daughter’s First Holy Communion, we wanted someone graceful who respected the sacredness of the day while still making the family lunch joyful. Her seamless blend of Malayalam and English made every elder and child in the hall feel personally welcomed.",
        author: "Jijo & Rincy Mathew",
        celebration: "First Holy Communion",
        location: "Kottayam",
        category: "communion",
        accentHex: "#8E9AAF",
      },
      {
        id: "note-3",
        quote:
          "Even when rain delayed our garden cake-cutting by twenty minutes, nobody in the crowd felt a pause. Roshni stepped in with the sweetest impromptu family trivia around my parents’ 25th anniversary—she turned a logistical hiccup into everyone’s favourite memory of the evening.",
        author: "Sneha Kurian",
        celebration: "Silver Jubilee Anniversary",
        location: "Thrissur",
        category: "milestones",
        accentHex: "#C87D65",
      },
      {
        id: "note-4",
        quote:
          "Crisp diction, zero awkwardness, and remarkable command of a 700-seat auditorium. She transitioned from formal keynote introductions to high-energy youth icebreakers without missing a beat.",
        author: "Program Committee",
        celebration: "Annual Youth & Leadership Conference",
        location: "Ernakulam",
        category: "corporate",
        accentHex: "#8C6D46",
      },
    ] satisfies ClientNote[],
  },

  booking: {
    eyebrow: "SAVE THE DATE • DIRECT INQUIRY",
    title: "Shall We Hold Your Date?",
    subtitle:
      "Choose your celebration details below to compose a ready-to-send inquiry directly to Roshni’s inbox or Instagram DM—no long forms, no waiting.",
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
        id: "chip-corporate",
        label: "Corporate / Conference",
        category: "corporate",
        accentHex: "#8C6D46",
      },
    ] satisfies BookingChipOption[],
  },
} as const;
