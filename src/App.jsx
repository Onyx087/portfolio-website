import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import DeckHeader from './components/DeckHeader';
import { CoverSlide, AboutSlide } from './components/slides/CoverAndAboutSlides';
import { SkillsSlide, PublicationsSlide } from './components/slides/SkillsAndPubSlides';
import { AmbassadorSlide, OrganizationsSlide } from './components/slides/AmbassadorAndOrgSlides';
import { BpsAndOperationsSlide, ProjectsSlide } from './components/slides/DataAndProjectsSlides';
import { CertificationsSlide, AwardsSlide, ClosingSlide } from './components/slides/CertsAwardsClosingSlides';
import { deckContent, profile, slideLabels } from './data/deckData';

export default function App() {
  const [lang, setLang] = useState('id');
  const [deckMode, setDeckMode] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  const copy = deckContent[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Track visible slide while in vertical scroll mode
  useEffect(() => {
    if (deckMode) return;
    const onScroll = () => {
      let current = 0;
      slideLabels.forEach((s, idx) => {
        const el = document.getElementById(s.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200) current = idx;
        }
      });
      setActiveSlide(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [deckMode]);

  const handleSelectSlide = useCallback(
    (idx) => {
      const clamped = Math.max(0, Math.min(slideLabels.length - 1, idx));
      setActiveSlide(clamped);
      if (!deckMode) {
        const target = document.getElementById(slideLabels[clamped].id);
        target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [deckMode]
  );

  // Keyboard arrow navigation in Slide Mode
  useEffect(() => {
    if (!deckMode) return;
    const onKeyDown = (e) => {
      if (e.key === 'ArrowRight') handleSelectSlide(activeSlide + 1);
      if (e.key === 'ArrowLeft') handleSelectSlide(activeSlide - 1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [deckMode, activeSlide, handleSelectSlide]);

  const slides = [
    <CoverSlide key="cover" copy={copy.cover} />,
    <AboutSlide key="slide-01" copy={copy.about} />,
    <SkillsSlide key="slide-02" copy={copy.skills} />,
    <PublicationsSlide key="slide-03" copy={copy.publications} />,
    <AmbassadorSlide key="slide-04" copy={copy.ambassador} />,
    <OrganizationsSlide key="slide-05" copy={copy.organizations} />,
    <BpsAndOperationsSlide key="slide-06" copy={copy.bpsOr} />,
    <ProjectsSlide key="slide-07" copy={copy.projects} />,
    <CertificationsSlide key="slide-08" copy={copy.certifications} />,
    <AwardsSlide key="slide-09" copy={copy.awards} />,
    <ClosingSlide key="slide-end" copy={copy.closing} />,
  ];

  return (
    <div className="min-h-screen bg-[var(--desk-bg)] text-[var(--ink)] flex flex-col">
      <DeckHeader
        lang={lang}
        setLang={setLang}
        deckMode={deckMode}
        setDeckMode={setDeckMode}
        activeSlide={activeSlide}
        onSelectSlide={handleSelectSlide}
        copy={copy.topbar}
      />

      {/* Main Slide Canvas */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {deckMode ? (
          <div className="relative">
            {slides[activeSlide]}

            {/* Carousel Controls like reference viewer */}
            <div className="no-print mt-6 flex items-center justify-between gap-4">
              <button
                onClick={() => handleSelectSlide(activeSlide - 1)}
                disabled={activeSlide === 0}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[var(--border)] text-xs font-semibold text-[var(--ink)] disabled:opacity-40 hover:border-[var(--royal)] transition-colors cursor-pointer disabled:cursor-not-allowed shadow-2xs"
              >
                <ChevronLeft size={15} />
                <span>Prev</span>
              </button>

              <div className="flex items-center gap-1.5">
                {slideLabels.map((s, idx) => (
                  <button
                    key={s.id}
                    onClick={() => handleSelectSlide(idx)}
                    aria-label={`Slide ${s.num}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      activeSlide === idx
                        ? 'w-6 bg-[var(--royal)]'
                        : 'w-2 bg-[var(--border-strong)] hover:bg-[var(--royal)]/50'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={() => handleSelectSlide(activeSlide + 1)}
                disabled={activeSlide === slides.length - 1}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[var(--border)] text-xs font-semibold text-[var(--ink)] disabled:opacity-40 hover:border-[var(--royal)] transition-colors cursor-pointer disabled:cursor-not-allowed shadow-2xs"
              >
                <span>Next</span>
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-8 sm:space-y-10">{slides}</div>
        )}
      </main>

      {/* Bottom Portfolio Caption like reference screenshots */}
      <footer className="no-print py-6 text-center text-xs text-[var(--ink-muted)]">
        <div className="font-medium">
          Creative Portfolio @{profile.domain} · {profile.name}
        </div>
      </footer>
    </div>
  );
}
