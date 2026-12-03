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
    "I'm an MBA student at IIM Visakhapatnam with over two years of enterprise data and database experience at Cognizant. I like breaking down messy problems, and I build small AI tools to test ideas for myself.",

  // Photo and resume — add later (see notes above)
  photoUrl: null as string | null,
  resumeUrl: "/Suraj-Kumar-Resume.pdf" as string | null,

  education: [
    {
      school: "Indian Institute of Management Visakhapatnam",
      degree: "MBA",
      period: "2025 – 2027",
      note: "",
    },
    {
      school: "Heritage Institute of Technology",
      degree: "B.Tech, Mechanical Engineering",
      period: "2018 – 2022",
      note: "CGPA 8.39 / 10",
    },
  ],

  // Work, internships, leadership roles. Leave empty until you add them.
  experience: [
    {
      role: "Sales & Digital Marketing Intern",
      organisation: "Woxen Digital",
      period: "Apr 2026 – May 2026",
      summary:
        "Managed lead generation and nurturing, bringing in over ₹15,000 from qualified leads. Ran a SWOT analysis and benchmarked 5 competitors, and engaged 250+ prospective learners through social media.",
    },
    {
      role: "Programmer Analyst",
      organisation: "Cognizant",
      period: "Feb 2023 – Jun 2025",
      summary:
        "Ran database operations for enterprise applications. Led a migration of 1000+ data components with zero data loss, automated workflows with Azure Data Factory (about 30 hours saved a month) and cut infrastructure costs by about 15%.",
    },
    {
      role: "Intern",
      organisation: "Cognizant",
      period: "Feb 2022 – Aug 2022",
      summary:
        "Optimised 100+ SQL queries (about 20% faster reporting) and built Python and SQL dashboards for KPI tracking.",
    },
  ] as {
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
