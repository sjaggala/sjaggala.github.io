/* Privacy line at the end of every page, plus the cookie notice it opens.
   The notice opens by itself only where consent is required first. */
import { useState } from "react";
import { getConsent, needsConsent, setConsent, type Consent } from "../analytics";
import "./CookieNotice.css";

export default function CookieNotice() {
  const [open, setOpen] = useState(() => getConsent() === null && needsConsent());

  const choose = (consent: Consent) => {
    setConsent(consent);
    setOpen(false);
  };

  return (
    <>
      <footer className="ckline">
        <div className="container ckline__inner">
          <span>
            I use Microsoft Clarity to see how visitors use this site, through
            recordings and heatmaps.{" "}
            <a
              href="https://www.microsoft.com/privacy/privacystatement"
              target="_blank"
              rel="noopener noreferrer"
            >
              Microsoft Privacy Statement
            </a>
          </span>
          <button type="button" className="ckline__btn" onClick={() => setOpen(true)}>
            Cookie settings
          </button>
        </div>
      </footer>

      {open && (
        <section className="cknotice" aria-label="Cookie settings">
          <p className="cknotice__text">
            Can I use analytics cookies? Microsoft Clarity records how you move
            through this site (clicks, scrolling and pages viewed) so I can
            improve it. I don't use it for ads.
          </p>
          <div className="cknotice__actions">
            <button type="button" className="btn btn--ghost" onClick={() => choose("denied")}>
              No thanks
            </button>
            <button type="button" className="btn btn--ghost" onClick={() => choose("granted")}>
              Allow
            </button>
          </div>
        </section>
      )}
    </>
  );
}
