import React from 'react';
import { motion } from 'framer-motion';
import { Award, Eye, Sparkles } from 'lucide-react';
import {
  CERTIFICATES,
  JOURNEY_ORBITS,
  PINNACLE_FEATURED_CERTIFICATE,
} from '../data/portfolioData';

interface OrbitalJourneyProps {
  onPreviewImage: (title: string, imageUrl: string) => void;
}

export const OrbitalJourneySection: React.FC<OrbitalJourneyProps> = ({ onPreviewImage }) => {
  return (
    <section
      id="education"
      className="relative border-t border-[#4B8DFF]/15 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <span className="font-interface text-xs font-medium uppercase tracking-[0.28em] text-[#65DDF5]">
              05 — EDUCATION &amp; JOURNEY
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#EAF5FF] sm:text-5xl">
              Planetary <span className="cosmic-text-gradient">Milestones</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#EAF5FF]/75 sm:text-base">
            Orbital stages marking Computer Science education, internships, hackathons, and
            verified technical certifications.
          </p>
        </motion.div>

        {/* Orbital Planetary Timeline */}
        <div className="relative space-y-10 border-l border-[#4B8DFF]/30 pl-8 sm:pl-12">
          {JOURNEY_ORBITS.map((orbit, idx) => (
            <motion.div
              key={orbit.id}
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.06 }}
              className="relative rounded-3xl border border-[#4B8DFF]/20 bg-[#07152B]/45 p-6 sm:p-8"
            >
              {/* Small Glowing Orbiting Planet Marker */}
              <span
                aria-hidden="true"
                className="absolute -left-[41px] top-8 flex h-5 w-5 items-center justify-center rounded-full border border-[#65DDF5]/60 bg-[#02050C] shadow-[0_0_14px_rgba(101,221,245,0.5)] sm:-left-[57px]"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-[#EAF5FF] via-[#65DDF5] to-[#4B8DFF]" />
              </span>

              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-3 font-interface text-xs uppercase tracking-[0.18em]">
                    <span className="text-[#65DDF5]">{orbit.orbitLabel}</span>
                    <span className="text-[#EAF5FF]/40">•</span>
                    <span className="text-[#EAF5FF]/70">{orbit.period}</span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-bold text-[#EAF5FF] sm:text-2xl">
                    {orbit.title}
                  </h3>
                  <p className="mt-1 font-interface text-sm font-medium text-[#4B8DFF]">
                    {orbit.organization}
                  </p>
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#EAF5FF]/85 sm:text-base">
                    {orbit.detail}
                  </p>
                </div>

                {orbit.certificateImage && (
                  <button
                    type="button"
                    onClick={() =>
                      onPreviewImage(`${orbit.organization} — ${orbit.title}`, orbit.certificateImage!)
                    }
                    className="focus-ring inline-flex shrink-0 items-center gap-2 rounded-full border border-[#65DDF5]/40 bg-[#02050C]/80 px-4 py-2 font-interface text-xs uppercase tracking-[0.14em] text-[#EAF5FF] transition-colors hover:border-[#65DDF5]"
                  >
                    <Eye className="h-3.5 w-3.5 text-[#65DDF5]" />
                    Certificate
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Verified Certifications */}
        <div className="mt-20 border-t border-[#4B8DFF]/20 pt-14">
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="font-interface text-xs uppercase tracking-[0.22em] text-[#6854B8]">
                VERIFIED CREDENTIALS
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#EAF5FF]">
                Certifications &amp; Workshops
              </h3>
            </div>
            <span className="font-interface text-xs text-[#EAF5FF]/60">
              Select any credential to inspect
            </span>
          </div>

          {/* Featured Official Pinnacle Plus Certificate Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="mb-8 grid grid-cols-1 items-center gap-8 rounded-3xl border border-[#4B8DFF]/30 bg-gradient-to-br from-[#07152B]/75 via-[#02050C]/80 to-[#07152B]/65 p-6 shadow-[0_0_50px_rgba(75,141,255,0.14)] backdrop-blur-md lg:grid-cols-12 lg:p-8"
          >
            <div
              onClick={() =>
                onPreviewImage(
                  `${PINNACLE_FEATURED_CERTIFICATE.issuer} — ${PINNACLE_FEATURED_CERTIFICATE.title}`,
                  PINNACLE_FEATURED_CERTIFICATE.image
                )
              }
              role="button"
              tabIndex={0}
              aria-label="Open full-size Analytics Vidhya Pinnacle Plus Program certificate"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onPreviewImage(
                    `${PINNACLE_FEATURED_CERTIFICATE.issuer} — ${PINNACLE_FEATURED_CERTIFICATE.title}`,
                    PINNACLE_FEATURED_CERTIFICATE.image
                  );
                }
              }}
              className="focus-ring group relative cursor-pointer overflow-hidden rounded-2xl border border-[#65DDF5]/30 bg-[#02050C] p-2 lg:col-span-6"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-3xl bg-[radial-gradient(circle,rgba(75,141,255,0.2),rgba(104,84,184,0.14),transparent_70%)] opacity-60 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
              />
              <img
                src={PINNACLE_FEATURED_CERTIFICATE.image}
                alt="Certificate of Achievement awarded to Logana Latchmi E for completing the AI Accelerator Program on Pinnacle Plus Program by Analytics Vidhya"
                className="relative z-10 w-full rounded-xl object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                loading="lazy"
              />
            </div>

            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#65DDF5]/35 bg-[#4B8DFF]/15 px-3.5 py-1 font-interface text-[11px] uppercase tracking-[0.2em] text-[#65DDF5]">
                <Sparkles className="h-3.5 w-3.5" />
                Official Featured Achievement
              </div>

              <h4 className="mt-4 font-display text-2xl font-bold text-[#EAF5FF] sm:text-3xl">
                {PINNACLE_FEATURED_CERTIFICATE.title}
              </h4>
              <p className="mt-1.5 font-interface text-sm font-medium text-[#4B8DFF]">
                {PINNACLE_FEATURED_CERTIFICATE.issuer}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#EAF5FF]/85 sm:text-base">
                Certificate of Achievement awarded to{' '}
                <span className="font-semibold text-[#EAF5FF]">
                  {PINNACLE_FEATURED_CERTIFICATE.recipient}
                </span>{' '}
                for successfully completing the AI Accelerator Program on Pinnacle Plus
                Program.
              </p>

              <div className="mt-5 flex flex-wrap gap-3 font-interface text-xs text-[#EAF5FF]/75">
                <span className="rounded-full border border-[#4B8DFF]/25 bg-[#02050C]/70 px-3.5 py-1.5">
                  Date: {PINNACLE_FEATURED_CERTIFICATE.date}
                </span>
                <span className="rounded-full border border-[#4B8DFF]/25 bg-[#02050C]/70 px-3.5 py-1.5">
                  Certification ID: {PINNACLE_FEATURED_CERTIFICATE.certificationId}
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  onPreviewImage(
                    `${PINNACLE_FEATURED_CERTIFICATE.issuer} — ${PINNACLE_FEATURED_CERTIFICATE.title}`,
                    PINNACLE_FEATURED_CERTIFICATE.image
                  )
                }
                className="focus-ring mt-6 inline-flex items-center gap-2 rounded-full bg-[#4B8DFF] px-5 py-3 font-interface text-xs font-semibold uppercase tracking-[0.16em] text-[#EAF5FF] shadow-[0_0_24px_rgba(75,141,255,0.35)] transition-transform hover:scale-[1.02]"
              >
                <Award className="h-4 w-4" />
                View Full Certificate
              </button>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATES.map((cert) => (
              <button
                key={cert.id}
                type="button"
                onClick={() => onPreviewImage(`${cert.issuer} — ${cert.title}`, cert.image)}
                className="focus-ring group flex items-center justify-between rounded-2xl border border-[#4B8DFF]/20 bg-[#07152B]/40 p-4 text-left transition-all hover:border-[#65DDF5]/50"
              >
                <div>
                  <span className="font-interface text-[11px] uppercase tracking-[0.18em] text-[#65DDF5]">
                    {cert.issuer}
                  </span>
                  <p className="mt-1 font-display text-sm font-semibold text-[#EAF5FF]">
                    {cert.title}
                  </p>
                </div>
                <Eye className="h-4 w-4 shrink-0 text-[#EAF5FF]/55 transition-colors group-hover:text-[#65DDF5]" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
