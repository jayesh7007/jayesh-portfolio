import React from "react";
import { profile } from "../data";
import { copyText, spotlightHandlers, useClock } from "../hooks";
import { Reveal, SectionHeading } from "../components/ui";

function Tile({ className = "", delay = 0, children }) {
  return (
    <Reveal delay={delay} className={`card card-glow spotlight p-6 ${className}`} {...spotlightHandlers()}>
      <div className="relative">{children}</div>
    </Reveal>
  );
}

function Label({ icon, children }) {
  return (
    <p className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-slate-500">
      <i className={`${icon} text-primary`} /> {children}
    </p>
  );
}

export default function About({ experienceYears }) {
  const time = useClock(profile.timeZone);

  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          index="01"
          eyebrow="about-me"
          title="Code that ships,"
          accent="data that speaks."
          subtitle="Frontend engineer by day, data storyteller by instinct — building scalable products and turning data into decisions."
        />

        <div className="grid auto-rows-auto gap-4 md:grid-cols-6">
          <Tile className="md:col-span-4 md:row-span-2">
            <Label icon="fas fa-user-astronaut">whoami</Label>
            <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">Crafting digital experiences</h3>
            <p className="mt-4 leading-relaxed text-slate-400">
              I'm a frontend developer and data analyst with hands-on experience building Angular applications for
              enterprise banking. At <span className="font-semibold text-white">GTS Finlabs</span>, I work on Loan
              Origination and Account Origination systems, integrating APIs and delivering maintainable user journeys.
            </p>
            <p className="mt-4 leading-relaxed text-slate-400">
              I also create Power BI dashboards and freelance websites, combining clean code, responsive design, and
              data-driven thinking to solve real business problems.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-primary">
                <i className="fas fa-download" /> Download CV
              </a>
              <button type="button" onClick={() => copyText(profile.email, "Email")} className="btn-ghost">
                <i className="far fa-copy" /> Copy email
              </button>
            </div>
          </Tile>

          <Tile className="md:col-span-2" delay={80}>
            <Label icon="fas fa-circle-dot">currently</Label>
            <p className="flex items-center gap-2 font-semibold text-white">
              <span className="h-2 w-2 animate-pulse rounded-full bg-accent" /> Jr. Software Engineer
            </p>
            <p className="mt-1 text-sm text-slate-400">@ GTS Finlabs · LOS &amp; AOS banking platforms</p>
          </Tile>

          <Tile className="md:col-span-2" delay={160}>
            <Label icon="fas fa-location-dot">based in</Label>
            <p className="font-semibold text-white">Pune, India</p>
            <p className="mt-1 font-mono text-sm text-slate-400">
              <i className="far fa-clock mr-1.5 text-primary" />
              {time} IST
            </p>
          </Tile>

          <Tile className="md:col-span-2" delay={80}>
            <Label icon="fas fa-graduation-cap">education</Label>
            <p className="font-semibold text-white">B.Tech, Information Technology</p>
            <p className="mt-1 text-sm text-slate-400">VIIT Pune · 2021 – 2025</p>
            <p className="mt-3 font-display text-3xl font-bold gradient-text">
              8.76 <span className="text-sm font-medium text-slate-500">CGPA</span>
            </p>
          </Tile>

          <Tile className="md:col-span-2" delay={160}>
            <Label icon="fas fa-hourglass-half">experience</Label>
            <p className="font-display text-4xl font-bold text-white">
              {experienceYears.toFixed(1)}
              <span className="text-primary">+</span>
            </p>
            <p className="mt-1 text-sm text-slate-400">years building production software</p>
          </Tile>

          <Tile className="md:col-span-2" delay={240}>
            <Label icon="fas fa-bolt">focus areas</Label>
            <div className="flex flex-wrap gap-2">
              {["Enterprise UI", "Reactive Forms", "API Integration", "Dashboards", "EDA"].map((t) => (
                <span key={t} className="chip">{t}</span>
              ))}
            </div>
          </Tile>
        </div>
      </div>
    </section>
  );
}
