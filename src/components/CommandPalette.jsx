import React, { useEffect, useMemo, useRef, useState } from "react";
import { navItems, profile, socials } from "../data";
import { copyText } from "../hooks";

const sectionIcons = {
  home: "fas fa-house",
  about: "fas fa-user",
  skills: "fas fa-microchip",
  experience: "fas fa-briefcase",
  projects: "fas fa-folder-open",
  contact: "fas fa-paper-plane",
};

const openUrl = (url) => window.open(url, "_blank", "noopener,noreferrer");

function buildCommands() {
  return [
    ...navItems.map((id) => ({
      group: "Navigate",
      label: `Go to ${id[0].toUpperCase()}${id.slice(1)}`,
      icon: sectionIcons[id],
      run: () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }),
    })),
    {
      group: "Actions",
      label: "Copy email address",
      icon: "fas fa-copy",
      run: () => copyText(profile.email, "Email"),
    },
    {
      group: "Actions",
      label: "Send an email",
      icon: "fas fa-envelope",
      run: () => (window.location.href = `mailto:${profile.email}`),
    },
    {
      group: "Actions",
      label: "Open résumé / CV",
      icon: "fas fa-file-lines",
      run: () => openUrl(profile.resume),
    },
    ...socials.map((s) => ({
      group: "Social",
      label: `Open ${s.label}`,
      icon: s.icon,
      run: () => openUrl(s.href),
    })),
  ];
}

export default function CommandPalette({ open, onClose }) {
  const commands = useMemo(buildCommands, []);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? commands.filter((c) => c.label.toLowerCase().includes(q)) : commands;
  }, [commands, query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActive(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  useEffect(() => setActive(0), [query]);

  useEffect(() => {
    listRef.current
      ?.querySelector(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active]);

  if (!open) return null;

  const run = (cmd) => {
    onClose();
    setTimeout(cmd.run, 50);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault();
      run(results[active]);
    } else if (e.key === "Escape") {
      onClose();
    }
  };

  let lastGroup = null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-start justify-center bg-ink-950/70 px-4 pt-[12vh] backdrop-blur-sm"
      onMouseDown={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="fade-up w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-ink-900 shadow-2xl shadow-black/60"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4">
          <i className="fas fa-magnifying-glass text-slate-500" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Type a command or search…"
            className="w-full bg-transparent py-4 text-white outline-none placeholder:text-slate-500"
            aria-label="Search commands"
          />
          <span className="kbd">ESC</span>
        </div>
        <ul ref={listRef} className="max-h-80 overflow-y-auto p-2" role="listbox">
          {results.length === 0 && (
            <li className="px-3 py-8 text-center text-sm text-slate-500">No results for “{query}”</li>
          )}
          {results.map((cmd, index) => {
            const header = cmd.group !== lastGroup;
            lastGroup = cmd.group;
            return (
              <React.Fragment key={cmd.label}>
                {header && (
                  <li className="px-3 pb-1 pt-3 font-mono text-[11px] uppercase tracking-widest text-slate-500">
                    {cmd.group}
                  </li>
                )}
                <li
                  data-index={index}
                  role="option"
                  aria-selected={index === active}
                  onMouseEnter={() => setActive(index)}
                  onClick={() => run(cmd)}
                  className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
                    index === active ? "bg-primary/10 text-white" : "text-slate-300"
                  }`}
                >
                  <i className={`${cmd.icon} w-5 text-center ${index === active ? "text-primary" : "text-slate-500"}`} />
                  {cmd.label}
                  {index === active && <i className="fas fa-arrow-turn-down ml-auto rotate-90 text-xs text-slate-500" />}
                </li>
              </React.Fragment>
            );
          })}
        </ul>
        <div className="flex items-center gap-4 border-t border-white/10 px-4 py-2.5 text-[11px] text-slate-500">
          <span><span className="kbd">↑</span> <span className="kbd">↓</span> navigate</span>
          <span><span className="kbd">↵</span> select</span>
          <span className="ml-auto font-mono">jayesh@portfolio</span>
        </div>
      </div>
    </div>
  );
}
