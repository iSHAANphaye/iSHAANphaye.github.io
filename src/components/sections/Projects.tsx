"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Cpu,
  Database,
  ExternalLink,
  Github,
  Layers,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import type { Project, ProjectCategory } from "@/types/portfolio";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { MotionSection } from "@/components/ui/MotionSection";
import { cn } from "@/lib/utils";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "AI / ML",
  "Systems",
  "Full-Stack",
  "Edge",
];

const PIPELINE_STEPS: Record<string, string[]> = {
  evalforge: ["task.yaml", "AST Anti-Cheat", "Warm Docker (<150ms)", "4-Axis pass@k"],
  agentbox: ["TS MCP Server", "Policy Sanitizer", "Alpine Pool (<80ms)", "16KB Guard"],
  raftlite: ["gRPC Proposal", "Leader Quorum", "CRC32 WAL fsync", "Linearizable KV"],
  streampulse: ["Kafka KRaft", "LRU Dedup (<1µs)", "Dual Batcher", "PG16 (<20ms P99)"],
  "clipsense-ai": ["React UI", "FastAPI Pool", "Qdrant + Rerank", "Cited LLM"],
  "mini-db-storage-engine": ["KV API", "B+Tree O(log n)", "Buffer Pool", "ACID WAL"],
  "gpt2-from-scratch": ["BPE Token", "Causal MHA", "OpenAI Weights", "Alpaca SFT"],
  "object-detection-app": ["Camera Feed", "300×300 Norm", "INT8 TFLite", "BBox UI"],
  "vaatika-zone": ["React Store", "Express API", "Docker Env", "Mongo Index"],
};

function CategoryIcon({ category }: { category: Project["category"] }) {
  switch (category) {
    case "AI / ML":
      return <Sparkles className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />;
    case "Systems":
      return <Database className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />;
    case "Edge":
      return <Smartphone className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />;
    default:
      return <Layers className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />;
  }
}

export function Projects() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const filtered =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="projects"
      className="border-b border-[var(--border-subtle)] py-16 sm:py-20"
    >
      <MotionSection className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
              Engineering Showcase
            </span>
            <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-[var(--ink-primary)]">
              PROJECTS &amp; CASE STUDIES
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--ink-muted)]">
              Production RAG platforms, custom C++ storage engines, PyTorch
              transformers, and quantized edge pipelines.
            </p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/art/sticker-chart.svg"
            alt=""
            aria-hidden="true"
            className="hidden sm:block w-16 h-16 dark:opacity-90"
          />
        </div>

        {/* Fluid Filter Tabs with shared layout pill */}
        <div className="mt-6 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "relative rounded-full px-4 py-1.5 font-mono text-xs font-semibold transition-colors cursor-pointer",
                  isSelected
                    ? "text-white dark:text-gray-950"
                    : "border border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                )}
              >
                {isSelected && (
                  <motion.span
                    layoutId="project-category-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gray-900 dark:bg-gray-100"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Project cards grid — zero broken images, bespoke schematic headers */}
        <motion.div layout className="mt-8 grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => {
              const visibleStack = project.techStack.slice(0, 5);
              const overflow = project.techStack.length - visibleStack.length;
              const steps = PIPELINE_STEPS[project.id] ?? [];

              return (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, transform: "scale(0.97) translateY(8px)" }}
                  animate={{ opacity: 1, transform: "scale(1) translateY(0px)" }}
                  exit={{ opacity: 0, transform: "scale(0.97)" }}
                  transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                  className="card-lift group flex flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] shadow-2xs hover:border-blue-500/40 hover:shadow-md"
                >
                  {/* Bespoke Architectural Preview Header (no placeholder PNGs/broken SVGs) */}
                  <div
                    onClick={() => setActiveProject(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveProject(project);
                      }
                    }}
                    className="relative cursor-pointer border-b border-[var(--border-subtle)] bg-[var(--surface-muted)] px-5 py-5 transition-colors group-hover:bg-blue-500/[0.04]"
                  >
                    {/* Subtle engineering dot pattern */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-30 dark:opacity-20"
                      style={{
                        backgroundImage:
                          "radial-gradient(var(--border-strong) 1px, transparent 1px)",
                        backgroundSize: "16px 16px",
                      }}
                    />

                    <div className="relative flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)] px-2.5 py-0.5 font-mono text-xs font-semibold text-[var(--ink-primary)] shadow-2xs">
                          <CategoryIcon category={project.category} />
                          {project.category}
                        </span>
                        {project.flagship && (
                          <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-amber-800 dark:text-amber-300">
                            ★ Flagship
                          </span>
                        )}
                      </div>

                      <span className="inline-flex items-center gap-1 font-mono text-[10px] font-medium text-[var(--ink-muted)] group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        <Cpu className="h-3 w-3" />
                        <span>View Diagram</span>
                      </span>
                    </div>

                    {/* Mini Interactive Pipeline Strip */}
                    {steps.length > 0 && (
                      <div className="relative mt-4 flex flex-wrap items-center gap-1.5">
                        {steps.map((step, i) => (
                          <div key={step} className="flex items-center gap-1.5">
                            <span
                              className={cn(
                                "rounded-md border px-2 py-1 font-mono text-[11px] font-semibold transition-colors",
                                i === 1 || i === 2
                                  ? "border-blue-500/40 bg-blue-500/10 text-blue-700 dark:text-blue-300"
                                  : "border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--ink-secondary)]"
                              )}
                            >
                              {step}
                            </span>
                            {i < steps.length - 1 && (
                              <span
                                aria-hidden="true"
                                className="font-mono text-[11px] text-[var(--ink-muted)]"
                              >
                                →
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Verified Metric Highlight Banner */}
                  <div className="border-b border-blue-500/15 bg-blue-500/[0.08] px-5 py-2 font-mono text-xs font-semibold text-blue-700 dark:text-blue-300">
                    {project.metricHighlight}
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-xl font-bold text-[var(--ink-primary)]">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-[var(--ink-muted)]">
                      {project.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {project.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {visibleStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--border-subtle)] bg-[var(--surface-muted)] px-2 py-0.5 font-mono text-xs text-[var(--ink-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                      {overflow > 0 && (
                        <span
                          title={project.techStack.slice(5).join(", ")}
                          className="rounded-md border border-[var(--border-subtle)] bg-[var(--surface-muted)] px-2 py-0.5 font-mono text-xs font-semibold text-[var(--ink-muted)]"
                        >
                          +{overflow}
                        </span>
                      )}
                    </div>

                    <div className="mt-auto flex items-center justify-between border-t border-[var(--border-subtle)] pt-4 mt-5">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 transition-colors hover:text-blue-800 dark:hover:text-blue-300 cursor-pointer"
                      >
                        <span>Inspect Architecture &amp; Benchmarks</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </button>

                      <div className="flex items-center gap-2">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} GitHub`}
                          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] p-1.5 text-[var(--ink-muted)] transition-colors hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)]"
                        >
                          <Github className="h-4 w-4" />
                        </a>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} Live Demo`}
                            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] p-1.5 text-[var(--ink-muted)] transition-colors hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </MotionSection>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
