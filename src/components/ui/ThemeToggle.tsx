"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";

type ResolvedScheme = "light" | "dark";

const STORAGE_KEY = "color-scheme";

function getSystemScheme(): ResolvedScheme {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function getEffectiveScheme(): ResolvedScheme {
  if (typeof document === "undefined") return "light";
  const meta = document.querySelector<HTMLMetaElement>(
    'meta[name="color-scheme"]'
  );
  if (meta?.content === "dark") return "dark";
  if (meta?.content === "light") return "light";
  return getSystemScheme();
}

function applyScheme(schemeValue: "light dark" | "light" | "dark") {
  const meta = document.querySelector<HTMLMetaElement>(
    'meta[name="color-scheme"]'
  );
  if (meta) {
    meta.content = schemeValue;
  }
  const effective: ResolvedScheme =
    schemeValue === "light dark" ? getSystemScheme() : schemeValue;
  document.documentElement.classList.toggle("dark", effective === "dark");
}

export function ThemeToggle() {
  const [scheme, setScheme] = useState<ResolvedScheme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setScheme(getEffectiveScheme());

    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    const syncFromEnv = () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        const value =
          stored === "light" || stored === "dark" ? stored : "light dark";
        applyScheme(value);
        setScheme(value === "light dark" ? (mql.matches ? "dark" : "light") : value);
      } catch {
        setScheme(mql.matches ? "dark" : "light");
      }
    };

    const handleStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) syncFromEnv();
    };

    mql.addEventListener("change", syncFromEnv);
    window.addEventListener("storage", handleStorage);
    return () => {
      mql.removeEventListener("change", syncFromEnv);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  const toggleTheme = () => {
    const current = getEffectiveScheme();
    const target: ResolvedScheme = current === "dark" ? "light" : "dark";
    const system = getSystemScheme();

    try {
      if (target === system) {
        localStorage.removeItem(STORAGE_KEY);
        applyScheme("light dark");
      } else {
        localStorage.setItem(STORAGE_KEY, target);
        applyScheme(target);
      }
    } catch {
      applyScheme(target);
    }
    setScheme(target);
  };

  const label =
    scheme === "dark" ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="relative inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--ink-secondary)] transition-colors duration-200 hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)] hover:text-[var(--ink-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 cursor-pointer"
    >
      {mounted ? (
        <AnimatePresence mode="wait" initial={false}>
          {scheme === "dark" ? (
            <motion.span
              key="sun"
              initial={{ opacity: 0, transform: "rotate(-45deg) scale(0.85)" }}
              animate={{ opacity: 1, transform: "rotate(0deg) scale(1)" }}
              exit={{ opacity: 0, transform: "rotate(45deg) scale(0.85)" }}
              transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
              className="inline-flex"
            >
              <Sun className="h-4 w-4 text-amber-400" />
            </motion.span>
          ) : (
            <motion.span
              key="moon"
              initial={{ opacity: 0, transform: "rotate(45deg) scale(0.85)" }}
              animate={{ opacity: 1, transform: "rotate(0deg) scale(1)" }}
              exit={{ opacity: 0, transform: "rotate(-45deg) scale(0.85)" }}
              transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
              className="inline-flex"
            >
              <Moon className="h-4 w-4" />
            </motion.span>
          )}
        </AnimatePresence>
      ) : (
        <Moon className="h-4 w-4 opacity-50" />
      )}
    </button>
  );
}
