import React from "react";
import { ChevronDown } from "lucide-react";
import paella from "../assets/brian-paella.svg?raw";

/** Scroll to the recipe list, smoothly unless the viewer prefers less motion. */
export function scrollToRecipes() {
  const el = document.getElementById("recipes");
  if (!el) return;
  const still = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" });
}

/** The welcome screen at the top of the browse page. Scrolling down leads into the recipes. */
export default function Landing({ count }) {
  // Start the sketch-in once the page has painted, so it plays on arrival.
  const [on, setOn] = React.useState(false);
  React.useEffect(() => {
    const id = requestAnimationFrame(() => setOn(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <section className="cb-landing" aria-labelledby="landing-title">
      <div className="cb-wrap cb-landing__inner">
        <div className="cb-landing__copy">
          <span className="cb-label">Brian's Cookbook</span>
          <h1 id="landing-title" className="cb-landing__title">Brian Appétit</h1>
          <p className="cb-landing__lead">
            Welcome to my kitchen. {count} recipes I cook again and again, from slow Sunday
            braises to a round of espresso martinis.
          </p>
          <div className="cb-landing__actions">
            <button type="button" className="cb-btn" onClick={scrollToRecipes}>
              Browse the recipes ›
            </button>
          </div>
        </div>
        <div className={"cb-landing__art" + (on ? " is-on" : "")}>
          <span className="cb-landing__disc" />
          <span className="cb-landing__fig" dangerouslySetInnerHTML={{ __html: paella }} />
        </div>
      </div>
      <p className="cb-landing__cue" aria-hidden="true">
        <span>Scroll for recipes</span>
        <ChevronDown size={18} strokeWidth={2} />
      </p>
    </section>
  );
}
