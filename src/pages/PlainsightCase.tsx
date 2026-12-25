import { useEffect } from "react";
import { Link } from "react-router-dom";
import { BrowserFrame } from "../components/BrowserFrame";
import { PlainsightMock } from "../components/Work";
import { useReveal } from "../hooks/useReveal";
import "./PlainsightCase.css";

const STACK = [
  "Python",
  "FastAPI",
  "React",
  "DuckDB",
  "LangChain",
  "Claude (LLM)",
  "text-to-SQL",
  "Pydantic",
];

const PIPELINE: { step: string; body: string }[] = [
  {
    step: "Ingestion & profiling",
    body: "Parse the CSV or Excel file, load it into DuckDB, and profile every column: type, ranges, sample values, and ambiguous-date detection.",
  },
  {
    step: "Semantic inference",
    body: "Match the profiled columns against an authored domain template built on star-schema thinking, master data becomes dimensions, transactions become facts. Matching is role- and type-gated, exact-first then whole-token, never fuzzy substring, so a short synonym cannot steal the wrong column. The engine detects grain and degrades gracefully: an order-level file still answers order-level questions and marks line-item metrics unavailable rather than failing.",
  },
  {
    step: "Review",
    body: "The user sees the inferred metric catalogue, per-column confidence, and any gaps, and can override a mapping or resolve an ambiguous date reading before a single question runs.",
  },
  {
    step: "Routing",
    body: "A lightweight LLM classifier sends each question down one of three paths, a defined metric (governed), open-ended exploration (code), or off-domain, each with a stated reason.",
  },
  {
    step: "Governed engine",
    body: "A defined-metric question becomes guarded SQL over the confirmed semantic layer, executed in DuckDB and returned with its formula and assumptions.",
  },
];

const TRUST: { head: string; body: string }[] = [
  {
    head: "Glass-box by default",
    body: "Every answer exposes the generated SQL or Python and the assumptions it carried. Failures are glass-box too: they return the attempted query and the error, because a product built on trust cannot hide its mistakes.",
  },
  {
    head: "Guarded, sandboxed execution",
    body: "Generated SQL is verified as a single read-only SELECT through the database's own parser, not string matching, then runs with external filesystem access off, so a statement that slips the guard still cannot touch the host. Generated Python for exploration runs in an ephemeral, network-isolated, non-root sandbox with a read-only mount of only that session's data.",
  },
  {
    head: "Honest numbers",
    body: "Gross versus net is settled by reconciling line amounts against quantity times price; returns, cancellations, and non-product rows such as postage, fees, and adjustments are detected and handled per metric, so revenue and order counts are never silently inflated. These were found and fixed against real public retail data, not assumed away.",
  },
  {
    head: "Ambiguity handled per axis",
    body: "A question with a dominant conventional reading is answered with that default, stated openly (\"top customers\" defaults to by revenue). The single clarifying question is spent only where two readings are genuinely coequal and the choice would move the headline number.",
  },
  {
    head: "Measured, not asserted",
    body: "Routing and answers are graded against a hand-labelled benchmark question set grounded in real data, so accuracy is a number I can point to, not a claim.",
  },
];

const DECISIONS: { head: string; body: string }[] = [
  {
    head: "Template-inferred semantics over pure LLM inference",
    body: "Schema-only inference reaches about 51% accuracy on real business questions; a proper semantic layer passes 90%. An authored, reusable template is the fast stand-in for that layer, so the product beats the failure mode it exists to solve.",
  },
  {
    head: "A dual engine with a router",
    body: "Pure code generation is flexible but produces unverifiable answers; pure text-to-SQL is trustworthy but cannot handle the exploratory long tail. Routing between a governed SQL engine and a sandboxed code engine gets both.",
  },
  {
    head: "Single-shot v1 before an agentic v2",
    body: "A shippable, debuggable baseline first, so the agentic version has a real number to beat rather than being built on faith.",
  },
  {
    head: "A self-hosted hardened sandbox, kept swappable",
    body: "Shipping a user's data to a third-party sandbox would contradict the trust thesis, so execution stays self-hosted behind a swappable interface that can move to a stronger boundary later without touching the engine.",
  },
];

const ROADMAP: { phase: string; body: string }[] = [
  {
    phase: "v1 (in progress)",
    body: "The exploratory engine, the trust layer (assumptions, sanity checks, confidence, clarifying prompt), and observability, completing the single-shot, glass-box MVP.",
  },
  {
    phase: "v2",
    body: "Agentic answering: plan, inspect its own result, self-correct, and handle multi-step questions.",
  },
  {
    phase: "v3",
    body: "Direct database connections (Postgres, then a cloud warehouse), turning the template-inferred layer into a persistent one.",
  },
  {
    phase: "Later",
    body: "Fusing unstructured document question answering (RAG) with the structured path, plus multi-user workspaces and scheduled reports.",
  },
];

type Props = { backTo: string; backLabel: string };

export default function PlainsightCase({ backTo, backLabel }: Props) {
  useReveal();
  useEffect(() => {
    document.title = "Plainsight · Case study · Sravan Jaggala";
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex, nofollow";
    document.head.appendChild(robots);
    window.scrollTo(0, 0);
    return () => {
      document.head.removeChild(robots);
      document.title = "Sravan Jaggala · Data & Analytics Engineer";
    };
  }, []);

  return (
    <article className="pcase">
      <div className="container pcase__inner">
        <Link to={backTo} className="pcase__back">
          ← {backLabel}
        </Link>

        <header className="pcase__head">
          <div className="pcase__kicker">
            <span className="pcase__status">In active development · v1 (MVP)</span>
          </div>
          <h1 className="pcase__title">Plainsight</h1>
          <p className="pcase__tagline">
            A self-serve generative BI platform that turns a raw spreadsheet into
            answers a business can trust.
          </p>
          <ul className="pcase__stack" role="list">
            {STACK.map((s) => (
              <li key={s} className="pcase__chip">
                {s}
              </li>
            ))}
          </ul>
        </header>

        <div className="pcase__visual reveal">
          <BrowserFrame domain="plainsight.app">
            <div className="pcase__shot">
              <PlainsightMock />
            </div>
          </BrowserFrame>
        </div>

        <section className="pcase__section reveal">
          <h2 className="pcase__h2">The problem</h2>
          <p>
            Conversational analytics only works once someone has already built a
            semantic model. Enterprise copilots are trustworthy because a data
            team pre-defined every metric, so they cannot help a user who just has
            a raw file. Consumer "chat with your spreadsheet" tools take the raw
            file but bring no semantics, no governance, and no reproducibility, so
            their answers cannot be trusted. The gap between them is where most
            real business data lives: a file on someone's laptop and a question
            that needs a correct answer.
          </p>
          <p>
            The hard number behind it: inferring meaning from a spreadsheet's
            schema alone reaches about 51% accuracy on real business questions;
            give the model a proper semantic layer and it passes 90%. The semantic
            layer is the whole game, and inferring it from a raw upload is the
            wedge Plainsight is built on.
          </p>
        </section>

        <section className="pcase__section reveal">
          <h2 className="pcase__h2">What it does</h2>
          <p>
            A non-technical user uploads a CSV or Excel file. Plainsight infers a
            lightweight semantic layer by matching the file against an authored
            domain template (retail, finance, supply chain), then shows what it
            understood and what is missing before answering anything. The user
            confirms or corrects the mapping, then asks questions in plain English.
            Every answer ships with the exact SQL or Python that produced it, the
            assumptions it made, and a confidence signal, so the number is
            verifiable, not taken on faith.
          </p>
        </section>

        <section className="pcase__section reveal">
          <h2 className="pcase__h2">How it works</h2>
          <p>
            A decoupled FastAPI backend and React frontend over JSON, with DuckDB
            as the in-process query engine and a thin LangChain layer for
            orchestration. The LLM sits behind a swappable interface, so the
            provider is never hardwired.
          </p>
          <ol className="pcase__pipeline" role="list">
            {PIPELINE.map((p) => (
              <li key={p.step} className="pcase__pipe">
                <span className="pcase__pipe-step">{p.step}</span>
                <span className="pcase__pipe-body">{p.body}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="pcase__section reveal">
          <h2 className="pcase__h2">Trust & evaluation</h2>
          <p className="pcase__lede">
            Trust is a built-in feature, not a disclaimer. This is the part most
            model projects skip, and the part I spent seven years learning to get
            right.
          </p>
          <ul className="pcase__list" role="list">
            {TRUST.map((t) => (
              <li key={t.head} className="pcase__item">
                <h3 className="pcase__item-head">{t.head}</h3>
                <p className="pcase__item-body">{t.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="pcase__section reveal">
          <h2 className="pcase__h2">Engineering practice</h2>
          <p>
            Built the way a real data product should be, and working solo is no
            excuse for skipping it. The architecture and every design decision were
            specified up front and logged with their rejected alternatives, so each
            one can be defended rather than just asserted. Work was split into
            independent lanes, each built on its own branch and reviewed against the
            spec and the decision log before it merged. That discipline pays for
            itself: a review pass caught a critical sandbox-escape in the SQL guard
            before it shipped, which is why generated SQL now clears a three-layer
            guard and runs in a hard filesystem sandbox. The correctness-critical
            engines were built and hardened directly, and the integrated codebase
            runs more than 400 passing tests.
          </p>
        </section>

        <section className="pcase__section reveal">
          <h2 className="pcase__h2">Key decisions & tradeoffs</h2>
          <ul className="pcase__list" role="list">
            {DECISIONS.map((d) => (
              <li key={d.head} className="pcase__item">
                <h3 className="pcase__item-head">{d.head}</h3>
                <p className="pcase__item-body">{d.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="pcase__section reveal">
          <h2 className="pcase__h2">What's next</h2>
          <ul className="pcase__roadmap" role="list">
            {ROADMAP.map((r) => (
              <li key={r.phase} className="pcase__road">
                <span className="pcase__road-phase">{r.phase}</span>
                <span className="pcase__road-body">{r.body}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="pcase__foot reveal">
          <Link to={backTo} className="btn btn--ghost">
            ← {backLabel}
          </Link>
        </div>
      </div>
    </article>
  );
}
