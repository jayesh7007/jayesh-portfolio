import React, { useState } from "react";
import { skillGroups } from "../data";
import { spotlightHandlers } from "../hooks";
import { Reveal, SectionHeading } from "../components/ui";

const groupIcons = {
  Frontend: "fas fa-display",
  "Backend & APIs": "fas fa-server",
  "Data & Analytics": "fas fa-chart-pie",
};

export default function Skills() {
  const groups = Object.keys(skillGroups);
  const [active, setActive] = useState(groups[0]);
  const skills = skillGroups[active];

  const onTabKey = (e) => {
    const i = groups.indexOf(active);
    let next = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (i + 1) % groups.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (i - 1 + groups.length) % groups.length;
    if (next === null) return;
    e.preventDefault();
    setActive(groups[next]);
    e.currentTarget.querySelectorAll('[role="tab"]')[next]?.focus();
  };

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          index="02"
          eyebrow="tech-stack"
          title="Skills &"
          accent="Technologies"
          subtitle="A living toolkit shaped by real product and analytics work."
        />

        <Reveal className="grid gap-6 lg:grid-cols-[260px_1fr]">
          <div
            role="tablist"
            aria-label="Skill categories"
            className="flex min-w-0 gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible"
            onKeyDown={onTabKey}
          >
            {groups.map((group, i) => {
              const selected = group === active;
              return (
                <button
                  key={group}
                  role="tab"
                  type="button"
                  id={`tab-${i}`}
                  aria-selected={selected}
                  aria-controls="skills-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(group)}
                  className={`group flex flex-none items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition ${
                    selected
                      ? "border-primary/40 bg-primary/10 text-white"
                      : "border-white/10 bg-white/[0.02] text-slate-400 hover:border-white/20 hover:text-white"
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                      selected ? "bg-primary text-ink-950" : "bg-white/5 text-slate-400"
                    }`}
                  >
                    <i className={groupIcons[group]} />
                  </span>
                  <span className="whitespace-nowrap">{group}</span>
                  <span className="ml-auto hidden font-mono text-xs text-slate-500 lg:inline">
                    {String(skillGroups[group].length).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
            <p className="mt-4 hidden font-mono text-xs leading-relaxed text-slate-500 lg:block">
              <span className="text-primary">tip:</span> use ← → arrow keys
              <br />to switch categories
            </p>
          </div>

          <div
            id="skills-panel"
            role="tabpanel"
            aria-labelledby={`tab-${groups.indexOf(active)}`}
            className="card min-w-0 p-5 sm:p-8"
          >
            <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-5">
              <div>
                <p className="font-mono text-xs text-slate-500">
                  skills<span className="text-primary">.filter</span>(s =&gt; s.group === <span className="text-accent">"{active}"</span>)
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-white">{active}</h3>
              </div>
              <span className="chip">{skills.length} tools</span>
            </div>

            <div key={active} className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {skills.map(([name, , icon, color], index) => (
                <div
                  key={name}
                  className="fade-up spotlight card card-glow group p-4"
                  style={{ animationDelay: `${index * 60}ms` }}
                  {...spotlightHandlers()}
                >
                  <div className="relative flex items-center gap-3">
                    <span
                      className="flex h-11 w-11 flex-none items-center justify-center rounded-xl border border-white/10 text-xl transition group-hover:scale-110"
                      style={{ background: `${color}1a`, color }}
                    >
                      <i className={icon} />
                    </span>
                    <p className="font-semibold text-white">{name}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-8 flex items-center gap-2 font-mono text-xs text-slate-500">
              <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
              always learning, always shipping
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
