import React, { useState } from "react";
import { journey } from "../data";
import { spotlightHandlers } from "../hooks";
import { Reveal, SectionHeading } from "../components/ui";

function tenure(start) {
  const from = new Date(start);
  const now = new Date();
  const months = Math.max(0, (now.getFullYear() - from.getFullYear()) * 12 + now.getMonth() - from.getMonth());
  if (months < 12) return `${months} mo`;
  const years = Math.floor(months / 12);
  const rest = months % 12;
  return `${years} yr${years > 1 ? "s" : ""}${rest ? ` ${rest} mo` : ""}`;
}

function Entry({ item, index, last }) {
  const [expanded, setExpanded] = useState(index === 0);
  const isCurrent = item.status === "Current";
  const visible = expanded ? item.bullets : item.bullets.slice(0, 1);

  return (
    <Reveal delay={index * 80} className="relative pl-10 sm:pl-14">
      {!last && (
        <span className="absolute bottom-[-1.5rem] left-[15px] top-10 w-px bg-gradient-to-b from-primary/60 via-secondary/30 to-transparent sm:left-[19px]" />
      )}
      <span
        className={`absolute left-0 top-5 flex h-8 w-8 items-center justify-center rounded-full border text-sm sm:h-10 sm:w-10 ${
          isCurrent
            ? "border-primary/50 bg-primary/15 text-primary shadow-[0_0_25px_rgb(34_211_238/0.45)]"
            : "border-white/15 bg-ink-900 text-slate-400"
        }`}
      >
        <i className={item.type === "edu" ? "fas fa-graduation-cap" : "fas fa-briefcase"} />
      </span>

      <article className="card card-glow spotlight p-5 sm:p-7" {...spotlightHandlers()}>
        <div className="relative">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="font-display text-xl font-bold text-white">{item.title}</h3>
              <p className="mt-1 text-sm font-medium text-primary">{item.company}</p>
            </div>
            <span
              className={`rounded-full px-3 py-1 font-mono text-xs ${
                isCurrent ? "bg-accent/15 text-accent" : "bg-white/5 text-slate-400"
              }`}
            >
              {isCurrent && <span className="mr-1.5 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-accent align-middle" />}
              {item.status}
            </span>
          </div>
          <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-slate-500">
            <span><i className="far fa-calendar mr-1.5" />{item.date}{item.tenureFrom && ` · ${tenure(item.tenureFrom)}`}</span>
            <span><i className="fas fa-location-dot mr-1.5" />{item.place}</span>
          </p>

          <ul className="mt-5 space-y-3">
            {visible.map((b) => (
              <li key={b} className="fade-up flex gap-3 text-sm leading-relaxed text-slate-400">
                <span className="mt-1 font-mono text-xs text-primary">▹</span>
                {b}
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            {item.tags.map((t) => (
              <span key={t} className="chip">{t}</span>
            ))}
            {item.bullets.length > 1 && (
              <button
                type="button"
                onClick={() => setExpanded(!expanded)}
                className="ml-auto font-mono text-xs text-slate-400 transition hover:text-primary"
                aria-expanded={expanded}
              >
                {expanded ? "show less" : `+${item.bullets.length - 1} more`}
                <i className={`fas fa-chevron-${expanded ? "up" : "down"} ml-1.5 text-[10px]`} />
              </button>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          index="03"
          eyebrow="career-log"
          title="Work"
          accent="Experience"
          subtitle="My professional journey — from analytics intern to shipping enterprise banking software."
        />
        <div className="mx-auto max-w-3xl space-y-6">
          {journey.map((item, i) => (
            <Entry key={item.title} item={item} index={i} last={i === journey.length - 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
