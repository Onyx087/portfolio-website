import { useState, useEffect } from 'react';
import { Moon, Sun, Menu, X, Download } from 'lucide-react';

const navLinks = ['About', 'Projects', 'Experience', 'Skills'];

export default function Navbar({ darkMode, setDarkMode }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);

      // Determine active section
      const sections = navLinks.map(link => document.getElementById(link.toLowerCase()));
      let current = '';
      sections.forEach(section => {
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 100) current = section.id;
        }
      });
      setActive(current);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? darkMode
            ? 'bg-slate-900/95 backdrop-blur-md shadow-lg shadow-black/20 border-b border-slate-700/50'
            : 'bg-white/95 backdrop-blur-md shadow-lg shadow-slate-200/80 border-b border-slate-200/50'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 group"
          >
            <span className="text-xl font-black gradient-text tracking-tight">FA</span>
            <span className={`text-sm font-medium ${darkMode ? 'text-slate-400' : 'text-slate-500'} group-hover:text-teal-600 transition-colors`}>
              Fayiz Afif
            </span>
          </button>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <button
                key={link}
                onClick={() => scrollTo(link.toLowerCase())}
                className={`nav-link text-sm font-medium transition-colors pb-1 ${
                  active === link.toLowerCase()
                    ? 'text-teal-600 active'
                    : darkMode
                    ? 'text-slate-300 hover:text-teal-400'
                    : 'text-slate-600 hover:text-teal-600'
                }`}
              >
                {link}
              </button>
            ))}
          </div>

          {/* Right Controls */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-full transition-all hover:scale-110 ${
                darkMode
                  ? 'bg-slate-700 text-yellow-400 hover:bg-slate-600'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <a
              href="#"
              className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-white gradient-bg hover:opacity-90 hover:shadow-lg hover:shadow-teal-500/30 transition-all hover:-translate-y-0.5"
              download
            >
              <Download size={14} />
              Download CV
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-full ${darkMode ? 'bg-slate-700 text-yellow-400' : 'bg-slate-100 text-slate-600'}`}
            >
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`p-2 rounded-full ${darkMode ? 'bg-slate-700 text-slate-200' : 'bg-slate-100 text-slate-700'}`}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        } ${darkMode ? 'bg-slate-900/98' : 'bg-white/98'} backdrop-blur-md border-t ${darkMode ? 'border-slate-700' : 'border-slate-200'}`}
      >
        <div className="px-4 py-4 flex flex-col gap-3">
          {navLinks.map(link => (
            <button
              key={link}
              onClick={() => scrollTo(link.toLowerCase())}
              className={`text-left py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                active === link.toLowerCase()
                  ? 'bg-teal-50 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400'
                  : darkMode
                  ? 'text-slate-300 hover:bg-slate-800'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {link}
            </button>
          ))}
          <a
            href="#"
            download
            className="flex items-center justify-center gap-2 py-2 px-4 rounded-full text-sm font-semibold text-white gradient-bg mt-2"
          >
            <Download size={14} />
            Download CV
          </a>
        </div>
      </div>
    </nav>
  );
}
