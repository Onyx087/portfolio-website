import React from 'react';
import { ArrowRight, Sparkles, Award, FileText, Mail, Globe, CheckCircle2, TrendingUp } from 'lucide-react';

export default function Hero({ onOpenCvModal }) {
  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      
      {/* Background Decorative Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-teal-500/15 blur-[130px] rounded-full pointer-events-none -z-10 animate-pulse-slow"></div>
      <div className="absolute top-1/3 right-10 w-[400px] h-[300px] bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Status Pills */}
            <div className="inline-flex flex-wrap items-center gap-2 mb-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-teal-500/10 text-teal-300 border border-teal-500/30">
                <Sparkles className="w-3.5 h-3.5 text-teal-400" />
                Google Student Ambassador 2026
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                <Award className="w-3.5 h-3.5 text-cyan-400" />
                IPK 3.71 / 4.00 — USU
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15] mb-6">
              Transforming <span className="text-gradient">Complex Data</span> & Engineering Principles into <span className="text-white underline decoration-teal-500/60 underline-offset-8">Scalable Solutions</span>.
            </h1>

            {/* Sub-headline */}
            <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed mb-8 max-w-2xl">
              Halo! Saya <span className="text-white font-semibold">Fayiz Afif</span>, mahasiswa Teknik Industri di Universitas Sumatera Utara & Head of Innovation SRE USU. Saya menggabungkan <span className="text-teal-300 font-medium">data analytics kuantitatif</span>, <span className="text-teal-300 font-medium">perancangan produk ergonomis</span>, dan pendekatan sistemik untuk mendorong efisiensi serta keputusan berbasis bukti.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto mb-10">
              <a
                href="#projects"
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-gradient-to-r from-teal-500 via-teal-600 to-cyan-600 text-white font-bold text-sm shadow-xl shadow-teal-500/25 hover:shadow-teal-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group"
              >
                <span>Jelajahi Proyek Dampak</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                onClick={onOpenCvModal}
                className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-slate-900/80 hover:bg-slate-800 text-slate-200 border border-slate-700/80 hover:border-teal-500/50 font-semibold text-sm transition-all flex items-center justify-center gap-2"
              >
                <FileText className="w-4 h-4 text-teal-400" />
                <span>Unduh Ringkasan CV</span>
              </button>
            </div>

            {/* Key Skill Tags */}
            <div className="flex items-center gap-3 pt-4 border-t border-slate-800/80 w-full">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Expertise Focus:</span>
              <div className="flex flex-wrap gap-2">
                {['Python & R', 'SolidWorks & CAD', 'Statistical Modeling', 'Nigel Cross Method', 'React & Tailwind'].map((skill) => (
                  <span key={skill} className="px-2.5 py-1 text-[11px] font-medium bg-slate-800/60 text-slate-300 rounded-md border border-slate-700/50">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Visual Card Highlight */}
          <div className="lg:col-span-5 relative">
            
            {/* Main Interactive Glass Card */}
            <div className="relative rounded-2xl glass-panel p-6 sm:p-8 shadow-2xl border border-slate-700/60 glow-teal">
              
              {/* Profile Header */}
              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-800">
                <div className="relative">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-teal-500 to-cyan-400 p-[2px] shadow-lg">
                    <div className="w-full h-full bg-slate-900 rounded-[14px] flex items-center justify-center text-xl font-bold text-teal-400">
                      FA
                    </div>
                  </div>
                  <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-slate-900 flex items-center justify-center text-[10px] text-white font-bold" title="Available for opportunities">
                    ✓
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white">Fayiz Afif</h3>
                  <p className="text-xs text-teal-400 font-medium">Industrial Engineering '28</p>
                  <p className="text-xs text-slate-400">Universitas Sumatera Utara</p>
                </div>
              </div>

              {/* Key Credentials Highlight Box */}
              <div className="space-y-3.5 mb-6">
                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                  <TrendingUp className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-semibold text-white">ASEAN Data Science Explorers 2025</h4>
                    <p className="text-[11px] text-slate-400">National Finalist Participant (Brunei Darussalam / SAP)</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-semibold text-white">Conference Presenter 2026</h4>
                    <p className="text-[11px] text-slate-400">10th National Conference on IE (NeuroFlex Smart Product)</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                  <Sparkles className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-semibold text-white">Badan Pusat Statistik Agent</h4>
                    <p className="text-[11px] text-slate-400">Consultant for 500+ academics in data analytics</p>
                  </div>
                </div>
              </div>

              {/* Social Channels Strip */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-800 text-slate-400">
                <span className="text-xs font-medium">Hubungi / Jejaring:</span>
                <div className="flex items-center gap-3">
                  <a
                    href="https://linkedin.com/in/fayiz-afif"
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-lg bg-slate-800/80 hover:bg-teal-500/20 hover:text-teal-400 transition-colors"
                    title="LinkedIn Profile"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                    </svg>
                  </a>
                  <a
                    href="https://github.com/Onyx087"
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-lg bg-slate-800/80 hover:bg-teal-500/20 hover:text-teal-400 transition-colors"
                    title="GitHub Repository"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/>
                    </svg>
                  </a>
                  <a
                    href="mailto:fayizafif6@gmail.com"
                    className="p-2 rounded-lg bg-slate-800/80 hover:bg-teal-500/20 hover:text-teal-400 transition-colors"
                    title="Send Email"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
