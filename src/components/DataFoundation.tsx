import { useReveal } from "../hooks/useReveal";
import "./DataFoundation.css";

/* Compact proof band for the AI landing: keeps the 7 years of data engineering
   as the credibility behind the AI, stated in hard numbers, without turning the
   page back into a data-engineering site. */
const PROOF: { value: string; label: string }[] = [
  { value: "6B+ rows", label: "Inventory fact table tuned to stay fast under load" },
  { value: "2.5h → 7m", label: "Client dataset refresh rebuilt end to end" },
  { value: "0.01%", label: "Reconciliation tolerance validated against source" },
];

export default function DataFoundation() {
  useReveal();
  return (
    <section className="df section--tint">
      <div className="container df__inner reveal">
        <div className="df__copy">
          <span className="eyebrow">The foundation</span>
          <h2 className="df__title">Production AI needs production data.</h2>
          <p className="df__lead">
            The reason my models hold up is seven years of making enterprise data
            dependable. The same rigor goes into grounding, evaluation, and trust
            in the AI I build.
          </p>
        </div>
        <ul className="df__stats" role="list">
          {PROOF.map((s) => (
            <li key={s.value} className="df__stat">
              <span className="df__value">{s.value}</span>
              <span className="df__label">{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
