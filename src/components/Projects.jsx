import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import ProjectSchematics from './ProjectSchematics';
import ProjectModal from './ProjectModal';

export default function Projects({ copy }) {
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);

  const items =
    filter === 'all'
      ? copy.items
      : copy.items.filter((item) => item.category === filter);

  return (
    <section id="projects" className="py-20 sm:py-24 border-b border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="font-mono-tech text-xs tracking-wider text-[var(--accent)] mb-2">
              {copy.index}
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)]">
              {copy.title}
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-muted)] mt-2.5 leading-relaxed">
              {copy.subtitle}
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 shrink-0">
            {copy.filters.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id)}
                  className={`px-3.5 py-2 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]'
                      : 'bg-[var(--bg-elevated)] text-[var(--ink-muted)] border-[var(--border)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelected(project)}
              className="group rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] hover:border-[var(--ink)] transition-colors flex flex-col overflow-hidden cursor-pointer"
            >
              {/* Technical Diagram Header */}
              <div className="h-44 border-b border-[var(--border)] bg-[var(--bg)] relative overflow-hidden">
                <ProjectSchematics id={project.id} />
                <div className="absolute top-3 right-3 px-2 py-0.5 rounded bg-[var(--bg-elevated)]/90 border border-[var(--border)] font-mono-tech text-[10px] text-[var(--ink)]">
                  {project.code} · {project.year}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col">
                <div className="font-mono-tech text-[11px] text-[var(--accent)] mb-1.5">
                  {project.categoryLabel}
                </div>

                <h3 className="font-display text-xl font-bold text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs font-medium text-[var(--ink-muted)] mb-3">
                  {project.subtitle}
                </p>

                <p className="text-sm text-[var(--ink-muted)] leading-relaxed mb-5 flex-1">
                  {project.summary}
                </p>

                {/* Metrics Strip */}
                <div className="grid grid-cols-3 gap-2 py-3 px-3 rounded-md bg-[var(--bg)] border border-[var(--border)] mb-5">
                  {project.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="font-mono-tech text-[9px] uppercase tracking-wider text-[var(--ink-subtle)]">
                        {m.label}
                      </div>
                      <div className="text-xs font-semibold text-[var(--ink)] truncate">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer Row */}
                <div className="flex items-center justify-between pt-3 border-t border-[var(--border)]">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tools.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="font-mono-tech text-[10px] px-2 py-0.5 rounded bg-[var(--bg-muted)] text-[var(--ink-muted)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors shrink-0">
                    <span>{copy.inspectCta}</span>
                    <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selected}
        labels={copy.modalLabels}
        onClose={() => setSelected(null)}
      />
    </section>
  );
}
