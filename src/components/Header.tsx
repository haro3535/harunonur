"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { Mark } from "./Mark";

const links = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || open
          ? "border-b border-line bg-bg/75 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <a
          href="#top"
          aria-label={`${site.name}, back to top`}
          className="group flex items-center gap-2.5 font-mono text-sm tracking-tight text-fg"
          onClick={() => setOpen(false)}
        >
          <Mark className="size-6 transition-transform duration-300 group-hover:-rotate-6" />
          <span>
            harun<span className="text-accent">.</span>onur
          </span>
        </a>

        <ul className="hidden items-center gap-1 sm:flex">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className={`relative rounded-full px-3 py-1.5 text-sm transition-colors duration-200 ${
                  active === l.id ? "text-fg" : "text-muted hover:text-fg"
                }`}
              >
                {active === l.id && (
                  <span className="absolute inset-0 -z-10 rounded-full bg-fg/[0.06]" aria-hidden />
                )}
                {l.label}
              </a>
            </li>
          ))}
          <li className="ml-2">
            <a
              href={site.resume}
              target="_blank"
              rel="noopener"
              className="rounded-full border border-line px-3.5 py-1.5 text-sm text-fg transition-colors duration-200 hover:border-fg/30"
            >
              Résumé
            </a>
          </li>
        </ul>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="-mr-2 grid size-10 place-items-center rounded-full text-fg sm:hidden"
        >
          <span className="relative block h-3 w-5">
            <span
              className={`absolute left-0 top-0 h-px w-5 bg-current transition-transform duration-300 ${
                open ? "translate-y-1.5 rotate-45" : ""
              }`}
            />
            <span
              className={`absolute bottom-0 left-0 h-px w-5 bg-current transition-transform duration-300 ${
                open ? "-translate-y-1.5 -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </nav>

      <div
        className={`grid overflow-hidden transition-[grid-template-rows] duration-300 sm:hidden ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <ul className="min-h-0 px-6">
          {[...links, { id: "", label: "Résumé" }].map((l) => (
            <li key={l.label} className="border-t border-line first:border-t-0">
              <a
                href={l.id ? `#${l.id}` : site.resume}
                target={l.id ? undefined : "_blank"}
                rel={l.id ? undefined : "noopener"}
                onClick={() => setOpen(false)}
                className="block py-3.5 text-base text-fg"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="h-3" />
        </ul>
      </div>
    </header>
  );
}
