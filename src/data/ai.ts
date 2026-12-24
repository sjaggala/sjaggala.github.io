/* ============================================================
   AI-landing (/ai) content. Reuses the shared section components
   with AI-first copy. Linked only from the AI Engineer résumé;
   not indexed and not linked from the root site's nav.
   Reuses the same project cards as work.ts (no duplicate data).
   ============================================================ */
import type { HeroContent } from "../components/Hero";
import type { ExperienceHead } from "../components/Experience";
import { faq } from "./faq";
import { whatIDo } from "./services";
import { skills, type SkillItem } from "./skills";
import { work } from "./work";

/* Hero: leads with AI Engineer here (the whole page is AI-targeted and only
   reached from the AI résumé), with the 7 years of data engineering as the
   reason the AI is trustworthy, not the main subject. */
export const aiHero: HeroContent = {
  badge: "AI Engineer · production LLM systems, built on 7 years of data engineering",
  heroLine2: "I build AI systems you can trust in production.",
  positioning:
    "I build LLM applications and agents that hold up in production: generative BI that turns a raw spreadsheet into answers a business can actually trust, and a Bosch-sponsored agent that reads engineering drawings and CAD files into one machine-readable schema. What makes them reliable is the part most model projects skip, and the part I spent seven years doing well: dependable data pipelines, honest evaluation, grounding, and guardrails. I don't just prompt a model; I engineer the system around it so the output can be trusted.",
};

/* What I bring to an AI team: AI systems, evaluation/reliability, data foundation. */
export const aiWhatIDo: typeof whatIDo = {
  eyebrow: "What I do",
  heading: "What I bring to an AI team.",
  subhead:
    "An engineer who builds the model and the system that makes it trustworthy: retrieval, routing, evaluation, grounding, and the data pipeline underneath.",
  items: [
    {
      id: "ai",
      icon: "sparkles",
      title: "LLM applications & agents",
      body: "Tool-using agents, RAG and text-to-SQL over governed data, and multimodal extraction, taken all the way to production. I design routers that send governed questions to text-to-SQL and open-ended ones to sandboxed code, orchestrate with LangChain, and keep the LLM provider swappable behind a clean interface.",
    },
    {
      id: "eval",
      icon: "layers",
      title: "Evaluation & reliability",
      body: "The part most model projects skip. Evaluation harnesses scored against real ground truth, grounding and assumption-surfacing, read-only generated SQL, sandboxed code with no network or filesystem access, and confidence scores that flag uncertainty instead of inventing values. I measure accuracy honestly and verify every metric against live data.",
    },
    {
      id: "foundation",
      icon: "database",
      title: "The data foundation under it",
      body: "Seven years of production data engineering beneath the model: dbt pipelines, dimensional modeling, warehouse tuning on Fabric and Snowflake, and reconciliation checks. An agent is only as trustworthy as the data and the pipeline beneath it, and that is exactly where my experience lives.",
    },
  ],
};

/* Work: Plainsight + the Bosch agent as flagships, Arcus (agentic roadmap) as
   the supporting card. Power BI Gallery is dropped on the AI page. */
export const aiWork: typeof work = {
  eyebrow: "Work",
  heading: "AI systems I've built.",
  subhead:
    "A self-serve generative BI platform and a Bosch-sponsored multimodal extraction agent, with a shipped product and an agentic roadmap behind them.",
  // plainsight (links to its case study), capstone (Bosch EIA)
  flagships: work.flagships.map((p) =>
    p.id === "plainsight"
      ? { ...p, href: "/ai/plainsight", locked: false, linkLabel: "Read the case study" }
      : p
  ),
  more: work.more.filter((p) => p.id === "arcus"),
};

/* Experience: same role cards, reframed as the engineering foundation for AI. */
export const aiExperienceHead: ExperienceHead = {
  eyebrow: "Experience",
  heading: "Seven years building the systems AI depends on.",
  subhead:
    "Enterprise data platforms, governed pipelines, and BI across retail, manufacturing, finance, and supply chain: the engineering foundation under trustworthy AI. The full story is in the résumé.",
};

/* Skills: same tools as skills.ts, regrouped AI-first with data and BI as the
   foundation. Icons come from skills.ts by name, so there is one source. */
const skillByName = new Map(
  skills.groups.flatMap((g) => g.items).map((item) => [item.name, item])
);
const pick = (...names: string[]): SkillItem[] =>
  names.map((name) => {
    const item = skillByName.get(name);
    if (!item) throw new Error(`aiSkills: "${name}" is not in skills.ts`);
    return item;
  });

export const aiSkills: typeof skills = {
  eyebrow: "Toolkit",
  heading: "The tools I build AI with.",
  subhead:
    "LLM systems first, with the data engineering and BI that keep them honest underneath.",
  groups: [
    {
      id: "llm",
      title: "LLM systems",
      descriptor: "What I'm building now.",
      items: [
        ...pick("LangChain", "RAG & text-to-SQL"),
        { name: "Evaluation harnesses", glyph: "evaluation" },
        ...pick(
          "LLM apps & agents",
          "Prompt & context engineering",
          "Multimodal / VLMs"
        ),
      ],
    },
    {
      id: "ml-app",
      title: "ML & application stack",
      descriptor: "What I build the systems with.",
      items: pick(
        "Python",
        "PyTorch",
        "scikit-learn",
        "FastAPI",
        "DuckDB",
        "React",
        "TypeScript",
        "Streamlit",
        "R"
      ),
    },
    {
      id: "de",
      title: "Data engineering",
      descriptor: "The foundation: pipelines, modeling, and trust.",
      items: pick(
        "dbt",
        "Microsoft Fabric",
        "PySpark",
        "Azure Data Factory",
        "Power Query"
      ),
    },
    {
      id: "db",
      title: "Databases",
      descriptor: "Modeling and querying at scale.",
      items: pick(
        "SQL Server",
        "Oracle",
        "Snowflake",
        "BigQuery",
        "SAP HANA",
        "T-SQL"
      ),
    },
    {
      id: "bi",
      title: "BI & semantic modeling",
      descriptor: "The governed layer AI answers depend on.",
      items: pick(
        "Power BI",
        "DAX",
        "Tabular Editor",
        "DAX Studio",
        "Tableau",
        "Copilot & Q&A",
        "Paginated / SSRS"
      ),
    },
    {
      id: "cloud",
      title: "Cloud, platform & DevOps",
      descriptor: "Shipping, securing, and automating.",
      items: pick(
        "Azure",
        "Azure DevOps",
        "Docker",
        "Git",
        "CI/CD pipelines",
        "Power BI Service admin",
        "Data gateways",
        "PowerShell"
      ),
    },
  ],
};

/* FAQ: two AI-specific entries first, then the shared questions unchanged.
   Plainsight's trust layer is still in progress, hence "is designed to". */
export const aiFaq: typeof faq = {
  ...faq,
  items: [
    {
      id: "llm-evaluation",
      question: "How do you evaluate LLM output?",
      answer:
        "Against ground truth, not by how good an answer sounds. On the Bosch-sponsored capstone I led evaluation, scoring extracted values against public NIST drawings and sponsor-provided ground truth, and checking the scoring itself so a dropped hard case could not flatter the result. In Plainsight, every answer is designed to show its SQL or Python, state its assumptions, and run reconciliation checks, so a person can verify the number. When a question is ambiguous, it should ask instead of guessing.",
    },
    {
      id: "data-for-ai",
      question: "Why does data engineering matter for trustworthy AI?",
      answer:
        "Because a model is only as trustworthy as the data and pipeline underneath it. If a metric is defined two ways or a load silently drops rows, an LLM will give you a fluent wrong answer. I spent seven years on that layer: tested dbt models, governed semantic models, and reconciliation checks validated within 0.01% of source before a cutover. I build AI on the same discipline, with defined metrics, read-only queries, and checks that can fail loudly.",
    },
    ...faq.items,
  ],
};
