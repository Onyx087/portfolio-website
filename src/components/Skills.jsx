export default function Skills({ copy }) {
  return (
    <section id="skills" className="py-20 sm:py-24 border-b border-[var(--border)] bg-[var(--bg-elevated)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-12">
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

        {/* 3-Column Architectural Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-[var(--border)] border border-[var(--border)] rounded-lg overflow-hidden">
          {copy.groups.map((group) => (
            <div key={group.code} className="bg-[var(--bg)] p-6 sm:p-7 flex flex-col">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-[var(--border)]">
                <span className="font-mono-tech text-xs font-semibold text-[var(--signal)]">
                  DOMAIN // {group.code}
                </span>
              </div>

              <h3 className="font-display text-lg font-bold text-[var(--ink)] mb-1.5">
                {group.name}
              </h3>
              <p className="text-xs text-[var(--ink-muted)] leading-relaxed mb-6">
                {group.summary}
              </p>

              <div className="divide-y divide-[var(--border)] mt-auto">
                {group.items.map((entry) => (
                  <div key={entry.tool} className="py-3 first:pt-0 last:pb-0">
                    <div className="text-xs sm:text-sm font-semibold text-[var(--ink)]">
                      {entry.tool}
                    </div>
                    <div className="text-[11px] text-[var(--ink-subtle)] mt-0.5 leading-snug">
                      {entry.context}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
