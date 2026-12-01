export const profile = {
  name: 'Fayiz Afif',
  initials: 'FA',
  location: 'Medan, North Sumatra',
  coordinates: '3.5952° N, 98.6722° E',
  email: 'fayizafif6@gmail.com',
  phone: '+62 895-2223-9551',
  phoneRaw: '6289522239551',
  domain: 'fayizafif.my.id',
  linkedin: 'https://linkedin.com/in/fayiz-afif',
  github: 'https://github.com/Onyx087',
  university: 'Universitas Sumatera Utara',
  degree: 'B.Eng. Industrial Engineering',
  gpa: '3.71',
  gpaScale: '4.00',
  gradYear: '2028',
};

export const translations = {
  en: {
    nav: {
      work: 'Work',
      experience: 'Experience',
      about: 'Profile',
      stack: 'Capabilities',
      contact: 'Contact',
      resume: 'Resume / CV',
    },
    hero: {
      statusLine: 'MEDAN, ID · USU INDUSTRIAL ENGINEERING ’28 · OPEN FOR 2026–2027 INTERNSHIPS',
      headlineStart: 'Industrial systems,',
      headlineMid: 'quantitative modeling,',
      headlineEnd: 'and human-centered product design.',
      subheadline:
        'I am Fayiz Afif—an Industrial Engineering undergraduate (GPA 3.71), Google Student Ambassador 2026, and BPS Statistics Agent. I connect operations research, anthropometric CAD, and data analytics to solve practical constraints across tech, manufacturing, FMCG, and sustainability.',
      ctaPrimary: 'Explore Case Studies',
      ctaSecondary: 'Open Printable CV',
      specTitle: 'ENGINEER TELEMETRY',
      specRows: [
        { k: 'ACADEMIC STANDING', v: '3.71 / 4.00 GPA (USU)' },
        { k: 'NATIONAL HONORS', v: '4th Place — ASEAN DSE ’25' },
        { k: 'CONFERENCE PAPER', v: '10th NCIE Presenter ’26' },
        { k: 'DATA CONSULTING', v: '500+ Academics @ BPS' },
        { k: 'CAMPUS TECH LEAD', v: 'Google Ambassador ’26' },
      ],
      metricsStrip: [
        { value: '3.71', label: 'Cumulative GPA / 4.00', note: 'Industrial Engineering, USU' },
        { value: '500+', label: 'Academics Consulted', note: 'BPS Statistical Methodology' },
        { value: '85%', label: 'Target Outperformance', note: 'Tech Adoption & Event Attendance' },
        { value: '4th', label: 'National Finalist', note: 'ASEAN Data Science Explorers' },
      ],
    },
    projects: {
      index: '01 / SELECTED WORK',
      title: 'Engineering & Data Case Studies',
      subtitle:
        'Four applied projects spanning ergonomic hardware, sustainable biomaterials, regional data science, and mathematical optimization. Click any dossier to inspect its STAR breakdown.',
      filters: [
        { id: 'all', label: 'All Work' },
        { id: 'product', label: 'Product & Hardware' },
        { id: 'data', label: 'Data & Optimization' },
      ],
      inspectCta: 'Inspect STAR Dossier',
      modalLabels: {
        situation: '01. Situation',
        task: '02. Task',
        action: '03. Action & Execution',
        result: '04. Measured Outcome',
        tools: 'Methods & Technical Stack',
        close: 'Close Dossier',
      },
      items: [
        {
          id: 'neuroflex',
          code: 'PRJ-01',
          category: 'product',
          categoryLabel: 'Product Design · IoT · Ergonomics',
          year: '2026',
          title: 'NeuroFlex Smart',
          subtitle: 'Rehabilitative Smart Sandal & Anthropometric CAD',
          summary:
            'Engineered a rehabilitative smart sandal integrating embedded plantar pressure sensors with anthropometric sizing modeled via the 7-stage Nigel Cross product design method.',
          metrics: [
            { label: 'Publication', value: '10th NCIE Presenter' },
            { label: 'Design Method', value: 'Nigel Cross' },
            { label: 'Telemetry', value: 'Pressure / BLE' },
          ],
          tools: ['SolidWorks', 'AutoCAD', 'Nigel Cross Method', 'Anthropometry', 'IoT / BLE Sensors'],
          star: {
            situation:
              'Conventional rehabilitation footwear and support workstations rarely adapt to individual anthropometric variations or capture real-time plantar loading data during patient recovery.',
            task:
              'Design a systematic, manufacturable rehabilitative wearable concept ("NeuroFlex Smart") that unifies ergonomic comfort with actionable gait pressure telemetry.',
            action: [
              'Executed all 7 systematic stages of the Nigel Cross engineering design framework—from objective trees and function analysis to morphological charts and weighted parametric evaluation.',
              'Processed anthropometric datasets to calibrate footbed geometry and sensor placement in SolidWorks and AutoCAD 3D assemblies.',
              'Authored and presented the peer-reviewed paper "Pengembangan dan Perancangan Produk NeuroFlex Smart Menggunakan Metode Nigel Cross" at the 10th National Conference on Industrial Engineering (USU, 2026).',
            ],
            result: [
              'Accepted and presented at the 10th National Conference on Industrial Engineering 2026.',
              'Produced a validated 3D CAD blueprint and sensor-placement specification ready for hardware prototyping.',
            ],
          },
        },
        {
          id: 'mycowave',
          code: 'PRJ-02',
          category: 'product',
          categoryLabel: 'Biomaterials · Sustainable Design',
          year: '2025',
          title: 'MYCOWAVE',
          subtitle: 'Mycelium-Based Sustainable Acoustic Panels',
          summary:
            'Developed biodegradable mycelium-composite acoustic panels as a low-carbon substitute for petrochemical synthetic foam in architectural and studio sound insulation.',
          metrics: [
            { label: 'Substrate', value: 'Mycelium Composite' },
            { label: 'Target', value: 'Foam Replacement' },
            { label: 'Lifecycle', value: 'Biodegradable' },
          ],
          tools: ['Product Design', 'Material Selection', 'Acoustic Geometry', 'Life-Cycle Thinking'],
          star: {
            situation:
              'Commercial acoustic insulation relies heavily on polyurethane and melamine foams derived from petrochemicals, creating persistent end-of-life landfill waste.',
            task:
              'Formulate an industrial product design for modular acoustic wall panels grown from agricultural waste and fungal mycelium without compromising sound absorption.',
            action: [
              'Evaluated biological binding properties and porous surface geometries to optimize mid-to-high frequency acoustic attenuation.',
              'Designed modular interlocking panel geometry for tool-free installation and scalable batch molding.',
              'Assessed end-of-life biodegradability and material sourcing alignment with circular manufacturing principles.',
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
          category: 'data',
          categoryLabel: 'Data Science · Policy Analytics',
          year: '2025',
          title: 'ASEAN Data Science Explorers',
          subtitle: '4th Place National Finalist — SAP & ASEAN Foundation',
          summary:
            'Represented Universitas Sumatera Utara at the national finals, modeling multi-country sustainability indicators and translating statistical findings into clear strategic recommendations.',
          metrics: [
            { label: 'Standing', value: '4th Nationally' },
            { label: 'Track', value: 'Brunei / ASEAN' },
            { label: 'Focus', value: 'Sustainability Data' },
          ],
          tools: ['Statistical Modeling', 'SAP Analytics', 'Data Storytelling', 'Quantitative Research'],
          star: {
            situation:
              'Regional sustainability policy decisions across ASEAN require synthesizing fragmented socio-economic and environmental datasets into actionable insight.',
            task:
              'Build an evidence-backed analytical study and executive presentation capable of standing up to scrutiny at the national finals.',
            action: [
              'Cleaned, normalized, and cross-analyzed multi-indicator regional datasets to isolate key structural drivers.',
              'Built visual storytelling dashboards emphasizing clarity, causal logic, and measurable policy KPIs.',
              'Delivered a structured pitch and defense before industry judges from SAP and ASEAN Foundation.',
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
          category: 'data',
          categoryLabel: 'Operations Research · Python',
          year: '2025',
          title: 'UMKM Resource Optimization',
          subtitle: 'Linear & Goal Programming Solver in Python',
          summary:
            'Built mathematical optimization models using scipy and PuLP to help Indonesian small and medium enterprises (UMKM) allocate scarce raw materials, labor hours, and production budgets.',
          metrics: [
            { label: 'Models', value: 'LP & Goal Prog.' },
            { label: 'Engine', value: 'Python / PuLP' },
            { label: 'Scope', value: 'SME Operations' },
          ],
          tools: ['Python', 'SciPy', 'PuLP', 'Linear Programming', 'Goal Programming'],
          star: {
            situation:
              'Local Indonesian SMEs (UMKM) frequently rely on intuition when scheduling multi-product batches under tight cashflow, machine-hour, and raw-material constraints.',
            task:
              'Translate real SME production constraints into deterministic mathematical optimization models that balance profit maximization against resource limits.',
            action: [
              'Formulated decision variables, objective functions, and multi-constraint matrices for Linear Programming (LP) and Goal Programming (GP).',
              'Implemented programmatic solvers in Python using SciPy and PuLP to run sensitivity checks across demand scenarios.',
              'Packaged optimal production mix outputs into clear, non-technical operational schedules.',
            ],
            result: [
              'Delivered repeatable Python optimization workflows applicable across multi-product SME production lines.',
              'Quantified trade-offs between competing operational targets using Goal Programming deviation variables.',
            ],
          },
        },
      ],
    },
    experience: {
      index: '02 / EXPERIENCE LEDGER',
      title: 'Leadership, Data & Operations',
      subtitle:
        'A chronological record of institutional data work, engineering leadership, and campus-wide execution—each backed by verifiable metrics.',
      filters: [
        { id: 'all', label: 'All Roles' },
        { id: 'data', label: 'Data & Tech' },
        { id: 'leadership', label: 'Leadership & Ops' },
      ],
      items: [
        {
          id: 'gsa-2026',
          category: 'data',
          period: 'APR 2026 – PRESENT',
          role: 'Google Student Ambassador 2026',
          org: 'Google Indonesia',
          location: 'Contract Program',
          outcomes: [
            'Spearheaded campus-wide Artificial Intelligence and digital literacy initiatives engaging 100+ students.',
            'Organized 2 technical workshops/campaigns, accelerating technology adoption and community participation by 85%.',
            'Served as primary technical liaison connecting Google developer communities with the university ecosystem.',
          ],
        },
        {
          id: 'bps-agent',
          category: 'data',
          period: 'APR 2026 – PRESENT',
          role: 'Statistics Agent',
          org: 'Badan Pusat Statistik (BPS) Sumatera Utara',
          location: 'Contract Program',
          outcomes: [
            'Managed and validated large-scale university indicator datasets using Python, SPSS, and Excel—maintaining 85% institutional reporting accuracy.',
            'Delivered statistical methodology consulting and data processing assistance to 500+ students and academics.',
            'Co-authored 5 periodic data analysis reports supporting evidence-based institutional decisions.',
          ],
        },
        {
          id: 'sre-innovation',
          category: 'leadership',
          period: 'JAN 2026 – PRESENT',
          role: 'Head of Innovation Division (prev. Academic Staff, May–Oct 2025)',
          org: 'Society of Renewable Energy (SRE) USU',
          location: 'Universitas Sumatera Utara',
          outcomes: [
            'Directed a 6-person innovation division executing 7 strategic campaigns, including "Re-Thinks" educating 200+ users on renewable energy.',
            'Drove academic output via "Re-Search" (1 scientific publication launched since Feb 2026) and translated complex energy systems for 100+ attendees with an 80% clarity rating.',
            'Founded "SRE Warriors," establishing 4 specialized research teams competing in the BPDP Research Grant 2026 and 12th UTU Awards.',
          ],
        },
        {
          id: 'pambuk-2025',
          category: 'leadership',
          period: 'MAY – OCT 2025',
          role: 'Event Coordinator — Industrial Engineering Book Fair (PAMBUK)',
          org: 'HIMTI FT USU',
          location: 'Medan',
          outcomes: [
            'Led a 25-member cross-functional committee from planning through on-site operational execution.',
            'Negotiated partnerships with 5 book vendors and publishers while optimizing spatial layout and visitor flow.',
            'Attracted 150+ students and academics, surpassing initial attendance targets by 85%.',
          ],
        },
        {
          id: 'pr-finance',
          category: 'leadership',
          period: 'JAN 2024 – NOV 2025',
          role: 'Public Relations (60th IE Anniversary) & Finance Member (Codefest 001)',
          org: 'HIMTI FT USU & BEM Fasilkom TI USU',
          location: 'Universitas Sumatera Utara',
          outcomes: [
            'Coordinated strategic stakeholder communications across 80+ alumni, students, and faculty members for the 60th IE Anniversary.',
            'Managed end-to-end event budgeting and financial documentation for Codefest 001 with 100% transparent allocation and zero discrepancies.',
          ],
        },
      ],
    },
    about: {
      index: '03 / PROFILE & CREDENTIALS',
      title: 'Systems thinking, grounded in real constraints.',
      paragraphs: [
        'Industrial Engineering trains you to look at any product, workflow, or organization as an interconnected system of constraints. At Universitas Sumatera Utara (GPA 3.71), I pair that foundational systems lens with hands-on software, CAD, and statistical modeling.',
        'Whether validating institutional datasets at Badan Pusat Statistik, designing sensor-integrated footwear using the Nigel Cross methodology, or leading a 6-person renewable energy innovation team, I care about work that holds up under quantitative scrutiny and serves real people.',
        'Outside engineering labs and datasets, I spend time cycling through nature trails around North Sumatra—an analog habit that keeps my perspective grounded on material longevity and sustainable design.',
      ],
      targetLabel: 'TARGET SECTORS',
      targets: ['Tech Startups', 'FMCG Operations', 'Manufacturing', 'Renewable Energy'],
      credentialsTitle: 'Honors, Publications & Certifications',
      credentials: [
        {
          year: '2026',
          title: 'Presenter — "NeuroFlex Smart Using Nigel Cross Method"',
          issuer: '10th National Conference on Industrial Engineering, USU',
        },
        {
          year: '2025',
          title: 'National Finals Participant (4th Place National)',
          issuer: 'ASEAN Data Science Explorers — SAP & ASEAN Foundation',
        },
        {
          year: '2026',
          title: 'Pembinaan Agen Statistik 2.0: Data Storytelling',
          issuer: 'Badan Pusat Statistik Provinsi Sumatera Utara',
        },
        {
          year: '2026',
          title: 'Introduction to Data Science with Python',
          issuer: 'DQLab',
        },
        {
          year: '2026',
          title: 'Tomorrow’s Green Careers Bootcamp',
          issuer: 'Society of Renewable Energy (SRE) ITS',
        },
        {
          year: '2026',
          title: 'React Core & Tailwind CSS Study Jams / DevFest Medan',
          issuer: 'Google Developer Groups',
        },
        {
          year: 'CERT',
          title: 'UKBI Bahasa Indonesia — Score 693 (Sangat Unggul)',
          issuer: 'Badan Pengembangan dan Pembinaan Bahasa + Working English',
        },
        {
          year: '2023',
          title: 'OSN-K & OSN-P Astronomy Certificates',
          issuer: 'National Science Olympiad',
        },
      ],
    },
    skills: {
      index: '04 / APPLIED CAPABILITIES',
      title: 'Toolbox by Domain of Application',
      subtitle:
        'No arbitrary percentage bars—every tool below is paired with the concrete engineering, analytical, or operational context where I apply it.',
      groups: [
        {
          code: '01',
          name: 'Engineering, CAD & Product Systems',
          summary: 'Physical prototyping, ergonomic geometry, and industrial production analysis.',
          items: [
            { tool: 'SolidWorks & AutoCAD', context: '3D assembly & ergonomic dimensions (NeuroFlex Smart)' },
            { tool: 'Nigel Cross Methodology', context: '7-stage systematic concept & parametric evaluation' },
            { tool: 'Anthropometric Processing', context: 'Human-factors sizing & workstation ergonomics' },
            { tool: '3D Scanning & Prototyping', context: 'Digitizing physical contours for iterative CAD' },
            { tool: 'Quality Control & Lean', context: 'Process variance reduction & layout workflows' },
          ],
        },
        {
          code: '02',
          name: 'Data Science & Operations Research',
          summary: 'Quantitative modeling, statistical validation, and mathematical optimization.',
          items: [
            { tool: 'Python (SciPy, PuLP, Pandas)', context: 'UMKM LP/GP optimization & large dataset cleaning' },
            { tool: 'SPSS & Minitab', context: 'Hypothesis testing & institutional reporting (BPS)' },
            { tool: 'R & Excel Modeling', context: 'Statistical analysis & periodic indicator reports' },
            { tool: 'Operations Research', context: 'Linear Programming & Goal Programming under constraints' },
            { tool: 'Data Storytelling', context: 'ASEAN DSE national finals & executive summaries' },
          ],
        },
        {
          code: '03',
          name: 'Web Development & Execution',
          summary: 'Shipping clean interfaces and leading cross-functional teams.',
          items: [
            { tool: 'React, JavaScript & Tailwind CSS', context: 'Interactive dashboards & production web apps' },
            { tool: 'Git & GitHub', context: 'Version control & automated Vercel CI/CD workflows' },
            { tool: 'Cross-Functional Leadership', context: 'Directed 25-member committee & 6-person SRE team' },
            { tool: 'Financial & Budget Control', context: '100% transparent reporting for Codefest 001' },
            { tool: 'Notion & Google Workspace', context: 'Structured project roadmaps & documentation' },
          ],
        },
      ],
    },
    contact: {
      index: '05 / CONTACT',
      title: 'Let’s discuss an internship, research project, or operational challenge.',
      subtitle:
        'Based in Medan, Indonesia and available for remote or hybrid opportunities across Tech Startups, FMCG, Manufacturing, and Renewable Energy.',
      copyEmail: 'Copy Email',
      copied: 'Copied',
      copyPhone: 'Copy Phone',
      composerTitle: 'Quick Email Builder',
      composerHint: 'Opens your default email client pre-addressed to fayizafif6@gmail.com.',
      topicLabel: 'Topic / Opportunity',
      topics: ['Internship / Entry-Level Role', 'Data Analytics / OR Project', 'Product Design / Research', 'Collaboration'],
      nameLabel: 'Your Name & Company',
      namePlaceholder: 'e.g. Rina — Talent Acquisition at ...',
      messageLabel: 'Message',
      messagePlaceholder: 'Briefly describe the role, timeline, or problem you are working on...',
      sendBtn: 'Compose in Email App',
      whatsappBtn: 'Message on WhatsApp',
    },
    footer: {
      note: 'Designed & engineered by Fayiz Afif · Universitas Sumatera Utara',
      backToTop: 'Back to top',
    },
  },
  id: {
    nav: {
      work: 'Karya',
      experience: 'Pengalaman',
      about: 'Profil',
      stack: 'Keahlian',
      contact: 'Kontak',
      resume: 'Resume / CV',
    },
    hero: {
      statusLine: 'MEDAN, ID · TEKNIK INDUSTRI USU ’28 · TERBUKA UNTUK MAGANG 2026–2027',
      headlineStart: 'Sistem industri,',
      headlineMid: 'pemodelan kuantitatif,',
      headlineEnd: 'dan perancangan produk yang manusiawi.',
      subheadline:
        'Saya Fayiz Afif—mahasiswa Teknik Industri USU (IPK 3.71), Google Student Ambassador 2026, dan Agen Statistik BPS. Saya menghubungkan riset operasi, CAD antropometri, dan analitik data untuk memecahkan kendala nyata di industri teknologi, manufaktur, FMCG, dan energi terbarukan.',
      ctaPrimary: 'Lihat Studi Kasus',
      ctaSecondary: 'Buka CV Siap Cetak',
      specTitle: 'RINGKASAN KREDENSIAL',
      specRows: [
        { k: 'PRESTASI AKADEMIK', v: 'IPK 3.71 / 4.00 (USU)' },
        { k: 'KOMPETISI NASIONAL', v: 'Juara 4 Nasional — ASEAN DSE ’25' },
        { k: 'PUBLIKASI ILMIAH', v: 'Pemakalah NCIE ke-10 ’26' },
        { k: 'KONSULTASI DATA', v: '500+ Akademisi @ BPS' },
        { k: 'KEPEMIMPINAN TECH', v: 'Google Ambassador ’26' },
      ],
      metricsStrip: [
        { value: '3.71', label: 'IPK Kumulatif / 4.00', note: 'Teknik Industri, USU' },
        { value: '500+', label: 'Akademisi Dibantu', note: 'Konsultasi Statistik BPS' },
        { value: '85%', label: 'Melampaui Target', note: 'Adopsi Teknologi & Kehadiran Acara' },
        { value: 'Juara 4', label: 'Finalis Nasional', note: 'ASEAN Data Science Explorers' },
      ],
    },
    projects: {
      index: '01 / KARYA TERPILIH',
      title: 'Studi Kasus Rekayasa & Data',
      subtitle:
        'Empat proyek terapan yang mencakup perangkat keras ergonomis, biomaterial berkelanjutan, sains data regional, dan optimasi matematis. Klik proyek untuk melihat rincian STAR.',
      filters: [
        { id: 'all', label: 'Semua Karya' },
        { id: 'product', label: 'Produk & Hardware' },
        { id: 'data', label: 'Data & Optimasi' },
      ],
      inspectCta: 'Buka Dossier STAR',
      modalLabels: {
        situation: '01. Situasi (Situation)',
        task: '02. Tugas (Task)',
        action: '03. Aksi & Eksekusi (Action)',
        result: '04. Dampak Terukur (Result)',
        tools: 'Metode & Perangkat Teknis',
        close: 'Tutup Dossier',
      },
      items: [
        {
          id: 'neuroflex',
          code: 'PRJ-01',
          category: 'product',
          categoryLabel: 'Desain Produk · IoT · Ergonomi',
          year: '2026',
          title: 'NeuroFlex Smart',
          subtitle: 'Sandal Rehabilitasi Cerdas & CAD Antropometri',
          summary:
            'Merancang sandal rehabilitasi berbasis IoT dengan sensor tekanan plantar dan ukuran ergonomis menggunakan metode sistematis 7 tahap Nigel Cross.',
          metrics: [
            { label: 'Publikasi', value: 'Pemakalah NCIE ke-10' },
            { label: 'Metode', value: 'Nigel Cross' },
            { label: 'Telemetri', value: 'Tekanan / BLE' },
          ],
          tools: ['SolidWorks', 'AutoCAD', 'Metode Nigel Cross', 'Antropometri', 'Sensor IoT / BLE'],
          star: {
            situation:
              'Alas kaki rehabilitasi konvensional jarang menyesuaikan variasi antropometri tiap individu maupun merekam pola pembebanan telapak kaki secara real-time.',
            task:
              'Merancang konsep produk wearable rehabilitasi ("NeuroFlex Smart") yang sistematis dan siap produksi dengan memadukan ergonomi serta telemetri tekanan langkah.',
            action: [
              'Menjalankan 7 tahapan metode Nigel Cross—mulai dari pohon tujuan dan analisis fungsi hingga peta morfologi dan evaluasi parametrik terbobot.',
              'Mengolah data antropometri untuk mengkalibrasi geometri alas dan titik sensor pada perakitan 3D di SolidWorks dan AutoCAD.',
              'Menyusun serta mempresentasikan makalah ilmiah "Pengembangan dan Perancangan Produk NeuroFlex Smart Menggunakan Metode Nigel Cross" pada Konferensi Nasional Teknik Industri X (USU, 2026).',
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
          category: 'product',
          categoryLabel: 'Biomaterial · Desain Berkelanjutan',
          year: '2025',
          title: 'MYCOWAVE',
          subtitle: 'Panel Akustik Berkelanjutan Berbasis Miselium',
          summary:
            'Mengembangkan panel peredam suara berbahan komposit miselium yang dapat terurai secara hayati sebagai pengganti busa sintetis berbasis petrokimia.',
          metrics: [
            { label: 'Substrat', value: 'Komposit Miselium' },
            { label: 'Target', value: 'Pengganti Busa Sintetis' },
            { label: 'Siklus Hidup', value: 'Biodegradable' },
          ],
          tools: ['Desain Produk', 'Pemilihan Material', 'Geometri Akustik', 'Life-Cycle Thinking'],
          star: {
            situation:
              'Peredam akustik komersial umumnya menggunakan busa poliuretan berbasis minyak bumi yang sulit didaur ulang dan menumpuk sebagai limbah.',
            task:
              'Merumuskan desain produk industri untuk panel dinding akustik modular yang ditumbuhkan dari limbah pertanian dan miselium jamur.',
            action: [
              'Mengevaluasi sifat pengikatan biologis dan geometri permukaan berpori untuk mengoptimalkan peredaman frekuensi menengah hingga tinggi.',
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
          category: 'data',
          categoryLabel: 'Sains Data · Analitik Kebijakan',
          year: '2025',
          title: 'ASEAN Data Science Explorers',
          subtitle: 'Juara 4 Finalis Nasional — SAP & ASEAN Foundation',
          summary:
            'Mewakili USU di tingkat final nasional, memodelkan indikator keberlanjutan regional dan menerjemahkan temuan statistik menjadi rekomendasi kebijakan yang jelas.',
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
              'Membersihkan, menormalisasi, dan menganalisis silang dataset multi-indikator regional untuk mengisolasi faktor pendorong utama.',
              'Membangun dasbor visual yang menekankan kejelasan logika kausal dan KPI kebijakan yang terukur.',
              'Mempresentasikan dan mempertahankan metodologi di hadapan juri SAP dan ASEAN Foundation.',
            ],
            result: [
              'Meraih posisi Juara 4 Finalis Nasional pada ajang ASEAN Data Science Explorers 2025.',
              'Terpilih sebagai peserta Final Nasional (jalur Brunei Darussalam) mewakili Universitas Sumatera Utara.',
            ],
          },
        },
        {
          id: 'operations-research',
          code: 'PRJ-04',
          category: 'data',
          categoryLabel: 'Riset Operasi · Python',
          year: '2025',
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
              'Pelaku UMKM di Indonesia sering mengandalkan perkiraan intuitif dalam menjadwalkan bauran produksi di tengah keterbatasan modal, jam mesin, dan bahan baku.',
            task:
              'Menerjemahkan kendala operasional nyata UMKM menjadi model optimasi matematis deterministik untuk memaksimalkan laba dan efisiensi.',
            action: [
              'Merumuskan variabel keputusan, fungsi tujuan, dan matriks kendala untuk Linear Programming (LP) serta Goal Programming (GP).',
              'Mengimplementasikan solver terprogram di Python menggunakan pustaka SciPy dan PuLP untuk menguji sensitivitas skenario permintaan.',
              'Menyajikan hasil bauran produksi optimal dalam format jadwal operasional yang mudah dipahami pelaku usaha.',
            ],
            result: [
              'Menghasilkan alur kerja optimasi Python yang dapat diulang untuk lini produksi multi-produk UMKM.',
              'Mengukur kompromi antar-target operasional menggunakan variabel deviasi Goal Programming.',
            ],
          },
        },
      ],
    },
    experience: {
      index: '02 / REKAM JEJAK',
      title: 'Kepemimpinan, Data & Operasional',
      subtitle:
        'Catatan kronologis pengolahan data institusional, kepemimpinan riset, dan eksekusi acara berskala kampus—masing-masing dengan metrik yang terukur.',
      filters: [
        { id: 'all', label: 'Semua Peran' },
        { id: 'data', label: 'Data & Teknologi' },
        { id: 'leadership', label: 'Kepemimpinan & Ops' },
      ],
      items: [
        {
          id: 'gsa-2026',
          category: 'data',
          period: 'APR 2026 – SEKARANG',
          role: 'Google Student Ambassador 2026',
          org: 'Google Indonesia',
          location: 'Program Kontrak',
          outcomes: [
            'Menginisiasi program literasi digital dan Kecerdasan Buatan (AI) yang menjangkau 100+ mahasiswa di ekosistem kampus.',
            'Menyelenggarakan 2 lokakarya/kampanye teknis, meningkatkan adopsi teknologi dan partisipasi komunitas sebesar 85%.',
            'Menjadi penghubung utama antara komunitas pengembang Google dan sivitas akademika universitas.',
          ],
        },
        {
          id: 'bps-agent',
          category: 'data',
          period: 'APR 2026 – SEKARANG',
          role: 'Agen Statistik (Statistics Agent)',
          org: 'Badan Pusat Statistik (BPS) Sumatera Utara',
          location: 'Program Kontrak',
          outcomes: [
            'Mengelola dan memvalidasi dataset indikator perguruan tinggi skala besar menggunakan Python, SPSS, dan Excel dengan akurasi pelaporan 85%.',
            'Memberikan konsultasi metodologi statistik dan olah data bagi 500+ mahasiswa serta akademisi.',
            'Berkolaborasi menyusun 5 laporan analisis data periodik guna mendukung pengambilan keputusan berbasis bukti.',
          ],
        },
        {
          id: 'sre-innovation',
          category: 'leadership',
          period: 'JAN 2026 – SEKARANG',
          role: 'Head of Innovation Division (sebelumnya Academic Staff, Mei–Okt 2025)',
          org: 'Society of Renewable Energy (SRE) USU',
          location: 'Universitas Sumatera Utara',
          outcomes: [
            'Memimpin divisi inovasi beranggotakan 6 orang dalam mengeksekusi 7 kampanye strategis, termasuk inisiatif digital "Re-Thinks" yang mengedukasi 200+ pengguna.',
            'Mendorong luaran akademik melalui program "Re-Search" (1 publikasi ilmiah sejak Feb 2026) serta memaparkan konsep energi terbarukan kepada 100+ audiens (skor kejelasan 80%).',
            'Menginisiasi "SRE Warriors", membentuk 4 tim riset khusus untuk berkompetisi pada BPDP Research Grant 2026 dan 12th UTU Awards.',
          ],
        },
        {
          id: 'pambuk-2025',
          category: 'leadership',
          period: 'MEI – OKT 2025',
          role: 'Koordinator Acara — Pameran Buku Teknik Industri (PAMBUK)',
          org: 'HIMTI FT USU',
          location: 'Medan',
          outcomes: [
            'Memimpin kepanitiaan lintas fungsi beranggotakan 25 orang dari perencanaan hingga eksekusi logistik di lapangan.',
            'Mengamankan kemitraan dengan 5 vendor dan penerbit buku sekaligus mengoptimalkan tata letak serta alur pengunjung.',
            'Menarik 150+ mahasiswa dan akademisi, melampaui target awal kehadiran sebesar 85%.',
          ],
        },
        {
          id: 'pr-finance',
          category: 'leadership',
          period: 'JAN 2024 – NOV 2025',
          role: 'Humas (Dies Natalis ke-60 TI) & Divisi Keuangan (Codefest 001)',
          org: 'HIMTI FT USU & BEM Fasilkom TI USU',
          location: 'Universitas Sumatera Utara',
          outcomes: [
            'Mengelola komunikasi pemangku kepentingan untuk 80+ alumni, mahasiswa, dan dosen pada perayaan 60 Tahun Teknik Industri USU.',
            'Mengawasi anggaran dan dokumentasi keuangan Codefest 001 dengan alokasi transparan 100% tanpa selisih.',
          ],
        },
      ],
    },
    about: {
      index: '03 / PROFIL & SERTIFIKASI',
      title: 'Berpikir sistemik, berpijak pada kendala nyata.',
      paragraphs: [
        'Teknik Industri melatih kita melihat produk, alur kerja, maupun organisasi sebagai satu sistem kendala yang saling terhubung. Di Universitas Sumatera Utara (IPK 3.71), saya memadukan kerangka berpikir sistem tersebut dengan perangkat lunak, CAD, dan pemodelan statistik.',
        'Baik saat memvalidasi dataset institusional di Badan Pusat Statistik, merancang alas kaki bersensor dengan metode Nigel Cross, maupun memimpin divisi inovasi beranggotakan 6 orang di bidang energi terbarukan, saya fokus pada solusi yang tahan uji secara kuantitatif dan bermanfaat bagi manusia.',
        'Di luar laboratorium dan dataset, saya gemar bersepeda menyusuri jalur alam Sumatera Utara—kebiasaan yang menjaga kepekaan saya terhadap keawetan material dan desain yang selaras dengan lingkungan.',
      ],
      targetLabel: 'FOKUS SEKTOR INDUSTRI',
      targets: ['Tech Startup', 'Operasional FMCG', 'Manufaktur', 'Energi Terbarukan'],
      credentialsTitle: 'Penghargaan, Publikasi & Sertifikasi',
      credentials: [
        {
          year: '2026',
          title: 'Pemakalah — "NeuroFlex Smart Menggunakan Metode Nigel Cross"',
          issuer: 'Konferensi Nasional Teknik Industri X, Universitas Sumatera Utara',
        },
        {
          year: '2025',
          title: 'Finalis Nasional (Juara 4 Nasional)',
          issuer: 'ASEAN Data Science Explorers — SAP & ASEAN Foundation',
        },
        {
          year: '2026',
          title: 'Pembinaan Agen Statistik 2.0: Data Anti Boring dengan Storytelling',
          issuer: 'Badan Pusat Statistik Provinsi Sumatera Utara',
        },
        {
          year: '2026',
          title: 'Introduction to Data Science with Python',
          issuer: 'DQLab',
        },
        {
          year: '2026',
          title: 'Career Bootcamp: Tomorrow’s Green Careers',
          issuer: 'Society of Renewable Energy (SRE) ITS',
        },
        {
          year: '2026',
          title: 'React Core & Tailwind CSS Study Jams / DevFest Medan',
          issuer: 'Google Developer Groups',
        },
        {
          year: 'CERT',
          title: 'UKBI Bahasa Indonesia — Skor 693 (Sangat Unggul)',
          issuer: 'Badan Bahasa + Kemahiran Kerja Bahasa Inggris',
        },
        {
          year: '2023',
          title: 'Sertifikat OSN-K & OSN-P Bidang Astronomi',
          issuer: 'Olimpiade Sains Nasional',
        },
      ],
    },
    skills: {
      index: '04 / KAPABILITAS TERAPAN',
      title: 'Perangkat Berdasarkan Konteks Penerapan',
      subtitle:
        'Tanpa grafik persentase fiktif—setiap keahlian di bawah dipasangkan langsung dengan konteks rekayasa, analitik, atau operasional tempat saya menerapkannya.',
      groups: [
        {
          code: '01',
          name: 'Rekayasa, CAD & Sistem Produk',
          summary: 'Pembuatan purwarupa fisik, geometri ergonomis, dan analisis produksi industri.',
          items: [
            { tool: 'SolidWorks & AutoCAD', context: 'Perakitan 3D & dimensi ergonomis (NeuroFlex Smart)' },
            { tool: 'Metode Nigel Cross', context: 'Perancangan konsep 7 tahap & evaluasi parametrik' },
            { tool: 'Olah Data Antropometri', context: 'Penentuan ukuran ergonomis & desain stasiun kerja' },
            { tool: '3D Scanning & Prototyping', context: 'Digitalisasi kontur fisik untuk iterasi CAD' },
            { tool: 'Quality Control & Lean', context: 'Pengendalian variasi proses & alur tata letak' },
          ],
        },
        {
          code: '02',
          name: 'Sains Data & Riset Operasi',
          summary: 'Pemodelan kuantitatif, validasi statistik, dan optimasi matematis.',
          items: [
            { tool: 'Python (SciPy, PuLP, Pandas)', context: 'Optimasi LP/GP UMKM & pembersihan dataset besar' },
            { tool: 'SPSS & Minitab', context: 'Pengujian hipotesis & pelaporan institusional (BPS)' },
            { tool: 'Pemodelan R & Excel', context: 'Analisis statistik & laporan indikator berkala' },
            { tool: 'Riset Operasi (OR)', context: 'Linear Programming & Goal Programming berbasis kendala' },
            { tool: 'Data Storytelling', context: 'Final Nasional ASEAN DSE & ringkasan eksekutif' },
          ],
        },
        {
          code: '03',
          name: 'Pengembangan Web & Eksekusi',
          summary: 'Membangun antarmuka bersih serta memimpin tim lintas fungsi.',
          items: [
            { tool: 'React, JavaScript & Tailwind CSS', context: 'Dasbor interaktif & aplikasi web produksi' },
            { tool: 'Git & GitHub', context: 'Kontrol versi & alur deployment otomatis Vercel' },
            { tool: 'Kepemimpinan Lintas Fungsi', context: 'Memimpin panitia 25 orang & divisi SRE 6 orang' },
            { tool: 'Pengelolaan Anggaran', context: 'Pelaporan transparan 100% pada Codefest 001' },
            { tool: 'Notion & Google Workspace', context: 'Peta jalan proyek terstruktur & dokumentasi tim' },
          ],
        },
      ],
    },
    contact: {
      index: '05 / KONTAK',
      title: 'Mari berdiskusi tentang magang, proyek riset, atau tantangan operasional.',
      subtitle:
        'Berbasis di Medan, Indonesia dan terbuka untuk peluang remote maupun hybrid di Tech Startup, FMCG, Manufaktur, dan Energi Terbarukan.',
      copyEmail: 'Salin Email',
      copied: 'Tersalin',
      copyPhone: 'Salin Nomor',
      composerTitle: 'Penyusun Email Cepat',
      composerHint: 'Membuka aplikasi email Anda yang langsung tertuju ke fayizafif6@gmail.com.',
      topicLabel: 'Topik / Keperluan',
      topics: ['Peluang Magang / Kerja', 'Proyek Analitik Data / OR', 'Riset & Desain Produk', 'Kolaborasi'],
      nameLabel: 'Nama & Perusahaan Anda',
      namePlaceholder: 'cth. Rina — Talent Acquisition di ...',
      messageLabel: 'Pesan',
      messagePlaceholder: 'Jelaskan secara singkat peran, lini masa, atau kebutuhan tim Anda...',
      sendBtn: 'Buka di Aplikasi Email',
      whatsappBtn: 'Hubungi via WhatsApp',
    },
    footer: {
      note: 'Dirancang & dibangun oleh Fayiz Afif · Universitas Sumatera Utara',
      backToTop: 'Kembali ke atas',
    },
  },
};
