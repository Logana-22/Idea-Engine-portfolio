import React, { Suspense, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Code2,
  Copy,
  FileDown,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
  Sparkles,
} from 'lucide-react';
import { IDENTITY } from '../data/portfolioData';

const LazyEarthUniverseCanvas = React.lazy(() =>
  import('./EarthUniverseCanvas').then((mod) => ({ default: mod.EarthUniverseCanvas }))
);

export const BeyondHorizonContact: React.FC = () => {
  const [converged, setConverged] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(IDENTITY.email);
      setCopiedEmail(true);
      setConverged(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${IDENTITY.email}`;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setConverged(true);
    const subject = encodeURIComponent(
      `[THE IDEA ENGINE] Message from ${senderName.trim() || 'Visitor'}`
    );
    const body = encodeURIComponent(message.trim() || 'Hello Logana,');
    window.location.href = `mailto:${IDENTITY.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      onMouseEnter={() => setConverged(true)}
      className="relative overflow-hidden border-t border-[#4B8DFF]/15 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <span className="font-interface text-xs font-medium uppercase tracking-[0.28em] text-[#65DDF5]">
              06 — CONTACT // BEYOND THE HORIZON
            </span>
            <h2 className="mt-3 max-w-3xl font-display text-3xl font-bold leading-tight tracking-tight text-[#EAF5FF] sm:text-5xl">
              &ldquo;{IDENTITY.closingStatement}&rdquo;
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setConverged((prev) => !prev)}
            className={`focus-ring inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 font-interface text-xs uppercase tracking-[0.16em] transition-all ${
              converged
                ? 'border-[#65DDF5] bg-[#4B8DFF]/25 text-[#EAF5FF]'
                : 'border-[#4B8DFF]/35 bg-[#07152B]/70 text-[#EAF5FF]/80'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 text-[#65DDF5]" />
            {converged ? 'Orbits Aligned' : 'Align Orbits'}
          </button>
        </motion.div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Return to Earth Environment */}
          <div className="relative h-[340px] overflow-hidden rounded-3xl border border-[#4B8DFF]/25 bg-[#02050C]/35 backdrop-blur-xs sm:h-[420px] lg:col-span-5">
            <Suspense
              fallback={
                <div className="flex h-full items-center justify-center">
                  <div className="h-44 w-44 animate-pulse rounded-full bg-[#07152B]" />
                </div>
              }
            >
              <LazyEarthUniverseCanvas
                mode="horizon"
                converged={converged}
                className="h-full w-full"
              />
            </Suspense>
          </div>

          {/* Direct Contact Channels & Composer */}
          <div className="space-y-7 lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex items-center justify-between rounded-2xl border border-[#4B8DFF]/25 bg-[#07152B]/50 p-4">
                <div className="min-w-0">
                  <span className="flex items-center gap-1.5 font-interface text-[11px] uppercase tracking-[0.18em] text-[#65DDF5]">
                    <Mail className="h-3.5 w-3.5" />
                    Email
                  </span>
                  <a
                    href={`mailto:${IDENTITY.email}`}
                    className="focus-ring mt-1 block truncate font-interface text-sm font-medium text-[#EAF5FF] hover:text-[#65DDF5]"
                  >
                    {IDENTITY.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="focus-ring ml-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#4B8DFF]/35 bg-[#02050C] text-[#EAF5FF] hover:border-[#65DDF5]"
                >
                  {copiedEmail ? (
                    <Check className="h-4 w-4 text-[#65DDF5]" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <a
                href={`tel:${IDENTITY.phone.replace(/\s+/g, '')}`}
                className="focus-ring block rounded-2xl border border-[#4B8DFF]/25 bg-[#07152B]/50 p-4 transition-colors hover:border-[#65DDF5]"
              >
                <span className="flex items-center gap-1.5 font-interface text-[11px] uppercase tracking-[0.18em] text-[#65DDF5]">
                  <Phone className="h-3.5 w-3.5" />
                  Phone
                </span>
                <span className="mt-1 block font-interface text-sm font-medium text-[#EAF5FF]">
                  {IDENTITY.phone}
                </span>
              </a>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={IDENTITY.linkedin}
                target="_blank"
                rel="noreferrer"
                className="focus-ring inline-flex items-center gap-2 rounded-full border border-[#4B8DFF]/35 bg-[#07152B]/65 px-5 py-3 font-interface text-xs uppercase tracking-[0.16em] text-[#EAF5FF] transition-colors hover:border-[#65DDF5]"
              >
                <Linkedin className="h-4 w-4 text-[#65DDF5]" />
                LinkedIn
              </a>

              <a
                href={IDENTITY.github}
                target="_blank"
                rel="noreferrer"
                className="focus-ring inline-flex items-center gap-2 rounded-full border border-[#4B8DFF]/35 bg-[#07152B]/65 px-5 py-3 font-interface text-xs uppercase tracking-[0.16em] text-[#EAF5FF] transition-colors hover:border-[#65DDF5]"
              >
                <Github className="h-4 w-4 text-[#65DDF5]" />
                GitHub
              </a>

              <a
                href={IDENTITY.leetcode}
                target="_blank"
                rel="noreferrer"
                className="focus-ring inline-flex items-center gap-2 rounded-full border border-[#4B8DFF]/35 bg-[#07152B]/65 px-5 py-3 font-interface text-xs uppercase tracking-[0.16em] text-[#EAF5FF] transition-colors hover:border-[#65DDF5]"
              >
                <Code2 className="h-4 w-4 text-[#65DDF5]" />
                LeetCode
              </a>

              <a
                href={IDENTITY.resumeUrl}
                download="Logana_Latchmi_E_Resume.png"
                className="focus-ring inline-flex items-center gap-2 rounded-full bg-[#4B8DFF] px-5 py-3 font-interface text-xs font-semibold uppercase tracking-[0.16em] text-[#EAF5FF] shadow-[0_0_24px_rgba(75,141,255,0.35)]"
              >
                <FileDown className="h-4 w-4" />
                Resume
              </a>
            </div>

            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-[#4B8DFF]/20 bg-[#07152B]/40 p-6"
            >
              <span className="font-interface text-xs uppercase tracking-[0.2em] text-[#65DDF5]">
                Send a Question
              </span>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="horizon-name"
                    className="mb-1.5 block font-interface text-xs text-[#EAF5FF]/75"
                  >
                    Your Name
                  </label>
                  <input
                    id="horizon-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Recruiter / Collaborator"
                    className="focus-ring w-full rounded-xl border border-[#4B8DFF]/25 bg-[#02050C]/80 px-3.5 py-2.5 text-sm text-[#EAF5FF] placeholder:text-[#EAF5FF]/35"
                  />
                </div>
                <div>
                  <label
                    htmlFor="horizon-message"
                    className="mb-1.5 block font-interface text-xs text-[#EAF5FF]/75"
                  >
                    Your Question or Opportunity
                  </label>
                  <input
                    id="horizon-message"
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Internship, AI collaboration, or inquiry"
                    className="focus-ring w-full rounded-xl border border-[#4B8DFF]/25 bg-[#02050C]/80 px-3.5 py-2.5 text-sm text-[#EAF5FF] placeholder:text-[#EAF5FF]/35"
                  />
                </div>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <span className="font-interface text-xs text-[#EAF5FF]/60">
                  Opens your mail client addressed to {IDENTITY.email}
                </span>
                <button
                  type="submit"
                  className="focus-ring inline-flex items-center gap-2 rounded-full bg-[#4B8DFF] px-5 py-2.5 font-interface text-xs font-semibold uppercase tracking-[0.16em] text-[#EAF5FF]"
                >
                  <Send className="h-3.5 w-3.5" />
                  Launch Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
