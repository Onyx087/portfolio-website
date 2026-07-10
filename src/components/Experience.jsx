import { useEffect, useRef } from 'react';
import { Briefcase, Star } from 'lucide-react';

const experiences = [
  {
    id: 'google-ambassador',
    role: 'Google Student Ambassador 2026',
    org: 'Google',
    period: '2026 – Present',
    type: 'Leadership',
    color: 'from-blue-500 to-indigo-600',
    bgLight: 'bg-blue-50',
    bgDark: 'bg-blue-900/20',
    borderColor: 'border-blue-200',
    darkBorder: 'border-blue-700/40',
    achievements: [
      'Spearheaded AI and digital literacy tech initiatives across campus',
      'Engaged and impacted 100+ students through workshops and events',
      'Served as a bridge between Google programs and the university community',
    ],
  },
  {
    id: 'bps-agent',
    role: 'Statistics Agent',
    org: 'BPS (Statistics Indonesia)',
    period: '2025',
    type: 'Data & Analytics',
    color: 'from-teal-500 to-emerald-600',
    bgLight: 'bg-teal-50',
    bgDark: 'bg-teal-900/20',
    borderColor: 'border-teal-200',
    darkBorder: 'border-teal-700/40',
    achievements: [
      'Managed and processed large statistical datasets using Python and SPSS',
      'Achieved 85% data accuracy through rigorous validation and quality control',
      'Contributed to national census and survey data collection operations',
    ],
  },
  {
    id: 'sre-innovation',
    role: 'Head of Innovation Division',
    org: 'SRE USU (Student RE)',
    period: '2024 – 2025',
    type: 'Management',
    color: 'from-emerald-500 to-green-600',
    bgLight: 'bg-emerald-50',
    bgDark: 'bg-emerald-900/20',
    borderColor: 'border-emerald-200',
    darkBorder: 'border-emerald-700/40',
    achievements: [
      'Directed a 6-person cross-functional innovation team',
      'Launched "Re-Thinks" ideation program and "Re-Search" research initiative',
      'Fostered a culture of creative problem-solving within the organization',
    ],
  },
  {
    id: 'pambuk-coordinator',
    role: 'Event Coordinator',
    org: 'PAMBUK TI USU 2025',
    period: '2025',
    type: 'Event Management',
    color: 'from-orange-500 to-amber-600',
    bgLight: 'bg-orange-50',
    bgDark: 'bg-orange-900/20',
    borderColor: 'border-orange-200',
    darkBorder: 'border-orange-700/40',
    achievements: [
      'Led a 25-member organizing committee for university-wide event',
      'Exceeded attendance targets by an impressive 85%',
      'Managed logistics, scheduling, and stakeholder coordination end-to-end',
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

export default function Experience({ darkMode }) {
  const ref = useRef(null);
  useReveal(ref);

  return (
    <section
      id="experience"
      ref={ref}
      className={`py-24 ${darkMode ? 'bg-slate-900' : 'bg-white'}`}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="fade-in text-center mb-16">
          <p className="text-teal-600 font-semibold text-sm uppercase tracking-widest mb-3">My Journey</p>
          <h2 className={`text-4xl sm:text-5xl font-black tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Experience <span className="gradient-text">&amp; Roles</span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className={`absolute left-6 top-0 bottom-0 w-0.5 ${darkMode ? 'bg-slate-700' : 'bg-slate-200'}`}
            style={{ left: '2.5rem' }}
          />

          <div className="space-y-10">
            {experiences.map((exp, i) => (
              <div
                key={exp.id}
                className="fade-in relative pl-24 sm:pl-28"
                style={{ transitionDelay: `${i * 0.12}s` }}
              >
                {/* Timeline dot */}
                <div
                  className={`absolute left-8 top-5 w-6 h-6 rounded-full bg-gradient-to-br ${exp.color} shadow-lg flex items-center justify-center`}
                  style={{ transform: 'translateX(-50%)' }}
                >
                  <div className="w-2 h-2 rounded-full bg-white/80" />
                </div>

                {/* Card */}
                <div
                  className={`group rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                    darkMode
                      ? `${exp.bgDark} ${exp.darkBorder} border hover:shadow-black/30`
                      : `${exp.bgLight} ${exp.borderColor} border hover:shadow-slate-200`
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className={`text-xs font-bold px-2.5 py-0.5 rounded-full text-white bg-gradient-to-r ${exp.color}`}
                        >
                          {exp.type}
                        </span>
                      </div>
                      <h3 className={`text-lg font-black ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                        {exp.role}
                      </h3>
                      <p className={`text-sm font-semibold ${darkMode ? 'text-teal-400' : 'text-teal-600'}`}>
                        {exp.org}
                      </p>
                    </div>
                    <div className={`flex items-center gap-1.5 text-sm font-medium whitespace-nowrap shrink-0 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      <Briefcase size={13} />
                      {exp.period}
                    </div>
                  </div>

                  <ul className="space-y-2.5">
                    {exp.achievements.map((item, j) => (
                      <li key={j} className="flex items-start gap-2.5">
                        <Star
                          size={13}
                          className={`mt-0.5 shrink-0 ${darkMode ? 'text-teal-400' : 'text-teal-500'}`}
                        />
                        <span className={`text-sm leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
