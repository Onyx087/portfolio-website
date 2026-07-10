import { useEffect, useRef } from 'react';
import { Bike, Leaf, BarChart3, Wrench } from 'lucide-react';

const highlights = [
  {
    icon: Wrench,
    label: 'Engineering Methodologies',
    desc: 'Applying IE principles to design efficient, human-centered systems and processes.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: BarChart3,
    label: 'Operations Research',
    desc: 'Using mathematical optimization—linear programming and goal programming—to solve real-world UMKM challenges.',
    color: 'from-teal-500 to-emerald-500',
  },
  {
    icon: Leaf,
    label: 'Sustainable Innovation',
    desc: 'Designing products like mycelium-based materials that minimize environmental footprint without sacrificing performance.',
    color: 'from-emerald-500 to-green-500',
  },
  {
    icon: Bike,
    label: 'Broader Perspective',
    desc: 'Cycling and nature exploration fuel a grounded, first-principles approach to sustainability and design thinking.',
    color: 'from-orange-400 to-amber-500',
  },
];

function useReveal(ref) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.15 }
    );
    const els = ref.current?.querySelectorAll('.fade-in');
    els?.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [ref]);
}

export default function About({ darkMode }) {
  const ref = useRef(null);
  useReveal(ref);

  return (
    <section
      id="about"
      ref={ref}
      className={`py-24 ${darkMode ? 'bg-slate-900' : 'bg-white'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="fade-in text-center mb-16">
          <p className="text-teal-600 font-semibold text-sm uppercase tracking-widest mb-3">Who I Am</p>
          <h2 className={`text-4xl sm:text-5xl font-black tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            About <span className="gradient-text">Me</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left – Narrative */}
          <div className="fade-in fade-in-delay-1 space-y-6">
            <p className={`text-lg leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
              I'm <span className={`font-semibold ${darkMode ? 'text-teal-400' : 'text-teal-600'}`}>Fayiz Afif</span>,
              an Industrial Engineering student passionate about bridging the gap between
              the physical and digital worlds. My academic foundation in IE gives me a
              systems-thinking lens — whether I'm optimizing supply chains with{' '}
              <span className="font-medium text-teal-600">Operations Research</span> or uncovering
              patterns with <span className="font-medium text-teal-600">Data Analytics</span>.
            </p>
            <p className={`text-lg leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
              I believe the best engineering solutions are deeply human. That's why I integrate
              ergonomics, IoT hardware, and data-driven decision making into every project —
              from rehabilitative wearables to smart product design. My goal is to create
              technology that's not just efficient, but genuinely sustainable and inclusive.
            </p>
            <p className={`text-lg leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
              Outside the lab, you'll find me cycling through nature trails. The solitude and
              observation that comes with exploring the outdoors constantly reshapes how I
              think about <span className="font-medium text-teal-600">sustainable product development</span> — 
              reminding me that the best designs harmonize with the world around them.
            </p>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              {[
                { num: '4+', label: 'Projects' },
                { num: '100+', label: 'Students Reached' },
                { num: '85%', label: 'Data Accuracy' },
              ].map(({ num, label }) => (
                <div
                  key={label}
                  className={`text-center p-4 rounded-2xl ${darkMode ? 'bg-slate-800' : 'bg-slate-50'}`}
                >
                  <div className="text-2xl font-black gradient-text">{num}</div>
                  <div className={`text-xs font-medium mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right – Highlight Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 fade-in fade-in-delay-2">
            {highlights.map(({ icon: Icon, label, desc, color }) => (
              <div
                key={label}
                className={`group p-5 rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                  darkMode
                    ? 'bg-slate-800 border-slate-700 hover:border-slate-600 hover:shadow-black/30'
                    : 'bg-slate-50 border-slate-200 hover:border-teal-200 hover:shadow-teal-100'
                }`}
              >
                <div className={`inline-flex p-2.5 rounded-xl mb-3 bg-gradient-to-br ${color} bg-opacity-20`}>
                  <Icon size={18} className="text-white" />
                </div>
                <h3 className={`font-bold text-sm mb-1.5 ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>{label}</h3>
                <p className={`text-xs leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
