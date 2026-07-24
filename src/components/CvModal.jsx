import React, { useState } from 'react';
import { X, Download, ExternalLink, CheckCircle2, FileText, Sparkles, Mail } from 'lucide-react';

export default function CvModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopyLink = () => {
    navigator.clipboard.writeText('https://fayizafif.my.id');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      
      <div className="relative w-full max-w-lg bg-[#0f172a] border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 bg-slate-900/90 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/30">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Curriculum Vitae Overview</h3>
              <p className="text-xs text-teal-400 font-medium">Fayiz Afif — Industrial Engineer</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-5 text-slate-300 text-sm">
          
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-white">
              <span>RINGKASAN PROFIL AKADEMIK</span>
              <span className="text-teal-400">IPK 3.71 / 4.00</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Mahasiswa Teknik Industri USU (Lulus 2028). Google Student Ambassador 2026, Badan Pusat Statistik Agent, Head of Innovation SRE USU, dan Finalis Nasional ASEAN Data Science Explorers 2025.
            </p>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Dokumen & Tautan CV Resmi:</span>
            
            <a
              href="https://fayizafif.my.id"
              target="_blank"
              rel="noreferrer"
              className="w-full p-3.5 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white font-bold text-xs flex items-center justify-between shadow-lg shadow-teal-500/20 transition-all"
            >
              <div className="flex items-center gap-2">
                <Download className="w-4 h-4" />
                <span>Buka / Unduh Full Resume PDF (fayizafif.my.id)</span>
              </div>
              <ExternalLink className="w-4 h-4" />
            </a>

            <a
              href="https://linkedin.com/in/fayiz-afif"
              target="_blank"
              rel="noreferrer"
              className="w-full p-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 font-semibold text-xs flex items-center justify-between transition-colors"
            >
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 fill-cyan-400" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                </svg>
                <span>Lihat Profil Lengkap di LinkedIn</span>
              </div>
              <ExternalLink className="w-4 h-4 text-slate-500" />
            </a>
          </div>

          {/* Quick Contact Line */}
          <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span>Kontak Direct:</span>
            <a href="mailto:fayizafif6@gmail.com" className="text-teal-400 font-medium hover:underline flex items-center gap-1">
              <Mail className="w-3.5 h-3.5" />
              fayizafif6@gmail.com
            </a>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-900/90 border-t border-slate-800 flex items-center justify-between">
          <button
            onClick={handleCopyLink}
            className="text-xs font-semibold text-teal-400 hover:text-teal-300 transition-colors"
          >
            {copied ? '✓ Link Portofolio Menyalin' : 'Salin Tautan Portofolio'}
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold bg-slate-800 text-white rounded-xl hover:bg-slate-700 transition-colors"
          >
            Tutup
          </button>
        </div>

      </div>
    </div>
  );
}
