"use client";

import { useState } from "react";

const LINKS = [
  ["Services", "#services"],
  ["Gallery", "#gallery"],
  ["Materials", "#materials"],
  ["Estimator", "#estimator"],
  ["Quotation", "#quotation"],
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-charcoal/10 bg-cream/90 backdrop-blur print:hidden">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <a href="#home" className="font-serif text-2xl tracking-[0.2em]">
          AANGAN
        </a>
        <button
          type="button"
          className="rounded-full border border-charcoal/20 px-4 py-1.5 text-sm md:hidden"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav
          id="site-nav"
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col gap-1 border-b border-charcoal/10 bg-cream px-5 py-3 text-sm md:static md:flex md:flex-row md:items-center md:gap-7 md:border-0 md:bg-transparent md:p-0`}
        >
          {LINKS.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="py-1.5 transition-colors hover:text-terracotta"
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
