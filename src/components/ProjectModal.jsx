import { useEffect } from 'react';
import { X } from 'lucide-react';
import ProjectSchematics from './ProjectSchematics';

export default function ProjectModal({ project, labels, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/65 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] flex flex-col rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="px-6 py-4 border-b border-[var(--border)] bg-[var(--bg-elevated)] flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 font-mono-tech text-[11px] text-[var(--accent)] mb-1">
              <span>{project.code}</span>
              <span className="text-[var(--ink-subtle)]">/</span>
              <span className="text-[var(--ink-muted)]">{project.categoryLabel}</span>
              <span className="text-[var(--ink-subtle)]">/</span>
              <span className="text-[var(--ink-subtle)]">{project.year}</span>
            </div>
            <h3 id="project-modal-title" className="font-display text-xl sm:text-2xl font-bold text-[var(--ink)]">
              {project.title}
            </h3>
            <p className="text-xs sm:text-sm text-[var(--ink-muted)] mt-0.5">{project.subtitle}</p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-md border border-[var(--border)] bg-[var(--bg)] text-[var(--ink-muted)] hover:text-[var(--ink)] hover:border-[var(--ink)] transition-colors cursor-pointer shrink-0"
            aria-label="Close modal"
          >
            <X size={16} />
          </button>
        </div>

        {/* Scrollable Dossier Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Technical Schematic Strip */}
          <div className="h-40 rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] overflow-hidden">
            <ProjectSchematics id={project.id} />
          </div>

          {/* Metrics Row */}
          <div className="grid grid-cols-3 gap-px bg-[var(--border)] border border-[var(--border)] rounded-md overflow-hidden">
            {project.metrics.map((m) => (
              <div key={m.label} className="bg-[var(--bg-elevated)] px-3.5 py-2.5">
                <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--ink-subtle)]">
                  {m.label}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-[var(--ink)] mt-0.5">{m.value}</div>
              </div>
            ))}
          </div>

          {/* STAR Breakdown */}
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-md border border-[var(--border)] bg-[var(--bg-elevated)]">
                <div className="font-mono-tech text-[11px] font-semibold text-[var(--signal)] mb-1.5">
                  {labels.situation}
                </div>
                <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                  {project.star.situation}
                </p>
              </div>

              <div className="p-4 rounded-md border border-[var(--border)] bg-[var(--bg-elevated)]">
                <div className="font-mono-tech text-[11px] font-semibold text-[var(--accent)] mb-1.5">
                  {labels.task}
                </div>
                <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                  {project.star.task}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-md border border-[var(--border)] bg-[var(--bg-elevated)]">
              <div className="font-mono-tech text-[11px] font-semibold text-[var(--ink)] mb-2">
                {labels.action}
              </div>
              <ul className="space-y-2">
                {project.star.action.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                    <span className="font-mono-tech text-[11px] text-[var(--accent)] mt-0.5">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-md border border-[var(--accent)]/40 bg-[var(--accent-soft)]">
              <div className="font-mono-tech text-[11px] font-semibold text-[var(--accent)] mb-2">
                {labels.result}
              </div>
              <ul className="space-y-1.5">
                {project.star.result.map((res, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm font-medium text-[var(--ink)] leading-relaxed">
                    <span className="text-[var(--accent)] font-mono-tech">→</span>
                    <span>{res}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Tools */}
          <div>
            <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--ink-subtle)] mb-2">
              {labels.tools}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {project.tools.map((tool) => (
                <span
                  key={tool}
                  className="px-2.5 py-1 rounded border border-[var(--border)] bg-[var(--bg-elevated)] font-mono-tech text-[11px] text-[var(--ink)]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 border-t border-[var(--border)] bg-[var(--bg-elevated)] flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-md bg-[var(--ink)] text-[var(--bg)] hover:bg-[var(--accent)] text-xs font-medium transition-colors cursor-pointer"
          >
            {labels.close}
          </button>
        </div>
      </div>
    </div>
  );
}
