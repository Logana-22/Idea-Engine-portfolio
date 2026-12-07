import React from 'react';
import { motion } from 'framer-motion';
import { Eye, FileDown, GraduationCap, Sparkles } from 'lucide-react';
import { IDENTITY, INTERESTS } from '../data/portfolioData';
import { StarRevealPortrait } from './StarRevealPortrait';

interface AboutCosmicSectionProps {
  onOpenResume: () => void;
}

export const AboutCosmicSection: React.FC<AboutCosmicSectionProps> = ({ onOpenResume }) => {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-[#4B8DFF]/15 py-24 sm:py-32"
    >
      {/* Soft ambient celestial nebula behind the star reveal */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-16 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(75,141,255,0.16),rgba(104,84,184,0.08),transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <span className="font-interface text-xs font-medium uppercase tracking-[0.28em] text-[#65DDF5]">
            01 — ABOUT // BIRTH OF A STAR
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#EAF5FF] sm:text-5xl">
            The Human Behind <span className="cosmic-text-gradient">the Universe</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Star-Reveal Portrait Experience */}
          <div className="flex justify-center lg:col-span-5">
            <StarRevealPortrait
              src={IDENTITY.portraitUrl}
              alt="Logana Latchmi E. — AI and Software Developer"
            />
          </div>

          {/* Editorial Bio, Quote, Education & Resume */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <h3 className="font-display text-2xl font-bold tracking-tight text-[#EAF5FF] sm:text-4xl">
              {IDENTITY.name}
            </h3>
            <p className="mt-1.5 font-interface text-xs font-semibold uppercase tracking-[0.24em] text-[#65DDF5] sm:text-sm">
              AI AND SOFTWARE DEVELOPER
            </p>
            <p className="mt-3 border-l-2 border-[#4B8DFF] pl-4 font-interface text-base italic tracking-wide text-[#EAF5FF]/90 sm:text-lg">
              &ldquo;Every idea begins with curiosity.&rdquo;
            </p>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#EAF5FF]/85 sm:text-lg">
              <p>
                I am a Computer Science and Engineering student interested in Web Development,
                Artificial Intelligence, and building meaningful digital experiences.
              </p>
              <p>
                I enjoy exploring new ideas, participating in hackathons, working with teams,
                and transforming concepts into practical solutions.
              </p>
            </div>

            {/* Education */}
            <div className="mt-8 flex items-start gap-4 border-y border-[#4B8DFF]/20 py-6">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#65DDF5]/40 bg-[#07152B]/75">
                <GraduationCap className="h-5 w-5 text-[#65DDF5]" />
              </div>
              <div>
                <span className="font-interface text-xs uppercase tracking-[0.2em] text-[#65DDF5]">
                  Education
                </span>
                <p className="mt-1 font-display text-lg font-semibold text-[#EAF5FF]">
                  {IDENTITY.degree}
                </p>
                <p className="text-sm text-[#EAF5FF]/80">
                  {IDENTITY.college} • {IDENTITY.academicYears} • CGPA {IDENTITY.cgpa}
                </p>
              </div>
            </div>

            {/* Interests */}
            <div className="mt-7">
              <div className="mb-3 flex items-center gap-2 font-interface text-xs uppercase tracking-[0.2em] text-[#EAF5FF]/70">
                <Sparkles className="h-3.5 w-3.5 text-[#65DDF5]" />
                <span>Interests &amp; Exploration</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {INTERESTS.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-full border border-[#4B8DFF]/30 bg-[#07152B]/60 px-4 py-1.5 font-interface text-xs text-[#EAF5FF] backdrop-blur-sm"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            {/* Resume Actions */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={IDENTITY.resumeUrl}
                download="Logana_Latchmi_E_Resume.png"
                className="focus-ring inline-flex items-center gap-2.5 rounded-full bg-[#4B8DFF] px-6 py-3.5 font-interface text-xs font-semibold uppercase tracking-[0.18em] text-[#EAF5FF] shadow-[0_0_28px_rgba(75,141,255,0.4)] transition-transform hover:scale-[1.02] hover:bg-[#4B8DFF]/90"
              >
                <FileDown className="h-4 w-4" />
                Download Resume
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="focus-ring inline-flex items-center gap-2 rounded-full border border-[#65DDF5]/40 bg-[#07152B]/70 px-5 py-3.5 font-interface text-xs uppercase tracking-[0.18em] text-[#EAF5FF] backdrop-blur-sm transition-colors hover:border-[#65DDF5]"
              >
                <Eye className="h-4 w-4 text-[#65DDF5]" />
                View Resume
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
