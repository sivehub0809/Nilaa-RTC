export type LandingLocale = "en" | "km";

export const LANDING_COPY_EN = {
  nav: {
    product: "Product",
    solutions: "Solutions",
    about: "About",
    login: "Log In",
    signup: "Sign Up",
    goToMeetings: "Go to Meetings",
    langEn: "EN",
    langKm: "KH",
    langToggleLabel: "Switch language",
  },
  hero: {
    startInstant: "Start Instant Meeting",
    entering: "Entering...",
    codePlaceholder: "Enter code",
    join: "Join",
    headlineStart: "Meetings where you just talk,",
    headlineHighlight: "and nothing gets lost.",
    subtext:
      "Video calls for tutors and recruiters, with live captions, translation, and an AI report when the call ends.",
  },
  demo: {
    chipAudio: "Clear audio",
    chipNetwork: "Network: Excellent",
    placeholderLabel: "Real Nilaa RTC meeting room screenshot (or demo video)",
    placeholderAlt:
      "Nilaa RTC meeting room showing two participants, call controls, and Network Health indicator",
  },
  howItHelps: {
    title: "How Nilaa helps",
    card1: {
      title: "Clear, high-quality workspace",
      copy: "Crisp voice and video that adapts to your connection. When the signal drops, switch to Data Saver or Audio Only and keep talking.",
      panelHeader: "Network Health",
      statusExcellent: "Excellent",
      options: [
        {
          id: "auto" as const,
          title: "Auto (HD)",
          subtitle: "Adaptive quality for Wi-Fi & 4G",
        },
        {
          id: "saver" as const,
          title: "Data Saver",
          subtitle: "Low-bandwidth 180p video, clear voice",
        },
        {
          id: "audio-only" as const,
          title: "Audio Only",
          subtitle: "Pause cameras, keep voice & screen share",
        },
      ],
    },
    card2: {
      title: "Nilaa listens",
      copy: "Live captions in Khmer and English, side by side, so everyone can follow the conversation.",
      recordingLabel: "Recording",
      captionEn: "Let's walk through the quadratic formula step by step.",
      captionKm: "តោះពិនិត្យមើលរូបមន្តសមីការដឺក្រេទី២ មួយជំហានម្តងៗ។",
    },
    card3: {
      title: "Your report is ready",
      copy: "When the call ends, AI transcription turns it into key points, action items, and highlights. No notes to write.",
      placeholderLabel: "Real AI report UI screenshot",
      placeholderAlt:
        "Nilaa RTC AI meeting report interface showing key points, action items, and highlights",
    },
  },
  instantNotes: {
    title: "Instant meeting notes",
    subtitle: "Your meeting, written up the moment it ends.",
    docTitle: "Algebra lesson: quadratic equations",
    sections: {
      overview: "Overview",
      overviewBody:
        "45-minute tutoring session covering factoring, completing the square, and applying the quadratic formula.",
      keyPoints: "Key points",
      keyPointsItems: [
        "Reviewed standard form ax² + bx + c = 0 and discriminant b² - 4ac.",
        "Solved three practice equations together on shared screen.",
      ],
      actionItems: "Action items",
      actionItemsItems: [
        "Complete practice problems 1–5 before Friday's session.",
        "Review sign changes when substituting negative b values.",
      ],
      struggled: "Where the student struggled",
      struggledBody:
        "Sign errors inside the square root when b is negative, and forgetting both ± roots.",
      highlights: "Highlights",
      highlightsItems: [
        { time: "04:12", text: "Explained why the discriminant predicts 0, 1, or 2 roots." },
        { time: "11:40", text: "Walked through factoring x² - 5x + 6 = 0 step by step." },
      ],
    },
  },
  audience: {
    title: "Built for every kind of conversation.",
    tabs: [
      {
        id: "collaboration" as const,
        label: "Collaboration",
        heading: "Keep every conversation moving.",
        body: "",
        bullets: [
          "Clear calls, even on weak networks: quality adapts automatically, with an audio-only fallback.",
          "Everyone can follow along: live captions in Khmer and English.",
          "Share your screen: present and talk it through right from the browser.",
          "Nothing gets lost: a summary with action items when the call ends.",
        ],
        cta: "Start a meeting",
        note: "",
        placeholderLabel: "Collaboration meeting screenshot",
        placeholderAlt:
          "Nilaa RTC collaboration call with team members, screen sharing, and live captions",
      },
      {
        id: "recruiting" as const,
        label: "Recruiting",
        heading: "Interview better. Decide with confidence.",
        body: "Stay in the conversation while Nilaa captures every answer. After the call, you get a report with the candidate's strengths, concerns, and key answers, each linked to the exact moment in the transcript.",
        bullets: [
          "Interview report with strengths and concerns",
          "Key answers with timestamps",
          "Easy to share with your hiring team",
          "Transcripts in Khmer and English",
        ],
        cta: "Start an interview",
        note: "Reports are AI-generated. Always check the transcript before deciding.",
        placeholderLabel: "Recruiting interview & report screenshot",
        placeholderAlt:
          "Nilaa RTC recruiting interview with structured candidate report and timestamped answers",
      },
      {
        id: "tutoring" as const,
        label: "Tutoring",
        heading: "Teach more. Write less.",
        body: "Focus on your student while Nilaa tracks the lesson. Afterward, you see what was covered, where your student struggled, and what to review next.",
        bullets: [
          "Topics covered in the lesson",
          "Where the student struggled",
          "Review suggestions",
          "A transcript students can revisit in Khmer or English",
        ],
        cta: "Start a lesson",
        note: "",
        placeholderLabel: "Tutoring lesson & notes screenshot",
        placeholderAlt:
          "Nilaa RTC tutoring session with student video, shared screen, and lesson summary",
      },
    ],
  },
  smallFeatures: {
    prefix: "Also included:",
    items: [
      { id: "screen-sharing", label: "Screen sharing" },
      { id: "emoji-reactions", label: "Emoji reactions" },
      { id: "meeting-recording", label: "Meeting recording" },
    ],
    recordingNote:
      "Hosts can record the whole meeting. When it ends, everyone can download the video or transcript, or find them in their dashboard.",
  },
  finalCta: {
    headline: "Your next meeting, without the note-taking.",
    button: "Start Instant Meeting",
  },
  footer: {
    taglineLine1: "Just talk.",
    taglineLine2: "We'll remember.",
    columns: {
      product: {
        title: "Product",
        howItHelps: "How Nilaa helps",
        solutions: "Solutions",
        getForWindows: "Get for Windows",
      },
      company: {
        title: "Company",
        about: "About",
        contact: "Contact",
      },
      legal: {
        title: "Legal",
        privacy: "Privacy",
        terms: "Terms of Service",
        cookies: "Cookies",
      },
    },
    copyright: "© 2026 Nilaa RTC. All rights reserved.",
  },
};

export type LandingCopy = typeof LANDING_COPY_EN;

type DeepPartialString<T> = {
  [K in keyof T]?: T[K] extends string
    ? string
    : T[K] extends Array<infer U>
    ? Array<DeepPartialString<U>>
    : T[K] extends object
    ? DeepPartialString<T[K]>
    : T[K];
};

/**
 * Khmer translation dictionary.
 * Empty strings automatically fall back to English so the KH/EN toggle works cleanly.
 */
export const LANDING_COPY_KM: DeepPartialString<LandingCopy> = {
  nav: {
    product: "",
    solutions: "",
    about: "",
    login: "",
    signup: "",
    goToMeetings: "",
    langEn: "EN",
    langKm: "KH",
  },
  hero: {
    startInstant: "",
    entering: "",
    codePlaceholder: "",
    join: "",
    headlineStart: "",
    headlineHighlight: "",
    subtext: "",
  },
};

function mergeWithFallback<T>(enVal: T, kmVal: unknown): T {
  if (typeof enVal === "string") {
    return (typeof kmVal === "string" && kmVal.trim().length > 0 ? kmVal : enVal) as T;
  }
  if (Array.isArray(enVal)) {
    const kmArr = Array.isArray(kmVal) ? kmVal : [];
    return enVal.map((item, idx) => mergeWithFallback(item, kmArr[idx])) as unknown as T;
  }
  if (enVal && typeof enVal === "object") {
    const kmObj = (kmVal && typeof kmVal === "object" ? kmVal : {}) as Record<string, unknown>;
    const result: Record<string, unknown> = {};
    for (const key of Object.keys(enVal)) {
      result[key] = mergeWithFallback(
        (enVal as Record<string, unknown>)[key],
        kmObj[key]
      );
    }
    return result as T;
  }
  return enVal;
}

export function getLandingCopy(locale: LandingLocale): LandingCopy {
  if (locale === "en") return LANDING_COPY_EN;
  return mergeWithFallback(LANDING_COPY_EN, LANDING_COPY_KM);
}
