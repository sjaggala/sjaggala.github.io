/* ============================================================
   AI-landing (/ai) content. Reuses the shared section components
   with AI-first copy. Linked only from the AI Engineer résumé;
   not indexed and not linked from the root site's nav.
   Reuses the same project cards as work.ts (no duplicate data).
   ============================================================ */
import type { HeroContent } from "../components/Hero";
import type { ExperienceHead } from "../components/Experience";
import { whatIDo } from "./services";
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
  // plainsight (links to its case study), capstone (Bosch EIA, links to its
  // case study here only; its card on / stays link-free)
  flagships: work.flagships.map((p) =>
    p.id === "plainsight"
      ? { ...p, href: "/ai/plainsight", locked: false, linkLabel: "Read the case study" }
      : p.id === "capstone"
      ? { ...p, href: "/ai/engineering-agent", noLink: false, linkLabel: "Read the case study" }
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
