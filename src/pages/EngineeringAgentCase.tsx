import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useReveal } from "../hooks/useReveal";
import "./PlainsightCase.css";

/* Built with UIC and Bosch: keep architecture, metrics, tooling, sample
   drawings, and collaborator names off this page. */

const LESSONS: { head: string; body: string }[] = [
  {
    head: "Check the measurement before the model",
    body: "A disappointing score can come from how the results are being scored. I learned to investigate the evaluation first, then decide what to fix.",
  },
  {
    head: "Keep the hard cases in",
    body: "Dropping a difficult test case makes a headline number look better and tells you less. I now check every accuracy claim against ground truth before repeating it.",
  },
  {
    head: "An honest \"not sure\" is useful",
    body: "In engineering data, a confident wrong value is worse than a flagged gap, because someone may act on it.",
  },
];

export default function EngineeringAgentCase() {
  useReveal();
  useEffect(() => {
    document.title = "Engineering Intelligence Agent · Case study · Sravan Jaggala";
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
        <Link to="/ai" className="pcase__back">
          ← Back to AI work
        </Link>

        <header className="pcase__head">
          <div className="pcase__kicker">
            <span className="pcase__status">Graduate capstone · Sponsored by Bosch</span>
          </div>
          <h1 className="pcase__title">Engineering Intelligence Agent</h1>
          <p className="pcase__tagline">
            An AI agent that turns engineering drawings and CAD files into
            structured data that software can use.
          </p>
        </header>

        <section className="pcase__section reveal">
          <h2 className="pcase__h2">The problem</h2>
          <p>
            An engineering drawing carries the facts a part depends on: its
            dimensions, its tolerances, its datums, and the title block that
            identifies it. A person trained to read drawings can pick those out.
            Software usually cannot, because the information sits inside CAD files,
            PDFs, and scanned images that were made for people to look at. Getting
            it into a usable form means having an expert read each drawing.
          </p>
        </section>

        <section className="pcase__section reveal">
          <h2 className="pcase__h2">What it does</h2>
          <p>
            The agent reads engineering drawings as vector PDFs, 3D models, 2D CAD
            files, and scanned images. It extracts the dimensions, geometric
            tolerances, datums, and title-block details, and returns them in one
            consistent, machine-readable format whatever the source file was.
          </p>
          <p>
            It also shows how far each value can be trusted. Every value carries a
            confidence score and a reference to where it came from, and when the
            agent is unsure it flags the value instead of inventing one.
          </p>
        </section>

        <section className="pcase__section reveal">
          <h2 className="pcase__h2">My role</h2>
          <p>
            I was the technical architect and evaluation lead on a five-person
            graduate team in the University of Illinois Chicago's MS in Business
            Analytics program. I owned the overall design, how the pieces fit
            together, and how we measured accuracy. I also reviewed the team's
            changes before they were merged.
          </p>
        </section>

        <section className="pcase__section reveal">
          <h2 className="pcase__h2">What I learned</h2>
          <ul className="pcase__list" role="list">
            {LESSONS.map((l) => (
              <li key={l.head} className="pcase__item">
                <h3 className="pcase__item-head">{l.head}</h3>
                <p className="pcase__item-body">{l.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="pcase__section reveal">
          <h2 className="pcase__h2">About this page</h2>
          <p>
            This project was built with UIC and Bosch, so I can't share detailed
            implementation, results, or sample drawings here. I'm happy to talk
            about my role and what I learned.
          </p>
        </section>

        <div className="pcase__foot reveal">
          <Link to="/ai" className="btn btn--ghost">
            ← Back to AI work
          </Link>
        </div>
      </div>
    </article>
  );
}
