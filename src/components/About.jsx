export default function About({ copy }) {
  return (
    <section id="about" className="py-20 sm:py-24 border-b border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left 6 Cols: Grounded Narrative */}
          <div className="lg:col-span-6">
            <div className="font-mono-tech text-xs tracking-wider text-[var(--accent)] mb-2">
              {copy.index}
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)] leading-tight mb-6">
              {copy.title}
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed">
              {copy.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {/* Target Industry Sectors */}
            <div className="mt-8 pt-6 border-t border-[var(--border)]">
              <div className="font-mono-tech text-[11px] tracking-wider text-[var(--ink-subtle)] mb-3">
                {copy.targetLabel}
              </div>
              <div className="flex flex-wrap gap-2">
                {copy.targets.map((target) => (
                  <span
                    key={target}
                    className="px-3 py-1.5 rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] text-xs font-medium text-[var(--ink)]"
                  >
                    {target}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right 6 Cols: Honors, Publications & Certifications Ledger */}
          <div className="lg:col-span-6">
            <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] overflow-hidden">
              <div className="px-5 py-4 border-b border-[var(--border)] bg-[var(--bg-muted)]/60 flex items-center justify-between">
                <h3 className="font-display text-sm font-bold text-[var(--ink)]">
                  {copy.credentialsTitle}
                </h3>
                <span className="font-mono-tech text-[10px] text-[var(--ink-subtle)]">
                  {copy.credentials.length} ITEMS
                </span>
              </div>

              <div className="divide-y divide-[var(--border)]">
                {copy.credentials.map((cred, idx) => (
                  <div
                    key={idx}
                    className="px-5 py-3.5 grid grid-cols-12 gap-3 items-baseline hover:bg-[var(--bg)]/60 transition-colors"
                  >
                    <span className="col-span-2 font-mono-tech text-[11px] font-semibold text-[var(--accent)]">
                      {cred.year}
                    </span>
                    <div className="col-span-10">
                      <div className="text-xs sm:text-sm font-semibold text-[var(--ink)] leading-snug">
                        {cred.title}
                      </div>
                      <div className="text-[11px] text-[var(--ink-subtle)] mt-0.5">
                        {cred.issuer}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
