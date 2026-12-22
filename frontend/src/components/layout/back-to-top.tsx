"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

/** Appears after one screen of scrolling. */
export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  function toTop() {
    // Smooth or instant follows the page's scroll-behavior, which respects reduced motion.
    window.scrollTo({ top: 0 });
    // The button is about to hide, so hand keyboard focus back to the page.
    document.getElementById("main")?.focus({ preventScroll: true });
  }

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label="Back to top"
      title="Back to top"
      className={`glass fixed bottom-5 right-5 z-30 grid size-12 place-items-center rounded-md border border-line text-ready shadow-panel transition duration-200 hover:border-ready md:bottom-8 md:right-8 ${visible ? "" : "invisible translate-y-3 opacity-0"}`}
    >
      <ArrowUp aria-hidden="true" className="size-5" />
    </button>
  );
}
