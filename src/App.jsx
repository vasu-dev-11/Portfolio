import React, { useEffect, useState } from "react";
import { Layout } from "./components/layout/Layout";
import { Hero } from "./components/sections/Hero";
import { About } from "./components/sections/About";
import { Skills } from "./components/sections/Skills";
import { Projects } from "./components/sections/Projects";
import { Experience } from "./components/sections/Experience";
import { Contact } from "./components/sections/Contact";
import { CommandPalette } from "./components/layout/CommandPalette";
import { CustomCursor } from "./components/visuals/CustomCursor";

const SECTIONS = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" }
];

export function App() {
  const [activeSection, setActiveSection] = useState("hero");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem("portfolio-theme") || "midnight");

  const isDawnTheme = theme === "dawn";

  const navigateToSection = (id) => {
    const element = document.getElementById(id);
    if (!element) return;
    element.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const downloadResume = () => {
    window.open("/resume.pdf", "_blank", "noopener,noreferrer");
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === "midnight" ? "dawn" : "midnight"));
  };

  useEffect(() => {
    localStorage.setItem("portfolio-theme", theme);
    document.body.classList.toggle("theme-dawn", theme === "dawn");
  }, [theme]);

  useEffect(() => {
    let ticking = false;

    const updateActiveSection = () => {
      const headerOffset = 88;
      const viewportTop = headerOffset;
      const viewportBottom = window.innerHeight;
      let bestSection = SECTIONS[0].id;
      let maxVisibleHeight = -1;

      for (const section of SECTIONS) {
        const element = document.getElementById(section.id);
        if (!element) continue;

        const rect = element.getBoundingClientRect();
        const visibleTop = Math.max(rect.top, viewportTop);
        const visibleBottom = Math.min(rect.bottom, viewportBottom);
        const visibleHeight = Math.max(0, visibleBottom - visibleTop);

        if (visibleHeight > maxVisibleHeight) {
          maxVisibleHeight = visibleHeight;
          bestSection = section.id;
        }
      }

      setActiveSection((prev) => (prev === bestSection ? prev : bestSection));
      ticking = false;
    };

    const onScrollOrResize = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(updateActiveSection);
    };

    onScrollOrResize();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);

    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <CustomCursor />
      <Layout
        navProps={{
          sections: SECTIONS,
          activeSection,
          onNavigate: navigateToSection
        }}
      >
        <Hero onNavigate={navigateToSection} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </Layout>

      <CommandPalette
        open={paletteOpen}
        setOpen={setPaletteOpen}
        onNavigate={navigateToSection}
        onDownloadResume={downloadResume}
        onToggleTheme={toggleTheme}
        isDawnTheme={isDawnTheme}
      />
    </>
  );
}
