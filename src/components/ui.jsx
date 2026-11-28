import React from "react";
import { useReveal } from "../hooks";
import { socials } from "../data";

export function Reveal({ as: Tag = "div", delay = 0, className = "", children, ...rest }) {
  const ref = useReveal();
  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function SectionHeading({ index, eyebrow, title, accent, subtitle }) {
  return (
    <Reveal className="mb-12 max-w-3xl sm:mb-16">
      <p className="eyebrow mb-4">
        <span className="text-slate-500">{index}.</span>
        <span>{eyebrow}</span>
        <span className="h-px w-12 bg-gradient-to-r from-primary to-transparent" />
      </p>
      <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
        {title} <span className="gradient-text">{accent}</span>
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}

export function SocialLinks({ className = "" }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {socials.map(({ href, icon, label }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={label}
          title={label}
          className="group flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-lg text-slate-400 transition hover:-translate-y-1 hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
        >
          <i className={icon} />
        </a>
      ))}
    </div>
  );
}

export function WindowDots() {
  return (
    <span className="flex gap-1.5" aria-hidden="true">
      <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
      <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
      <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
    </span>
  );
}
