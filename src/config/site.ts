/**
 * Personal details for the whole website — the ONE place to edit.
 *
 * To update the site later, change values here:
 *  - photoUrl:  put a photo in /public/images (e.g. "/images/suraj.jpg") and set it below.
 *  - resumeUrl: put a PDF in /public (e.g. "/Suraj-Kumar-Resume.pdf") and set it below.
 *               The "Download resume" buttons stay hidden until this is set.
 *  - experience: add entries and an "Experience" section appears on the About page.
 */

export const profile = {
  name: "Suraj Kumar",
  email: "surajkr.iimv@gmail.com",
  linkedin: "https://linkedin.com/in/surajkr0501",
  github: "https://github.com/suraj-iimv",
  location: "Visakhapatnam, India",

  // One-line introduction (home page hero)
  headline: "MBA student exploring consulting, strategy and AI.",
  summary:
    "I'm an MBA student at IIM Visakhapatnam. I like breaking down messy problems, and I build small AI tools to test ideas for myself.",

  // Photo and resume — add later (see notes above)
  photoUrl: null as string | null,
  resumeUrl: null as string | null,

  education: [
    {
      school: "Indian Institute of Management Visakhapatnam",
      degree: "MBA",
      period: "2025 – 2027",
      note: "",
    },
    // Add earlier education here, for example:
    // { school: "College name", degree: "B.Tech / B.Com ...", period: "2021 – 2025", note: "" },
  ],

  // Work, internships, leadership roles. Leave empty until you add them.
  experience: [] as {
    role: string;
    organisation: string;
    period: string;
    summary: string;
  }[],

  // Short areas of interest shown on Home and About
  focusAreas: [
    {
      title: "Structured problem solving",
      description:
        "Breaking a vague business question into clear parts, then working through it step by step.",
    },
    {
      title: "AI for business problems",
      description:
        "Trying out AI tools on real questions, and learning where they help and where they don't.",
    },
    {
      title: "Clear communication",
      description:
        "Turning analysis into simple writing and visuals that people can act on.",
    },
  ],
};

export const socialLinks = [
  { href: profile.github, label: "GitHub", icon: "↗" },
  { href: profile.linkedin, label: "LinkedIn", icon: "↗" },
  { href: `mailto:${profile.email}`, label: profile.email, icon: "✉" },
];
