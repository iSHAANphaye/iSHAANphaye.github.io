"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { FileText, Menu, Sparkles, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const NAV_ITEMS = [
  { id: "hero", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export function StickyNav() {
  const [activeId, setActiveId] = useState("hero");
  const [mobileOpen, setMobileOpen] = useState(false);
  const manualTargetRef = useRef<{ id: string; until: number } | null>(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 34,
    restDelta: 0.001,
  });

  useEffect(() => {
    let rafId = 0;

    const updateActiveSection = () => {
      if (
        manualTargetRef.current &&
        Date.now() < manualTargetRef.current.until
      ) {
        return;
      }

      // If near the bottom of page, highlight Contact cleanly
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48
      ) {
        setActiveId("contact");
        return;
      }

      const probeY = window.scrollY + window.innerHeight * 0.34;
      let current = NAV_ITEMS[0].id;

      for (const { id } of NAV_ITEMS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probeY) {
          current = id;
        }
      }

      setActiveId(current);
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    setActiveId(id);
    manualTargetRef.current = { id, until: Date.now() + 750 };

    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  const openAiChat = () => {
    window.dispatchEvent(new CustomEvent("open-ai-chat"));
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--surface-canvas)]/85 backdrop-blur-md transition-colors duration-200">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, "hero")}
          className="font-display text-sm font-bold tracking-tight text-[var(--ink-primary)] flex items-center gap-2"
        >
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-blue-600" />
          <span>ISHAAN PHAYE</span>
        </a>

        {/* Fluid Desktop Section Bar with Spring-Gliding Pill */}
        <nav
          aria-label="Main Navigation"
          className="hidden md:flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)]/80 p-1 shadow-2xs"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={cn(
                  "relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-150 select-none",
                  isActive
                    ? "text-white dark:text-gray-950"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-nav-pill"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 34,
                      mass: 0.75,
                    }}
                    className="absolute inset-0 rounded-full bg-gray-900 dark:bg-gray-100 shadow-xs"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {/* Ask AI Pill Trigger */}
          <button
            type="button"
            onClick={openAiChat}
            className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1.5 text-xs font-semibold text-blue-700 dark:text-blue-400 transition-colors hover:bg-blue-500/20 cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
            <span>Ask AI</span>
          </button>

          <button
            type="button"
            onClick={() => {
              window.dispatchEvent(new CustomEvent("open-resume-viewer"));
              setMobileOpen(false);
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-3.5 py-1.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-blue-700 cursor-pointer"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Resume</span>
          </button>

          {/* Dark Mode Toggle beside Resume button */}
          <ThemeToggle />

          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] p-2 text-[var(--ink-primary)] hover:bg-[var(--surface-hover)] cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Scroll-linked top reading progress bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="h-[2px] w-full origin-left bg-gradient-to-r from-blue-500 via-blue-600 to-cyan-500"
      />

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, transform: "translateY(-8px)" }}
            animate={{ opacity: 1, transform: "translateY(0px)" }}
            exit={{ opacity: 0, transform: "translateY(-8px)" }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            className="md:hidden border-t border-[var(--border-subtle)] bg-[var(--surface-card)] px-4 py-3 space-y-1 shadow-lg"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={cn(
                  "block rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  activeId === item.id
                    ? "bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-950"
                    : "text-[var(--ink-secondary)] hover:bg-[var(--surface-hover)]"
                )}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={openAiChat}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-blue-600 dark:text-blue-400 hover:bg-blue-500/10 cursor-pointer"
            >
              <Sparkles className="h-4 w-4" />
              <span>Ask AI Assistant</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
