/*
 * Every fact on the site lives in this file.
 *
 * The rule: nothing goes in here that isn't true. Each entry is traceable to
 * Matthew's CV, a public repo, or something he confirmed.
 */

export const person = {
  name: "Matthew O'Leary",
  email: "matthewpoleary@gmail.com",
  linkedin: "https://www.linkedin.com/in/matthew-o-leary-135436332",
  github: "https://github.com/matthewpoleary-dot",
  /** Drop the PDF into /public with this name and every CV button goes live. */
  cvFile: "Matthew-OLeary-CV.pdf",
};

export const hero = {
  headline: "Computer Science and Business student at Trinity College Dublin, focused on technology, data and business.",
  sub: "Computer Science (major) and Business (minor) at Trinity College Dublin. Two summers as a data analysis intern at Unio Wealth Management, and creator of StudyWith.",
  status: "Looking for a summer 2027 internship. Available May to September 2027.",
};

export const stats = [
  { value: "2", label: "Summers as a data analysis intern at Unio Wealth Management" },
  { value: "1,300+", label: "Organic Google search clicks on the driving school site I built" },
  { value: "88,000+", label: "Google search impressions on the driving school site" },
  { value: "90%", label: "Programming Project, my top result at Trinity" },
];

export type Project = {
  id: string;
  name: string;
  kind: string;
  oneLiner: string;
  detail: string;
  stack: string[];
  links: { label: string; href: string }[];
  images: { src: string; alt: string; w: number; h: number; phone?: boolean }[];
};

export const projects: Project[] = [
  {
    id: "clients",
    name: "The Driving School Dublin",
    kind: "Developer, Website and Booking System · 2026 – Present",
    oneLiner:
      "Built and maintain the live marketing site for a Dublin driving school, with 1,300+ organic Google search clicks and 88,000+ impressions.",
    detail:
      "Set up a contact form (Resend) and WhatsApp, phone and email links that route customer enquiries straight to the owner. Built a booking and payments system (Next.js, Supabase, Stripe) with automatic Google Calendar sync; complete and awaiting rollout.",
    stack: ["Next.js", "TypeScript", "Supabase", "Stripe", "Resend"],
    links: [
      { label: "Website", href: "https://thedrivingschooldublin.com" },
      { label: "Code", href: "https://github.com/matthewpoleary-dot/TheDrivingSchoolDublin" },
    ],
    images: [
      {
        src: "/work/driving-school.jpg",
        alt: "The Driving School Dublin homepage, with contact and pricing buttons.",
        w: 2560,
        h: 1600,
      },
    ],
  },
  {
    id: "studywith",
    name: "StudyWith",
    kind: "Creator, AI-Powered Tutoring Platform · 2025 – 2026",
    oneLiner:
      "An AI-powered Socratic tutoring platform for Leaving Cert students (Next.js, Supabase), with an LLM tutor, Sage, designed to guide students to answers rather than give them away.",
    detail:
      "Red-teamed Sage with prompt-injection and answer-extraction attempts, refining its guidelines across multiple versions.",
    stack: ["Next.js", "TypeScript", "Supabase"],
    links: [
      { label: "Website", href: "https://studywith.live" },
      { label: "Code", href: "https://github.com/matthewpoleary-dot/Studywith" },
    ],
    images: [
      {
        src: "/work/studywith.jpg",
        alt: "StudyWith's landing page, showing a tutor asking a biology student guiding questions.",
        w: 2560,
        h: 1600,
      },
    ],
  },
];

export const experience = [
  {
    when: "Summers 2025, 2026",
    role: "Data Analysis Intern",
    org: "Unio Wealth Management",
    did: [
      "Piloted Microsoft Teams AI features with financial advisers, setting up test calls and gathering feedback via Google Forms to assess strengths and weaknesses.",
      "Manually cleansed client address records mis-parsed in a Salesforce data migration, where SQL queries alone could not reliably fix them.",
      "Revised and mail-merged letters to ~6,000 pensioners explaining the switch to electronic payslips and where to get help.",
    ],
  },
];

export const otherWork = [
  {
    when: "Aug 2024 – Present",
    role: "Bartender",
    org: "The Dropping Well, Rody Boland's & The Swan Bar",
    did: [
      "Serve high volumes of customers under pressure in busy Dublin bars, handling cash accurately and resolving complaints calmly as part of small teams.",
    ],
  },
  {
    when: "Oct 2025 – Jan 2026",
    role: "Educator",
    org: "Lululemon (Christmas contract)",
    did: [
      "Welcomed and advised customers on the shop floor through the peak Christmas season, building rapport to help them find the right products.",
    ],
  },
];

export const education = [
  {
    when: "2024 – 2028 (expected)",
    title: "BA Computer Science (Major) and Business (Minor)",
    place: "Trinity College Dublin",
    lines: [
      "2.1 to date, on track for a First this year. Top results: Programming Project 90%, Information Management 80%, Programming II 73%.",
    ],
  },
  {
    when: "2018 – 2024",
    title: "Leaving Certificate, 589 points",
    place: "St Conleth's College",
    lines: [
      "H1s in French, Spanish and Biology, H2 in Maths. John Kelly Award for Spanish.",
      "School Vice-Captain (School Council) and Senior Cup Rugby Captain.",
    ],
  },
];

/** Shown high on the page, for technical recruiters. */
export const skills = [
  {
    group: "Languages",
    items: ["Java", "TypeScript", "SQL", "ARM Assembly", "Haskell", "Prolog", "C (basic)", "Python"],
  },
  {
    group: "Computer science",
    items: ["Data structures and algorithms", "Relational database design"],
  },
  {
    group: "Web and cloud",
    items: ["React", "Next.js", "Node.js", "Tailwind CSS", "Postgres", "Supabase", "Vercel"],
  },
  {
    group: "APIs and tools",
    items: ["Git", "Stripe", "Anthropic API", "Gemini and Groq APIs", "Claude Code", "Codex", "Excel"],
  },
];

export const toolbox = [
  { k: "Business", v: "Excel, PowerPoint, Salesforce, data cleansing and validation, user feedback analysis" },
  { k: "Languages", v: "English (native); French and Spanish (intermediate)" },
  {
    k: "Outside work",
    v: "Ran the 2025 Dublin Marathon, raising €1,500+ for the Irish Cancer Society. Gym, padel, chess and travel.",
  },
];
