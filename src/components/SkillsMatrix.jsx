import React from 'react';
import { Cpu, Database, Code, Brain, Wrench } from 'lucide-react';

export default function SkillsMatrix() {
  const skillCategories = [
    {
      title: 'Engineering & Product Design',
      icon: Wrench,
      description: 'Perancangan stasiun kerja, 3D CAD modeling, antropometri & protokol ergonomi.',
      skills: [
        { name: 'AutoCAD', level: 'Advanced' },
        { name: 'SolidWorks', level: 'Advanced' },
        { name: '3D Modeling & Prototyping', level: 'Expert' },
        { name: '3D Scanning & Digitization', level: 'Intermediate' },
        { name: 'Ergonomic Workstation Design', level: 'Expert' },
        { name: 'Nigel Cross Methodology', level: 'Expert' },
      ],
      color: 'border-teal-500/30 text-teal-400 bg-teal-500/10'
    },
    {
      title: 'Data Science & Analytics',
      icon: Database,
      description: 'Pengolahan dataset kuantitatif, analisis statistik kuantitatif, dan pemodelan hipotesis.',
      skills: [
        { name: 'Python', level: 'Advanced' },
        { name: 'R Language', level: 'Intermediate' },
        { name: 'SPSS', level: 'Advanced' },
        { name: 'Minitab', level: 'Advanced' },
        { name: 'Statistical Hypotheses Testing', level: 'Expert' },
        { name: 'Anthropometric Data Processing', level: 'Expert' },
      ],
      color: 'border-cyan-500/30 text-cyan-400 bg-cyan-500/10'
    },
    {
      title: 'IT & Software Development',
      icon: Code,
      description: 'Pengembangan antarmuka web modern interaktif dan kontrol versi terdistribusi.',
      skills: [
        { name: 'JavaScript (ES6+)', level: 'Advanced' },
        { name: 'React.js', level: 'Advanced' },
        { name: 'Tailwind CSS', level: 'Advanced' },
        { name: 'HTML5 & Modern CSS3', level: 'Expert' },
        { name: 'Git & GitHub Version Control', level: 'Advanced' },
        { name: 'Vite & Web Tooling', level: 'Intermediate' },
      ],
      color: 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10'
    },
    {
      title: 'Kepemimpinan & Soft Skills',
      icon: Brain,
      description: 'Manajemen proyek linte-fungsi, koordinasi tim, dan penyusunan strategi finansial.',
      skills: [
        { name: 'Analytical Problem-Solving', level: 'Core' },
        { name: 'Critical Systems Thinking', level: 'Core' },
        { name: 'Cross-Functional Leadership', level: 'Core' },
        { name: 'Financial & Budget Planning', level: 'Core' },
        { name: 'Public Relations & Stakeholder Mgmt', level: 'Core' },
        { name: 'Resource & Event Operations', level: 'Core' },
      ],
      color: 'border-amber-500/30 text-amber-400 bg-amber-500/10'
    }
  ];

  return (
    <section id="skills" className="py-24 relative bg-slate-900/40 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-teal-500/10 text-teal-400 border border-teal-500/30 mb-3">
            <Cpu className="w-3.5 h-3.5" />
            Capabilities & Toolkit
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Matriks Keahlian & <span className="text-gradient">Kompetensi Teknis</span>
          </h2>
          <p className="text-slate-400 text-sm mt-2">
            Perpaduan perangkat keras engineering, perangkat lunak data science, dan soft skills kepemimpinan.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((cat, idx) => {
            const IconComponent = cat.icon;
            return (
              <div
                key={idx}
                className="p-6 sm:p-8 rounded-2xl glass-panel border border-slate-800 hover:border-teal-500/30 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`p-2.5 rounded-xl border ${cat.color}`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-white">{cat.title}</h3>
                  </div>

                  <p className="text-xs text-slate-400 mb-6 leading-relaxed">
                    {cat.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill, sIdx) => (
                      <div
                        key={sIdx}
                        className="px-3 py-2 rounded-xl bg-slate-900/90 border border-slate-800 text-xs font-medium text-slate-200 flex items-center justify-between gap-3 hover:border-slate-700 transition-colors"
                      >
                        <span>{skill.name}</span>
                        <span className="text-[10px] font-semibold text-teal-400/80 bg-teal-500/10 px-1.5 py-0.5 rounded">
                          {skill.level}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
