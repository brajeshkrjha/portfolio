"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { navigation, site } from "@/content/site";
import { ThemeToggle } from "./theme-toggle";

export function Header() {
  const pathname = usePathname();
  /** Project pages count as part of Work. */
  const current = (href: string) => (pathname === href ? "page" : pathname.startsWith(`${href}/`) ? "true" : undefined);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="glass sticky top-0 z-40 border-b border-line">
      <div className="shell flex h-16 items-center justify-between gap-4">
        <Link href="/" aria-label={`${site.name}, home`} className="flex min-h-11 items-center gap-2.5 font-semibold tracking-tight">
          <svg viewBox="0 0 22 17" aria-hidden="true" className="h-5">
            <path className="fill-raw" d="M0 1h4v4H0zM1 11h5v5H1z" />
            <path className="fill-flow" d="M9 6h4v4H9z" />
            <path className="fill-ready" d="M17 0h5v5h-5zM17 6h5v5h-5zM17 12h5v5h-5z" />
          </svg>
          Brajesh
        </Link>
        <div className="flex items-center gap-1">
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} aria-current={current(item.href)} className="block px-3 py-2.5 text-[0.95rem] text-muted underline-offset-8 transition-colors hover:text-ink aria-[current]:text-ink aria-[current]:underline aria-[current]:decoration-ready aria-[current]:decoration-2">{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
          <button ref={toggleRef} type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)} className="-mr-3 grid size-11 place-items-center lg:hidden">
            {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </div>
      </div>
      <nav id="mobile-menu" aria-label="Main" hidden={!open} className="border-t border-line bg-bg lg:hidden">
        <ul className="shell py-3">
          {navigation.map((item) => (
            <li key={item.href}>
              <Link href={item.href} aria-current={current(item.href)} onClick={() => setOpen(false)} className="block py-3 text-lg aria-[current]:font-semibold aria-[current]:text-ready">{item.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <div aria-hidden="true" className="progress absolute inset-x-0 -bottom-px h-0.5" />
    </header>
  );
}
