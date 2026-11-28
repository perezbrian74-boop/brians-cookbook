import React from "react";
import whisky from "../assets/brian-whisky.svg?raw";

/**
 * Footer sign-off at the end of the recipe list. Brian raises a glass: when it scrolls
 * into view the drawing sketches in, then the glass swirls and a small "cheers" pops on a
 * loop. All motion is CSS and stops under prefers-reduced-motion.
 */
export default function SignOff() {
  const art = React.useRef(null);
  const [on, setOn] = React.useState(false);

  React.useEffect(() => {
    const el = art.current;
    if (!el || !("IntersectionObserver" in window)) { setOn(true); return; }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { setOn(true); io.disconnect(); }
    }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <footer className="cb-signoff" aria-labelledby="signoff-title">
      <div className="cb-wrap cb-signoff__inner">
        <div ref={art} className={"cb-signoff__art" + (on ? " is-on" : "")}>
          <span className="cb-signoff__disc" />
          <span className="cb-signoff__fig" dangerouslySetInnerHTML={{ __html: whisky }} />
        </div>
        <div className="cb-signoff__copy">
          <h2 id="signoff-title" className="cb-signoff__title">Salud.</h2>
          <p className="cb-signoff__lead">
            Thanks for cooking along. Pour something good, and come back hungry.
          </p>
        </div>
      </div>
    </footer>
  );
}
