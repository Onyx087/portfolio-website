export const profile = {
  name: 'Fayiz Afif',
  role: 'Industrial Engineering Undergraduate',
  university: 'Universitas Sumatera Utara',
  gpa: '3.71',
  email: 'fayizafif6@gmail.com',
  phone: '+62 895-2223-9551',
  phoneRaw: '6289522239551',
  linkedin: 'https://linkedin.com/in/fayiz-afif',
  linkedinDisplay: 'linkedin.com/in/fayiz-afif',
  github: 'https://github.com/Onyx087',
  githubDisplay: 'github.com/Onyx087',
  domain: 'fayizafif.my.id',
  location: 'Medan, North Sumatra',
};

export const slideLabels = [
  { id: 'cover', num: '00', en: 'Cover', idLabel: 'Sampul' },
  { id: 'slide-01', num: '01', en: 'About Me', idLabel: 'Tentang Saya' },
  { id: 'slide-02', num: '02', en: 'Skills & Tools', idLabel: 'Keahlian' },
  { id: 'slide-03', num: '03', en: 'Publications', idLabel: 'Publikasi' },
  { id: 'slide-04', num: '04', en: 'Google Ambassador', idLabel: 'Google Ambassador' },
  { id: 'slide-05', num: '05', en: 'Organizations', idLabel: 'Organisasi' },
  { id: 'slide-06', num: '06', en: 'BPS & Operations', idLabel: 'BPS & Riset Operasi' },
  { id: 'slide-07', num: '07', en: 'Projects', idLabel: 'Proyek' },
  { id: 'slide-08', num: '08', en: 'Certifications', idLabel: 'Sertifikasi' },
  { id: 'slide-09', num: '09', en: 'Awards', idLabel: 'Penghargaan' },
  { id: 'slide-end', num: '10', en: 'Contact', idLabel: 'Kontak' },
];

export const deckContent = {
  id: {
    topbar: {
      brand: 'Creative Portfolio',
      printBtn: 'Simpan PDF',
      viewModeAll: 'Semua Slide',
      viewModeDeck: 'Mode Slide',
    },
    cover: {
      title: 'Portofolio',
      subtitle: 'Fayiz Afif — Teknik Industri',
      tags: ['DATA ANALYTICS', 'PRODUCT DESIGN', 'OPERATIONS RESEARCH'],
      badge: 'USU · IPK 3.71',
    },
    about: {
      title: 'About Me',
      paragraphs: [
        'Mahasiswa S1 Teknik Industri di Universitas Sumatera Utara (IPK 3.71 / 4.00) dengan fokus pada persimpangan antara analitik data kuantitatif, desain produk ergonomis, dan inovasi berkelanjutan.',
        'Terpilih sebagai Google Student Ambassador 2026, Head of Innovation di Society of Renewable Energy (SRE) USU, serta Agen Statistik di Badan Pusat Statistik (BPS) Sumatera Utara—mendampingi 500+ akademisi dalam pengolahan data.',
        'Finalis Nasional ASEAN Data Science Explorers 2025 (Juara 4 Nasional) dan pemakalah pada Konferensi Nasional Teknik Industri X (2026). Terbiasa menerjemahkan permasalahan sistem yang kompleks menjadi solusi efisien dan terukur.',
      ],
      certHeading: 'Pemakalah Konferensi Nasional Teknik Industri X',
      certTitle: 'SERTIFIKAT PEMAKALAH',
      certSub: 'Pengembangan Produk NeuroFlex Smart · Metode Nigel Cross (2026)',
      uniName: 'Universitas Sumatera Utara',
      gpaLabel: 'Indeks Prestasi Kumulatif',
    },
    skills: {
      softTitle: 'Soft Skills',
      softList: [
        'Analytical Problem-Solving',
        'Critical Systems Thinking',
        'Cross-Functional Leadership',
        'Financial Planning & Management',
        'Public Relations & Communication',
        'Team & Event Coordination',
        'Adaptability & Fast Learner',
      ],
      hardTitle: 'Hard Skills',
      hardList: [
        'Statistical & Quantitative Analysis',
        'Linear & Goal Programming (OR)',
        '3D Modeling & Product Prototyping',
        'Anthropometric Data Processing',
        'Ergonomic Workstation Design',
        '3D Scanning & CAD Assembly',
        'Frontend Web Development',
      ],
      toolsTitle: 'Technical Tools',
      toolGroups: [
        {
          label: 'Data Analysis & Research',
          items: [
            { name: 'Python', badge: 'Py', color: '#1458A8' },
            { name: 'R', badge: 'R', color: '#276DC3' },
            { name: 'SPSS', badge: 'Σ', color: '#0F766E' },
            { name: 'Minitab', badge: 'Mt', color: '#16A34A' },
            { name: 'Excel', badge: 'XL', color: '#15803D' },
          ],
        },
        {
          label: 'Engineering & CAD',
          items: [
            { name: 'AutoCAD', badge: 'AC', color: '#B91C1C' },
            { name: 'SolidWorks', badge: 'SW', color: '#DC2626' },
            { name: '3D Scan', badge: '3D', color: '#0284C7' },
            { name: 'Nigel Cross', badge: 'NC', color: '#1458A8' },
          ],
        },
        {
          label: 'Web & Productivity',
          items: [
            { name: 'React', badge: 'Re', color: '#0891B2' },
            { name: 'Tailwind', badge: 'TW', color: '#0284C7' },
            { name: 'JavaScript', badge: 'JS', color: '#CA8A04' },
            { name: 'Notion', badge: 'N', color: '#1F2937' },
            { name: 'Git', badge: 'Git', color: '#EA580C' },
          ],
        },
      ],
    },
    publications: {
      leftTitle: 'Competitions & Reports',
      rightTitle: 'Scientific Publications',
      itemsLeft: [
        {
          org: 'ASEAN Data Science Explorers 2025',
          role: 'National Finals Participant (Brunei Darussalam Track) · Juara 4 Nasional',
          summary: 'Diselenggarakan oleh SAP & ASEAN Foundation. Menganalisis indikator keberlanjutan regional serta mempresentasikan rekomendasi berbasis data.',
          tag: '4th Place National',
        },
        {
          org: 'Badan Pusat Statistik (BPS) Sumut 2026',
          role: '5 Laporan Analisis Data Periodik Perguruan Tinggi',
          summary: 'Mengelola dan memvalidasi dataset indikator universitas dengan akurasi pelaporan 85% guna mendukung keputusan berbasis bukti.',
          tag: '85% Accuracy',
        },
      ],
      paperHeader: '10th National Conference on Industrial Engineering (2026)',
      paperTitle: '“Pengembangan dan Perancangan Produk NeuroFlex Smart Menggunakan Metode Nigel Cross”',
      paperCol1Title: 'Masalah & Tujuan Desain',
      paperCol1Text:
        'Alas kaki rehabilitasi konvensional belum mengakomodasi variasi antropometri pengguna serta tidak merekam pembebanan telapak kaki secara real-time.',
      paperCol2Title: 'Metodologi & Luaran',
      paperCol2Text:
        'Menerapkan 7 tahap metode Nigel Cross (clarifying objectives hingga weighted evaluation) yang dipadukan dengan olah data antropometri dan CAD SolidWorks/AutoCAD.',
      journalTitle: 'Publikasi Riset Organisasi · SRE USU (2026)',
      journalDesc: 'Mendorong luaran akademik melalui program “Re-Search” dan berhasil menerbitkan 1 publikasi ilmiah organisasi sejak Februari 2026.',
    },
    ambassador: {
      title: 'Google Student Ambassador',
      batch: 'Batch 2026',
      bullets: [
        'Menginisiasi program teknologi berfokus pada Artificial Intelligence dan literasi digital, menjangkau 100+ mahasiswa di ekosistem kampus.',
        'Menyelenggarakan 2 kampanye & lokakarya teknis, mempercepat adopsi teknologi serta keterlibatan komunitas sebesar 85%.',
        'Menjadi penghubung utama antara komunitas pengembang Google dan ekosistem Universitas Sumatera Utara.',
      ],
      highlights: [
        { top: 'Engagement', main: '100+ Mahasiswa', sub: 'Literasi AI & Digital' },
        { top: 'Pertumbuhan', main: '+85% Adopsi', sub: '2 Lokakarya Kampus' },
        { top: 'Peran Utama', main: 'Primary Liaison', sub: 'Google Dev Ecosystem' },
      ],
      laurels: [
        { top: 'Selected Ambassador', main: 'Google Indonesia 2026', sub: 'Contract Program' },
        { top: 'Campus Impact', main: '100+ Students Reached', sub: 'AI & Digital Literacy' },
        { top: 'Adoption Boost', main: '+85% Engagement', sub: '2 Strategic Workshops' },
      ],
    },
    organizations: {
      title: 'SRE USU & HIMTI',
      subtitle: 'Society of Renewable Energy & Himpunan Mahasiswa Teknik Industri USU',
      sreRole1: 'Head of Innovation Division (Jan 2026 – Sekarang)',
      sreBullets1: [
        'Memimpin divisi inovasi beranggotakan 6 orang dalam mengeksekusi 7 kampanye strategis.',
        'Menjalankan inisiatif digital “Re-Thinks” yang mengedukasi 200+ pengguna tentang tren energi terbarukan.',
        'Menginisiasi “SRE Warriors” dengan membentuk 4 tim riset untuk BPDP Research Grant 2026 & 12th UTU Awards.',
      ],
      sreRole2: 'Academic Staff (Mei – Okt 2025)',
      sreBullets2: [
        'Menerjemahkan konsep rekayasa energi terbarukan menjadi materi mudah dipahami bagi 100+ audiens.',
        'Membantu eksekusi 5 lokakarya organisasi dengan tingkat umpan balik kejelasan materi sebesar 80%.',
      ],
      himtiTitle: 'Event Coordinator — PAMBUK TI USU 2025',
      himtiBullets: [
        'Memimpin kepanitiaan lintas fungsi beranggotakan 25 orang untuk pameran buku akademik Teknik Industri.',
        'Mengamankan kemitraan strategis dengan 5 vendor & penerbit buku serta mengoptimalkan tata letak logistik.',
        'Menarik 150+ mahasiswa dan akademisi, melampaui target awal kehadiran sebesar 85%.',
      ],
      docsList: [
        'Re-Thinks Digital Campaign (200+ Users)',
        'Re-Search Program (1 Publikasi Ilmiah)',
        'SRE Warriors (4 Tim Riset Nasional)',
        '5 Kemitraan Penerbit PAMBUK 2025',
        '60th Anniversary IE USU (80+ Stakeholders)',
        'Codefest 001 Finance (100% Transparan)',
      ],
    },
    bpsOr: {
      title: 'Data Analytics & Operations',
      subtitle: 'Badan Pusat Statistik (BPS) Sumut & Riset Operasi Python',
      bpsTitle: 'Statistics Agent — BPS Provinsi Sumatera Utara',
      bpsPeriod: 'Apr 2026 – Sekarang',
      bpsBullets: [
        'Mengelola dan menganalisis dataset besar indikator perguruan tinggi menggunakan Python, SPSS, dan Excel dengan akurasi 85%.',
        'Memberikan konsultasi metodologi statistik dan olah data kepada 500+ mahasiswa serta akademisi.',
        'Menyusun 5 laporan analisis data periodik untuk mendukung pengambilan keputusan berbasis data.',
      ],
      orTitle: 'Operations Research — Optimasi UMKM (Python)',
      orPeriod: 'Proyek Analitik · SciPy & PuLP',
      orBullets: [
        'Memodelkan permasalahan alokasi bahan baku, jam tenaga kerja, dan kapasitas produksi UMKM dengan Linear & Goal Programming.',
        'Mengimplementasikan solver deterministik di Python guna meminimalkan deviasi target dan memaksimalkan margin usaha.',
      ],
      financeTitle: 'Finance Division — Codefest 001 (BEM Fasilkom TI)',
      financeDesc: 'Mengelola anggaran acara berskala besar dari perencanaan hingga pelaporan akhir dengan alokasi transparan 100% dan nol selisih.',
    },
    projects: {
      title: 'Engineering & Data Projects',
      subtitle: 'Klik kartu proyek mana saja untuk membuka rincian metodologi STAR (Situation, Task, Action, Result).',
      inspectCta: 'Buka Detail STAR',
      modalLabels: {
        situation: '01. Situasi (Situation)',
        task: '02. Tugas (Task)',
        action: '03. Aksi & Eksekusi (Action)',
        result: '04. Dampak Terukur (Result)',
        tools: 'Metode & Perangkat Teknis',
        close: 'Tutup Detail',
      },
      items: [
        {
          id: 'neuroflex',
          code: 'PRJ-01',
          year: '2026',
          categoryLabel: 'Product Design · IoT · Ergonomics',
          title: 'NeuroFlex Smart',
          subtitle: 'Sandal Rehabilitasi Cerdas & CAD Antropometri',
          summary:
            'Merancang sandal rehabilitasi berbasis IoT dengan sensor tekanan plantar dan ukuran ergonomis menggunakan metode sistematis 7 tahap Nigel Cross.',
          metrics: [
            { label: 'Publikasi', value: 'Pemakalah NCIE ke-10' },
            { label: 'Metode', value: 'Nigel Cross' },
            { label: 'Telemetri', value: 'Tekanan / BLE' },
          ],
          tools: ['SolidWorks', 'AutoCAD', 'Metode Nigel Cross', 'Antropometri', 'IoT / BLE'],
          star: {
            situation:
              'Alas kaki rehabilitasi konvensional jarang menyesuaikan variasi antropometri individu maupun merekam pola pembebanan telapak kaki secara real-time.',
            task:
              'Merancang konsep produk wearable rehabilitasi ("NeuroFlex Smart") yang sistematis dan siap produksi dengan memadukan ergonomi serta telemetri tekanan langkah.',
            action: [
              'Menjalankan 7 tahapan metode Nigel Cross—dari pohon tujuan dan analisis fungsi hingga evaluasi parametrik terbobot.',
              'Mengolah data antropometri untuk mengkalibrasi geometri alas dan titik sensor pada perakitan 3D di SolidWorks dan AutoCAD.',
              'Mempresentasikan makalah ilmiah pada Konferensi Nasional Teknik Industri X (USU, 2026).',
            ],
            result: [
              'Lolos dan dipresentasikan pada 10th National Conference on Industrial Engineering 2026.',
              'Menghasilkan blueprint CAD 3D tervalidasi dan spesifikasi penempatan sensor siap purwarupa.',
            ],
          },
        },
        {
          id: 'mycowave',
          code: 'PRJ-02',
          year: '2025',
          categoryLabel: 'Biomaterials · Sustainable Design',
          title: 'MYCOWAVE',
          subtitle: 'Panel Akustik Berkelanjutan Berbasis Miselium',
          summary:
            'Mengembangkan panel peredam suara berbahan komposit miselium yang dapat terurai secara hayati sebagai pengganti busa sintetis berbasis petrokimia.',
          metrics: [
            { label: 'Substrat', value: 'Komposit Miselium' },
            { label: 'Target', value: 'Pengganti Busa' },
            { label: 'Siklus', value: 'Biodegradable' },
          ],
          tools: ['Desain Produk', 'Pemilihan Material', 'Geometri Akustik', 'Life-Cycle'],
          star: {
            situation:
              'Peredam akustik komersial umumnya menggunakan busa poliuretan berbasis minyak bumi yang sulit didaur ulang dan menumpuk sebagai limbah.',
            task:
              'Merumuskan desain produk industri untuk panel dinding akustik modular yang ditumbuhkan dari limbah pertanian dan miselium jamur.',
            action: [
              'Mengevaluasi sifat pengikatan biologis dan geometri permukaan berpori untuk mengoptimalkan peredaman suara.',
              'Merancang bentuk panel modular saling mengunci agar pemasangan mudah dan pencetakan massal lebih efisien.',
              'Mengkaji biodegradabilitas akhir masa pakai selaras dengan prinsip manufaktur sirkular.',
            ],
            result: [
              'Menghasilkan arsitektur produk panel akustik ramah lingkungan sebagai alternatif busa sintetis.',
              'Membuktikan potensi pemanfaatan limbah pertanian menjadi komponen arsitektur bernilai tambah.',
            ],
          },
        },
        {
          id: 'asean-dse',
          code: 'PRJ-03',
          year: '2025',
          categoryLabel: 'Data Science · Policy Analytics',
          title: 'ASEAN Data Science Explorers',
          subtitle: 'Juara 4 Finalis Nasional — SAP & ASEAN Foundation',
          summary:
            'Mewakili USU di tingkat final nasional, memodelkan indikator keberlanjutan regional dan menerjemahkan temuan statistik menjadi rekomendasi kebijakan.',
          metrics: [
            { label: 'Peringkat', value: 'Juara 4 Nasional' },
            { label: 'Jalur', value: 'Brunei / ASEAN' },
            { label: 'Fokus', value: 'Data Keberlanjutan' },
          ],
          tools: ['Pemodelan Statistik', 'SAP Analytics', 'Data Storytelling', 'Riset Kuantitatif'],
          star: {
            situation:
              'Pengambilan kebijakan keberlanjutan di kawasan ASEAN menuntut penyatuan dataset sosial-ekonomi dan lingkungan yang terfragmentasi menjadi wawasan terukur.',
            task:
              'Menyusun studi analitis berbasis bukti dan paparan eksekutif yang mampu bertahan di hadapan dewan juri final nasional.',
            action: [
              'Membersihkan, menormalisasi, dan menganalisis silang dataset multi-indikator regional.',
              'Membangun dasbor visual yang menekankan kejelasan logika kausal dan KPI kebijakan.',
              'Mempresentasikan metodologi di hadapan juri SAP dan ASEAN Foundation.',
            ],
            result: [
              'Meraih posisi Juara 4 Finalis Nasional pada ajang ASEAN Data Science Explorers 2025.',
              'Terpilih sebagai peserta Final Nasional (jalur Brunei Darussalam) mewakili USU.',
            ],
          },
        },
        {
          id: 'operations-research',
          code: 'PRJ-04',
          year: '2025',
          categoryLabel: 'Operations Research · Python',
          title: 'Optimasi Sumber Daya UMKM',
          subtitle: 'Pemecah Linear & Goal Programming dengan Python',
          summary:
            'Membangun model optimasi matematis menggunakan scipy dan PuLP untuk membantu UMKM Indonesia mengalokasikan bahan baku, jam kerja, dan anggaran produksi.',
          metrics: [
            { label: 'Model', value: 'LP & Goal Prog.' },
            { label: 'Mesin', value: 'Python / PuLP' },
            { label: 'Lingkup', value: 'Operasional UMKM' },
          ],
          tools: ['Python', 'SciPy', 'PuLP', 'Linear Programming', 'Goal Programming'],
          star: {
            situation:
              'Pelaku UMKM sering mengandalkan perkiraan intuitif dalam menjadwalkan bauran produksi di tengah keterbatasan modal, jam mesin, dan bahan baku.',
            task:
              'Menerjemahkan kendala operasional nyata UMKM menjadi model optimasi matematis deterministik untuk memaksimalkan laba dan efisiensi.',
            action: [
              'Merumuskan variabel keputusan, fungsi tujuan, dan matriks kendala untuk Linear Programming & Goal Programming.',
              'Mengimplementasikan solver terprogram di Python menggunakan SciPy dan PuLP.',
              'Menyajikan hasil bauran produksi optimal dalam format jadwal operasional yang jelas.',
            ],
            result: [
              'Menghasilkan alur kerja optimasi Python yang dapat diulang untuk lini produksi multi-produk UMKM.',
              'Mengukur kompromi antar-target operasional menggunakan variabel deviasi Goal Programming.',
            ],
          },
        },
      ],
    },
    certifications: {
      title: 'Sertifikasi dan Pelatihan',
      items: [
        {
          category: 'Data & Storytelling',
          title: 'Pembinaan Agen Statistik 2.0: Data Anti Boring',
          issuer: 'Badan Pusat Statistik Provinsi Sumatera Utara',
          year: '2026',
          tone: 'blue',
        },
        {
          category: 'Data Science',
          title: 'Introduction to Data Science with Python',
          issuer: 'DQLab',
          year: '2026',
          tone: 'teal',
        },
        {
          category: 'Green Economy',
          title: 'Career Bootcamp: Tomorrow’s Green Careers',
          issuer: 'Society of Renewable Energy (SRE) ITS',
          year: '2026',
          tone: 'emerald',
        },
        {
          category: 'Web Engineering',
          title: 'React Core & Tailwind CSS Study Jams + DevFest',
          issuer: 'Google Developer Groups (GDG Medan)',
          year: '2025–2026',
          tone: 'indigo',
        },
        {
          category: 'Kemahiran Bahasa',
          title: 'UKBI Bahasa Indonesia — Skor 693 (Sangat Unggul)',
          issuer: 'Certified + Professional Working English',
          year: 'Certified',
          tone: 'amber',
        },
        {
          category: 'Olimpiade Sains',
          title: 'Sertifikat OSN-K & OSN-P Bidang Astronomi',
          issuer: 'Olimpiade Sains Nasional',
          year: '2023',
          tone: 'slate',
        },
      ],
    },
    awards: {
      title: 'Achievements & Awards',
      bullets: [
        'Juara 4 Nasional (National Finals Participant, Brunei Darussalam Track) — ASEAN Data Science Explorers 2025 oleh SAP & ASEAN Foundation',
        'Pemakalah Paper Ilmiah “Pengembangan Produk NeuroFlex Smart (Metode Nigel Cross)” — 10th National Conference on Industrial Engineering, USU 2026',
        'Terpilih sebagai Google Student Ambassador 2026 — Google Indonesia (menjangkau 100+ mahasiswa dengan +85% engagement)',
        'Agen Statistik Badan Pusat Statistik (BPS) Sumatera Utara 2026 — akurasi data 85% & konsultasi 500+ akademisi',
        'Melampaui target kehadiran acara sebesar 85% (150+ peserta) sebagai Event Coordinator PAMBUK TI USU 2025',
        'Penerima Sertifikat Kemahiran Berbahasa Indonesia (UKBI) Skor 693 dengan predikat Sangat Unggul',
      ],
      medals: [
        { year: '2026', badge: 'NCIE', title: '1st Author & Presenter', sub: '10th National Conf. IE USU' },
        { year: '2026', badge: 'GSA', title: 'Google Ambassador', sub: 'AI & Tech Leadership' },
        { year: '2025', badge: 'ASEAN', title: '4th Place National', sub: 'ASEAN DSE (SAP)' },
        { year: '2023', badge: 'OSN', title: 'OSN-K & OSN-P', sub: 'Bidang Astronomi' },
      ],
    },
    closing: {
      label: 'Portofolio',
      year: '2026',
      headline: 'Thank You!',
      sub: 'Terbuka untuk peluang magang, proyek analitik data, riset operasi, dan pengembangan produk di Tech Startup, FMCG, Manufaktur, maupun Energi Terbarukan.',
      copyEmail: 'Salin Email',
      copied: 'Tersalin',
    },
  },
  en: {
    topbar: {
      brand: 'Creative Portfolio',
      printBtn: 'Save PDF',
      viewModeAll: 'All Slides',
      viewModeDeck: 'Slide Mode',
    },
    cover: {
      title: 'Portfolio',
      subtitle: 'Fayiz Afif — Industrial Engineering',
      tags: ['DATA ANALYTICS', 'PRODUCT DESIGN', 'OPERATIONS RESEARCH'],
      badge: 'USU · GPA 3.71',
    },
    about: {
      title: 'About Me',
      paragraphs: [
        'Industrial Engineering undergraduate at Universitas Sumatera Utara (GPA 3.71 / 4.00) focused on the intersection of quantitative data analytics, ergonomic product design, and sustainable systems.',
        'Selected as Google Student Ambassador 2026, Head of Innovation at the Society of Renewable Energy (SRE) USU, and Statistics Agent at Badan Pusat Statistik (BPS) Sumatera Utara—assisting 500+ students and academics.',
        'National Finalist (4th Place Nationally) at ASEAN Data Science Explorers 2025 and Presenter at the 10th National Conference on Industrial Engineering (2026). Committed to turning complex constraints into measurable solutions.',
      ],
      certHeading: '10th National Conference on Industrial Engineering',
      certTitle: 'PRESENTER CERTIFICATE',
      certSub: 'NeuroFlex Smart Product Development · Nigel Cross Method (2026)',
      uniName: 'Universitas Sumatera Utara',
      gpaLabel: 'Cumulative GPA',
    },
    skills: {
      softTitle: 'Soft Skills',
      softList: [
        'Analytical Problem-Solving',
        'Critical Systems Thinking',
        'Cross-Functional Leadership',
        'Financial Planning & Management',
        'Public Relations & Communication',
        'Team & Event Coordination',
        'Adaptability & Fast Learner',
      ],
      hardTitle: 'Hard Skills',
      hardList: [
        'Statistical & Quantitative Analysis',
        'Linear & Goal Programming (OR)',
        '3D Modeling & Product Prototyping',
        'Anthropometric Data Processing',
        'Ergonomic Workstation Design',
        '3D Scanning & CAD Assembly',
        'Frontend Web Development',
      ],
      toolsTitle: 'Technical Tools',
      toolGroups: [
        {
          label: 'Data Analysis & Research',
          items: [
            { name: 'Python', badge: 'Py', color: '#1458A8' },
            { name: 'R', badge: 'R', color: '#276DC3' },
            { name: 'SPSS', badge: 'Σ', color: '#0F766E' },
            { name: 'Minitab', badge: 'Mt', color: '#16A34A' },
            { name: 'Excel', badge: 'XL', color: '#15803D' },
          ],
        },
        {
          label: 'Engineering & CAD',
          items: [
            { name: 'AutoCAD', badge: 'AC', color: '#B91C1C' },
            { name: 'SolidWorks', badge: 'SW', color: '#DC2626' },
            { name: '3D Scan', badge: '3D', color: '#0284C7' },
            { name: 'Nigel Cross', badge: 'NC', color: '#1458A8' },
          ],
        },
        {
          label: 'Web & Productivity',
          items: [
            { name: 'React', badge: 'Re', color: '#0891B2' },
            { name: 'Tailwind', badge: 'TW', color: '#0284C7' },
            { name: 'JavaScript', badge: 'JS', color: '#CA8A04' },
            { name: 'Notion', badge: 'N', color: '#1F2937' },
            { name: 'Git', badge: 'Git', color: '#EA580C' },
          ],
        },
      ],
    },
    publications: {
      leftTitle: 'Competitions & Reports',
      rightTitle: 'Scientific Publications',
      itemsLeft: [
        {
          org: 'ASEAN Data Science Explorers 2025',
          role: 'National Finals Participant (Brunei Darussalam Track) · 4th Place National',
          summary: 'Hosted by SAP & ASEAN Foundation. Modeled regional sustainability indicators and presented data-backed policy recommendations.',
          tag: '4th Place National',
        },
        {
          org: 'Badan Pusat Statistik (BPS) Sumut 2026',
          role: '5 Periodic University Indicator Analysis Reports',
          summary: 'Managed and validated large-scale institutional indicator datasets with 85% reporting accuracy for evidence-based decisions.',
          tag: '85% Accuracy',
        },
      ],
      paperHeader: '10th National Conference on Industrial Engineering (2026)',
      paperTitle: '“Pengembangan dan Perancangan Produk NeuroFlex Smart Menggunakan Metode Nigel Cross”',
      paperCol1Title: 'Problem & Design Objective',
      paperCol1Text:
        'Conventional rehabilitation footwear rarely adapts to individual anthropometric variations or records real-time plantar loading patterns.',
      paperCol2Title: 'Methodology & Output',
      paperCol2Text:
        'Applied all 7 Nigel Cross engineering design stages paired with anthropometric data processing and SolidWorks/AutoCAD 3D assemblies.',
      journalTitle: 'Organizational Research Output · SRE USU (2026)',
      journalDesc: 'Drove academic output via the “Re-Search” program, launching 1 scientific publication since February 2026.',
    },
    ambassador: {
      title: 'Google Student Ambassador',
      batch: 'Batch 2026',
      bullets: [
        'Spearheaded tech-driven initiatives focusing on Artificial Intelligence and digital literacy, engaging 100+ students across campus.',
        'Organized 2 campaigns & technical workshops, accelerating technology adoption and community engagement by 85%.',
        'Served as primary liaison between Google developer communities and the Universitas Sumatera Utara ecosystem.',
      ],
      highlights: [
        { top: 'Engagement', main: '100+ Students', sub: 'AI & Digital Literacy' },
        { top: 'Growth Rate', main: '+85% Adoption', sub: '2 Campus Workshops' },
        { top: 'Key Role', main: 'Primary Liaison', sub: 'Google Dev Ecosystem' },
      ],
      laurels: [
        { top: 'Selected Ambassador', main: 'Google Indonesia 2026', sub: 'Contract Program' },
        { top: 'Campus Impact', main: '100+ Students Reached', sub: 'AI & Digital Literacy' },
        { top: 'Adoption Boost', main: '+85% Engagement', sub: '2 Strategic Workshops' },
      ],
    },
    organizations: {
      title: 'SRE USU & HIMTI',
      subtitle: 'Society of Renewable Energy & Industrial Engineering Student Association USU',
      sreRole1: 'Head of Innovation Division (Jan 2026 – Present)',
      sreBullets1: [
        'Directed a 6-person innovation division in executing 7 strategic campaigns.',
        'Led the “Re-Thinks” digital initiative educating 200+ users on renewable energy trends.',
        'Initiated “SRE Warriors,” establishing 4 specialized teams for the BPDP Research Grant 2026 & 12th UTU Awards.',
      ],
      sreRole2: 'Academic Staff (May – Oct 2025)',
      sreBullets2: [
        'Translated complex renewable energy engineering concepts into accessible materials for 100+ audience members.',
        'Assisted 5 organizational workshops, achieving an 80% positive feedback rate for content clarity.',
      ],
      himtiTitle: 'Event Coordinator — PAMBUK TI USU 2025',
      himtiBullets: [
        'Led a 25-member cross-functional committee for the Industrial Engineering Book Fair.',
        'Secured partnerships with 5 book vendors/publishers while optimizing logistics and spatial layout.',
        'Attracted 150+ students and academics, exceeding initial attendance targets by 85%.',
      ],
      docsList: [
        'Re-Thinks Digital Campaign (200+ Users)',
        'Re-Search Program (1 Scientific Publication)',
        'SRE Warriors (4 National Research Teams)',
        '5 Publisher Partnerships (PAMBUK 2025)',
        '60th IE Anniversary PR (80+ Stakeholders)',
        'Codefest 001 Finance (100% Transparent)',
      ],
    },
    bpsOr: {
      title: 'Data Analytics & Operations',
      subtitle: 'Badan Pusat Statistik (BPS) Sumut & Python Operations Research',
      bpsTitle: 'Statistics Agent — BPS Provinsi Sumatera Utara',
      bpsPeriod: 'Apr 2026 – Present',
      bpsBullets: [
        'Managed and analyzed large-scale university indicator datasets using Python, SPSS, and Excel with 85% reporting accuracy.',
        'Provided statistical methodology consulting and data processing assistance to 500+ students and academics.',
        'Collaborated on 5 periodic data analysis reports to optimize data-driven campus decision making.',
      ],
      orTitle: 'Operations Research — UMKM Optimization (Python)',
      orPeriod: 'Analytics Project · SciPy & PuLP',
      orBullets: [
        'Modeled SME raw material, labor-hour, and production capacity constraints using Linear & Goal Programming.',
        'Implemented deterministic Python solvers to minimize target deviations and optimize production mix.',
      ],
      financeTitle: 'Finance Division — Codefest 001 (BEM Fasilkom TI)',
      financeDesc: 'Oversaw event budgeting and financial documentation from initial planning to final reporting with 100% transparent allocation and zero discrepancies.',
    },
    projects: {
      title: 'Engineering & Data Projects',
      subtitle: 'Click any project card to inspect its full STAR (Situation, Task, Action, Result) case study.',
      inspectCta: 'Open STAR Details',
      modalLabels: {
        situation: '01. Situation',
        task: '02. Task',
        action: '03. Action & Execution',
        result: '04. Measured Result',
        tools: 'Methods & Technical Stack',
        close: 'Close Details',
      },
      items: [
        {
          id: 'neuroflex',
          code: 'PRJ-01',
          year: '2026',
          categoryLabel: 'Product Design · IoT · Ergonomics',
          title: 'NeuroFlex Smart',
          subtitle: 'Rehabilitative Smart Sandal & Anthropometric CAD',
          summary:
            'Engineered a rehabilitative smart sandal integrating embedded plantar pressure sensors with anthropometric sizing modeled via the 7-stage Nigel Cross method.',
          metrics: [
            { label: 'Publication', value: '10th NCIE Presenter' },
            { label: 'Method', value: 'Nigel Cross' },
            { label: 'Telemetry', value: 'Pressure / BLE' },
          ],
          tools: ['SolidWorks', 'AutoCAD', 'Nigel Cross Method', 'Anthropometry', 'IoT / BLE'],
          star: {
            situation:
              'Conventional rehabilitation footwear rarely adapts to individual anthropometric variations or records real-time plantar loading patterns.',
            task:
              'Design a systematic, manufacturable rehabilitative wearable concept ("NeuroFlex Smart") unifying ergonomic comfort with gait pressure telemetry.',
            action: [
              'Executed all 7 Nigel Cross design stages—from objective trees and function analysis to weighted parametric evaluation.',
              'Processed anthropometric datasets to calibrate footbed geometry and sensor placement in SolidWorks and AutoCAD.',
              'Presented the peer-reviewed paper at the 10th National Conference on Industrial Engineering (USU, 2026).',
            ],
            result: [
              'Accepted and presented at the 10th National Conference on Industrial Engineering 2026.',
              'Produced a validated 3D CAD blueprint and sensor-placement specification ready for prototyping.',
            ],
          },
        },
        {
          id: 'mycowave',
          code: 'PRJ-02',
          year: '2025',
          categoryLabel: 'Biomaterials · Sustainable Design',
          title: 'MYCOWAVE',
          subtitle: 'Mycelium-Based Sustainable Acoustic Panels',
          summary:
            'Developed biodegradable mycelium-composite acoustic panels as a low-carbon substitute for petrochemical synthetic foam in sound insulation.',
          metrics: [
            { label: 'Substrate', value: 'Mycelium Composite' },
            { label: 'Target', value: 'Foam Replacement' },
            { label: 'Lifecycle', value: 'Biodegradable' },
          ],
          tools: ['Product Design', 'Material Selection', 'Acoustic Geometry', 'Life-Cycle'],
          star: {
            situation:
              'Commercial acoustic insulation relies heavily on petrochemical polyurethane foams that create persistent landfill waste.',
            task:
              'Formulate an industrial product design for modular acoustic wall panels grown from agricultural waste and fungal mycelium.',
            action: [
              'Evaluated biological binding properties and porous surface geometries to optimize acoustic attenuation.',
              'Designed modular interlocking panel geometry for tool-free installation and scalable batch molding.',
              'Assessed end-of-life biodegradability aligned with circular manufacturing principles.',
            ],
            result: [
              'Established a functional, modular eco-panel product architecture replacing synthetic acoustic foam.',
              'Demonstrated how agricultural by-products can be upcycled into value-added architectural components.',
            ],
          },
        },
        {
          id: 'asean-dse',
          code: 'PRJ-03',
          year: '2025',
          categoryLabel: 'Data Science · Policy Analytics',
          title: 'ASEAN Data Science Explorers',
          subtitle: '4th Place National Finalist — SAP & ASEAN Foundation',
          summary:
            'Represented USU at the national finals, modeling regional sustainability indicators and translating statistical findings into policy recommendations.',
          metrics: [
            { label: 'Standing', value: '4th Nationally' },
            { label: 'Track', value: 'Brunei / ASEAN' },
            { label: 'Focus', value: 'Sustainability Data' },
          ],
          tools: ['Statistical Modeling', 'SAP Analytics', 'Data Storytelling', 'Quantitative Research'],
          star: {
            situation:
              'Regional sustainability policy decisions across ASEAN require synthesizing fragmented socio-economic and environmental datasets.',
            task:
              'Build an evidence-backed analytical study and executive presentation for the national finals.',
            action: [
              'Cleaned, normalized, and cross-analyzed multi-indicator regional datasets.',
              'Built visual storytelling dashboards emphasizing causal logic and measurable policy KPIs.',
              'Delivered a structured pitch before judges from SAP and ASEAN Foundation.',
            ],
            result: [
              'Secured 4th Place National Finalist recognition at ASEAN Data Science Explorers 2025.',
              'Selected for the National Finals (Brunei Darussalam track) representing USU.',
            ],
          },
        },
        {
          id: 'operations-research',
          code: 'PRJ-04',
          year: '2025',
          categoryLabel: 'Operations Research · Python',
          title: 'UMKM Resource Optimization',
          subtitle: 'Linear & Goal Programming Solver in Python',
          summary:
            'Built mathematical optimization models using scipy and PuLP to help Indonesian SMEs (UMKM) allocate scarce raw materials, labor hours, and budgets.',
          metrics: [
            { label: 'Models', value: 'LP & Goal Prog.' },
            { label: 'Engine', value: 'Python / PuLP' },
            { label: 'Scope', value: 'SME Operations' },
          ],
          tools: ['Python', 'SciPy', 'PuLP', 'Linear Programming', 'Goal Programming'],
          star: {
            situation:
              'Local SMEs frequently rely on intuition when scheduling multi-product batches under tight cashflow and raw-material constraints.',
            task:
              'Translate real SME production constraints into deterministic mathematical optimization models.',
            action: [
              'Formulated decision variables, objective functions, and constraint matrices for Linear & Goal Programming.',
              'Implemented programmatic solvers in Python using SciPy and PuLP.',
              'Packaged optimal production mix outputs into clear operational schedules.',
            ],
            result: [
              'Delivered repeatable Python optimization workflows applicable across multi-product SME lines.',
              'Quantified trade-offs between competing operational targets using Goal Programming deviations.',
            ],
          },
        },
      ],
    },
    certifications: {
      title: 'Certifications & Training',
      items: [
        {
          category: 'Data & Storytelling',
          title: 'Pembinaan Agen Statistik 2.0: Data Anti Boring',
          issuer: 'Badan Pusat Statistik Provinsi Sumatera Utara',
          year: '2026',
          tone: 'blue',
        },
        {
          category: 'Data Science',
          title: 'Introduction to Data Science with Python',
          issuer: 'DQLab',
          year: '2026',
          tone: 'teal',
        },
        {
          category: 'Green Economy',
          title: 'Career Bootcamp: Tomorrow’s Green Careers',
          issuer: 'Society of Renewable Energy (SRE) ITS',
          year: '2026',
          tone: 'emerald',
        },
        {
          category: 'Web Engineering',
          title: 'React Core & Tailwind CSS Study Jams + DevFest',
          issuer: 'Google Developer Groups (GDG Medan)',
          year: '2025–2026',
          tone: 'indigo',
        },
        {
          category: 'Language Proficiency',
          title: 'UKBI Bahasa Indonesia — Score 693 (Sangat Unggul)',
          issuer: 'Certified + Professional Working English',
          year: 'Certified',
          tone: 'amber',
        },
        {
          category: 'Science Olympiad',
          title: 'OSN-K & OSN-P Certificates in Astronomy',
          issuer: 'National Science Olympiad',
          year: '2023',
          tone: 'slate',
        },
      ],
    },
    awards: {
      title: 'Achievements & Awards',
      bullets: [
        '4th Place National Finalist (Brunei Darussalam Track) — ASEAN Data Science Explorers 2025 by SAP & ASEAN Foundation',
        'Paper Presenter “NeuroFlex Smart Product Development (Nigel Cross Method)” — 10th National Conference on Industrial Engineering, USU 2026',
        'Selected Google Student Ambassador 2026 — Google Indonesia (engaged 100+ students with +85% community adoption)',
        'Statistics Agent at Badan Pusat Statistik (BPS) Sumatera Utara 2026 — 85% reporting accuracy & 500+ academics assisted',
        'Exceeded event attendance target by 85% (150+ attendees) as Event Coordinator for PAMBUK TI USU 2025',
        'Certified UKBI Indonesian Proficiency Score 693 (Sangat Unggul) with Professional Working English',
      ],
      medals: [
        { year: '2026', badge: 'NCIE', title: '1st Author & Presenter', sub: '10th National Conf. IE USU' },
        { year: '2026', badge: 'GSA', title: 'Google Ambassador', sub: 'AI & Tech Leadership' },
        { year: '2025', badge: 'ASEAN', title: '4th Place National', sub: 'ASEAN DSE (SAP)' },
        { year: '2023', badge: 'OSN', title: 'OSN-K & OSN-P', sub: 'Astronomy Olympiad' },
      ],
    },
    closing: {
      label: 'Portfolio',
      year: '2026',
      headline: 'Thank You!',
      sub: 'Open for internships, data analytics, operations research, and product engineering roles across Tech Startups, FMCG, Manufacturing, and Renewable Energy.',
      copyEmail: 'Copy Email',
      copied: 'Copied',
    },
  },
};
