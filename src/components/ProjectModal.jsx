import React from 'react';
import { X, ExternalLink, Calendar, Tag, CheckCircle, BarChart2, Layers, Award } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      
      {/* Modal Container */}
      <div className="relative w-full max-w-3xl bg-[#0f172a] border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-start justify-between p-6 bg-slate-900/80 border-b border-slate-800">
          <div className="pr-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-teal-500/10 text-teal-400 border border-teal-500/30 mb-2">
              <Tag className="w-3.5 h-3.5" />
              {project.category}
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">{project.title}</h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">{project.subtitle}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors shrink-0"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body - Scrollable */}
        <div className="p-6 overflow-y-auto space-y-6 text-slate-300 text-sm leading-relaxed">
          
          {/* Key Metrics Highlight Banner */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-teal-950/60 to-cyan-950/60 border border-teal-500/30 flex items-center gap-4">
            <Award className="w-8 h-8 text-teal-400 shrink-0" />
            <div>
              <span className="text-xs font-semibold text-teal-400 uppercase tracking-wider">Highlight Impact</span>
              <p className="text-sm font-bold text-white">{project.impactBadge}</p>
            </div>
          </div>

          {/* STAR Framework Breakdown */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-800 pb-2">
              Pendekatan STAR (Situation, Task, Action, Result)
            </h4>

            <div className="grid grid-cols-1 gap-4">
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase mb-1">
                  <span className="w-2 h-2 rounded-full bg-amber-400"></span> Situation (Situasi)
                </div>
                <p className="text-slate-300 text-xs sm:text-sm">{project.star.situation}</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                <div className="flex items-center gap-2 text-cyan-400 font-bold text-xs uppercase mb-1">
                  <span className="w-2 h-2 rounded-full bg-cyan-400"></span> Task (Tujuan & Tugas)
                </div>
                <p className="text-slate-300 text-xs sm:text-sm">{project.star.task}</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                <div className="flex items-center gap-2 text-teal-400 font-bold text-xs uppercase mb-1">
                  <span className="w-2 h-2 rounded-full bg-teal-400"></span> Action (Aksi & Eksekusi)
                </div>
                <ul className="list-disc list-inside space-y-1.5 text-slate-300 text-xs sm:text-sm">
                  {project.star.action.map((act, idx) => (
                    <li key={idx} className="leading-relaxed">{act}</li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/30">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase mb-1">
                  <CheckCircle className="w-4 h-4 text-emerald-400" /> Result & Quantitative Impact
                </div>
                <ul className="list-disc list-inside space-y-1.5 text-slate-200 text-xs sm:text-sm font-medium">
                  {project.star.result.map((res, idx) => (
                    <li key={idx} className="leading-relaxed">{res}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Tech Stack & Methods Used */}
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-800 pb-2 mb-3">
              Perangkat & Metodologi Kunci
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span key={tech} className="px-3 py-1 rounded-lg bg-slate-800 text-slate-200 text-xs font-medium border border-slate-700/60">
                  {tech}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-900/80 border-t border-slate-800 flex items-center justify-between">
          <span className="text-xs text-slate-400">Penyajian berbasis data & bukti eksekusi</span>
          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-semibold bg-slate-800 text-white rounded-xl hover:bg-slate-700 transition-colors"
          >
            Tutup Modal
          </button>
        </div>

      </div>
    </div>
  );
}
