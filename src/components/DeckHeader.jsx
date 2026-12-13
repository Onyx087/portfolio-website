import { Printer, Layers, Presentation } from 'lucide-react';
import { profile, slideLabels } from '../data/deckData';

export default function DeckHeader({
  lang,
  setLang,
  deckMode,
  setDeckMode,
  activeSlide,
  onSelectSlide,
  copy,
}) {
  return (
    <header className="no-print sticky top-0 z-40 bg-[var(--desk-bg)]/90 backdrop-blur-md border-b border-[var(--border-strong)]/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
        {/* Left: Avatar + Name */}
        <button
          onClick={() => onSelectSlide(0)}
          className="flex items-center gap-2.5 text-left cursor-pointer group shrink-0"
        >
          <span className="w-8 h-8 rounded-lg overflow-hidden border border-[var(--border-strong)] shrink-0">
            <img
              src="/avatar.jpg"
              alt={profile.name}
              className="w-full h-full object-cover object-top"
            />
          </span>
          <div className="leading-tight">
            <span className="font-display font-bold text-xs sm:text-sm text-[var(--ink)] block group-hover:text-[var(--royal)] transition-colors">
              {profile.name}
            </span>
            <span className="font-mono-tech text-[10px] text-[var(--ink-subtle)] hidden sm:block">
              {copy.brand} · @{profile.domain}
            </span>
          </div>
        </button>

        {/* Center: Quick Slide Index */}
        <nav className="hidden lg:flex items-center gap-1 bg-white/70 border border-[var(--border)] rounded-full px-2 py-1">
          {slideLabels.map((s, idx) => {
            const isActive = activeSlide === idx;
            return (
              <button
                key={s.id}
                onClick={() => onSelectSlide(idx)}
                title={lang === 'id' ? s.idLabel : s.en}
                className={`px-2 py-0.5 rounded-full font-mono-tech text-[11px] transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[var(--royal)] text-white font-semibold'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--slide-surface)]'
                }`}
              >
                {s.num}
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Deck / Scroll Mode Toggle */}
          <button
            onClick={() => setDeckMode(!deckMode)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
              deckMode
                ? 'bg-[var(--royal)] text-white border-[var(--royal)]'
                : 'bg-white/80 text-[var(--ink)] border-[var(--border)] hover:border-[var(--royal)]'
            }`}
            title={deckMode ? copy.viewModeAll : copy.viewModeDeck}
          >
            {deckMode ? <Layers size={14} /> : <Presentation size={14} />}
            <span className="hidden sm:inline">
              {deckMode ? copy.viewModeAll : copy.viewModeDeck}
            </span>
          </button>

          {/* Language Switch */}
          <div className="flex items-center rounded-lg border border-[var(--border)] bg-white/80 p-0.5 font-mono-tech text-[11px]">
            <button
              onClick={() => setLang('id')}
              className={`px-2 py-0.5 rounded cursor-pointer transition-colors ${
                lang === 'id' ? 'bg-[var(--royal)] text-white font-semibold' : 'text-[var(--ink-muted)]'
              }`}
            >
              ID
            </button>
            <button
              onClick={() => setLang('en')}
              className={`px-2 py-0.5 rounded cursor-pointer transition-colors ${
                lang === 'en' ? 'bg-[var(--royal)] text-white font-semibold' : 'text-[var(--ink-muted)]'
              }`}
            >
              EN
            </button>
          </div>

          {/* Print / Save PDF */}
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--ink)] text-white hover:bg-[var(--royal)] text-xs font-semibold transition-colors cursor-pointer"
          >
            <Printer size={13} />
            <span className="hidden sm:inline">{copy.printBtn}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
