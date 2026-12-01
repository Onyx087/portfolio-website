import { useState } from 'react';

export default function Experience({ copy }) {
  const [filter, setFilter] = useState('all');

  const items =
    filter === 'all'
      ? copy.items
      : copy.items.filter((item) => item.category === filter);

  return (
    <section id="experience" className="py-20 sm:py-24 border-b border-[var(--border)] bg-[var(--bg-elevated)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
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
                      : 'bg-[var(--bg)] text-[var(--ink-muted)] border-[var(--border)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Ledger Rows */}
        <div className="border-t border-[var(--border)] divide-y divide-[var(--border)]">
          {items.map((exp) => (
            <div
              key={exp.id}
              className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start"
            >
              {/* Left Column: Period, Role, Org */}
              <div className="lg:col-span-5">
                <div className="font-mono-tech text-[11px] tracking-wider text-[var(--accent)] mb-1.5">
                  {exp.period}
                </div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--ink)] leading-snug">
                  {exp.role}
                </h3>
                <div className="text-sm font-medium text-[var(--ink-muted)] mt-1">
                  {exp.org} <span className="text-[var(--ink-subtle)]">· {exp.location}</span>
                </div>
              </div>

              {/* Right Column: Verifiable Outcomes */}
              <div className="lg:col-span-7">
                <ul className="space-y-2.5">
                  {exp.outcomes.map((line, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm text-[var(--ink-muted)] leading-relaxed"
                    >
                      <span className="font-mono-tech text-xs text-[var(--signal)] mt-1 shrink-0">
                        —
                      </span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
