import React from 'react';
import { ChevronUp, Heart, Sparkles } from 'lucide-react';

export default function Footer({ onOpenCvModal }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 py-12 relative text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-800/80">
          
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-teal-500/10 border border-teal-500/30 flex items-center justify-center font-bold text-teal-400 text-sm">
              FA
            </div>
            <div>
              <span className="font-bold text-white text-sm block">Fayiz Afif</span>
              <span className="text-[11px] text-slate-500">Industrial Engineering & Data Analytics</span>
            </div>
          </div>

          {/* Quick Nav */}
          <div className="flex flex-wrap items-center gap-6">
            <a href="#hero" className="hover:text-white transition-colors">Beranda</a>
            <a href="#projects" className="hover:text-white transition-colors">Proyek</a>
            <a href="#achievements" className="hover:text-white transition-colors">Prestasi</a>
            <a href="#about" className="hover:text-white transition-colors">Tentang</a>
            <a href="#skills" className="hover:text-white transition-colors">Keahlian</a>
            <button onClick={onOpenCvModal} className="text-teal-400 hover:text-teal-300 font-semibold transition-colors">
              Unduh CV
            </button>
          </div>

          {/* Scroll to Top */}
          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-colors flex items-center gap-1.5"
            title="Kembali ke atas"
          >
            <span>Atas</span>
            <ChevronUp className="w-4 h-4" />
          </button>
        </div>

        {/* Bottom Rights */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p>© {new Date().getFullYear()} Fayiz Afif. All rights reserved.</p>
          <p className="flex items-center gap-1">
            <span>Built for High-Impact Portfolios with React & Tailwind CSS</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
