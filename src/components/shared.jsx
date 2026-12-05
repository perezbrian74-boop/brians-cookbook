import React from "react";
import { Heart, Share, Check } from "lucide-react";

/** Public link for a recipe. The Claude page lives on a sandboxed origin, so always share the real site. */
export const SITE_URL = "https://www.brianappetite.com/";
export const recipeUrl = (slug) => SITE_URL + "#" + slug;

/** Recipe photo with a fill-colour skeleton behind it while it loads. */
export function Photo({ recipe, className = "", eager = false }) {
  const [loadedSrc, setLoadedSrc] = React.useState(null);
  const loaded = loadedSrc === recipe.photo;
  if (!recipe.photo) return <div className={"cb-photo " + className} aria-hidden="true" />;
  return (
    <div className={"cb-photo " + className + (loaded ? " is-loaded" : "")}>
      <img
        src={recipe.photo}
        alt=""
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        style={recipe.photoPosition ? { objectPosition: recipe.photoPosition } : undefined}
        onLoad={() => setLoadedSrc(recipe.photo)}
      />
    </div>
  );
}

/** Save/unsave toggle. State lives in aria-pressed, styling follows it. */
export function FavButton({ active, onClick, title, size = "md" }) {
  return (
    <button
      type="button"
      className={"cb-fav cb-fav--" + size}
      aria-pressed={active}
      aria-label={(active ? "Remove " : "Save ") + title + (active ? " from favourites" : " to favourites")}
      onClick={onClick}
    >
      <Heart aria-hidden="true" size={size === "lg" ? 20 : 18} strokeWidth={2} fill={active ? "currentColor" : "none"} />
    </button>
  );
}

function copyText(text) {
  if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(text).catch(() => legacyCopy(text));
  return legacyCopy(text);
}
function legacyCopy(text) {
  const ta = document.createElement("textarea");
  ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
  document.body.appendChild(ta); ta.select();
  const ok = document.execCommand("copy");
  ta.remove();
  return ok ? Promise.resolve() : Promise.reject(new Error("copy failed"));
}

/** Share a recipe: the system share sheet where there is one, otherwise copy the link. */
export function ShareButton({ recipe }) {
  const [status, setStatus] = React.useState(""); // "" | "copied" | "failed"
  React.useEffect(() => {
    if (!status) return;
    const t = setTimeout(() => setStatus(""), 2500);
    return () => clearTimeout(t);
  }, [status]);

  const url = recipeUrl(recipe.slug);
  async function onShare() {
    if (navigator.share) {
      try { await navigator.share({ title: recipe.title, url }); return; }
      catch (e) { if (e?.name === "AbortError") return; } // cancelled by the user; anything else falls back to copy
    }
    copyText(url).then(() => setStatus("copied"), () => setStatus("failed"));
  }

  const label = status === "copied" ? "Link copied" : status === "failed" ? "Couldn't copy the link" : "Share " + recipe.title;
  return (
    <>
      <button type="button" className={"cb-fav" + (status === "copied" ? " is-done" : "")}
        aria-label={label} title={status ? label : "Share"} onClick={onShare}>
        {status === "copied"
          ? <Check aria-hidden="true" size={18} strokeWidth={2} />
          : <Share aria-hidden="true" size={18} strokeWidth={2} />}
      </button>
      <span className="cb-sr" role="status">{status === "copied" ? "Link copied" : status === "failed" ? "Couldn't copy the link" : ""}</span>
    </>
  );
}
