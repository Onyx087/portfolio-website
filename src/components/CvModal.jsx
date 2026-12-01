import { useEffect } from 'react';
import { X, Printer } from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function CvModal({ isOpen, onClose, lang }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/65 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Printable Curriculum Vitae"
    >
      <div
        className="print-only-sheet w-full max-w-3xl max-h-[92vh] flex flex-col rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Toolbar (hidden during print) */}
        <div className="no-print px-6 py-3.5 border-b border-[var(--border)] bg-[var(--bg-elevated)] flex items-center justify-between gap-4">
          <div className="font-mono-tech text-xs text-[var(--ink-muted)]">
            CURRICULUM VITAE // {profile.name.toUpperCase()}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-[var(--ink)] text-[var(--bg)] hover:bg-[var(--accent)] text-xs font-medium transition-colors cursor-pointer"
            >
              <Printer size={14} />
              <span>{lang === 'id' ? 'Cetak / Simpan PDF' : 'Print / Save as PDF'}</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-md border border-[var(--border)] bg-[var(--bg)] text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
              aria-label="Close resume"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Printable ATS-Friendly Resume Body */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-6 text-[var(--ink)] bg-[var(--bg)]">
          {/* Header */}
          <header className="border-b border-[var(--border-strong)] pb-4">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              {profile.name}
            </h2>
            <p className="text-sm font-medium text-[var(--accent)] mt-0.5">
              Industrial Engineering Undergraduate · Universitas Sumatera Utara
            </p>
            <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-[var(--ink-muted)] mt-2 font-mono-tech">
              <span>{profile.email}</span>
              <span>·</span>
              <span>{profile.phone}</span>
              <span>·</span>
              <span>{profile.location}</span>
              <span>·</span>
              <span>linkedin.com/in/fayiz-afif</span>
              <span>·</span>
              <span>github.com/Onyx087</span>
            </div>
          </header>

          {/* Education */}
          <section>
            <h3 className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)] border-b border-[var(--border)] pb-1 mb-2.5">
              Education
            </h3>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <div className="text-sm font-bold">{profile.degree}</div>
                <div className="text-xs text-[var(--ink-muted)]">{profile.university}</div>
              </div>
              <div className="text-right font-mono-tech text-xs">
                <span className="font-semibold">GPA: {profile.gpa} / {profile.gpaScale}</span>
                <span className="text-[var(--ink-subtle)] block">Expected {profile.gradYear}</span>
              </div>
            </div>
          </section>

          {/* Experience */}
          <section>
            <h3 className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)] border-b border-[var(--border)] pb-1 mb-3">
              Selected Experience &amp; Leadership
            </h3>
            <div className="space-y-3.5 text-xs">
              <div>
                <div className="flex justify-between font-bold">
                  <span>Google Student Ambassador 2026 — Google Indonesia</span>
                  <span className="font-mono-tech text-[11px] text-[var(--ink-subtle)]">Apr 2026 – Present</span>
                </div>
                <p className="text-[var(--ink-muted)] mt-0.5 leading-relaxed">
                  Spearheaded campus AI &amp; digital literacy initiatives engaging 100+ students; organized 2 workshops increasing tech adoption &amp; community engagement by 85%.
                </p>
              </div>

              <div>
                <div className="flex justify-between font-bold">
                  <span>Statistics Agent — Badan Pusat Statistik (BPS) Sumatera Utara</span>
                  <span className="font-mono-tech text-[11px] text-[var(--ink-subtle)]">Apr 2026 – Present</span>
                </div>
                <p className="text-[var(--ink-muted)] mt-0.5 leading-relaxed">
                  Analyzed university indicator datasets via Python, SPSS, and Excel (85% reporting accuracy); delivered statistical consulting to 500+ students &amp; academics; co-authored 5 periodic reports.
                </p>
              </div>

              <div>
                <div className="flex justify-between font-bold">
                  <span>Head of Innovation — Society of Renewable Energy (SRE) USU</span>
                  <span className="font-mono-tech text-[11px] text-[var(--ink-subtle)]">Jan 2026 – Present</span>
                </div>
                <p className="text-[var(--ink-muted)] mt-0.5 leading-relaxed">
                  Directed 6-person innovation division across 7 campaigns (Re-Thinks: 200+ users educated, Re-Search: 1 scientific publication, SRE Warriors: 4 research teams for BPDP &amp; 12th UTU Awards).
                </p>
              </div>

              <div>
                <div className="flex justify-between font-bold">
                  <span>Event Coordinator — PAMBUK TI USU 2025 (HIMTI FT USU)</span>
                  <span className="font-mono-tech text-[11px] text-[var(--ink-subtle)]">May – Oct 2025</span>
                </div>
                <p className="text-[var(--ink-muted)] mt-0.5 leading-relaxed">
                  Led 25-member committee, secured 5 book publisher partnerships, and attracted 150+ attendees (85% above target).
                </p>
              </div>
            </div>
          </section>

          {/* Key Projects & Publications */}
          <section>
            <h3 className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)] border-b border-[var(--border)] pb-1 mb-3">
              Key Engineering &amp; Data Projects
            </h3>
            <ul className="space-y-1.5 text-xs text-[var(--ink-muted)]">
              <li>
                <strong className="text-[var(--ink)]">NeuroFlex Smart (2026):</strong> Rehabilitative smart sandal &amp; Nigel Cross ergonomic design; presented at 10th National Conference on Industrial Engineering (USU).
              </li>
              <li>
                <strong className="text-[var(--ink)]">ASEAN Data Science Explorers (2025):</strong> 4th Place National Finalist (SAP &amp; ASEAN Foundation, Brunei Darussalam National Finals track).
              </li>
              <li>
                <strong className="text-[var(--ink)]">MYCOWAVE &amp; UMKM Operations Research (2025):</strong> Mycelium biodegradable acoustic panels and Python (SciPy/PuLP) LP/GP production optimization models.
              </li>
            </ul>
          </section>

          {/* Skills & Languages */}
          <section>
            <h3 className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)] border-b border-[var(--border)] pb-1 mb-2.5">
              Technical Skills &amp; Languages
            </h3>
            <div className="text-xs text-[var(--ink-muted)] space-y-1">
              <p>
                <strong className="text-[var(--ink)]">Engineering &amp; CAD:</strong> AutoCAD, SolidWorks, 3D Scanning, Ergonomic Workstation Design, Nigel Cross Method
              </p>
              <p>
                <strong className="text-[var(--ink)]">Data &amp; Development:</strong> Python (SciPy, PuLP), R, SPSS, Minitab, JavaScript, React, Tailwind CSS, Git
              </p>
              <p>
                <strong className="text-[var(--ink)]">Languages:</strong> Indonesian (Native · UKBI Certified Score 693 / Sangat Unggul), English (Professional Working Proficiency)
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
