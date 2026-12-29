"use client";

import { useEffect, useRef, useState } from "react";

/** A typography-only brand intro, shown once per browser tab session. */
export default function SplashScreen() {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const startedInThisMount = useRef(false);

  useEffect(() => {
    let alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage.getItem("thalassa-splash-seen-v3") === "1";
    } catch {
      // Continue without session storage when browser privacy settings block it.
    }

    // A fresh route load in the same tab should not show the intro again.
    // startedInThisMount also makes the effect safe under React Strict Mode.
    if (alreadySeen && !startedInThisMount.current) return;

    try {
      window.sessionStorage.setItem("thalassa-splash-seen-v3", "1");
    } catch {
      // The splash still works for this page load if storage is unavailable.
    }

    startedInThisMount.current = true;
    setVisible(true);
    setLeaving(false);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const exitDelay = prefersReducedMotion ? 550 : 2600;
    const fadeDuration = prefersReducedMotion ? 0 : 850;
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const exitTimer = window.setTimeout(() => setLeaving(true), exitDelay);
    const removeTimer = window.setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = previousOverflow;
    }, exitDelay + fadeDuration);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`thalassa-splash${leaving ? " is-leaving" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="THALASSA Beauty Studio"
      lang="en"
      dir="ltr"
    >
      <div className="thalassa-splash__background" aria-hidden="true">
        <span className="thalassa-splash__glow thalassa-splash__glow--one" />
        <span className="thalassa-splash__glow thalassa-splash__glow--two" />
        <span className="thalassa-splash__shimmer" />
        <span className="thalassa-splash__grain" />
      </div>

      <div className="thalassa-splash__content">
        <span className="thalassa-splash__star" aria-hidden="true">✧</span>
        <p className="thalassa-splash__overline">BEAUTY STUDIO · EST. 2024</p>
        <h1 className="thalassa-splash__logo">THALASSA</h1>
        <span className="thalassa-splash__rule" aria-hidden="true" />
        <p className="thalassa-splash__tagline">
          For Your Beauty, We Choose the Finest Care
        </p>
      </div>

      <span className="thalassa-splash__footnote" aria-hidden="true">
        INSPIRED BY THE AEGEAN
      </span>
    </div>
  );
}
