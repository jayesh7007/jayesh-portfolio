import React, { Component, useCallback, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { navItems, profile } from "./data";
import { useExperienceYears } from "./hooks";
import { CursorGlow, NetworkCanvas, ScrollProgress, Toaster } from "./components/Ambient";
import CommandPalette from "./components/CommandPalette";
import Navigation from "./sections/Navigation";
import Hero from "./sections/Hero";
import TechMarquee from "./sections/TechMarquee";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

class AppErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Portfolio render failed:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="flex min-h-screen items-center justify-center px-6 text-center">
          <div>
            <p className="mb-2 font-mono text-sm text-primary">error: render_failed</p>
            <h1 className="mb-3 font-display text-2xl font-bold text-white">Something went wrong</h1>
            <p className="mb-6 text-slate-400">Please refresh the page to load the portfolio again.</p>
            <button type="button" onClick={() => window.location.reload()} className="btn-primary">
              Reload Portfolio
            </button>
          </div>
        </main>
      );
    }
    return this.props.children;
  }
}

function useActiveSection() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + window.innerHeight * 0.35;
      let current = navItems[0];
      for (const id of navItems) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) current = id;
      }
      // At the very bottom, highlight the last section.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = navItems[navItems.length - 1];
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return active;
}

function App() {
  const experienceYears = useExperienceYears(profile.careerStart);
  const activeSection = useActiveSection();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);

  const openPalette = useCallback(() => setPaletteOpen(true), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      } else if (e.key === "/" && !/input|textarea/i.test(document.activeElement?.tagName ?? "")) {
        e.preventDefault();
        setPaletteOpen(true);
      }
    };
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <a
        href="#about"
        className="sr-only z-[100] rounded-lg bg-primary px-4 py-2 font-semibold text-ink-950 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <NetworkCanvas />
      <CursorGlow />
      <ScrollProgress />
      <Navigation activeSection={activeSection} onOpenPalette={openPalette} />
      <main>
        <Hero experienceYears={experienceYears} />
        <TechMarquee />
        <About experienceYears={experienceYears} />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <CommandPalette open={paletteOpen} onClose={closePalette} />
      <Toaster />
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`glass fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-xl text-primary shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 ${
          showTop ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
      >
        <i className="fas fa-arrow-up" />
      </button>
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  </React.StrictMode>,
);
