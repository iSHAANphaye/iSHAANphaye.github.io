import { Award, Briefcase } from "lucide-react";
import { EXPERIENCE, HONORS } from "@/data/portfolio";
import { MotionSection } from "@/components/ui/MotionSection";

export function Experience() {
  return (
    <section
      id="experience"
      className="border-b border-[var(--border-subtle)] py-16 sm:py-20"
    >
      <MotionSection className="mx-auto max-w-6xl px-4 sm:px-6">
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
          Experience &amp; Milestones
        </span>
        <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-[var(--ink-primary)]">
          WORK EXPERIENCE &amp; HONORS
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-[var(--ink-muted)]">
          Production machine learning engineering and national competitive
          programming achievements.
        </p>

        {/* Work Timeline */}
        <div className="mt-8 space-y-6">
          {EXPERIENCE.map((exp) => (
            <div
              key={exp.id}
              className="card-lift rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 shadow-2xs hover:border-blue-500/40"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/12 text-blue-600 dark:text-blue-400">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-medium text-[var(--ink-muted)]">
                      {exp.organization} • {exp.location}
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-muted)] px-3 py-1 font-mono text-xs font-semibold text-[var(--ink-secondary)]">
                  {exp.period}
                </span>
              </div>

              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {exp.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Honors & Achievements */}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {HONORS.map((honor) => (
            <div
              key={honor.title}
              className="card-lift rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-5 shadow-2xs hover:border-blue-500/40"
            >
              <div className="flex items-center justify-between gap-2">
                <Award className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                <span className="rounded-full bg-blue-500/12 px-2.5 py-0.5 font-mono text-xs font-bold text-blue-700 dark:text-blue-400">
                  {honor.metric}
                </span>
              </div>
              <h3 className="mt-3 font-display text-base font-bold text-[var(--ink-primary)]">
                {honor.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                {honor.detail}
              </p>
            </div>
          ))}
        </div>
      </MotionSection>
    </section>
  );
}
