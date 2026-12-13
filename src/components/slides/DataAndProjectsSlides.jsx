import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import SlideShell from '../SlideShell';
import ProjectSchematics from '../ProjectSchematics';
import ProjectModal from '../ProjectModal';

export function BpsAndOperationsSlide({ copy }) {
  return (
    <SlideShell id="slide-06" pageNum="06">
      <div className="mb-6">
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--royal)] tracking-tight">
          {copy.title}
        </h2>
        <p className="text-xs sm:text-sm text-[var(--ink-muted)] mt-1">{copy.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left 6 Cols: BPS Sumatera Utara */}
        <div className="lg:col-span-6 rounded-xl border border-[var(--border)] bg-white p-6 flex flex-col justify-between shadow-2xs space-y-4">
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[var(--royal-soft)] text-[var(--royal)] font-mono-tech text-[10px] font-semibold mb-1.5">
                  {copy.bpsPeriod}
                </span>
                <h3 className="font-display text-base sm:text-lg font-extrabold text-[var(--ink)]">
                  {copy.bpsTitle}
                </h3>
              </div>
              <div className="w-10 h-10 rounded-xl bg-[#1458a8] text-white font-mono-tech text-xs font-bold flex items-center justify-center shrink-0">
                BPS
              </div>
            </div>

            <ul className="space-y-2 text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
              {copy.bpsBullets.map((b, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-[var(--royal)] font-bold">•</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[var(--border)] text-center">
            <div className="bg-[var(--slide-surface)] rounded-lg p-2.5">
              <div className="font-display text-lg font-extrabold text-[var(--royal)]">85%</div>
              <div className="text-[10px] text-[var(--ink-muted)]">Data Accuracy</div>
            </div>
            <div className="bg-[var(--slide-surface)] rounded-lg p-2.5">
              <div className="font-display text-lg font-extrabold text-[var(--royal)]">500+</div>
              <div className="text-[10px] text-[var(--ink-muted)]">Academics Assisted</div>
            </div>
            <div className="bg-[var(--slide-surface)] rounded-lg p-2.5">
              <div className="font-display text-lg font-extrabold text-[var(--royal)]">5</div>
              <div className="text-[10px] text-[var(--ink-muted)]">Periodic Reports</div>
            </div>
          </div>
        </div>

        {/* Right 6 Cols: Operations Research + Codefest Finance */}
        <div className="lg:col-span-6 flex flex-col gap-5">
          <div className="rounded-xl border border-[var(--border)] bg-white p-5 space-y-3 shadow-2xs flex-1">
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-mono-tech text-[10px] font-semibold mb-1">
                {copy.orPeriod}
              </span>
              <h3 className="font-display text-base font-extrabold text-[var(--ink)]">
                {copy.orTitle}
              </h3>
            </div>

            <ul className="space-y-1.5 text-xs text-[var(--ink-muted)] leading-relaxed">
              {copy.orBullets.map((b, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-[var(--royal)] font-bold">•</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="h-28 rounded-lg border border-[var(--border)] bg-[var(--slide-bg)] overflow-hidden">
              <ProjectSchematics id="operations-research" />
            </div>
          </div>

          <div className="rounded-xl border border-[var(--border)] bg-[var(--slide-surface)] p-4">
            <div className="font-display text-xs sm:text-sm font-extrabold text-[var(--royal)]">
              {copy.financeTitle}
            </div>
            <p className="text-xs text-[var(--ink-muted)] mt-1 leading-relaxed">
              {copy.financeDesc}
            </p>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

export function ProjectsSlide({ copy }) {
  const [selected, setSelected] = useState(null);

  return (
    <SlideShell id="slide-07" pageNum="07">
      <div className="mb-6">
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--royal)] tracking-tight">
          {copy.title}
        </h2>
        <p className="text-xs sm:text-sm text-[var(--ink-muted)] mt-1">{copy.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {copy.items.map((project) => (
          <article
            key={project.id}
            onClick={() => setSelected(project)}
            className="group rounded-xl border border-[var(--border)] bg-white hover:border-[var(--royal)] transition-all overflow-hidden flex flex-col cursor-pointer shadow-2xs hover:shadow-md"
          >
            {/* Schematic Strip */}
            <div className="h-32 border-b border-[var(--border)] bg-[var(--slide-bg)] relative overflow-hidden">
              <ProjectSchematics id={project.id} />
              <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded bg-white/90 border border-[var(--border)] font-mono-tech text-[10px] font-semibold text-[var(--ink)]">
                {project.code} · {project.year}
              </span>
            </div>

            {/* Content */}
            <div className="p-4 sm:p-5 flex-1 flex flex-col">
              <div className="font-mono-tech text-[10px] text-[var(--royal)] font-semibold mb-1">
                {project.categoryLabel}
              </div>
              <h3 className="font-display text-base sm:text-lg font-extrabold text-[var(--ink)] group-hover:text-[var(--royal)] transition-colors">
                {project.title}
              </h3>
              <p className="text-xs font-medium text-[var(--ink-muted)] mb-2">{project.subtitle}</p>
              <p className="text-xs text-[var(--ink-muted)] leading-relaxed mb-4 flex-1">
                {project.summary}
              </p>

              <div className="flex items-center justify-between pt-3 border-t border-[var(--border)]">
                <div className="flex flex-wrap gap-1">
                  {project.tools.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="font-mono-tech text-[10px] px-2 py-0.5 rounded bg-[var(--slide-surface)] text-[var(--ink-muted)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[var(--royal)] shrink-0">
                  <span>{copy.inspectCta}</span>
                  <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>

      <ProjectModal
        project={selected}
        labels={copy.modalLabels}
        onClose={() => setSelected(null)}
      />
    </SlideShell>
  );
}
