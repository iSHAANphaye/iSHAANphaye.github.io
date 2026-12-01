"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Github, Sparkles, X } from "lucide-react";
import type { Project } from "@/types/portfolio";
import { ProjectArchitectureDiagram } from "@/components/ui/ProjectArchitectureDiagram";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, transform: "scale(0.96) translateY(8px)" }}
            animate={{ opacity: 1, transform: "scale(1) translateY(0px)" }}
            exit={{ opacity: 0, transform: "scale(0.96) translateY(8px)" }}
            transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-blue-500/12 px-2.5 py-0.5 font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">
                    {project.category}
                  </span>
                  {project.flagship && (
                    <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-amber-800 dark:text-amber-300">
                      ★ Flagship
                    </span>
                  )}
                </div>
                <h3
                  id="modal-title"
                  className="mt-2 font-display text-2xl font-bold text-[var(--ink-primary)]"
                >
                  {project.title}
                </h3>
                <p className="text-sm text-[var(--ink-muted)]">
                  {project.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-muted)] p-2 text-[var(--ink-muted)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--ink-primary)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6">
              <h4 className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                System Architecture
              </h4>
              <ProjectArchitectureDiagram
                projectId={project.id}
                title={project.title}
              />
            </div>

            <div className="mt-6">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                Key Engineering Decisions
              </h4>
              <ul className="mt-2.5 space-y-2 text-sm text-[var(--ink-secondary)]">
                {project.highlights.map((item, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                Verified Benchmarks
              </h4>
              <div className="mt-2.5 overflow-hidden rounded-xl border border-[var(--border-subtle)]">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[var(--surface-muted)] font-mono text-xs text-[var(--ink-muted)]">
                    <tr>
                      <th className="px-4 py-2.5">Metric</th>
                      <th className="px-4 py-2.5">Result</th>
                      <th className="px-4 py-2.5">Context</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-subtle)]">
                    {project.benchmarks.map((b, i) => (
                      <tr key={i}>
                        <td className="px-4 py-2.5 font-medium text-[var(--ink-primary)]">
                          {b.metric}
                        </td>
                        <td className="px-4 py-2.5 font-mono font-semibold text-blue-600 dark:text-blue-400">
                          {b.result}
                        </td>
                        <td className="px-4 py-2.5 text-[var(--ink-muted)]">
                          {b.context}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5">
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--surface-muted)] px-2.5 py-1 font-mono text-xs text-[var(--ink-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    window.dispatchEvent(
                      new CustomEvent("open-ai-chat", {
                        detail: {
                          prompt: `How did Ishaan build ${project.title} and what are its key architectural highlights?`,
                        },
                      })
                    );
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/30 bg-blue-500/10 px-3 py-2 text-sm font-medium text-blue-700 dark:text-blue-400 transition hover:bg-blue-500/20 cursor-pointer"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Ask AI</span>
                </button>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-card)] px-3.5 py-2 text-sm font-medium text-[var(--ink-primary)] transition hover:bg-[var(--surface-hover)]"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
