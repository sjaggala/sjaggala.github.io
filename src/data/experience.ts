/* Experience section content. Titles follow the résumé versions in
   Resume/Final Version (role-descriptive, not official HR titles, per Sravan):
   Mouri = "Lead Analytics Engineer", etc. Current role = UIC Graduate Hourly
   (Feb 2026 - Present). Cards show role, company, and dates only
   (bullets removed 2026-12-25, per Sravan).
   Voice = plain, confident, results-oriented. No em dashes. */
import { site } from "./site";

export type Role = {
  company: string;
  title: string;
  period: string;
  duration: string; // e.g. "2 yrs 8 mos" - shown next to the period like the reference
  location: string;
  logo?: string; // company logo (left column, like the reference); else wordmark fallback
  logoH?: number; // per-logo height override (px) when a mark reads optically off
  mono?: string; // legacy initials - unused now that we render logos/wordmarks
  via?: string; // staffing/partner arrangement, shown subtly
  client?: string; // client served while employed via a staffing partner
  current?: boolean;
};

export type Education = {
  school: string;
  degree: string;
  period: string;
  note?: string;
  logo?: string; // school logo; else a monogram fallback
  mono?: string; // monogram initials when no logo yet
};

export type Award = { title: string; org: string; year: string };

export const experience: {
  eyebrow: string;
  heading: string;
  subhead: string;
  roles: Role[];
  education: Education[];
  awards: Award[];
  community: { org: string; role: string; period: string; href: string; note: string; logo?: string };
} = {
  eyebrow: "Experience",
  heading: "Seven years behind enterprise analytics.",
  subhead:
    "Data and BI engineering across retail, manufacturing, finance, and supply chain. The short version is below" +
    (site.showResumes ? "; the full story is in the résumé." : "."),
  roles: [
    {
      company: "University of Illinois Chicago",
      title: "Graduate Hourly, Admissions & Recruitment",
      period: "Feb 2026 – Present",
      duration: "Part-time",
      location: "Chicago, IL",
      logo: "/schools/uic-lockup.png",
      logoH: 22, // wide single-line UIC lockup (circle + wordmark)
      current: true,
    },
    {
      company: "Mouri Tech",
      title: "Lead Analytics Engineer",
      period: "Apr 2023 – Dec 2025",
      duration: "2 yrs 8 mos",
      location: "Hyderabad, India",
      logo: "/companies/MT-Home-Logo-1-1.png",
    },
    {
      company: "Blue Yonder",
      title: "Analytics Engineer, Embedded Analytics",
      period: "Feb 2022 – Dec 2022",
      duration: "10 mos",
      location: "Hyderabad, India",
      logo: "/companies/blue-yonder-logo-blue.webp",
    },
    {
      company: "HCL Technologies",
      title: "Senior Analytics Engineer",
      period: "Dec 2020 – Jan 2022",
      duration: "1 yr 1 mo",
      location: "Haryana, India",
      logo: "/companies/hcltech-logo.svg",
      logoH: 15, // hcltech wordmark reads large - trim it down to match the row
    },
    {
      company: "LTI Mindtree",
      title: "Power BI Technical Advisor",
      client: "Microsoft",
      period: "Apr 2019 – Sep 2020",
      duration: "1 yr 5 mos",
      location: "Hyderabad, India",
      logo: "/companies/LTM-Logo.svg",
      logoH: 16, // LTI Mindtree wordmark reads large at the tier height - trim to match the row
    },
    {
      company: "Ness Technologies",
      title: "Analytics Engineer",
      period: "Feb 2016 – Jun 2017",
      duration: "1 yr 4 mos",
      location: "Bangalore, India",
      logo: "/clients/ness-technologies-dark.svg",
      logoH: 46, // compact round mark reads small - bump it up to match the row
    },
  ],
  education: [
    {
      school: "University of Illinois Chicago",
      degree: "M.S., Business Analytics",
      period: "Jan 2026 – Dec 2026",
      note: "STEM-designated · College of Business Administration",
      logo: "/schools/UIC.SVG",
    },
    {
      school: "GATES Institute of Technology",
      degree: "B.Tech, Computer Science & Engineering",
      period: "Graduated 2015",
      note: "Affiliated to JNTU Anantapur",
      logo: "/schools/jntua-emblem-logo.6563a949.png",
    },
  ],
  awards: [
    { title: "Employee of the Quarter", org: "Mouri Tech", year: "2025" },
    { title: "GEM & SPOT Awards", org: "Mouri Tech", year: "2024" },
    { title: "Top Innovator Award", org: "Blue Yonder", year: "2022" },
  ],
  community: {
    org: "Microsoft Fabric Community",
    role: "Solution Specialist",
    period: "2022 – 2024",
    href: "https://community.fabric.microsoft.com/users/_sfrost/276096",
    note: "Answered analytics, data-modeling, and reporting questions from users worldwide, with 43 accepted solutions.",
    logo: "/tech/fabric-expo-icon.svg",
  },
};
