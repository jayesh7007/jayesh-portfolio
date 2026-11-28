import React, { useMemo, useState } from "react";
import { projects } from "../data";
import { prefersReducedMotion } from "../hooks";
import { Reveal, SectionHeading, WindowDots } from "../components/ui";

const filters = ["All", "Web", "Data"];

function ProjectCard({ project, index }) {
  const onMove = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty("--x", `${x}px`);
    el.style.setProperty("--y", `${y}px`);
    if (prefersReducedMotion() || !window.matchMedia("(pointer: fine)").matches) return;
    const rx = ((y / r.height) - 0.5) * -6;
    const ry = ((x / r.width) - 0.5) * 6;
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
  };
  const onLeave = (e) => {
    e.currentTarget.style.transform = "";
  };

  const Wrapper = project.link ? "a" : "div";
  const wrapperProps = project.link
    ? { href: project.link, target: "_blank", rel: "noreferrer", "aria-label": `${project.title} — ${project.linkLabel}` }
    : {};

  return (
    <div className="fade-up flex" style={{ animationDelay: `${index * 80}ms` }}>
    <article
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="card card-glow spotlight group flex w-full flex-col overflow-hidden transition-[transform,border-color,box-shadow] duration-200 ease-out"
    >
      <Wrapper {...wrapperProps} className="relative block">
        <div className="flex items-center gap-3 border-b border-white/10 bg-ink-950/60 px-4 py-2.5">
          <WindowDots />
          <span className="flex-1 truncate rounded-md bg-white/5 px-3 py-1 font-mono text-[11px] text-slate-500">
            <i className="fas fa-lock mr-1.5 text-[9px]" />
            {project.domain}
          </span>
        </div>
        <div className="relative h-52 overflow-hidden">
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.title} screenshot`}
              loading="lazy"
              className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
            />
          ) : (
            <div className={`grid-bg relative flex h-full items-center justify-center bg-gradient-to-br ${project.colors}`}>
              <i className={`${project.icon} text-6xl text-white/70 transition duration-500 group-hover:scale-110`} />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-transparent to-transparent" />
          <span className="absolute left-4 top-4 rounded-md bg-ink-950/70 px-2 py-1 font-mono text-[11px] text-primary backdrop-blur">
            {project.category === "Web" ? "</> web" : "▦ data"}
          </span>
          {project.badge && (
            <span className="absolute right-4 top-4 rounded-md bg-secondary/80 px-2 py-1 text-[11px] font-semibold text-white">
              {project.badge}
            </span>
          )}
        </div>
      </Wrapper>

      <div className="relative flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-bold text-white transition group-hover:text-primary">{project.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">{project.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span key={t} className="chip">{t}</span>
          ))}
        </div>
        <div className="mt-5 border-t border-white/10 pt-4">
          {project.link ? (
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-200 transition hover:text-primary"
            >
              <i className={project.linkIcon} />
              {project.linkLabel}
              <i className="fas fa-arrow-right text-xs transition group-hover:translate-x-1" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 text-sm text-slate-500">
              <i className="fas fa-shield-halved" /> Private enterprise project
            </span>
          )}
        </div>
      </div>
    </article>
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          index="04"
          eyebrow="showcase"
          title="Featured"
          accent="Projects"
          subtitle="A selection of recent client work, enterprise builds and data explorations."
        />

        <Reveal className="mb-8 flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects">
          {filters.map((f) => {
            const count = f === "All" ? projects.length : projects.filter((p) => p.category === f).length;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={`rounded-lg border px-4 py-2 font-mono text-sm transition ${
                  filter === f
                    ? "border-primary/50 bg-primary/10 text-white"
                    : "border-white/10 text-slate-400 hover:border-white/25 hover:text-white"
                }`}
              >
                {f.toLowerCase()} <span className="text-slate-500">({count})</span>
              </button>
            );
          })}
        </Reveal>

        <div key={filter} className="grid gap-6 md:grid-cols-2">
          {visible.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>

        <Reveal className="mt-12 text-center">
          <a href="https://github.com/jayesh7007" target="_blank" rel="noreferrer" className="btn-ghost">
            <i className="fab fa-github" /> More on GitHub
          </a>
        </Reveal>
      </div>
    </section>
  );
}
