import React from 'react';
import { Award, BookOpen, Globe, Medal, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function Achievements() {
  const honors = [
    {
      id: 1,
      title: 'ASEAN Data Science Explorers 2025 - National Finalist',
      organizer: 'SAP & ASEAN Foundation (Brunei Darussalam)',
      year: '2025',
      type: 'Kompetisi Regional',
      description: 'Terpilih sebagai finalis nasional mewakili Indonesia dalam kompetisi data analytics tingkat Asia Tenggara berbasis SAP Analytics Cloud.',
      icon: Award,
      badgeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/30'
    },
    {
      id: 2,
      title: 'Presenter Paper Riset Konferensi Nasional Teknik Industri X',
      organizer: 'Universitas Sumatera Utara',
      year: '2026',
      type: 'Publikasi Ilmiah',
      description: 'Penulis & pemapar riset "Pengembangan dan Perancangan Produk NeuroFlex Smart Menggunakan Metode Nigel Cross".',
      icon: BookOpen,
      badgeColor: 'text-teal-400 bg-teal-500/10 border-teal-500/30'
    },
    {
      id: 3,
      title: 'Google Student Ambassador (GSA) 2026',
      organizer: 'Google Indonesia',
      year: '2026',
      type: 'Kepemimpinan Teknologi',
      description: 'Memimpin inisiatif teknologi kecerdasan buatan (AI) dan literasi digital di lingkungan universitas.',
      icon: Medal,
      badgeColor: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30'
    }
  ];

  const certifications = [
    'Pembinaan Agen Statistik 2.0: Data Anti Boring dengan Storytelling (BPS Sumut 2026)',
    'Introduction to Data Science with Python – DQLab (2026)',
    'Career Bootcamp: Re-Building Opportunities in Tomorrow\'s Green Careers (SRE ITS 2026)',
    'Pelatihan Nasional Jago Canva dari Nol: Desain Cepat & Profesional (Edukasa 2026)',
    'React Core & Tailwind CSS Study Jams (2026) & DevFest Medan (GDG 2025)',
    'OSN-K & OSN-P Certificates in Astronomy (2023)'
  ];

  return (
    <section id="achievements" className="py-24 relative bg-slate-900/40 border-y border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 mb-3">
            <Medal className="w-3.5 h-3.5" />
            Recognition & Credentials
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Prestasi, Riset & <span className="text-gradient">Sertifikasi</span>
          </h2>
          <p className="text-slate-400 text-sm mt-2">
            Pengakuan kompetensi teknis, publikasi karya ilmiah, serta lisensi profesional.
          </p>
        </div>

        {/* Featured Honors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {honors.map((item) => {
            const IconComp = item.icon;
            return (
              <div
                key={item.id}
                className="p-6 rounded-2xl glass-panel border border-slate-800 hover:border-teal-500/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border ${item.badgeColor}`}>
                      {item.type}
                    </span>
                    <span className="text-xs font-semibold text-slate-400">{item.year}</span>
                  </div>

                  <div className="flex items-start gap-3 mb-3">
                    <div className="p-2 rounded-xl bg-slate-900 border border-slate-700/60 text-teal-400 shrink-0">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white leading-snug">{item.title}</h3>
                      <p className="text-xs text-teal-400 font-medium">{item.organizer}</p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed mt-2">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center gap-1.5 text-[11px] text-emerald-400 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Verified Credentials</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Certifications & Language Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Certifications Column */}
          <div className="lg:col-span-8 p-6 sm:p-8 rounded-2xl glass-panel border border-slate-800">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-teal-400" />
              Sertifikasi & Pelatihan Khusus
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {certifications.map((cert, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-slate-200 flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-400 shrink-0 mt-1.5"></span>
                  <span className="leading-snug">{cert}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Language Proficiency Column */}
          <div className="lg:col-span-4 p-6 sm:p-8 rounded-2xl glass-panel border border-slate-800 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Globe className="w-5 h-5 text-cyan-400" />
                Kemampuan Bahasa
              </h3>
              
              <div className="space-y-4">
                <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="flex justify-between text-xs font-bold text-white mb-1">
                    <span>Bahasa Indonesia (Native)</span>
                    <span className="text-emerald-400">UKBI Score: 693</span>
                  </div>
                  <p className="text-[11px] text-slate-400">Tingkat Kemahiran: Sangat Unggul (Certified)</p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="flex justify-between text-xs font-bold text-white mb-1">
                    <span>English (Intermediate)</span>
                    <span className="text-cyan-400">Professional</span>
                  </div>
                  <p className="text-[11px] text-slate-400">Digunakan efektif pada lingkungan kerja bilingual & komunikasi publik.</p>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
