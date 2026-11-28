import React from "react";
import { navItems } from "../data";
import { SocialLinks } from "../components/ui";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink-950/80 pt-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-mono text-lg font-bold text-white">
              <span className="text-primary">&lt;</span>JW<span className="text-secondary">/&gt;</span>
            </p>
            <p className="mt-2 max-w-xs text-sm text-slate-400">Front End Developer &amp; Data Analyst based in Pune, India.</p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-3 gap-x-8 gap-y-2 text-sm">
            {navItems.map((item) => (
              <a key={item} href={`#${item}`} className="capitalize text-slate-400 transition hover:text-primary">
                {item}
              </a>
            ))}
          </nav>
          <SocialLinks />
        </div>

        <a href="#home" className="footer-name mt-12 block select-none text-center font-display font-bold" aria-label="Back to top">
          Jayesh Waghela
        </a>

        <div className="flex flex-col items-center justify-between gap-2 border-t border-white/10 py-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Jayesh Waghela. All rights reserved.</p>
          <p className="font-mono">
            built with <span className="text-primary">React</span> · <span className="text-secondary">Vite</span> ·{" "}
            <span className="text-accent">Tailwind</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
