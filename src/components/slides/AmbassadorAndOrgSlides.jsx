import { Award } from 'lucide-react';
import SlideShell from '../SlideShell';
import { profile } from '../../data/deckData';

export function AmbassadorSlide({ copy }) {
  return (
    <SlideShell id="slide-04" pageNum="04">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left 7 Cols: Title, Bullets, Highlight Strip & Laurels */}
        <div className="lg:col-span-7 space-y-6">
          {/* Header with Emblem */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-14 rounded-xl bg-gradient-to-b from-[#1458a8] to-[#0e4180] text-white flex flex-col items-center justify-center shrink-0 shadow-sm">
              <span className="font-display text-base font-extrabold leading-none">GSA</span>
              <span className="font-mono-tech text-[9px] opacity-85 mt-0.5">2026</span>
            </div>
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--royal)] leading-tight">
                {copy.title}{' '}
                <span className="font-normal text-[var(--royal)]/80">{copy.batch}</span>
              </h2>
            </div>
          </div>

          {/* Impact Bullets */}
          <ul className="space-y-2 text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
            {copy.bullets.map((b, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="text-[var(--royal)] font-bold mt-0.5">•</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>

          {/* Key Metric Cards */}
          <div className="grid grid-cols-3 gap-3">
            {copy.highlights.map((h) => (
              <div
                key={h.main}
                className="rounded-xl border border-[var(--border)] bg-white p-3 text-center shadow-2xs"
              >
                <div className="font-mono-tech text-[10px] uppercase text-[var(--ink-subtle)]">
                  {h.top}
                </div>
                <div className="font-display text-sm sm:text-base font-extrabold text-[var(--royal)] mt-0.5">
                  {h.main}
                </div>
                <div className="text-[11px] text-[var(--ink-muted)] mt-0.5">{h.sub}</div>
              </div>
            ))}
          </div>

          {/* Bottom Laurel / Award Badges inspired by Screenshot 1 */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            {copy.laurels.map((l) => (
              <div
                key={l.main}
                className="flex items-center gap-2.5 rounded-xl border border-[#e6d59e] bg-[#fdf8e6]/80 px-3 py-2.5"
              >
                <Award size={18} className="text-[#c9972c] shrink-0" />
                <div className="leading-tight">
                  <div className="text-[10px] font-medium text-[#7c5c10]">{l.top}</div>
                  <div className="text-xs font-extrabold text-[var(--ink)]">{l.main}</div>
                  <div className="text-[10px] text-[var(--ink-muted)]">{l.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right 5 Cols: Event Photo (/profile.jpg) */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="w-full rounded-2xl overflow-hidden border-2 border-[var(--royal)]/20 bg-white shadow-md">
            <div className="aspect-[4/3] w-full overflow-hidden">
              <img
                src="/profile.jpg"
                alt={`${profile.name} — Google Student Ambassador 2026`}
                className="w-full h-full object-cover object-[center_18%]"
              />
            </div>
            <div className="px-4 py-2.5 bg-white border-t border-[var(--border)] flex items-center justify-between text-xs">
              <span className="font-bold text-[var(--ink)]">Google Indonesia</span>
              <span className="font-mono-tech text-[11px] text-[var(--royal)]">Apr 2026 – Present</span>
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

export function OrganizationsSlide({ copy }) {
  return (
    <SlideShell id="slide-05" pageNum="05">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 6 Cols: Org Header + Document/Achievement Chips */}
        <div className="lg:col-span-6 space-y-5">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#15803d] text-white flex flex-col items-center justify-center shrink-0 shadow-xs">
              <span className="font-display text-sm font-extrabold">SRE</span>
              <span className="font-mono-tech text-[9px] opacity-85">USU</span>
            </div>
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--royal)] leading-tight">
                {copy.title}
              </h2>
              <p className="text-xs text-[var(--ink-muted)] mt-0.5">{copy.subtitle}</p>
            </div>
          </div>

          {/* Compact Deliverables Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {copy.docsList.map((doc) => (
              <div
                key={doc}
                className="px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-xs font-medium text-[var(--ink)] flex items-center gap-2 shadow-2xs"
              >
                <span className="w-2 h-2 rounded-full bg-[var(--royal)] shrink-0" />
                <span className="truncate">{doc}</span>
              </div>
            ))}
          </div>

          {/* HIMTI PAMBUK Card */}
          <div className="rounded-xl border border-[var(--border)] bg-white p-5 space-y-2.5 shadow-2xs">
            <h3 className="font-display text-sm sm:text-base font-extrabold text-[var(--royal)]">
              {copy.himtiTitle}
            </h3>
            <ul className="space-y-1.5 text-xs text-[var(--ink-muted)] leading-relaxed">
              {copy.himtiBullets.map((b, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-[var(--royal)] font-bold">•</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right 6 Cols: SRE Innovation & Academic Roles */}
        <div className="lg:col-span-6 space-y-5">
          <div className="rounded-xl border border-[var(--border)] bg-white p-5 space-y-2.5 shadow-2xs">
            <h3 className="font-display text-sm sm:text-base font-extrabold text-[var(--royal)]">
              {copy.sreRole1}
            </h3>
            <ul className="space-y-2 text-xs text-[var(--ink-muted)] leading-relaxed">
              {copy.sreBullets1.map((b, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-[var(--royal)] font-bold">•</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[var(--border)] bg-[var(--slide-surface)] p-5 space-y-2.5">
            <h3 className="font-display text-sm sm:text-base font-extrabold text-[var(--ink)]">
              {copy.sreRole2}
            </h3>
            <ul className="space-y-2 text-xs text-[var(--ink-muted)] leading-relaxed">
              {copy.sreBullets2.map((b, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-[var(--royal)] font-bold">•</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
