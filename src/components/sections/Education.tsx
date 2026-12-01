import { GraduationCap } from "lucide-react";
import { EDUCATION } from "@/data/portfolio";
import { MotionSection } from "@/components/ui/MotionSection";

export function Education() {
  return (
    <section
      id="education"
      className="border-b border-[var(--border-subtle)] py-16 sm:py-20"
    >
      <MotionSection className="mx-auto max-w-6xl px-4 sm:px-6">
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
          Academic Foundations
        </span>
        <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-[var(--ink-primary)]">
          FORMAL EDUCATION
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-[var(--ink-muted)]">
          Graduate and undergraduate training in computer science, systems
          architecture, and applied machine learning.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {EDUCATION.map((ed) => (
            <div
              key={ed.degree}
              className="card-lift flex flex-col rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 shadow-2xs hover:border-blue-500/40"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--surface-hover)] text-[var(--ink-primary)]">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-muted)] px-3 py-1 font-mono text-xs font-medium text-[var(--ink-secondary)]">
                  {ed.period}
                </span>
              </div>

              <h3 className="mt-4 font-display text-lg font-bold text-[var(--ink-primary)]">
                {ed.degree}
              </h3>
              <p className="mt-1 text-sm font-medium text-[var(--ink-muted)]">
                {ed.institution}
              </p>

              <ul className="mt-4 space-y-2 text-sm text-[var(--ink-secondary)]">
                {ed.highlights.map((h, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex items-center justify-between border-t border-[var(--border-subtle)] pt-4 mt-5">
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                  Academic Standing
                </span>
                <span className="rounded-lg bg-blue-500/12 px-3 py-1 font-mono text-sm font-bold text-blue-700 dark:text-blue-400">
                  CGPA: {ed.cgpa}
                </span>
              </div>
            </div>
          ))}
        </div>
      </MotionSection>
    </section>
  );
}
