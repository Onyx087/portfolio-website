import { useEffect, useRef } from 'react';
import { Settings, Database, Cpu } from 'lucide-react';

const skillCategories = [
  {
    id: 'engineering',
    icon: Settings,
    label: 'Engineering & Design',
    color: 'from-blue-500 to-indigo-600',
    lightBg: 'bg-blue-50',
    darkBg: 'bg-blue-900/20',
    borderLight: 'border-blue-200',
    borderDark: 'border-blue-700/40',
    skills: [
      { name: 'AutoCAD', level: 85 },
      { name: 'SolidWorks', level: 78 },
      { name: '3D Scanning', level: 70 },
    ],
  },
  {
    id: 'datascience',
    icon: Database,
    label: 'Data Science & IT',
    color: 'from-teal-500 to-emerald-600',
    lightBg: 'bg-teal-50',
    darkBg: 'bg-teal-900/20',
    borderLight: 'border-teal-200',
    borderDark: 'border-teal-700/40',
    skills: [
      { name: 'Python', level: 90 },
      { name: 'R', level: 72 },
      { name: 'SPSS', level: 80 },
      { name: 'React', level: 75 },
      { name: 'Tailwind CSS', level: 82 },
    ],
  },
  {
    id: 'core-ie',
    icon: Cpu,
    label: 'Core IE Competencies',
    color: 'from-purple-500 to-violet-600',
    lightBg: 'bg-purple-50',
    darkBg: 'bg-purple-900/20',
    borderLight: 'border-purple-200',
    borderDark: 'border-purple-700/40',
    skills: [
      { name: 'Operations Research', level: 88 },
      { name: 'Ergonomics', level: 82 },
      { name: 'Quality Control', level: 76 },
    ],
  },
];

const allPills = {
  engineering: ['AutoCAD', 'SolidWorks', '3D Scanning', 'Product Design', 'Lean Manufacturing'],
  datascience: ['Python', 'R', 'SPSS', 'React', 'Tailwind CSS', 'Pandas', 'Matplotlib', 'Git'],
  'core-ie': ['Operations Research', 'Ergonomics', 'Quality Control', 'Linear Programming', 'Supply Chain', 'Six Sigma'],
};

const pillColorMap = {
  engineering: {
    light: 'bg-blue-100 text-blue-700 border border-blue-200 hover:bg-blue-200',
    dark: 'bg-blue-900/40 text-blue-300 border border-blue-700/50 hover:bg-blue-900/60',
  },
  datascience: {
    light: 'bg-teal-100 text-teal-700 border border-teal-200 hover:bg-teal-200',
    dark: 'bg-teal-900/40 text-teal-300 border border-teal-700/50 hover:bg-teal-900/60',
  },
  'core-ie': {
    light: 'bg-purple-100 text-purple-700 border border-purple-200 hover:bg-purple-200',
    dark: 'bg-purple-900/40 text-purple-300 border border-purple-700/50 hover:bg-purple-900/60',
  },
};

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

function SkillBar({ name, level, color, darkMode, delay }) {
  const barRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setTimeout(() => {
            if (barRef.current) {
              barRef.current.style.width = `${level}%`;
            }
          }, delay || 0);
        }
      },
      { threshold: 0.1 }
    );
    if (barRef.current) observer.observe(barRef.current.parentElement.parentElement);
    return () => observer.disconnect();
  }, [level, delay]);

  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-1.5">
        <span className={`text-sm font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-700'}`}>{name}</span>
        <span className={`text-xs font-bold ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{level}%</span>
      </div>
      <div className={`h-2 rounded-full overflow-hidden ${darkMode ? 'bg-slate-700' : 'bg-slate-200'}`}>
        <div
          ref={barRef}
          className={`h-full rounded-full bg-gradient-to-r ${color} transition-all duration-1000 ease-out`}
          style={{ width: '0%' }}
        />
      </div>
    </div>
  );
}

export default function Skills({ darkMode }) {
  const ref = useRef(null);
  useReveal(ref);

  return (
    <section
      id="skills"
      ref={ref}
      className={`py-24 ${darkMode ? 'bg-slate-800' : 'bg-slate-50'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="fade-in text-center mb-16">
          <p className="text-teal-600 font-semibold text-sm uppercase tracking-widest mb-3">Toolbox</p>
          <h2 className={`text-4xl sm:text-5xl font-black tracking-tight mb-4 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Skills &amp; <span className="gradient-text">Expertise</span>
          </h2>
          <p className={`text-lg max-w-xl mx-auto ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            A versatile skill set spanning engineering, data science, and industrial methodologies.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {skillCategories.map((cat, ci) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.id}
                className={`fade-in rounded-2xl border p-6 ${
                  darkMode
                    ? `${cat.darkBg} ${cat.borderDark} border`
                    : `${cat.lightBg} ${cat.borderLight} border`
                }`}
                style={{ transitionDelay: `${ci * 0.1}s` }}
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className={`p-2.5 rounded-xl bg-gradient-to-br ${cat.color}`}>
                    <Icon size={18} className="text-white" />
                  </div>
                  <h3 className={`font-bold text-sm ${darkMode ? 'text-white' : 'text-slate-800'}`}>{cat.label}</h3>
                </div>

                {/* Progress Bars */}
                <div>
                  {cat.skills.map((skill, si) => (
                    <SkillBar
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      color={cat.color}
                      darkMode={darkMode}
                      delay={si * 150 + ci * 200}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Pill Cloud */}
        <div className="fade-in">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {skillCategories.map((cat) => (
              <div key={`pills-${cat.id}`}>
                <h4 className={`text-xs font-bold uppercase tracking-widest mb-3 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                  {cat.label}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {allPills[cat.id].map(pill => (
                    <span
                      key={pill}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-default ${
                        darkMode
                          ? pillColorMap[cat.id].dark
                          : pillColorMap[cat.id].light
                      }`}
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
