import React from "react";
import profilePhoto from "../../Images/rehana.jpeg";
import { impact, profile } from "../data";
import { useCountUp, useInView, useTypewriter } from "../hooks";
import { SocialLinks, WindowDots } from "../components/ui";

function Counter({ value, suffix, decimals = 0, label, start }) {
  const n = useCountUp(value, start);
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3">
      <p className="font-display text-2xl font-bold text-white sm:text-3xl">
        {n.toFixed(decimals)}
        <span className="text-primary">{suffix}</span>
      </p>
      <p className="mt-0.5 text-xs leading-snug text-slate-400">{label}</p>
    </div>
  );
}

const orbitChips = [
  { icon: "fab fa-angular", color: "#ef4444", label: "Angular", pos: "-left-4 top-8 sm:-left-10" },
  { icon: "fas fa-chart-line", color: "#eab308", label: "Power BI", pos: "-right-2 top-1/4 sm:-right-10", delay: "1s" },
  { icon: "fab fa-python", color: "#60a5fa", label: "Python", pos: "-left-2 bottom-12 sm:-left-12", delay: "2s" },
  { icon: "fas fa-code", color: "#3b82f6", label: "TypeScript", pos: "-right-4 bottom-4 sm:-right-6", delay: "1.5s" },
];

export default function Hero({ experienceYears }) {
  const role = useTypewriter(profile.roles);
  const [statsRef, statsInView] = useInView(0.4);

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pb-16 pt-28 md:pt-32">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-40 top-20 h-[28rem] w-[28rem] rounded-full bg-primary/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[28rem] w-[28rem] rounded-full bg-secondary/15 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="fade-up min-w-0">
          <a
            href="#contact"
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 text-xs font-medium text-accent transition hover:bg-accent/20 sm:text-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Available for freelance &amp; full-time roles
            <i className="fas fa-arrow-right text-[10px]" />
          </a>

          <p className="mb-3 font-mono text-sm text-slate-500">
            <span className="text-accent">~/pune</span> <span className="text-primary">$</span> whoami
          </p>
          <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Hi, I'm <span className="gradient-text">Jayesh</span>
            <br className="hidden sm:block" /> Waghela.
          </h1>

          <p className="mt-5 h-8 font-mono text-lg text-slate-300 sm:text-2xl" aria-label={profile.roles.join(", ")}>
            <span className="text-secondary">&gt;</span> <span aria-hidden="true">{role}</span>
            <span className="ml-0.5 inline-block h-6 w-2.5 translate-y-1 animate-blink bg-primary" aria-hidden="true" />
          </p>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
            I build <span className="text-slate-200">secure, scalable banking applications</span> with Angular and turn
            raw data into <span className="text-slate-200">actionable insights</span> with Power BI, Python and SQL.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className="btn-primary">
              <i className="fas fa-rocket" /> View my work
            </a>
            <a href="#contact" className="btn-ghost">
              <i className="fas fa-paper-plane" /> Let's talk
            </a>
          </div>

          <div ref={statsRef} className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Counter value={experienceYears} decimals={1} suffix="+" label="Years experience" start={statsInView} />
            {impact.map((s) => (
              <Counter key={s.label} {...s} start={statsInView} />
            ))}
          </div>

          <SocialLinks className="mt-8" />
        </div>

        <div className="relative mx-auto w-full min-w-0 max-w-sm fade-up" style={{ animationDelay: "150ms" }}>
          <div className="relative mx-auto aspect-square w-64 sm:w-80">
            <div className="photo-ring absolute -inset-1 animate-spin-slow rounded-full opacity-80 blur-sm" />
            <div className="photo-ring absolute -inset-1 animate-spin-slow rounded-full" />
            <img
              src={profilePhoto}
              alt="Portrait of Jayesh Waghela"
              className="relative h-full w-full rounded-full border-4 border-ink-950 object-cover"
            />
            {orbitChips.map((c) => (
              <span
                key={c.label}
                className={`glass absolute ${c.pos} flex animate-floaty items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-white shadow-xl`}
                style={{ animationDelay: c.delay }}
              >
                <i className={c.icon} style={{ color: c.color }} />
                {c.label}
              </span>
            ))}
          </div>

          <div className="card mt-10 overflow-hidden font-mono text-[13px] shadow-2xl shadow-black/40">
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-2.5">
              <WindowDots />
              <span className="text-xs text-slate-500">jayesh.ts</span>
            </div>
            <pre className="overflow-x-auto px-4 py-4 leading-6 text-slate-300">
              <code>
                <span className="text-secondary">const</span> <span className="text-primary">jayesh</span> = {"{"}
                {"\n  "}role: <span className="text-accent">"Jr. Software Engineer"</span>,
                {"\n  "}company: <span className="text-accent">"GTS Finlabs"</span>,
                {"\n  "}stack: [<span className="text-accent">"Angular"</span>, <span className="text-accent">"Power BI"</span>],
                {"\n  "}openToWork: <span className="text-orange-300">true</span>,
                {"\n"}{"}"};
              </code>
            </pre>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-slate-500 transition hover:text-primary md:flex"
        aria-label="Scroll to About section"
      >
        <span className="flex h-9 w-5 justify-center rounded-full border border-current pt-1.5">
          <span className="h-2 w-0.5 animate-bounce rounded-full bg-current" />
        </span>
        scroll
      </a>
    </section>
  );
}
