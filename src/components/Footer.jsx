import { Mail, Heart, ArrowUpCircle } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './GithubIcon';

export default function Footer({ darkMode }) {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className={`py-12 border-t ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Branding */}
          <div>
            <div className="text-2xl font-black gradient-text mb-1">Fayiz Afif</div>
            <p className={`text-sm ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
              Industrial Engineer · Data Innovator · Builder
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {[
              { icon: GithubIcon, href: 'https://github.com/Onyx087', label: 'GitHub' },
              { icon: LinkedinIcon, href: '#', label: 'LinkedIn' },
              { icon: Mail, href: 'mailto:fayizafif6@gmail.com', label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                aria-label={label}
                className={`p-2.5 rounded-full border transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${
                  darkMode
                    ? 'border-slate-700 text-slate-400 hover:border-teal-600 hover:text-teal-400 hover:bg-teal-900/20'
                    : 'border-slate-200 text-slate-500 hover:border-teal-300 hover:text-teal-600 hover:bg-teal-50'
                }`}
              >
                <Icon size={16} />
              </a>
            ))}
          </div>

          {/* Scroll to top */}
          <button
            onClick={scrollToTop}
            className={`flex items-center gap-2 text-sm font-medium transition-colors ${
              darkMode ? 'text-slate-400 hover:text-teal-400' : 'text-slate-500 hover:text-teal-600'
            }`}
          >
            Back to top
            <ArrowUpCircle size={16} />
          </button>
        </div>

        <div className={`mt-8 pt-6 border-t text-center text-sm ${darkMode ? 'border-slate-800 text-slate-600' : 'border-slate-100 text-slate-400'}`}>
          <p className="flex items-center justify-center gap-1">
            Built with <Heart size={13} className="text-rose-400 fill-rose-400" /> by Fayiz Afif · {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
}
