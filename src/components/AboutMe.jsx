import React from 'react';
import { UserCheck, GraduationCap, Target, Cpu, Lightbulb, Users2, ArrowUpRight } from 'lucide-react';

export default function AboutMe() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Narrative Storytelling */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-teal-500/10 text-teal-400 border border-teal-500/30 mb-3">
              <UserCheck className="w-3.5 h-3.5" />
              Professional Background
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-6">
              Memadukan Pendekatan <span className="text-gradient">Sistemik & Data Analytics</span>
            </h2>

            <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
              <p>
                Saya adalah mahasiswa Teknik Industri di <strong className="text-white">Universitas Sumatera Utara (IPK 3.71 / 4.00)</strong> yang berfokus pada optimasi sistem, analisis data kuantitatif, dan perancangan produk ergonomis yang berkelanjutan.
              </p>
              
              <p>
                Sebagai <strong className="text-teal-300">Google Student Ambassador 2026</strong> dan <strong className="text-teal-300">Head of Innovation di Society of Renewable Energy (SRE) USU</strong>, saya terbiasa memimpin tim lintas fungsi, mengelola alokasi sumber daya secara transparan, serta menginisiasi program edukasi teknologi yang berdampak pada peningkatan partisipasi komunitas hingga <strong className="text-white">85%</strong>.
              </p>

              <p>
                Pengalaman saya sebagai statistik agen di <strong className="text-white">Badan Pusat Statistik Provinsi Sumatera Utara</strong> melatih ketajaman saya dalam mengolah dataset skala besar (Python, SPSS, Minitab), memastikan presisi data hingga 85%, dan mendampingi 500+ mahasiswa serta akademisi dalam riset kuantitatif.
              </p>
            </div>

            {/* Target Industry Fit Grid */}
            <div className="mt-8 pt-6 border-t border-slate-800">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Target Industri Focus:</h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { name: 'Tech Startup', desc: 'Data & Growth Operations' },
                  { name: 'FMCG', desc: 'Supply Chain & Product Strategy' },
                  { name: 'Manufacturing', desc: 'Ergonomics & Efficiency' },
                  { name: 'Renewable Energy', desc: 'Sustainable Innovations' },
                ].map((ind, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                    <span className="text-xs font-bold text-teal-400 block">{ind.name}</span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">{ind.desc}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Academic & Leadership Highlights */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Education Card */}
            <div className="p-6 rounded-2xl glass-panel border border-slate-800">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/30">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Bachelor of Industrial Engineering</h3>
                  <p className="text-xs text-slate-400">Universitas Sumatera Utara | 2024 - 2028 (Graduation)</p>
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                <span className="text-xs text-slate-300 font-medium">Indeks Prestasi Kumulatif (IPK)</span>
                <span className="text-lg font-extrabold text-teal-400">3.71 / 4.00</span>
              </div>
            </div>

            {/* Leadership Roles Card */}
            <div className="p-6 rounded-2xl glass-panel border border-slate-800 space-y-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Users2 className="w-5 h-5 text-cyan-400" />
                Jejak Kepemimpinan & Organisasi
              </h3>

              <div className="space-y-3">
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-xs">
                  <div className="flex justify-between font-bold text-white">
                    <span>Google Student Ambassador 2026</span>
                    <span className="text-teal-400">April 2026 - Present</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">Google Indonesia • Menginisiasi literasi AI & digital untuk 100+ mahasiswa.</p>
                </div>

                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-xs">
                  <div className="flex justify-between font-bold text-white">
                    <span>Head of Innovation</span>
                    <span className="text-teal-400">Jan 2026 - Present</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">SRE Universitas Sumatera Utara • Memimpin 6 anggota divisi & 7 kampanye inovasi.</p>
                </div>

                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-xs">
                  <div className="flex justify-between font-bold text-white">
                    <span>Statistics Agent</span>
                    <span className="text-teal-400">April 2026 - Present</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">Badan Pusat Statistik Sumut • Konsultasi analitik & 5 laporan publikasi institusi.</p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
