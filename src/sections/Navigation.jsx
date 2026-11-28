import React, { useEffect, useState } from "react";
import { navItems, profile } from "../data";

export default function Navigation({ activeSection, onOpenPalette }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 ${
          scrolled || open ? "glass shadow-2xl shadow-black/40" : "border border-transparent"
        }`}
        aria-label="Main"
      >
        <a href="#home" className="group flex items-center gap-2 font-mono text-lg font-bold text-white">
          <span className="text-primary transition group-hover:-translate-x-0.5">&lt;</span>
          <span>JW</span>
          <span className="text-secondary transition group-hover:translate-x-0.5">/&gt;</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className={`nav-link ${activeSection === item ? "active" : ""}`}
              aria-current={activeSection === item ? "true" : undefined}
            >
              {item}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            className="hidden items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-slate-400 transition hover:border-primary/40 hover:text-white sm:flex"
            aria-label="Open command palette"
          >
            <i className="fas fa-magnifying-glass text-xs" />
            <span className="hidden lg:inline">Search</span>
            <span className="kbd">{isMac ? "⌘" : "Ctrl"} K</span>
          </button>
          <a
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-lg bg-gradient-to-r from-primary to-secondary px-4 py-1.5 text-sm font-semibold text-ink-950 transition hover:opacity-90 sm:inline-flex"
          >
            Résumé
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-300 md:hidden"
            aria-label="Toggle navigation"
            aria-expanded={open}
          >
            <i className={`fas ${open ? "fa-xmark" : "fa-bars"} text-xl`} />
          </button>
        </div>
      </nav>

      {open && (
        <div className="fade-up glass mx-auto mt-2 max-w-6xl rounded-2xl p-3 md:hidden">
          {navItems.map((item, i) => (
            <a
              key={item}
              href={`#${item}`}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 capitalize ${
                activeSection === item ? "bg-primary/10 text-white" : "text-slate-300"
              }`}
            >
              <span className="font-mono text-xs text-primary">0{i + 1}</span>
              {item}
            </a>
          ))}
          <div className="mt-2 grid grid-cols-2 gap-2 border-t border-white/10 pt-3">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onOpenPalette();
              }}
              className="btn-ghost py-2.5 text-sm"
            >
              <i className="fas fa-terminal" /> Commands
            </button>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-primary py-2.5 text-sm">
              <i className="fas fa-file-lines" /> Résumé
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
