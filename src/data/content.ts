/**
 * ============================================================================
 * EMCEE ROSHNI — SINGLE SOURCE OF TRUTH (POST-SURPRISE HANDOFF FILE)
 * ============================================================================
 * Quick Handoff Edits:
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

export interface CueItem {
  code: string;
  title: string;
  detail: string;
}

export interface CelebrationCategory {
  id: CelebrationCategoryId;
  roman: string;
  shortLabel: string;
  title: string;
  malayalamSubtitle: string;
  metallicName: string;
  accentHex: string;
  accentSoftRgba: string;
  accentBorderRgba: string;
  bookingChipLabel: BookingChipOption["label"];
  description: string;
  cues: CueItem[];
  image: string;
  imageAlt: string;
  venueAtmosphere: string;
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
  celebration: string;
  location: string;
  guestCount: string;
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
    eventsHostedNumber: 65,
    eventsHostedSuffix: "+",
    languagesNumber: 2,
    tailoredNumber: 100,
    locationBase: "Based in Kerala • Hosting Across India",
  },

  contact: {
    email: "roshnikarimpani@gmail.com",
    instagramHandle: "@emcee.roshni",
    instagramUsername: "emcee.roshni",
    instagramUrl: "https://www.instagram.com/emcee.roshni/",
    instagramDmUrl: "https://ig.me/m/emcee.roshni",
    /**
     * Optional: Add Roshni's WhatsApp number with country code (digits only),
     * e.g. "919876543210". When set, the secondary booking CTA opens WhatsApp directly.
     */
    whatsappNumber: "",
  },

  hero: {
    eyebrowPrefix: "STAGE HOST & ANCHOR",
    eyebrowSuffix: "CELEBRATIONS HOSTED",
    headlineLines: ["Your Trusted Voice", "for Special Moments."],
    subheadline: "Calm backstage. Warm on the mic. Fluent in the room.",
    description:
      "From 600-guest wedding receptions to intimate family blessings and auditorium stages, Roshni hosts in natural English and Malayalam so every generation in the hall feels genuinely included.",
    primaryCta: "Hold Your Date",
    secondaryCta: "Watch Stage Moments",
    portraitSrc: "/images/hero-roshni.jpg",
    portraitAlt:
      "Emcee Roshni smiling on stage with a handheld microphone",
    portraitCaption: "Kerala • Live Stage & Reception Hosting",
    voiceGreeting: {
      label: "Hear Roshni’s opening cue",
      playingLabel: "Playing live cue preview…",
      greetingAudioSrc: "",
      transcript:
        "“Good evening, namaskaram everyone — I’m Roshni. Settle in, grab a seat near your favourite people, and let’s celebrate tonight properly.”",
    },
  },

  story: {
    sectionLabel: "01 / MY STORY",
    en: {
      title: "My Emcee Story",
      subtitle: "From nervous college mics to 65+ stages across Kerala.",
      leadQuote:
        "Hosting was never about having the loudest voice in the hall. It is about making five hundred strangers feel like they are sitting around the same living room.",
      chapters: [
        {
          marker: "The First Mic",
          heading: "Trembling cue cards on campus",
          body: "My first stages were college auditoriums and youth fellowship gatherings. I still remember standing behind the side curtain, checking my notes three times, saying a quiet prayer before walking out to the podium.",
        },
        {
          marker: "Finding Steady Ground",
          heading: "Encouragement that outlasted the nerves",
          body: "Mentors, friends, and family kept nudging me back toward the microphone long before I felt ready. Stage by stage, I stopped worrying about sounding ‘perfect’ and started paying attention to the faces in front of me—when to crack a light joke, when to pause, and when to step out of the way so a moment could breathe.",
        },
        {
          marker: "65+ Celebrations Later",
          heading: "Every script written on a blank page",
          body: "Today, whether it is a wedding reception in Kochi, a First Holy Communion lunch in Kottayam, or a packed youth conference, I write every run-of-show from scratch. Moving naturally between Malayalam and English means grandparents, college cousins, and formal dignitaries all feel spoken to—not spoken at.",
        },
      ],
      signature: "Roshni Karimpani",
      signatureRole: "Stage Host • English & Malayalam",
      stats: [
        {
          number: 65,
          suffix: "+",
          label: "Stages Hosted",
          detail: "Weddings, family milestones & conventions",
        },
        {
          number: 2,
          suffix: "",
          label: "Languages",
          detail: "Fluent English & conversational Malayalam",
        },
        {
          number: 100,
          suffix: "%",
          label: "Custom Run-of-Show",
          detail: "No recycled templates or stiff filler",
        },
      ],
    },
    ml: {
      title: "എൻ്റെ Emcee കഥ",
      subtitle: "കോളേജ് വേദികളിലെ ചെറിയ തുടക്കം മുതൽ 65-ലധികം ആഘോഷങ്ങൾ വരെ.",
      leadQuote:
        "വേദിയിൽ ഏറ്റവും ഉച്ചത്തിൽ സംസാരിക്കുന്നതല്ല ഒരു അവതാരകയുടെ മികവ്; അവിടെ എത്തിയ നൂറുകണക്കിന് ആളുകളെ ഒരേ വീട്ടിലെ അംഗങ്ങളെപ്പോലെ ചേർത്തുനിർത്തുന്നതാണ്.",
      chapters: [
        {
          marker: "ആദ്യ മൈക്ക്",
          heading: "കലാലയ വേദികളിലെ തുടക്കം",
          body: "വലിയ അലങ്കാര വേദികളിലായിരുന്നില്ല എൻ്റെ തുടക്കം. കോളേജ് ഓഡിറ്റോറിയങ്ങളിലും യൂത്ത് മീറ്റിംഗുകളിലും ചെറിയൊരു നെഞ്ചിടിപ്പോടെ മൈക്ക് കയ്യിലെടുക്കുമ്പോൾ, മനസ്സിൽ ചെറിയൊരു പ്രാർത്ഥനയോടെയാണ് ഞാൻ വേദിയിലേക്ക് നടന്നിരുന്നത്.",
        },
        {
          marker: "ആത്മവിശ്വാസത്തിലേക്ക്",
          heading: "പ്രോത്സാഹനവും ദൈവകൃപയും",
          body: "എനിക്ക് എന്നെത്തന്നെ വിശ്വാസമാകുന്നതിന് മുൻപേ എന്നിലെ ശബ്ദത്തെ തിരിച്ചറിഞ്ഞത് അധ്യാപകരും സുഹൃത്തുക്കളും കുടുംബവുമായിരുന്നു. തെറ്റാതെ വായിക്കുക എന്നതിനപ്പുറം, മുൻപിലിരിക്കുന്നവരുടെ സന്തോഷത്തിനൊപ്പം സഞ്ചരിക്കാനാണ് ഓരോ വേദിയും എന്നെ പഠിപ്പിച്ചത്.",
        },
        {
          marker: "65+ വേദികൾക്ക് ഇപ്പുറം",
          heading: "ഓരോ ആഘോഷത്തിനും സ്വന്തം തിരക്കഥ",
          body: "വിവാഹ സൽക്കാരങ്ങളും ആദ്യകുർബാന വേദികളും ജന്മദിനങ്ങളും വലിയ കോൺഫറൻസുകളുമെല്ലാം ചേർന്ന് 65-ലധികം വേദികൾ പിന്നിട്ടു. മലയാളത്തിൻ്റെ തനിമയും ഇംഗ്ലീഷിൻ്റെ ഒഴുക്കും ചേർത്ത്, മുതിർന്നവർക്കും കുട്ടികൾക്കും ഒരുപോലെ ആസ്വദിക്കാവുന്ന രീതിയിൽ ഓരോ പരിപാടിയും ഞാൻ പുതുതായി എഴുതിയൊരുക്കുന്നു.",
        },
      ],
      signature: "റോഷ്നി കരിമ്പാനി",
      signatureRole: "അവതാരക • ഇംഗ്ലീഷ് & മലയാളം",
      stats: [
        {
          number: 65,
          suffix: "+",
          label: "ആഘോഷ വേദികൾ",
          detail: "വിവാഹങ്ങൾ, കുടുംബ സംഗമങ്ങൾ, കോൺഫറൻസുകൾ",
        },
        {
          number: 2,
          suffix: "",
          label: "ഭാഷകൾ",
          detail: "മലയാളത്തിലും ഇംഗ്ലീഷിലും തനിമയാർന്ന അവതരണം",
        },
        {
          number: 100,
          suffix: "%",
          label: "വ്യക്തിഗത സ്ക്രിപ്റ്റുകൾ",
          detail: "ഓരോ കുടുംബത്തിനും വേണ്ടി പ്രത്യേകം തയ്യാറാക്കുന്നവ",
        },
      ],
    },
  },

  celebrations: [
    {
      id: "weddings",
      roman: "I",
      shortLabel: "Weddings & Engagements",
      title: "Weddings & Betrothal Receptions",
      malayalamSubtitle: "വിവാഹം • മനസ്സമ്മതം",
      metallicName: "Champagne Gold",
      accentHex: "#C59B5F",
      accentSoftRgba: "rgba(197, 155, 95, 0.12)",
      accentBorderRgba: "rgba(197, 155, 95, 0.38)",
      bookingChipLabel: "Wedding",
      description:
        "Receptions move fast—couples barely get a breath between entries, cake cutting, and family portraits. Roshni keeps the evening unhurried and joyful while quietly syncing every cue with your photo and sound teams.",
      cues: [
        {
          code: "CUE 01",
          title: "Grand Entry & Family Welcome",
          detail: "Setting the room’s energy in warm English & Malayalam",
        },
        {
          code: "CUE 02",
          title: "Interactive Couple Moments",
          detail: "Lighthearted crowd favourites like ‘Serenade the Groom’—never awkward",
        },
        {
          code: "CUE 03",
          title: "Toasts, Cake & Portrait Flow",
          detail: "Keeping 500+ guest photo lines moving smoothly with a smile",
        },
      ],
      image: "/images/celebration-wedding.jpg",
      imageAlt:
        "Emcee Roshni laughing with bride and groom on a floral reception stage",
      venueAtmosphere: "Evening Receptions • Ring Exchanges • Sangeet",
    },
    {
      id: "communion",
      roman: "II",
      shortLabel: "Baptisms & Communion",
      title: "Holy Communion & Baptisms",
      malayalamSubtitle: "ആദ്യകുർബാന • മാമോദീസ",
      metallicName: "Brushed Warm Silver",
      accentHex: "#8E9AAF",
      accentSoftRgba: "rgba(142, 154, 175, 0.14)",
      accentBorderRgba: "rgba(142, 154, 175, 0.42)",
      bookingChipLabel: "Baptism / Communion",
      description:
        "Sacred family mornings call for grace without stiffness. Roshni honours church and family traditions while making sure grandparents, godparents, and shy young celebrants feel relaxed on stage.",
      cues: [
        {
          code: "CUE 01",
          title: "Graceful Opening & Blessing",
          detail: "Respectful introductions for prayers, candle lighting & cake cutting",
        },
        {
          code: "CUE 02",
          title: "Honouring Elders & Godparents",
          detail: "Thoughtful bilingual tributes for parents and extended family",
        },
        {
          code: "CUE 03",
          title: "Unhurried Family Luncheon",
          detail: "Gentle stage pacing that lets relatives catch up comfortably",
        },
      ],
      image: "/images/celebration-communion.jpg",
      imageAlt:
        "Emcee Roshni welcoming a multi-generational Kerala family at a Holy Communion reception",
      venueAtmosphere: "First Holy Communions • Baptisms • Naming Luncheons",
    },
    {
      id: "milestones",
      roman: "III",
      shortLabel: "Milestones & Parties",
      title: "Birthdays, Anniversaries & Showers",
      malayalamSubtitle: "ജന്മദിനം • വിവാഹവാർഷികം",
      metallicName: "Rose Gold",
      accentHex: "#C87D65",
      accentSoftRgba: "rgba(200, 125, 101, 0.13)",
      accentBorderRgba: "rgba(200, 125, 101, 0.40)",
      bookingChipLabel: "Birthday / Private",
      description:
        "Private soirées shine when guests actually talk and laugh together. Roshni builds playful trivia and real family stories around the guest of honour—keeping the mic conversational, never club-loud.",
      cues: [
        {
          code: "CUE 01",
          title: "Story-Led Introductions",
          detail: "Personal anecdotes gathered from close family ahead of the party",
        },
        {
          code: "CUE 02",
          title: "Room-Wide Games & Trivia",
          detail: "Interactive rounds tailored for 1st birthdays, baby showers & 25th/50th jubilees",
        },
        {
          code: "CUE 03",
          title: "Open-Mic Family Toasts",
          detail: "Drawing out sweet, unscripted words from friends and siblings",
        },
      ],
      image: "/images/celebration-milestone.jpg",
      imageAlt:
        "Emcee Roshni hosting an outdoor golden-hour anniversary celebration",
      venueAtmosphere: "Silver & Golden Jubilees • 1st Birthdays • Baby Showers",
    },
    {
      id: "corporate",
      roman: "IV",
      shortLabel: "Conferences & Youth",
      title: "Corporate Launches & Youth Conventions",
      malayalamSubtitle: "കോൺഫറൻസുകൾ • യുവജന സംഗമങ്ങൾ",
      metallicName: "Antique Bronze",
      accentHex: "#8C6D46",
      accentSoftRgba: "rgba(140, 109, 70, 0.13)",
      accentBorderRgba: "rgba(140, 109, 70, 0.40)",
      bookingChipLabel: "Corporate / Conference",
      description:
        "Auditorium stages demand punctuality, clear diction, and quick thinking when schedules shift backstage. Roshni brings crisp formal command paired with lively audience rapport.",
      cues: [
        {
          code: "CUE 01",
          title: "Protocol & Keynote Introductions",
          detail: "Accurate titles, composed pacing & clean stage handoffs",
        },
        {
          code: "CUE 02",
          title: "High-Energy Crowd Reset",
          detail: "Sharp, intelligent icebreakers that wake up post-lunch auditoriums",
        },
        {
          code: "CUE 03",
          title: "Live Schedule Adaptability",
          detail: "Calmly bridging unexpected AV or speaker delays without dead air",
        },
      ],
      image: "/images/celebration-corporate.jpg",
      imageAlt:
        "Emcee Roshni speaking on a modern conference auditorium stage",
      venueAtmosphere: "Summits • Brand Launches • College & Youth Conventions",
    },
  ] satisfies CelebrationCategory[],

  showcase: {
    eyebrow: "03 / MOMENTS IN MOTION",
    title: "Live From the Stage",
    subtitle:
      "Vertical reels, cue-card folios, and the split-second reactions you cannot script.",
    items: [
      {
        id: "reel-serenade",
        type: "reel",
        aspect: "vertical",
        title: "“Serenade the Groom”",
        subtitle: "When the mic turns to the couple and the whole front row loses it",
        locationTag: "Kochi",
        eventTag: "Engagement Reel • 0:28",
        accentHex: "#C59B5F",
        posterSrc: "/images/reel-serenade-game.jpg",
        duration: "0:28",
        instagramUrl: "https://www.instagram.com/emcee.roshni/",
      },
      {
        id: "reel-crowd",
        type: "reel",
        aspect: "vertical",
        title: "600 Guests, One Room",
        subtitle: "Switching effortlessly between Malayalam and English mid-laugh",
        locationTag: "Thrissur",
        eventTag: "Reception Reel • 0:34",
        accentHex: "#C87D65",
        posterSrc: "/images/reel-crowd-energy.jpg",
        duration: "0:34",
        instagramUrl: "https://www.instagram.com/emcee.roshni/",
      },
      {
        id: "still-script",
        type: "still",
        aspect: "portrait",
        title: "The Linen Cue Folio",
        subtitle: "Phonetic family name checks, music cues & margin notes before doors open",
        locationTag: "Backstage",
        eventTag: "Stage Craft",
        accentHex: "#C59B5F",
        posterSrc: "/images/showcase-script-folder.jpg",
        instagramUrl: "https://www.instagram.com/emcee.roshni/",
      },
      {
        id: "still-grand-stage",
        type: "still",
        aspect: "landscape",
        title: "45 Minutes Before Guests Arrive",
        subtitle: "Early soundcheck, mic gain test, and lighting cue walkthrough",
        locationTag: "Kottayam",
        eventTag: "Soundcheck",
        accentHex: "#8C6D46",
        posterSrc: "/images/showcase-grand-stage.jpg",
        instagramUrl: "https://www.instagram.com/emcee.roshni/",
      },
    ] satisfies ShowcaseItem[],
  },

  testimonials: {
    eyebrow: "04 / CLIENT NOTES",
    title: "What Families Remember",
    notes: [
      {
        id: "note-1",
        quote:
          "On our first call, Roshni asked about the small inside jokes between our two families. At the reception she kept 550 guests attentive right until dinner—witty without ever trying too hard, and both sets of grandparents kept asking who she was.",
        author: "Anoop & Merin",
        celebration: "Wedding Reception",
        location: "Kochi",
        guestCount: "550 Guests",
        category: "weddings",
        accentHex: "#C59B5F",
      },
      {
        id: "note-2",
        quote:
          "We wanted someone gentle for our daughter’s First Holy Communion who respected the church tradition while keeping lunch warm and lively. Her switch between Malayalam and English felt completely natural.",
        author: "Jijo & Rincy Mathew",
        celebration: "First Holy Communion",
        location: "Kottayam",
        guestCount: "220 Guests",
        category: "communion",
        accentHex: "#8E9AAF",
      },
      {
        id: "note-3",
        quote:
          "Rain pushed our outdoor cake-cutting back by twenty minutes, and nobody in the crowd even noticed a delay. Roshni improvised a sweet family trivia round on the spot for my parents’ 25th anniversary.",
        author: "Sneha Kurian",
        celebration: "Silver Jubilee Dinner",
        location: "Thrissur",
        guestCount: "140 Guests",
        category: "milestones",
        accentHex: "#C87D65",
      },
      {
        id: "note-4",
        quote:
          "Clear diction, zero awkwardness, and real command of a 700-seat hall. She moved from formal dignitary introductions to youth crowd interaction without missing a beat.",
        author: "Organising Committee",
        celebration: "Annual Youth Conference",
        location: "Ernakulam",
        guestCount: "700 Delegates",
        category: "corporate",
        accentHex: "#8C6D46",
      },
    ] satisfies ClientNote[],
  },

  booking: {
    eyebrow: "05 / SAVE THE DATE",
    title: "Check Roshni’s Calendar",
    subtitle:
      "Pick your celebration below—your invitation card composes itself live, ready to send by email or Instagram DM in one tap.",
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
