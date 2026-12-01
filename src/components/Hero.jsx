import { ArrowRight, FileText, Mail, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './GithubIcon';
import { profile } from '../data/portfolioData';

export default function Hero({ copy, onOpenCv }) {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative pt-28 pb-16 sm:pt-36 sm:pb-20 border-b border-[var(--border)] overflow-hidden">
      {/* Subtle architectural drafting grid masked on top right */}
      <div
        className="absolute inset-0 drafting-grid opacity-45 pointer-events-none"
        style={{
          maskImage: 'radial-gradient(ellipse 75% 70% at 75% 25%, black 15%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse 75% 70% at 75% 25%, black 15%, transparent 75%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Metadata Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-10 border-b border-[var(--border)]">
          <div className="flex items-center gap-2.5 font-mono-tech text-[11px] tracking-wider text-[var(--ink-muted)]">
            <span className="inline-block w-2 h-2 rounded-full bg-[var(--accent)]" />
            <span>{copy.statusLine}</span>
          </div>
          <span className="font-mono-tech text-[11px] text-[var(--ink-subtle)] hidden sm:inline">
            {profile.coordinates}
          </span>
        </div>

        {/* Main 12-Column Asymmetric Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 8 Cols: Editorial Positioning */}
          <div className="lg:col-span-8">
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.06] text-[var(--ink)] mb-6">
              {copy.headlineStart}{' '}
              <span className="text-[var(--accent)]">{copy.headlineMid}</span>{' '}
              {copy.headlineEnd}
            </h1>

            <p className="text-base sm:text-lg text-[var(--ink-muted)] leading-relaxed max-w-2xl mb-8">
              {copy.subheadline}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 mb-10">
              <button
                onClick={scrollToProjects}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[var(--ink)] text-[var(--bg)] hover:bg-[var(--accent)] text-sm font-medium transition-colors cursor-pointer group"
              >
                <span>{copy.ctaPrimary}</span>
                <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
              </button>

              <button
                onClick={onOpenCv}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] hover:border-[var(--ink)] text-[var(--ink)] text-sm font-medium transition-colors cursor-pointer"
              >
                <FileText size={15} className="text-[var(--accent)]" />
                <span>{copy.ctaSecondary}</span>
              </button>
            </div>

            {/* Verified External Profiles */}
            <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[var(--ink-muted)]">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[var(--ink)] transition-colors"
              >
                <GithubIcon size={15} />
                <span>github.com/Onyx087</span>
                <ArrowUpRight size={12} className="opacity-60" />
              </a>
              <span className="text-[var(--border-strong)]">/</span>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[var(--ink)] transition-colors"
              >
                <LinkedinIcon size={14} />
                <span>linkedin.com/in/fayiz-afif</span>
                <ArrowUpRight size={12} className="opacity-60" />
              </a>
              <span className="text-[var(--border-strong)]">/</span>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 hover:text-[var(--ink)] transition-colors"
              >
                <Mail size={14} />
                <span>{profile.email}</span>
              </a>
            </div>
          </div>

          {/* Right 4 Cols: Engineer Spec Sheet Card */}
          <div className="lg:col-span-4">
            <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] overflow-hidden">
              <div className="px-4 py-3 border-b border-[var(--border)] bg-[var(--bg-muted)]/60 flex items-center justify-between">
                <span className="font-mono-tech text-[11px] font-semibold tracking-wider text-[var(--ink)]">
                  {copy.specTitle}
                </span>
                <span className="font-mono-tech text-[10px] text-[var(--accent)]">
                  REV 2026.1
                </span>
              </div>

              {/* Profile Photo Frame */}
              <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[var(--border)] bg-[var(--bg-muted)]">
                <img
                  src="/profile.jpg"
                  alt={`${profile.name} — Google Student Ambassador 2026`}
                  className="w-full h-full object-cover object-[center_18%]"
                />
                <div className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded bg-[var(--bg)]/90 border border-[var(--border)] font-mono-tech text-[10px] text-[var(--ink)]">
                  {profile.name.toUpperCase()} · GSA ’26
                </div>
              </div>

              <div className="divide-y divide-[var(--border)]">
                {copy.specRows.map((row) => (
                  <div key={row.k} className="px-4 py-3 flex items-baseline justify-between gap-3">
                    <span className="font-mono-tech text-[10px] tracking-wider text-[var(--ink-subtle)] shrink-0">
                      {row.k}
                    </span>
                    <span className="text-xs font-semibold text-[var(--ink)] text-right">
                      {row.v}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Grounded Metrics Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--border)] border border-[var(--border)] rounded-lg overflow-hidden mt-14">
          {copy.metricsStrip.map((item) => (
            <div key={item.label} className="bg-[var(--bg-elevated)] p-5 sm:p-6">
              <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--ink)] tabular-nums">
                {item.value}
              </div>
              <div className="text-xs font-semibold text-[var(--ink)] mt-1">{item.label}</div>
              <div className="text-[11px] text-[var(--ink-subtle)] mt-0.5">{item.note}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
