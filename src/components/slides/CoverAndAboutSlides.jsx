import SlideShell from '../SlideShell';
import { profile } from '../../data/deckData';

export function CoverSlide({ copy }) {
  return (
    <section
      id="cover"
      className="slide-card relative rounded-2xl overflow-hidden"
    >
      {/* Royal Blue Banner inspired by reference cover */}
      <div className="relative bg-gradient-to-br from-[#0f4c96] via-[#1458a8] to-[#1c6dd0] text-white px-6 py-10 sm:px-12 sm:py-14">
        {/* Subtle architectural grid overlay */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />

        <div className="relative grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Left 8 Cols: Title + Subtitle + Discipline Bar */}
          <div className="md:col-span-8 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-mono-tech tracking-wider">
              <span>{copy.badge}</span>
              <span>·</span>
              <span>{profile.location}</span>
            </div>

            <div>
              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-none">
                {copy.title}
              </h1>
              <p className="text-lg sm:text-2xl font-medium text-blue-100 mt-3">
                {copy.subtitle}
              </p>
            </div>

            {/* Discipline Strip */}
            <div className="pt-4 border-t border-white/20 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono-tech text-xs tracking-widest text-blue-100">
              {copy.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>

          {/* Right 4 Cols: Portrait & University Crest */}
          <div className="md:col-span-4 flex flex-col items-center md:items-end">
            <div className="relative w-48 sm:w-56 aspect-[4/5] rounded-2xl overflow-hidden border-4 border-white/85 shadow-2xl bg-white">
              <img
                src="/avatar.jpg"
                alt={profile.name}
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute bottom-2.5 inset-x-2.5 px-2.5 py-1 rounded-lg bg-[#0f4c96]/90 backdrop-blur-xs text-center font-mono-tech text-[10px] tracking-wider text-white">
                {profile.university.toUpperCase()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutSlide({ copy }) {
  return (
    <SlideShell id="slide-01" pageNum="01">
      <div className="mb-6">
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[var(--royal)] tracking-tight">
          {copy.title}
        </h2>
        <div className="w-16 h-1 bg-[var(--royal)] rounded-full mt-2" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left 7 Cols: Bio Paragraphs */}
        <div className="lg:col-span-7 space-y-4 text-sm sm:text-[15px] text-[var(--ink-muted)] leading-relaxed">
          {copy.paragraphs.map((p, idx) => (
            <p key={idx} className="bg-[var(--slide-surface)]/70 p-4 rounded-xl border border-[var(--border)]">
              {p}
            </p>
          ))}
        </div>

        {/* Right 5 Cols: Certificate Preview + GPA Callout */}
        <div className="lg:col-span-5 space-y-6">
          {/* Featured Certificate Card */}
          <div>
            <div className="text-xs font-bold text-[var(--ink)] text-center mb-2">
              {copy.certHeading}
            </div>
            <div className="rounded-xl border-2 border-[var(--royal)]/25 bg-white p-5 shadow-sm text-center relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#1458a8] via-[#0f766e] to-[#c9972c]" />
              <div className="font-mono-tech text-[10px] tracking-widest text-[var(--ink-subtle)] mt-1">
                UNIVERSITAS SUMATERA UTARA
              </div>
              <div className="font-display text-lg font-extrabold text-[var(--royal)] tracking-wide mt-1">
                {copy.certTitle}
              </div>
              <div className="text-sm font-bold text-[var(--ink)] mt-1">
                {profile.name}
              </div>
              <p className="text-[11px] text-[var(--ink-muted)] mt-1.5 leading-snug">
                {copy.certSub}
              </p>
            </div>
          </div>

          {/* University + GPA Big Callout */}
          <div className="flex items-center justify-between gap-4 bg-white rounded-xl border border-[var(--border)] p-4 shadow-xs">
            <div>
              <div className="font-display text-sm sm:text-base font-extrabold text-[var(--ink)] leading-tight">
                {copy.uniName}
              </div>
              <div className="text-xs text-[var(--ink-muted)] mt-0.5">
                {copy.gpaLabel}
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <span className="font-display text-4xl font-extrabold text-[var(--ink)] tracking-tight">
                {profile.gpa}
              </span>
              <div className="w-11 h-11 rounded-full bg-[var(--royal)] text-white flex items-center justify-center font-mono-tech text-[11px] font-bold shadow-xs">
                USU
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
