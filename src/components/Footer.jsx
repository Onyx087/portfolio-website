import { useState } from 'react';
import { Copy, Check, Mail, ArrowUpRight, ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './GithubIcon';
import { profile } from '../data/portfolioData';

export default function Footer({ copy, footerCopy, onOpenCv }) {
  const [copiedKey, setCopiedKey] = useState(null);
  const [topicIdx, setTopicIdx] = useState(0);
  const [sender, setSender] = useState('');
  const [message, setMessage] = useState('');

  const selectedTopic = copy.topics[topicIdx] || copy.topics[0];

  const handleCopy = (value, key) => {
    navigator.clipboard.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleComposeMail = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Portfolio Inquiry] ${selectedTopic}${sender ? ` — ${sender}` : ''}`);
    const body = encodeURIComponent(
      `${message || 'Hi Fayiz,'}\n\n—\nFrom: ${sender || 'Recruiter / Collaborator'}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <footer id="contact" className="no-print bg-[var(--bg)]">
      {/* Contact Band */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 border-b border-[var(--border)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left 6 Cols: Direct Channels */}
          <div className="lg:col-span-6">
            <div className="font-mono-tech text-xs tracking-wider text-[var(--accent)] mb-2">
              {copy.index}
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)] leading-tight mb-4">
              {copy.title}
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed mb-8">
              {copy.subtitle}
            </p>

            {/* Copyable Contact Rows */}
            <div className="border border-[var(--border)] rounded-lg divide-y divide-[var(--border)] bg-[var(--bg-elevated)] mb-6">
              <div className="p-4 flex items-center justify-between gap-3">
                <div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--ink-subtle)]">
                    EMAIL
                  </div>
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-sm font-semibold text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
                  >
                    {profile.email}
                  </a>
                </div>
                <button
                  onClick={() => handleCopy(profile.email, 'email')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[var(--border)] bg-[var(--bg)] text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer"
                >
                  {copiedKey === 'email' ? (
                    <>
                      <Check size={13} className="text-[var(--accent)]" />
                      <span>{copy.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span>{copy.copyEmail}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="p-4 flex items-center justify-between gap-3">
                <div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--ink-subtle)]">
                    WHATSAPP / PHONE
                  </div>
                  <a
                    href={`https://wa.me/${profile.phoneRaw}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-semibold text-[var(--ink)] hover:text-[var(--accent)] transition-colors tabular-nums"
                  >
                    {profile.phone}
                  </a>
                </div>
                <button
                  onClick={() => handleCopy(profile.phone, 'phone')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[var(--border)] bg-[var(--bg)] text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer"
                >
                  {copiedKey === 'phone' ? (
                    <>
                      <Check size={13} className="text-[var(--accent)]" />
                      <span>{copy.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span>{copy.copyPhone}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Direct Links */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] hover:border-[var(--ink)] text-xs font-semibold text-[var(--ink)] transition-colors"
              >
                <LinkedinIcon size={14} />
                <span>LinkedIn</span>
                <ArrowUpRight size={13} className="opacity-60" />
              </a>

              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] hover:border-[var(--ink)] text-xs font-semibold text-[var(--ink)] transition-colors"
              >
                <GithubIcon size={14} />
                <span>GitHub</span>
                <ArrowUpRight size={13} className="opacity-60" />
              </a>

              <a
                href={`https://wa.me/${profile.phoneRaw}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] hover:border-[var(--accent)] text-xs font-semibold text-[var(--ink)] transition-colors"
              >
                <span>{copy.whatsappBtn}</span>
                <ArrowUpRight size={13} className="opacity-60" />
              </a>
            </div>
          </div>

          {/* Right 6 Cols: Functional Mailto Composer */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleComposeMail}
              className="p-6 sm:p-7 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] space-y-4"
            >
              <div>
                <h3 className="font-display text-lg font-bold text-[var(--ink)]">
                  {copy.composerTitle}
                </h3>
                <p className="text-xs text-[var(--ink-subtle)] mt-0.5">{copy.composerHint}</p>
              </div>

              <div>
                <label className="block font-mono-tech text-[10px] uppercase tracking-wider text-[var(--ink-muted)] mb-2">
                  {copy.topicLabel}
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {copy.topics.map((t, idx) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTopicIdx(idx)}
                      className={`px-3 py-1.5 rounded text-xs font-medium border transition-colors cursor-pointer ${
                        topicIdx === idx
                          ? 'bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]'
                          : 'bg-[var(--bg)] text-[var(--ink-muted)] border-[var(--border)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="sender-name" className="block font-mono-tech text-[10px] uppercase tracking-wider text-[var(--ink-muted)] mb-1.5">
                  {copy.nameLabel}
                </label>
                <input
                  id="sender-name"
                  type="text"
                  value={sender}
                  onChange={(e) => setSender(e.target.value)}
                  placeholder={copy.namePlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-md border border-[var(--border)] bg-[var(--bg)] text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:outline-none focus:border-[var(--accent)]"
                />
              </div>

              <div>
                <label htmlFor="sender-msg" className="block font-mono-tech text-[10px] uppercase tracking-wider text-[var(--ink-muted)] mb-1.5">
                  {copy.messageLabel}
                </label>
                <textarea
                  id="sender-msg"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={copy.messagePlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-md border border-[var(--border)] bg-[var(--bg)] text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:outline-none focus:border-[var(--accent)] resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-md bg-[var(--ink)] text-[var(--bg)] hover:bg-[var(--accent)] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                <Mail size={15} />
                <span>{copy.sendBtn}</span>
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Colophon */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--ink-subtle)]">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono-tech text-[var(--ink)] font-semibold">{profile.domain}</span>
          <span>·</span>
          <span>{footerCopy.note}</span>
        </div>

        <div className="flex items-center gap-5">
          <button
            onClick={onOpenCv}
            className="hover:text-[var(--ink)] transition-colors cursor-pointer"
          >
            Resume / CV
          </button>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 text-[var(--ink)] hover:text-[var(--accent)] font-medium transition-colors cursor-pointer"
          >
            <span>{footerCopy.backToTop}</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
}
