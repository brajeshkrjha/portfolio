"use client";

import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Private browsing: the theme still changes for this visit.
    }
  }

  return (
    <button type="button" onClick={toggle} aria-label="Switch between dark and light theme" className="grid size-11 place-items-center rounded-md text-muted transition-colors hover:text-ink">
      <Sun aria-hidden="true" className="size-5 light:hidden" />
      <Moon aria-hidden="true" className="hidden size-5 light:block" />
    </button>
  );
}
