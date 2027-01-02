export type VeraApp = {
  /** One simple word. It is shown under the icon. */
  name: string;
  /** Hand-drawn SVG in public/icons/. See .claude/skills/add-app-icon. */
  icon?: string;
  /** Fallback when there is no icon. */
  emoji: string;
  url: string;
  /** Background color of the icon. */
  color: string;
};

/** Each inner list is one screen, in order. Apps appear in the order listed. */
export const screens: VeraApp[][] = [
  [
    {
      name: "Spelling",
      icon: "/icons/spelling.svg",
      emoji: "🐝",
      url: "https://veras-spelling-bee.deltadelta.workers.dev/",
      color: "#f5b82e",
    },
    {
      name: "Counting",
      icon: "/icons/counting.svg",
      emoji: "🔢",
      url: "https://veras-counting-challenge.deltadelta.workers.dev/",
      color: "#3f9bf0",
    },
    {
      name: "Money",
      icon: "/icons/money.svg",
      emoji: "💰",
      url: "https://veras-money-game.deltadelta.workers.dev/",
      color: "#2fa86b",
    },
    {
      name: "Time",
      icon: "/icons/time.svg",
      emoji: "🕰️",
      url: "https://veras-clock-and-calendar-app.deltadelta.workers.dev/",
      color: "#e8875f",
    },
    {
      name: "Earth",
      icon: "/icons/earth.svg",
      emoji: "🌍",
      url: "https://veras-google-earth-tours.deltadelta.workers.dev/",
      color: "#14a3a8",
    },
  ],
  [
    {
      name: "LLBean",
      icon: "/icons/llb.svg",
      emoji: "🛍️",
      url: "https://www.llbean.ca/",
      color: "#2f6b4f",
    },
    {
      name: "Quince",
      icon: "/icons/q.svg",
      emoji: "🛍️",
      url: "https://www.quince.com/",
      color: "#c0568a",
    },
    {
      name: "Marks",
      icon: "/icons/marks.svg",
      emoji: "🛍️",
      url: "https://www.marks.com/en.html",
      color: "#d6322e",
    },
    {
      name: "Kuhl",
      icon: "/icons/kuhl.svg",
      emoji: "🛍️",
      url: "https://ca.kuhl.com/",
      color: "#7a5cc0",
    },
    {
      name: "Volcom",
      icon: "/icons/volcom.svg",
      emoji: "🛍️",
      url: "https://www.volcom.com/",
      color: "#e07b24",
    },
    {
      name: "Puppy",
      icon: "/icons/puppy.svg",
      emoji: "🐶",
      url: "https://www.localpetfinder.org/new-south-wales/dog-adoption-sydney#browse-dogs",
      color: "#3f9bf0",
    },
    {
      name: "Barc",
      icon: "/icons/barc.svg",
      emoji: "🐶",
      url: "https://www.thebarc.com.au/Adopt/Meet-our-animals-for-adoption",
      color: "#f5b82e",
    },
  ],
];
