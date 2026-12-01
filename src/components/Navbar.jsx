import { useState, useEffect } from 'react';
import { Moon, Sun, Menu, X, FileText } from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function Navbar({ darkMode, setDarkMode, lang, setLang, copy, onOpenCv }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState('');

  const links = [
    { id: 'projects', num: '01', label: copy.work },
    { id: 'experience', num: '02', label: copy.experience },
    { id: 'about', num: '03', label: copy.about },
    { id: 'skills', num: '04', label: copy.stack },
    { id: 'contact', num: '05', label: copy.contact },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      let current = '';
      for (const link of links) {
        const el = document.getElementById(link.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) current = link.id;
        }
      }
      setActive(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  });

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <header
      className={`no-print fixed top-0 left-0 right-0 z-40 transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-[var(--bg)]/95 backdrop-blur-md border-[var(--border)]'
          : 'bg-transparent border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Wordmark */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-3 text-left group cursor-pointer"
        >
          <span className="w-8 h-8 rounded-md overflow-hidden border border-[var(--border-strong)] group-hover:border-[var(--accent)] transition-colors shrink-0">
            <img
              src="/avatar.jpg"
              alt={profile.name}
              className="w-full h-full object-cover object-top"
            />
          </span>
          <div className="leading-tight">
            <span className="font-display font-bold text-sm tracking-tight text-[var(--ink)] block">
              {profile.name}
            </span>
            <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--ink-subtle)] block">
              IE // {profile.gradYear}
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {links.map((item) => {
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`flex items-baseline gap-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[var(--accent)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                <span className="font-mono-tech text-[10px] opacity-60">{item.num}</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="hidden sm:flex items-center gap-2">
          {/* Bilingual Switch */}
          <div
            className="flex items-center rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] p-0.5 font-mono-tech text-[11px]"
            role="group"
            aria-label="Language switch"
          >
            <button
              onClick={() => setLang('en')}
              className={`px-2 py-1 rounded transition-colors cursor-pointer ${
                lang === 'en'
                  ? 'bg-[var(--ink)] text-[var(--bg)] font-semibold'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLang('id')}
              className={`px-2 py-1 rounded transition-colors cursor-pointer ${
                lang === 'id'
                  ? 'bg-[var(--ink)] text-[var(--bg)] font-semibold'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              ID
            </button>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--ink-muted)] hover:text-[var(--ink)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
            aria-label="Toggle color theme"
            title={darkMode ? 'Switch to Drafting Paper (Light)' : 'Switch to Graphite CAD (Dark)'}
          >
            {darkMode ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          {/* Resume Button */}
          <button
            onClick={onOpenCv}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-[var(--ink)] text-[var(--bg)] hover:bg-[var(--accent)] text-xs font-medium transition-colors cursor-pointer"
          >
            <FileText size={14} />
            <span>{copy.resume}</span>
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            onClick={() => setLang(lang === 'en' ? 'id' : 'en')}
            className="px-2 py-1.5 rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] font-mono-tech text-[11px] font-semibold text-[var(--ink)]"
          >
            {lang.toUpperCase()}
          </button>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--ink-muted)]"
            aria-label="Toggle color theme"
          >
            {darkMode ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--ink)]"
            aria-label="Open menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[var(--border)] bg-[var(--bg)] px-4 py-4 space-y-1">
          {links.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-md text-sm font-medium text-[var(--ink)] hover:bg-[var(--bg-muted)] transition-colors"
            >
              <span>{item.label}</span>
              <span className="font-mono-tech text-xs text-[var(--ink-subtle)]">{item.num}</span>
            </button>
          ))}
          <div className="pt-2">
            <button
              onClick={() => {
                setMobileOpen(false);
                onOpenCv();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-md bg-[var(--ink)] text-[var(--bg)] text-xs font-semibold"
            >
              <FileText size={14} />
              <span>{copy.resume}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
