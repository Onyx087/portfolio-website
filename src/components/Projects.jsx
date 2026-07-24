import React, { useState } from 'react';
import { ArrowUpRight, BarChart3, Layers, Lightbulb, ExternalLink, Sparkles, Filter, CheckCircle2 } from 'lucide-react';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [selectedProject, setSelectedProject] = useState(null);

  const projectsData = [
    {
      id: 'neuroflex',
      title: 'NeuroFlex Smart Product Design & Research',
      subtitle: '10th National Conference on Industrial Engineering 2026',
      category: 'Product Design & Ergonomics',
      impactBadge: 'Presenter Paper Konferensi Nasional & Prototype Ergonomis',
      description: 'Pengembangan produk stasiun kerja cerdas berbasis metode Nigel Cross dan pemrosesan data antropometri presisi tinggi.',
      techStack: ['SolidWorks', 'AutoCAD', 'Nigel Cross Method', 'Anthropometric Data', '3D Modeling', 'Workstation Design'],
      star: {
        situation: 'Perangkat stasiun kerja konvensional belum mampu mengakomodasi variabilitas antropometri individu secara presisi, yang berisiko memicu cedera muskuloskeletal dan menurunkan produktivitas.',
        task: 'Merancang produk NeuroFlex Smart dengan pendekatan sistemik Nigel Cross untuk memastikan kenyamanan ergonomis dan evaluasi parametrik produk.',
        action: [
          'Mengimplementasikan 7 tahapan Nigel Cross (clarifying objectives, establishing functions, setting requirements, hingga evaluating alternatives).',
          'Mengolah data antropometri untuk standardisasi dimensi 3D CAD di SolidWorks & AutoCAD.',
          'Menyusun paper ilmiah komprehensif untuk dipresentasikan pada 10th National Conference on Industrial Engineering 2026.'
        ],
        result: [
          'Berhasil lolos seleksi dan mempresentasikan riset di Konferensi Nasional Teknik Industri X.',
          'Menghasilkan blueprint desain produk berstandar antropometri tinggi yang siap dimanufaktur.'
        ]
      }
    },
    {
      id: 'bps-analytics',
      title: 'Large-Scale Dataset Analytics & Methodology Consulting',
      subtitle: 'Badan Pusat Statistik Provinsi Sumatera Utara',
      category: 'Data Science & Analytics',
      impactBadge: 'Akurasi Data 85% & Pendampingan untuk 500+ Akademisi',
      description: 'Pengolahan dataset besar indikator perguruan tinggi dan pemberian jasa konsultasi metodologi statistik untuk keputusan berbasis data.',
      techStack: ['Python', 'R', 'SPSS', 'Minitab', 'Quantitative Research', 'Statistical Analysis', 'Excel Advanced'],
      star: {
        situation: 'Pelaporan indikator pendidikan tinggi membutuhkan tingkat validitas dan akurasi data yang sangat tinggi untuk pelaporan resmi institusi.',
        task: 'Mengolah dataset skala besar, menyusun 5 laporan periodik, dan memfasilitasi kebutuhan analitis mahasiswa serta akademisi.',
        action: [
          'Menggunakan Python, SPSS, dan Minitab untuk data cleaning, analisis regresi, dan manipulasi data kuantitatif.',
          'Memberikan bantuan metodologi statistik langsung untuk penyelesaian riset dan skripsi 500+ mahasiswa.',
          'Menyusun 5 laporan analisis data periodik untuk optimalisasi data-driven decision making.'
        ],
        result: [
          'Mencapai tingkat akurasi data 85% untuk pelaporan institusional Badan Pusat Statistik.',
          'Memfasilitasi penyelesaian tugas akhir dan riset kuantitatif bagi 500+ akademisi.'
        ]
      }
    },
    {
      id: 'sre-gsa-innovation',
      title: 'Renewable Energy & Digital AI Literacy Campaigns',
      subtitle: 'Society of Renewable Energy USU & Google Student Ambassador',
      category: 'Leadership & Inovasi',
      impactBadge: '85% Technology Adoption Boost & 200+ Active Users',
      description: 'Kepemimpinan divisi inovasi dalam mengeksekusi program Re-Thinks, Re-Search, serta pembinaan tim SRE Warriors.',
      techStack: ['Project Management', 'Strategic Communication', 'Public Relations', 'Notion Workspace', 'Cross-Functional Leadership'],
      star: {
        situation: 'Rendahnya literasi digital terkait kecerdasan buatan (AI) dan kurangnya adopsi tren energi terbarukan di kalangan generasi muda.',
        task: 'Memimpin 6 anggota divisi inovasi untuk merancang program edukasi publik dan membentuk kultur kompetisi riset.',
        action: [
          'Mengeksekusi 7 kampanye strategis termasuk inisiatif digital "Re-Thinks" dan program edukasi publik "Re-Search".',
          'Membentuk "SRE Warriors" yang menaungi 4 tim riset khusus untuk berkompetisi di BPDP Research Grant 2026 & 12th UTU Awards.',
          'Menyelenggarakan workshop kecerdasan buatan sebagai Google Student Ambassador 2026.'
        ],
        result: [
          'Meningkatkan adopsi teknologi dan partisipasi komunitas sebesar 85%.',
          'Mengedukasi 200+ pengguna tentang tren energi terbarukan dan menerbitkan 1 jurnal ilmiah.',
          'Melibatkan 100+ mahasiswa dalam inisiatif digital AI Google.'
        ]
      }
    },
    {
      id: 'pambuk-2025',
      title: 'Operational Logistics & Book Fair Event Coordination',
      subtitle: 'PAMBUK TI USU 2025 (Buku & Literasi Akademik)',
      category: 'Product Design & Ergonomics',
      impactBadge: 'Exceeded Target by 85% & 150+ Attendees',
      description: 'Manajemen alur kerja operasional, kemitraan vendor penerbit, dan eksekusi event akademik mahasiswa Teknik Industri.',
      techStack: ['Operational Workflow', 'Vendor Logistics', 'Budget Planning', 'Stakeholder Management', 'Public Relations'],
      star: {
        situation: 'Diperlukan pameran literasi akademik skala besar untuk mendukung kebutuhan referensi mahasiswa Teknik Industri.',
        task: 'Memimpin panitia 25 anggota dalam merencanakan alur operasional, negosiasi vendor, dan manajemen logistik.',
        action: [
          'Mengamankan kemitraan strategis dengan 5 penerbit buku utama.',
          'Mengoptimalkan desain tata letak (layout) dan alur pengunjung untuk kenyamanan ekosistem acara.',
          'Mengeksekusi strategi promosi terarah di lingkungan kampus.'
        ],
        result: [
          'Menarik 150+ mahasiswa dan akademisi (melampaui target kehadiran awal sebesar 85%).',
          'Manajemen operasional berjalan tanpa kendala logistik dengan alokasi anggaran 100% transparan.'
        ]
      }
    }
  ];

  const categories = ['Semua', 'Data Science & Analytics', 'Product Design & Ergonomics', 'Leadership & Inovasi'];

  const filteredProjects = activeCategory === 'Semua' 
    ? projectsData 
    : projectsData.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-slate-800">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-teal-500/10 text-teal-400 border border-teal-500/30 mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Impact-Driven Case Studies
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Highlight <span className="text-gradient">Proyek & Riset</span>
            </h2>
            <p className="text-slate-400 text-sm mt-2 max-w-xl">
              Setiap proyek dirancang menggunakan metode kuantitatif, analisis sistem, dan eksekusi berbasis data untuk memberikan dampak nyata.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2 mt-6 md:mt-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
                  activeCategory === cat
                    ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/25 font-bold'
                    : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group relative rounded-2xl glass-panel p-6 sm:p-8 flex flex-col justify-between border border-slate-800/80 hover:border-teal-500/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-teal-500/10 cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              <div>
                {/* Header Tag & Subtitle */}
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-slate-800 text-teal-400 border border-slate-700/60">
                    {project.category}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">Metode STAR</span>
                </div>

                {/* Title & Description */}
                <h3 className="text-xl font-bold text-white group-hover:text-teal-300 transition-colors leading-snug mb-2">
                  {project.title}
                </h3>
                <p className="text-xs text-teal-400 font-medium mb-3">{project.subtitle}</p>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Impact Highlight Badge */}
                <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 flex items-start gap-2.5 mb-6">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-xs font-semibold text-slate-200">{project.impactBadge}</span>
                </div>
              </div>

              {/* Tech Stack Pills & Action Trigger */}
              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <div className="flex flex-wrap gap-1.5 max-w-[75%]">
                  {project.techStack.slice(0, 3).map((tech) => (
                    <span key={tech} className="px-2 py-0.5 rounded text-[10px] bg-slate-800/80 text-slate-400">
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 3 && (
                    <span className="px-2 py-0.5 rounded text-[10px] bg-slate-800 text-slate-500">
                      +{project.techStack.length - 3} lagi
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1 text-xs font-bold text-teal-400 group-hover:translate-x-1 transition-transform">
                  <span>Detail STAR</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Detail Modal Component */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
