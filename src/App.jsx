import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Experience from './components/Experience';
import About from './components/About';
import Skills from './components/Skills';
import Footer from './components/Footer';
import CvModal from './components/CvModal';
import { translations } from './data/portfolioData';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [lang, setLang] = useState('en');
  const [cvOpen, setCvOpen] = useState(false);

  useEffect(() => {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setDarkMode(prefersDark);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const copy = translations[lang];

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] transition-colors duration-200">
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        lang={lang}
        setLang={setLang}
        copy={copy.nav}
        onOpenCv={() => setCvOpen(true)}
      />

      <main className="no-print">
        <Hero copy={copy.hero} onOpenCv={() => setCvOpen(true)} />
        <Projects copy={copy.projects} />
        <Experience copy={copy.experience} />
        <About copy={copy.about} />
        <Skills copy={copy.skills} />
      </main>

      <Footer
        copy={copy.contact}
        footerCopy={copy.footer}
        onOpenCv={() => setCvOpen(true)}
      />

      <CvModal
        isOpen={cvOpen}
        onClose={() => setCvOpen(false)}
        lang={lang}
      />
    </div>
  );
}
