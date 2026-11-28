import React from "react";
import { allSkills } from "../data";

export default function TechMarquee() {
  const items = [...allSkills, ...allSkills];
  return (
    <div className="relative border-y border-white/5 bg-white/[0.015] py-5" aria-label="Technologies I use">
      <div className="marquee-mask overflow-hidden">
        <div className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
          {items.map(([name, , icon, color], i) => (
            <span
              key={`${name}-${i}`}
              className="flex items-center gap-2.5 whitespace-nowrap font-mono text-sm text-slate-400 transition hover:text-white"
              aria-hidden={i >= allSkills.length ? "true" : undefined}
            >
              <i className={`${icon} text-lg`} style={{ color }} />
              {name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
