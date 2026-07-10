import { useEffect, useRef } from 'react';
import { ExternalLink, Tag } from 'lucide-react';

const projects = [
  {
    id: 'mycowave',
    title: 'MYCOWAVE',
    subtitle: 'Sustainable Acoustic Panels',
    description:
      'Designed mycelium-based acoustic panels as a sustainable alternative to synthetic foam. Combined biological material science with industrial product design principles to create high-performance, biodegradable sound insulation.',
    tags: ['Product Design', 'Sustainability'],
    tagColors: ['bg-emerald-100 text-emerald-700', 'bg-green-100 text-green-700'],
    accent: 'from-emerald-400 to-teal-500',
    bg: 'from-emerald-50 to-teal-50',
    darkBg: 'from-emerald-900/20 to-teal-900/20',
    icon: '🍄',
    metrics: [
      { label: 'Material', value: 'Mycelium' },
      { label: 'Type', value: 'Eco Panel' },
    ],
  },
  {
    id: 'neuroflex',
    title: 'NeuroFlex Smart',
    subtitle: 'Rehabilitative Smart Sandal',
    description:
      'Engineered an IoT-enabled rehabilitative sandal featuring embedded pressure sensors to monitor foot loading patterns in real time. The system provides clinicians with actionable gait analytics, improving rehabilitation outcomes.',
    tags: ['Hardware', 'IoT', 'Ergonomics'],
    tagColors: ['bg-blue-100 text-blue-700', 'bg-cyan-100 text-cyan-700', 'bg-indigo-100 text-indigo-700'],
    accent: 'from-blue-400 to-cyan-500',
    bg: 'from-blue-50 to-cyan-50',
    darkBg: 'from-blue-900/20 to-cyan-900/20',
    icon: '👟',
    metrics: [
      { label: 'Sensors', value: 'Pressure' },
      { label: 'Protocol', value: 'IoT/BLE' },
    ],
  },
  {
    id: 'asean-dse',
    title: 'ASEAN Data Science',
    subtitle: '4th Place National Finalist',
    description:
      'Represented the university at the ASEAN Data Science Explorers competition. Delivered a comprehensive data interpretation study with compelling analytical presentation, securing 4th place at the national level.',
    tags: ['Data Science', 'Analytics'],
    tagColors: ['bg-purple-100 text-purple-700', 'bg-violet-100 text-violet-700'],
    accent: 'from-purple-400 to-violet-500',
    bg: 'from-purple-50 to-violet-50',
    darkBg: 'from-purple-900/20 to-violet-900/20',
    icon: '🏆',
    metrics: [
      { label: 'Rank', value: '4th Nationally' },
      { label: 'Level', value: 'ASEAN' },
    ],
  },
  {
    id: 'operations-research',
    title: 'Operations Research',
    subtitle: 'Optimization for UMKM',
    description:
      'Applied linear programming and goal programming techniques to optimize resource allocation for Indonesian UMKM (SME) case studies. Implemented solutions in Python using scipy and PuLP libraries.',
    tags: ['Python', 'OR', 'Math'],
    tagColors: ['bg-yellow-100 text-yellow-700', 'bg-orange-100 text-orange-700', 'bg-red-100 text-red-700'],
    accent: 'from-amber-400 to-orange-500',
    bg: 'from-amber-50 to-orange-50',
    darkBg: 'from-amber-900/20 to-orange-900/20',
    icon: '📊',
    metrics: [
      { label: 'Method', value: 'LP & GP' },
      { label: 'Tool', value: 'Python' },
    ],
  },
];

function useReveal(ref) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    const els = ref.current?.querySelectorAll('.fade-in');
    els?.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [ref]);
}

function ProjectCard({ project, darkMode, index }) {
  return (
    <div
      className={`fade-in group relative flex flex-col overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${
        darkMode
          ? 'bg-slate-800 border-slate-700 hover:shadow-black/40 hover:border-slate-600'
          : 'bg-white border-slate-200 hover:shadow-slate-200 hover:border-transparent'
      }`}
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      {/* Top Gradient Banner */}
      <div className={`h-40 bg-gradient-to-br ${darkMode ? project.darkBg : project.bg} relative flex items-center justify-center overflow-hidden`}>
        <div className="text-6xl select-none" style={{ filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.15))' }}>
          {project.icon}
        </div>
        <div
          className={`absolute inset-0 opacity-20 bg-gradient-to-br ${project.accent}`}
        />

        {/* Metrics chips */}
        <div className="absolute bottom-3 left-3 flex gap-2">
          {project.metrics.map(m => (
            <div
              key={m.label}
              className="bg-black/20 backdrop-blur-sm text-white text-xs px-2 py-0.5 rounded-full font-medium"
            >
              {m.value}
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col p-6">
        <div className="mb-3">
          <h3 className={`text-lg font-black ${darkMode ? 'text-white' : 'text-slate-900'}`}>{project.title}</h3>
          <p className={`text-sm font-medium ${darkMode ? 'text-teal-400' : 'text-teal-600'}`}>{project.subtitle}</p>
        </div>

        <p className={`text-sm leading-relaxed flex-1 mb-5 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.tags.map((tag, i) => (
            <span
              key={tag}
              className={`text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1 ${
                darkMode
                  ? 'bg-slate-700 text-slate-300'
                  : project.tagColors[i] || 'bg-slate-100 text-slate-600'
              }`}
            >
              <Tag size={10} />
              {tag}
            </span>
          ))}
        </div>

        {/* Footer link */}
        <button
          className={`flex items-center gap-2 text-sm font-semibold group/btn transition-colors ${
            darkMode ? 'text-teal-400 hover:text-teal-300' : 'text-teal-600 hover:text-teal-700'
          }`}
        >
          View Details
          <ExternalLink size={14} className="transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-0.5" />
        </button>
      </div>
    </div>
  );
}

export default function Projects({ darkMode }) {
  const ref = useRef(null);
  useReveal(ref);

  return (
    <section
      id="projects"
      ref={ref}
      className={`py-24 ${darkMode ? 'bg-slate-800' : 'bg-slate-50'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="fade-in text-center mb-16">
          <p className="text-teal-600 font-semibold text-sm uppercase tracking-widest mb-3">What I've Built</p>
          <h2 className={`text-4xl sm:text-5xl font-black tracking-tight mb-4 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className={`text-lg max-w-xl mx-auto ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            A selection of engineering, data science, and product design work.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} darkMode={darkMode} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
