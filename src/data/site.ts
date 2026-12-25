/* ============================================================
   Site-wide content + config. Edit copy here, not in JSX.
   ============================================================ */

export const site = {
  name: "Sravan Jaggala",
  wordmark: "sjaggala.github.io",
  initials: "SJ",
  role: "Data & Analytics Engineer",
  badge: "Data & Analytics Engineer · 7 years in enterprise data & BI, now building AI",
  // Hero headline (two lines) + emoji
  heroLine1: "Hi, I'm Sravan",
  heroLine2: "I build AI you can trust with your data.",
  // One-liner shown under the headline in the hero
  positioning:
    "For seven years I built the enterprise data platforms behind other people's decisions: dbt models and star schemas, warehouses tuned to billions of rows, and reporting carried all the way to production across retail, manufacturing, finance, and supply chain. What I learned there is the thing most AI projects get wrong, that a model is only as trustworthy as the data and the pipeline underneath it. That is the problem I build on now. With Plainsight, a self-serve generative BI platform, I turn a raw spreadsheet into plain-English answers a business can actually trust, and with a Bosch-sponsored agent I pull structured engineering data out of CAD files and technical drawings that used to take an expert to read. The data engineering is not something I left behind to work on AI; it is exactly what makes the AI I build hold up.",
  availability: "Available from January 2027 · full-time & consulting",
  location: "Chicago, IL · CT (UTC-6)", // city + timezone (per Sravan 2026-09-25); no street address / phone
  email: "sravan.jaggala@outlook.com",
  links: {
    linkedin: "https://www.linkedin.com/in/sravan-jaggala/",
    github: "https://github.com/sjaggala",
  },
  // Résumé downloads are hidden while the résumés are being revised. To bring
  // them back: add current PDFs to /public under the href names below, then
  // set showResumes to true. The menu and the résumé mentions in the
  // Experience intros return together.
  showResumes: false as boolean,
  // Résumé PDFs live in /public. The nav button opens a dropdown so recruiters
  // pick the version that matches the role. AI Engineer is first (matches hero).
  resumeLabel: "Download résumé",
  resume: {
    href: "/Sravan-Jaggala-Resume-AI-Engineer.pdf",
    ready: true,
  },
  resumes: [
    {
      label: "AI Engineer",
      focus: "Applied ML, LLM agents, generative BI",
      href: "/Sravan-Jaggala-Resume-AI-Engineer.pdf",
      file: "Sravan Jaggala - AI Engineer.pdf",
    },
    {
      label: "BI & Analytics Engineer",
      focus: "Data engineering, dbt, Fabric, Snowflake",
      href: "/Sravan-Jaggala-Resume-BI-Analytics.pdf",
      file: "Sravan Jaggala - BI & Analytics Engineer.pdf",
    },
    {
      label: "Power BI Engineer",
      focus: "Power BI, DAX, SSAS, embedded analytics",
      href: "/Sravan-Jaggala-Resume-PowerBI.pdf",
      file: "Sravan Jaggala - Power BI Engineer.pdf",
    },
  ],
  headshot: "/headshot.png",
} as const;

/* Proof stats for the hero strip */
export const stats: { value: string; label: string }[] = [
  { value: "7+", label: "Years in BI & analytics" },
  { value: "6", label: "Enterprise clients served" },
  { value: "2.5h → 7m", label: "Refresh time, rebuilt" },
  { value: "80%", label: "Less manual deployment (CI/CD)" },
];

/* The three pillars of what Sravan does - frames the BI → AI story */
export const focusAreas: {
  title: string;
  blurb: string;
  points: string[];
}[] = [
  {
    title: "Enterprise BI & Governance",
    blurb:
      "Centralized semantic models, DAX, and governed reporting that scale across an organization.",
    points: [
      "Star-schema semantic models, RLS, incremental refresh",
      "Power Query / ETL, dataflows, reusable entities",
      "Migrations from Oracle BIEE, QlikView, SSRS & Excel",
    ],
  },
  {
    title: "Custom & Embedded Analytics",
    blurb:
      "Analytics that live inside products and pipelines, not just in a report tab.",
    points: [
      "Custom Power BI visuals in React & TypeScript",
      "Embedded reports via Azure app registrations & REST APIs",
      "CI/CD for Power BI with Azure DevOps & PowerShell",
    ],
  },
  {
    title: "Generative & Conversational BI",
    blurb:
      "Bringing natural-language and AI-driven interfaces to business data.",
    points: [
      "Conversational BI in production: Power BI Q&A and Copilot",
      "Prompt-driven visualization interfaces",
      "UIC MS in Business Analytics (STEM): ML, DBMS, optimization",
    ],
  },
];

/* Featured work teasers for the Home page (full detail on their own pages later) */
export const featured: {
  key: string;
  name: string;
  kind: string;
  blurb: string;
  tags: string[];
  status: "live" | "building" | "gallery";
  statusLabel: string;
  liveHref?: string;
}[] = [
  {
    key: "arcus",
    name: "Arcus Planner",
    kind: "Flagship product",
    blurb:
      "A full productivity suite (tasks & Kanban, Gantt planning, calendar, journaling, focus board, and real-time sharing), built end to end with cloud sync.",
    tags: ["React-style SPA", "Firebase Auth", "Firestore", "Realtime sync"],
    status: "live",
    statusLabel: "Live",
    liveHref: "https://arcus-planner.web.app",
  },
  {
    key: "bi-showcase",
    name: "Power BI Showcase",
    kind: "Dashboard gallery",
    blurb:
      "A gallery of enterprise dashboards rebuilt with synthetic data across retail, manufacturing, finance and more, each opening an embedded, interactive report.",
    tags: ["Power BI", "DAX", "Embedded", "Data modeling"],
    status: "gallery",
    statusLabel: "In progress",
  },
];
