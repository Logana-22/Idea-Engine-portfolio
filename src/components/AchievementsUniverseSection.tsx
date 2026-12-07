import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, ExternalLink, Eye, Sparkles } from 'lucide-react';
import { ACHIEVEMENTS_CONSTELLATION, AchievementStar } from '../data/portfolioData';

interface AchievementsUniverseProps {
  onPreviewImage: (title: string, imageUrl: string) => void;
}

const STAR_LINKS: Array<[string, string]> = [
  ['swafinix', 'pathway'],
  ['pathway', 'funobotz'],
  ['funobotz', 'maayai'],
  ['pathway', 'vit-tetherx'],
  ['vit-tetherx', 'leetcode'],
  ['leetcode', 'hackspora'],
  ['vit-tetherx', 'mobilityx'],
  ['swafinix', 'leetcode'],
];

export const AchievementsUniverseSection: React.FC<AchievementsUniverseProps> = ({
  onPreviewImage,
}) => {
  const [activeId, setActiveId] = useState<string>('swafinix');

  const activeStar: AchievementStar = useMemo(
    () =>
      ACHIEVEMENTS_CONSTELLATION.find((s) => s.id === activeId) ??
      ACHIEVEMENTS_CONSTELLATION[0],
    [activeId]
  );

  const deepStars = useMemo(
    () =>
      Array.from({ length: 56 }, (_, i) => ({
        x: ((i * 29 + 11) % 95) + 2,
        y: ((i * 53 + 7) % 92) + 4,
        r: i % 6 === 0 ? 0.34 : 0.16,
        o: 0.16 + (i % 4) * 0.13,
      })),
    []
  );

  return (
    <section
      id="achievements"
      className="relative border-t border-[#4B8DFF]/15 py-24 sm:py-32"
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
              04 — ACHIEVEMENTS // MY CONSTELLATION
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#EAF5FF] sm:text-5xl">
              Stars Across <span className="cosmic-text-gradient">the Universe</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#EAF5FF]/75 sm:text-base">
            Each bright star marks a verified hackathon milestone, global placement, or coding
            discipline. Select a star to zoom into its record.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Celestial Constellation Map */}
          <div className="relative overflow-hidden rounded-3xl border border-[#4B8DFF]/25 bg-gradient-to-b from-[#02050C] via-[#07152B]/70 to-[#02050C] p-4 sm:p-6 lg:col-span-7">
            <div className="mb-3 flex items-center justify-between font-interface text-[11px] uppercase tracking-[0.2em] text-[#EAF5FF]/65">
              <span className="flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 text-[#6854B8]" />
                CELESTIAL CONSTELLATION
              </span>
              <span className="text-[#65DDF5]">SELECT A STAR</span>
            </div>

            <svg
              viewBox="0 0 100 100"
              className="aspect-[16/11] w-full select-none"
              role="img"
              aria-label="Constellation of verified hackathon and coding achievements"
            >
              <defs>
                <radialGradient id="nebulaCluster" cx="50%" cy="45%" r="50%">
                  <stop offset="0%" stopColor="#6854B8" stopOpacity="0.22" />
                  <stop offset="60%" stopColor="#4B8DFF" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#02050C" stopOpacity="0" />
                </radialGradient>
              </defs>

              <circle cx="50" cy="48" r="44" fill="url(#nebulaCluster)" />

              {deepStars.map((st, idx) => (
                <circle key={idx} cx={st.x} cy={st.y} r={st.r} fill="#EAF5FF" fillOpacity={st.o} />
              ))}

              {STAR_LINKS.map(([aId, bId]) => {
                const a = ACHIEVEMENTS_CONSTELLATION.find((s) => s.id === aId);
                const b = ACHIEVEMENTS_CONSTELLATION.find((s) => s.id === bId);
                if (!a || !b) return null;
                const highlight = activeStar.id === a.id || activeStar.id === b.id;
                return (
                  <line
                    key={`${aId}-${bId}`}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={highlight ? '#65DDF5' : '#4B8DFF'}
                    strokeOpacity={highlight ? 0.85 : 0.28}
                    strokeWidth={highlight ? 0.48 : 0.22}
                  />
                );
              })}

              {ACHIEVEMENTS_CONSTELLATION.map((star) => {
                const isSelected = star.id === activeStar.id;
                const isSuper = star.magnitude === 'supergiant';
                return (
                  <g
                    key={star.id}
                    onClick={() => setActiveId(star.id)}
                    role="button"
                    tabIndex={0}
                    aria-label={`Select achievement ${star.title}`}
                    className="cursor-pointer outline-none focus:outline-none"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveId(star.id);
                      }
                    }}
                  >
                    <circle
                      cx={star.x}
                      cy={star.y}
                      r={isSelected ? 5.6 : isSuper ? 3.8 : 2.7}
                      fill={isSelected ? '#65DDF5' : '#4B8DFF'}
                      fillOpacity={isSelected ? 0.28 : 0.14}
                    />
                    <circle
                      cx={star.x}
                      cy={star.y}
                      r={isSelected ? 1.9 : isSuper ? 1.45 : 1.05}
                      fill={isSelected ? '#65DDF5' : '#EAF5FF'}
                    />
                    <text
                      x={star.x}
                      y={star.y + (star.y > 70 ? -4.2 : 5.2)}
                      textAnchor="middle"
                      fill={isSelected ? '#65DDF5' : '#EAF5FF'}
                      fillOpacity={isSelected ? 1 : 0.84}
                      stroke="#02050C"
                      strokeWidth="0.9"
                      paintOrder="stroke"
                      fontSize={isSelected ? '2.65' : '2.15'}
                      fontWeight={isSelected ? '700' : '500'}
                      fontFamily="Space Grotesk, sans-serif"
                    >
                      {star.title.replace(' Hackathon', '').replace(' Coding Streak', '')}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[#4B8DFF]/15 pt-4 sm:grid-cols-4">
              {ACHIEVEMENTS_CONSTELLATION.map((star) => (
                <button
                  key={star.id}
                  type="button"
                  onClick={() => setActiveId(star.id)}
                  className={`focus-ring truncate rounded-full px-3 py-1.5 text-left font-interface text-[11px] transition-all ${
                    star.id === activeStar.id
                      ? 'border border-[#65DDF5] bg-[#4B8DFF]/25 text-[#EAF5FF]'
                      : 'border border-[#4B8DFF]/20 bg-[#02050C]/70 text-[#EAF5FF]/75 hover:border-[#65DDF5]/50'
                  }`}
                >
                  ★ {star.title}
                </button>
              ))}
            </div>
          </div>

          {/* Cinematic Zoom Achievement Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#4B8DFF]/25 bg-[#07152B]/45 p-6 sm:p-8 lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStar.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.14 }}
                className="flex h-full flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-interface text-xs uppercase tracking-[0.18em] text-[#65DDF5]">
                      {activeStar.category} • {activeStar.date}
                    </span>
                    <Award className="h-4 w-4 text-[#65DDF5]" />
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold leading-snug text-[#EAF5FF] sm:text-3xl">
                    {activeStar.title}
                  </h3>

                  <div className="mt-3 inline-block rounded-full border border-[#65DDF5]/45 bg-[#4B8DFF]/20 px-4 py-1 font-interface text-xs font-semibold text-[#EAF5FF]">
                    {activeStar.rank}
                  </div>

                  <p className="mt-4 font-interface text-xs text-[#EAF5FF]/65">
                    {activeStar.event}
                  </p>

                  <p className="mt-4 text-base leading-relaxed text-[#EAF5FF]/85">
                    {activeStar.description}
                  </p>

                  {activeStar.teamRole && (
                    <p className="mt-4 border-l-2 border-[#65DDF5] pl-3 font-interface text-xs text-[#EAF5FF]/80">
                      {activeStar.teamRole}
                    </p>
                  )}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#4B8DFF]/15 pt-6">
                  {activeStar.image && (
                    <button
                      type="button"
                      onClick={() => onPreviewImage(activeStar.title, activeStar.image!)}
                      className="focus-ring inline-flex items-center gap-2 rounded-full bg-[#4B8DFF] px-5 py-2.5 font-interface text-xs font-semibold uppercase tracking-[0.14em] text-[#EAF5FF] shadow-[0_0_20px_rgba(75,141,255,0.35)]"
                    >
                      <Eye className="h-4 w-4" />
                      View Proof / Photo
                    </button>
                  )}
                  {activeStar.link && (
                    <a
                      href={activeStar.link}
                      target="_blank"
                      rel="noreferrer"
                      className="focus-ring inline-flex items-center gap-2 rounded-full border border-[#65DDF5]/40 bg-[#02050C]/70 px-4 py-2.5 font-interface text-xs uppercase tracking-[0.14em] text-[#EAF5FF] hover:border-[#65DDF5]"
                    >
                      Open Link
                      <ExternalLink className="h-3.5 w-3.5 text-[#65DDF5]" />
                    </a>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
