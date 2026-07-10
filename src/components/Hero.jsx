import { useEffect, useRef } from 'react';
import { Mail, ArrowDown, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './GithubIcon';

const socialLinks = [
  { icon: GithubIcon, href: 'https://github.com/Onyx087', label: 'GitHub', color: 'hover:text-slate-900' },
  { icon: LinkedinIcon, href: '#', label: 'LinkedIn', color: 'hover:text-blue-600' },
  { icon: Mail, href: 'mailto:fayizafif6@gmail.com', label: 'Email', color: 'hover:text-teal-600' },
];

export default function Hero({ darkMode }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const fadeEls = containerRef.current?.querySelectorAll('.fade-in');
    fadeEls?.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className={`relative min-h-screen flex items-center justify-center overflow-hidden ${
        darkMode ? 'bg-slate-900' : 'bg-slate-50'
      }`}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="hero-glow top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2" style={{ position: 'absolute' }} />
        <div className="hero-glow bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2" style={{ position: 'absolute', background: 'radial-gradient(circle, rgba(16, 185, 129, 0.1) 0%, transparent 70%)' }} />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(#0d9488 1px, transparent 1px), linear-gradient(90deg, #0d9488 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        {/* Floating orbs */}
        <div
          className="absolute top-20 right-20 w-72 h-72 rounded-full opacity-10 animate-[orb-pulse_4s_ease-in-out_infinite]"
          style={{
            background: 'radial-gradient(circle, #0d9488, transparent)',
          }}
        />
        <div
          className="absolute bottom-32 left-16 w-48 h-48 rounded-full opacity-10 animate-[orb-pulse_6s_ease-in-out_infinite_1s]"
          style={{
            background: 'radial-gradient(circle, #10b981, transparent)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="flex flex-col items-center text-center">

          {/* Badge */}
          <div className="fade-in mb-8 inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border bg-white/80 backdrop-blur-sm shadow-sm border-teal-200 text-teal-700 dark:bg-teal-900/30 dark:border-teal-700 dark:text-teal-300" style={darkMode ? { background: 'rgba(13,148,136,0.15)', borderColor: 'rgba(13,148,136,0.4)', color: '#5eead4' } : {}}>
            <Sparkles size={14} className="text-teal-500" />
            Available for Opportunities
          </div>

          {/* Name */}
          <div className="fade-in fade-in-delay-1 mb-4">
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-none mb-2">
              <span className={darkMode ? 'text-white' : 'text-slate-900'}>Fayiz</span>
              {' '}
              <span className="gradient-text">Afif</span>
            </h1>
          </div>

          {/* Tagline */}
          <div className="fade-in fade-in-delay-2 mb-8 max-w-2xl">
            <p className={`text-lg sm:text-xl font-medium ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
              Industrial Engineering Student &nbsp;·&nbsp; Data-Driven Innovator &nbsp;·&nbsp; Sustainable Tech Enthusiast
            </p>
          </div>

          {/* Description */}
          <div className="fade-in fade-in-delay-3 mb-12 max-w-xl">
            <p className={`text-base ${darkMode ? 'text-slate-400' : 'text-slate-500'} leading-relaxed`}>
              Bridging the gap between hardware engineering, data science, and web technology
              to build sustainable, human-centered solutions.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="fade-in fade-in-delay-4 flex flex-wrap items-center justify-center gap-4 mb-14">
            <button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3.5 rounded-full font-semibold text-white gradient-bg hover:opacity-90 hover:shadow-xl hover:shadow-teal-500/30 transition-all duration-300 hover:-translate-y-1"
            >
              View My Work
            </button>
            <a
              href="mailto:fayizafif6@gmail.com"
              className={`px-8 py-3.5 rounded-full font-semibold border-2 transition-all duration-300 hover:-translate-y-1 ${
                darkMode
                  ? 'border-slate-600 text-slate-200 hover:border-teal-500 hover:text-teal-400'
                  : 'border-slate-300 text-slate-700 hover:border-teal-500 hover:text-teal-600'
              }`}
            >
              Contact Me
            </a>
          </div>

          {/* Social Links */}
          <div className="fade-in flex items-center gap-5 mb-20">
            {socialLinks.map(({ icon: Icon, href, label, color }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                aria-label={label}
                className={`group flex items-center gap-2 px-4 py-2 rounded-full border transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${
                  darkMode
                    ? 'border-slate-700 text-slate-400 hover:border-slate-500 hover:bg-slate-800'
                    : 'border-slate-200 text-slate-500 hover:border-slate-300 hover:bg-white hover:shadow-slate-200'
                } ${color}`}
              >
                <Icon size={16} className="transition-transform group-hover:scale-110" />
                <span className="text-sm font-medium">{label}</span>
              </a>
            ))}
          </div>

          {/* Scroll indicator */}
          <button
            onClick={scrollToAbout}
            className={`flex flex-col items-center gap-2 text-sm ${darkMode ? 'text-slate-500' : 'text-slate-400'} hover:text-teal-500 transition-colors`}
            style={{ animation: 'float-bounce 2s infinite' }}
          >
            <span className="font-medium tracking-wide uppercase text-xs">Scroll</span>
            <ArrowDown size={18} />
          </button>
        </div>
      </div>


    </section>
  );
}
