import { useState } from 'react';
import { Award, Mail, Copy, Check, ArrowUpRight, Phone } from 'lucide-react';
import SlideShell from '../SlideShell';
import { GithubIcon, LinkedinIcon } from '../GithubIcon';
import { profile } from '../../data/deckData';

const toneMap = {
  blue: 'border-t-[#1458a8] bg-[#eff6ff]/60',
  teal: 'border-t-[#0f766e] bg-[#f0fdfa]/60',
  emerald: 'border-t-[#15803d] bg-[#f0fdf4]/60',
  indigo: 'border-t-[#4338ca] bg-[#eef2ff]/60',
  amber: 'border-t-[#b45309] bg-[#fffbeb]/60',
  slate: 'border-t-[#334155] bg-[#f8fafc]/80',
};

export function CertificationsSlide({ copy }) {
  return (
    <SlideShell id="slide-08" pageNum="08">
      <div className="text-center mb-8">
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--royal)] tracking-tight">
          {copy.title}
        </h2>
        <div className="w-16 h-1 bg-[var(--royal)] rounded-full mx-auto mt-2" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {copy.items.map((cert) => (
          <div
            key={cert.title}
            className={`rounded-xl border border-[var(--border)] border-t-4 p-4 bg-white shadow-2xs flex flex-col justify-between ${
              toneMap[cert.tone] || toneMap.blue
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[var(--royal)]">
                  {cert.category}
                </span>
                <span className="font-mono-tech text-[10px] text-[var(--ink-subtle)]">
                  {cert.year}
                </span>
              </div>
              <h3 className="font-display text-sm font-extrabold text-[var(--ink)] leading-snug">
                {cert.title}
              </h3>
            </div>

            <div className="mt-3 pt-2.5 border-t border-[var(--border)] text-[11px] font-medium text-[var(--ink-muted)]">
              {cert.issuer}
            </div>
          </div>
        ))}
      </div>
    </SlideShell>
  );
}

export function AwardsSlide({ copy }) {
  return (
    <SlideShell id="slide-09" pageNum="09">
      {/* Header with subtle laurel motif */}
      <div className="flex items-center justify-center gap-3 mb-6">
        <Award size={26} className="text-[#c9972c]" />
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--royal)] tracking-tight">
          {copy.title}
        </h2>
        <Award size={26} className="text-[#c9972c]" />
      </div>

      {/* Bulleted Honors List */}
      <div className="max-w-4xl mx-auto mb-8">
        <ul className="space-y-2 text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
          {copy.bullets.map((b, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <span className="text-[var(--royal)] font-bold mt-0.5">•</span>
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* 4 Circular Milestone Badges modeled after reference page 12 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto pt-2">
        {copy.medals.map((m) => (
          <div key={m.title} className="flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-b from-white to-[#eef4fc] border-2 border-[var(--royal)]/25 shadow-[0_0_24px_rgba(20,88,168,0.14)] flex flex-col items-center justify-center mb-3">
              <span className="font-mono-tech text-[11px] font-bold text-[var(--ink-subtle)]">
                {m.year}
              </span>
              <span className="font-display text-lg font-extrabold text-[var(--royal)] leading-none mt-1">
                {m.badge}
              </span>
            </div>
            <div className="font-display text-xs sm:text-sm font-extrabold text-[var(--ink)]">
              {m.title}
            </div>
            <div className="text-[11px] text-[var(--ink-muted)] mt-0.5">{m.sub}</div>
          </div>
        ))}
      </div>
    </SlideShell>
  );
}

export function ClosingSlide({ copy }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="slide-end" className="slide-card relative rounded-2xl overflow-hidden">
      {/* Signature rounded royal-blue top header bar from Screenshot 6 */}
      <div className="bg-gradient-to-r from-[#0f4c96] via-[#1458a8] to-[#1c6dd0] text-white px-6 sm:px-10 py-3.5 rounded-b-2xl mx-4 sm:mx-8 flex items-center justify-between text-xs font-medium">
        <span>{copy.label} · {profile.name}</span>
        <span className="font-mono-tech">{copy.year}</span>
      </div>

      <div className="px-6 py-12 sm:px-12 sm:py-16 text-center max-w-2xl mx-auto">
        <h2 className="font-display text-5xl sm:text-6xl font-extrabold text-[var(--royal)] tracking-tight mb-4">
          {copy.headline}
        </h2>
        <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed mb-8">
          {copy.sub}
        </p>

        {/* Contact Lines matching reference bottom slide */}
        <div className="inline-flex flex-col items-start gap-3 text-left mx-auto">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-[var(--royal-soft)] text-[var(--royal)] flex items-center justify-center shrink-0">
              <Mail size={16} />
            </span>
            <a
              href={`mailto:${profile.email}`}
              className="text-sm font-semibold text-[var(--ink)] hover:text-[var(--royal)] transition-colors"
            >
              {profile.email}
            </a>
            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[var(--border)] bg-white text-[11px] font-medium text-[var(--ink-muted)] hover:text-[var(--royal)] cursor-pointer"
            >
              {copied ? <Check size={12} className="text-emerald-600" /> : <Copy size={12} />}
              <span>{copied ? copy.copied : copy.copyEmail}</span>
            </button>
          </div>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 group"
          >
            <span className="w-8 h-8 rounded-lg bg-[var(--royal-soft)] text-[var(--royal)] flex items-center justify-center shrink-0">
              <LinkedinIcon size={15} />
            </span>
            <span className="text-sm font-semibold text-[var(--ink)] group-hover:text-[var(--royal)] transition-colors">
              {profile.linkedinDisplay}
            </span>
            <ArrowUpRight size={13} className="text-[var(--ink-subtle)]" />
          </a>

          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 group"
          >
            <span className="w-8 h-8 rounded-lg bg-[var(--royal-soft)] text-[var(--royal)] flex items-center justify-center shrink-0">
              <GithubIcon size={15} />
            </span>
            <span className="text-sm font-semibold text-[var(--ink)] group-hover:text-[var(--royal)] transition-colors">
              {profile.githubDisplay}
            </span>
            <ArrowUpRight size={13} className="text-[var(--ink-subtle)]" />
          </a>

          <a
            href={`https://wa.me/${profile.phoneRaw}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 group"
          >
            <span className="w-8 h-8 rounded-lg bg-[var(--royal-soft)] text-[var(--royal)] flex items-center justify-center shrink-0">
              <Phone size={15} />
            </span>
            <span className="text-sm font-semibold text-[var(--ink)] group-hover:text-[var(--royal)] transition-colors tabular-nums">
              {profile.phone}
            </span>
            <ArrowUpRight size={13} className="text-[var(--ink-subtle)]" />
          </a>
        </div>
      </div>
    </section>
  );
}
