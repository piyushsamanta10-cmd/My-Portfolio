import React, { useState } from 'react';
import { m } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Download, FileText, Github, Info, Linkedin, Mail, Send } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { MagneticButton } from './MagneticButton';

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = SITE_CONFIG.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const handleMailtoDraft = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanSubject = encodeURIComponent(
      subject.trim() || `Hello Piyush — Reaching Out via Portfolio`
    );
    const bodyText = [
      senderName.trim() ? `Hi Piyush,\n\nI'm ${senderName.trim()}.` : 'Hi Piyush,',
      message.trim() || 'I would love to connect with you.',
    ].join('\n\n');
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${cleanSubject}&body=${encodeURIComponent(
      bodyText
    )}`;
  };

  return (
    <section id="contact" className="below-fold-section relative py-24 sm:py-32 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="06 / Contact"
          title="Let's Build Something Together"
          subtitle="Open to connecting with fellow developers, learners, and collaborators. Reach out directly via email or social platforms."
        />

        <m.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="glass-panel rounded-3xl p-6 sm:p-10 lg:p-12 relative overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 right-0 w-80 h-80 rounded-full bg-[#10B981]/12 blur-[110px]"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 relative z-10">
            {/* Left Column: Direct Channels */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
              <div>
                <h3 className="font-display text-2xl font-bold text-[#F0FDF4]">
                  Direct Channels
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-[#94A39A] leading-relaxed">
                  Whether it&apos;s discussing software ideas, collaborating on student builds, or just saying hello, email is the fastest way to reach me.
                </p>

                {/* Primary Email Action */}
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <MagneticButton
                    variant="primary"
                    href={`mailto:${SITE_CONFIG.email}`}
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Email Me</span>
                  </MagneticButton>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="focus-ring inline-flex items-center gap-2 px-4 py-3.5 rounded-xl glass-card text-xs sm:text-sm font-mono text-[#F0FDF4] hover:text-[#34D399]"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#34D399]" aria-hidden="true" />
                        <span className="text-[#34D399]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-[#94A39A]" aria-hidden="true" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Channel Cards */}
              <div className="space-y-3">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="focus-ring glass-card rounded-2xl p-4 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-[#10B981]/12 border border-[#10B981]/25 flex items-center justify-center text-[#34D399] shrink-0">
                      <Mail className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[11px] uppercase tracking-wider text-[#94A39A]">
                        Email
                      </div>
                      <div className="text-sm font-medium text-[#F0FDF4] truncate group-hover:text-[#34D399] transition-colors">
                        {SITE_CONFIG.email}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#94A39A] group-hover:text-[#34D399] shrink-0 transition-colors" />
                </a>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={SITE_CONFIG.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring glass-card rounded-2xl p-4 flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-[#F0FDF4] group-hover:text-[#34D399] transition-colors">
                        <Github className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-wider text-[#94A39A]">
                          GitHub
                        </div>
                        <div className="text-sm font-medium text-[#F0FDF4] group-hover:text-[#34D399] transition-colors">
                          Profile
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#94A39A] group-hover:text-[#34D399]" />
                  </a>

                  <a
                    href={SITE_CONFIG.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring glass-card rounded-2xl p-4 flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-[#F0FDF4] group-hover:text-[#34D399] transition-colors">
                        <Linkedin className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-wider text-[#94A39A]">
                          LinkedIn
                        </div>
                        <div className="text-sm font-medium text-[#F0FDF4] group-hover:text-[#34D399] transition-colors">
                          Connect
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#94A39A] group-hover:text-[#34D399]" />
                  </a>
                </div>

                <a
                  href={SITE_CONFIG.resumeUrl}
                  download={SITE_CONFIG.resumeFilename}
                  aria-label="Download Piyush Samanta Résumé PDF"
                  className="focus-ring glass-card rounded-2xl p-4 flex items-center justify-between border-[#10B981]/25 hover:border-[#10B981]/50 group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-[#10B981]/15 border border-[#10B981]/30 flex items-center justify-center text-[#34D399] shrink-0 transition-transform duration-300 group-hover:scale-105">
                      <FileText className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[11px] uppercase tracking-wider text-[#94A39A]">
                        Résumé · PDF
                      </div>
                      <div className="text-sm font-medium text-[#F0FDF4] truncate group-hover:text-[#34D399] transition-colors">
                        Download Résumé
                      </div>
                    </div>
                  </div>
                  <Download
                    className="w-4 h-4 text-[#34D399] shrink-0 transition-transform duration-300 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            {/* Right Column: Honest Mailto Draft Composer */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleMailtoDraft}
                className="rounded-2xl bg-[#070B09]/65 border border-white/10 p-5 sm:p-7 space-y-4"
              >
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#34D399]">
                    Compose Email Draft
                  </span>
                  <span className="font-mono text-[11px] text-[#94A39A]">
                    Opens your email app
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs text-[#94A39A] mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="focus-ring w-full rounded-xl bg-white/[0.04] border border-white/10 px-3.5 py-2.5 text-sm text-[#F0FDF4] placeholder:text-[#94A39A]/50 focus:border-[#10B981]/50 transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block font-mono text-xs text-[#94A39A] mb-1.5"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Project idea or collaboration"
                      className="focus-ring w-full rounded-xl bg-white/[0.04] border border-white/10 px-3.5 py-2.5 text-sm text-[#F0FDF4] placeholder:text-[#94A39A]/50 focus:border-[#10B981]/50 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs text-[#94A39A] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message here..."
                    className="focus-ring w-full rounded-xl bg-white/[0.04] border border-white/10 px-3.5 py-2.5 text-sm text-[#F0FDF4] placeholder:text-[#94A39A]/50 focus:border-[#10B981]/50 transition-colors resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <p className="inline-flex items-start gap-2 text-xs text-[#94A39A]">
                    <Info className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      Direct web-form delivery requires backend integration; this button launches your default email client with your draft pre-filled.
                    </span>
                  </p>

                  <MagneticButton type="submit" variant="primary" className="shrink-0">
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Open Mail Draft</span>
                  </MagneticButton>
                </div>
              </form>
            </div>
          </div>
        </m.div>
      </div>
    </section>
  );
};
