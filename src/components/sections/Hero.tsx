"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Code2,
  FileText,
  Github,
  Linkedin,
  MapPin,
  Sparkles,
} from "lucide-react";
import { KPI_METRICS, PROFILE } from "@/data/portfolio";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] pt-10 pb-16 sm:pt-14 sm:pb-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Top status & meta row */}
        <motion.div
          initial={{ opacity: 0, transform: "translateY(8px)" }}
          animate={{ opacity: 1, transform: "translateY(0px)" }}
          transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
          className="flex flex-wrap items-center gap-3 text-xs font-mono text-[var(--ink-muted)]"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-medium text-emerald-700 dark:text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400" />
            </span>
            {PROFILE.availability}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)] px-3 py-1">
            <MapPin className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
            {PROFILE.location}
          </span>
          <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)] px-3 py-1">
            {PROFILE.degreeBadge}
          </span>
        </motion.div>

        {/* Main display headline + decorative stickers */}
        <div className="relative mt-8 grid gap-8 lg:grid-cols-12 lg:items-center">
          <motion.div
            initial={{ opacity: 0, transform: "translateY(12px)" }}
            animate={{ opacity: 1, transform: "translateY(0px)" }}
            transition={{ duration: 0.36, ease: [0.23, 1, 0.32, 1] }}
            className="lg:col-span-9"
          >
            <h1 className="font-display text-4xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-6xl">
              {PROFILE.firstName.toUpperCase()}{" "}
              <span className="text-blue-600 dark:text-blue-400">
                {PROFILE.lastName.toUpperCase()}
              </span>
            </h1>
            <h2 className="mt-3 font-display text-lg font-semibold text-[var(--ink-secondary)] sm:text-2xl">
              {PROFILE.roleTitle}{" "}
              <span className="text-[var(--ink-muted)] font-normal">|</span>{" "}
              <span className="text-[var(--ink-muted)] font-medium">
                {PROFILE.roleSubtitle}
              </span>
            </h2>

            <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--ink-secondary)]">
              {PROFILE.shortBio}
            </p>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--ink-muted)]">
              {PROFILE.extendedBio}
            </p>

            {/* CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  window.dispatchEvent(new CustomEvent("open-resume-viewer"))
                }
                className="inline-flex items-center gap-2 rounded-xl bg-gray-900 dark:bg-gray-100 px-5 py-2.5 text-sm font-semibold text-white dark:text-gray-950 transition hover:opacity-90 cursor-pointer"
              >
                <FileText className="h-4 w-4" />
                <span>View Resume PDF</span>
              </button>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-card)] px-5 py-2.5 text-sm font-semibold text-[var(--ink-primary)] transition hover:bg-[var(--surface-hover)]"
              >
                <span>Get in Touch</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() =>
                  window.dispatchEvent(new CustomEvent("open-ai-chat"))
                }
                className="inline-flex items-center gap-2 rounded-xl border border-blue-500/30 bg-blue-500/10 px-5 py-2.5 text-sm font-semibold text-blue-700 dark:text-blue-400 transition hover:bg-blue-500/20 cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                <span>Ask AI Assistant</span>
              </button>

              <div className="flex items-center gap-2 pl-1">
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-2.5 text-[var(--ink-secondary)] transition hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)]"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-2.5 text-[var(--ink-secondary)] transition hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)]"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.links.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LeetCode"
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-2.5 text-[var(--ink-secondary)] transition hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)]"
                >
                  <Code2 className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Core stack pills */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)] mr-1">
                Core Stack:
              </span>
              {PROFILE.coreStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[var(--border-subtle)] bg-[var(--surface-card)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--ink-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Subtle decorative stickers */}
          <div
            aria-hidden="true"
            className="hidden lg:flex lg:col-span-3 flex-col items-end justify-center gap-4 select-none"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/art/sticker-terminal.svg"
              alt=""
              className="w-36 h-auto -rotate-3 drop-shadow-xs dark:opacity-90"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/art/sticker-chip.svg"
              alt=""
              className="w-28 h-auto rotate-6 drop-shadow-xs mr-6 dark:opacity-90"
            />
          </div>
        </div>

        {/* 4-Card KPI Strip with light stagger */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {KPI_METRICS.map((kpi, idx) => (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, transform: "translateY(10px)" }}
              animate={{ opacity: 1, transform: "translateY(0px)" }}
              transition={{
                duration: 0.28,
                delay: idx * 0.05,
                ease: [0.23, 1, 0.32, 1],
              }}
              className="card-lift rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-5 shadow-2xs hover:border-blue-500/40"
            >
              <div className="font-mono text-2xl font-bold text-blue-600 dark:text-blue-400 sm:text-3xl">
                {kpi.value}
              </div>
              <div className="mt-1 font-display text-sm font-semibold text-[var(--ink-primary)]">
                {kpi.label}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                {kpi.sublabel}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
