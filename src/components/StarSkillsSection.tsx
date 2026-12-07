import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Star } from 'lucide-react';
import { SKILL_STARS, SkillStar } from '../data/portfolioData';

export const StarSkillsSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('ai');

  const selectedStar = useMemo(
    () => SKILL_STARS.find((s) => s.id === selectedId) ?? SKILL_STARS[0],
    [selectedId]
  );

  const edges = useMemo(() => {
    const seen = new Set<string>();
    const list: Array<{ from: SkillStar; to: SkillStar; key: string }> = [];
    SKILL_STARS.forEach((star) => {
      star.connections.forEach((targetId) => {
        const target = SKILL_STARS.find((s) => s.id === targetId);
        if (!target) return;
        const key = [star.id, target.id].sort().join('--');
        if (seen.has(key)) return;
        seen.add(key);
        list.push({ from: star, to: target, key });
      });
    });
    return list;
  }, []);

  const ambientDust = useMemo(
    () =>
      Array.from({ length: 48 }, (_, i) => ({
        x: ((i * 41 + 9) % 94) + 3,
        y: ((i * 67 + 13) % 92) + 4,
        r: i % 4 === 0 ? 0.28 : 0.14,
        o: 0.2 + (i % 3) * 0.14,
      })),
    []
  );

  const isLinked = (id: string) =>
    id === selectedStar.id || selectedStar.connections.includes(id);

  return (
    <section
      id="skills"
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
              03 — SKILLS // THE STAR NETWORK
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#EAF5FF] sm:text-5xl">
              Constellation of <span className="cosmic-text-gradient">Capabilities</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#EAF5FF]/75 sm:text-base">
            Every skill shines as a star linked by light lines to the technologies and projects
            it powers. Click any star to explore.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Deep-Space Constellation Star Canvas */}
          <div className="relative overflow-hidden rounded-3xl border border-[#4B8DFF]/25 bg-gradient-to-b from-[#02050C] via-[#07152B]/65 to-[#02050C] p-4 sm:p-6 lg:col-span-7">
            <div className="mb-3 flex items-center justify-between font-interface text-[11px] uppercase tracking-[0.2em] text-[#EAF5FF]/65">
              <span className="flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 text-[#65DDF5]" />
                14 STAR NODES
              </span>
              <span className="text-[#65DDF5]">CLICK A STAR</span>
            </div>

            <svg
              viewBox="0 0 100 100"
              className="aspect-[16/11] w-full select-none"
              role="img"
              aria-label="Star network constellation of technical skills"
            >
              <defs>
                <radialGradient id="starGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#65DDF5" stopOpacity="0.85" />
                  <stop offset="55%" stopColor="#4B8DFF" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#02050C" stopOpacity="0" />
                </radialGradient>
              </defs>

              {ambientDust.map((d, i) => (
                <circle key={i} cx={d.x} cy={d.y} r={d.r} fill="#EAF5FF" fillOpacity={d.o} />
              ))}

              {/* Light lines connecting related skills */}
              {edges.map(({ from, to, key }) => {
                const active =
                  (from.id === selectedStar.id && selectedStar.connections.includes(to.id)) ||
                  (to.id === selectedStar.id && selectedStar.connections.includes(from.id));
                return (
                  <line
                    key={key}
                    x1={from.x}
                    y1={from.y}
                    x2={to.x}
                    y2={to.y}
                    stroke={active ? '#65DDF5' : '#4B8DFF'}
                    strokeOpacity={active ? 0.85 : 0.22}
                    strokeWidth={active ? 0.5 : 0.22}
                  />
                );
              })}

              {/* Glowing Skill Stars */}
              {SKILL_STARS.map((star) => {
                const isSelected = star.id === selectedStar.id;
                const linked = isLinked(star.id);
                return (
                  <g
                    key={star.id}
                    onClick={() => setSelectedId(star.id)}
                    role="button"
                    tabIndex={0}
                    aria-label={`Select ${star.label} skill star`}
                    className="cursor-pointer outline-none focus:outline-none"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedId(star.id);
                      }
                    }}
                  >
                    <circle
                      cx={star.x}
                      cy={star.y}
                      r={isSelected ? 5.6 : linked ? 3.5 : 2.3}
                      fill="url(#starGlow)"
                      opacity={isSelected ? 1 : linked ? 0.7 : 0.35}
                    />
                    <circle
                      cx={star.x}
                      cy={star.y}
                      r={isSelected ? 1.75 : star.magnitude === 'bright' ? 1.3 : 1.0}
                      fill={isSelected ? '#65DDF5' : linked ? '#EAF5FF' : '#4B8DFF'}
                    />
                    <text
                      x={star.x}
                      y={star.y + (star.y > 76 ? -3.8 : 4.8)}
                      textAnchor="middle"
                      fill={isSelected ? '#65DDF5' : linked ? '#EAF5FF' : '#EAF5FF'}
                      fillOpacity={linked ? 1 : 0.65}
                      stroke="#02050C"
                      strokeWidth="0.95"
                      paintOrder="stroke"
                      fontSize={isSelected ? '2.8' : '2.25'}
                      fontWeight={isSelected ? '700' : '500'}
                      fontFamily="Space Grotesk, sans-serif"
                    >
                      {star.label}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Accessible Star Pills */}
            <div className="mt-4 flex flex-wrap gap-2 border-t border-[#4B8DFF]/15 pt-4">
              {SKILL_STARS.map((star) => {
                const active = star.id === selectedStar.id;
                const linked = selectedStar.connections.includes(star.id);
                return (
                  <button
                    key={star.id}
                    type="button"
                    onClick={() => setSelectedId(star.id)}
                    className={`focus-ring rounded-full px-3 py-1 font-interface text-xs transition-all ${
                      active
                        ? 'border border-[#65DDF5] bg-[#4B8DFF]/25 text-[#EAF5FF] shadow-[0_0_16px_rgba(101,221,245,0.3)]'
                        : linked
                          ? 'border border-[#4B8DFF]/50 bg-[#07152B] text-[#EAF5FF]'
                          : 'border border-[#4B8DFF]/20 bg-[#02050C]/70 text-[#EAF5FF]/70 hover:border-[#65DDF5]/50 hover:text-[#EAF5FF]'
                    }`}
                  >
                    {star.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Panel: Selected Star Details */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#4B8DFF]/25 bg-[#07152B]/45 p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-interface text-xs uppercase tracking-[0.2em] text-[#65DDF5]">
                  {selectedStar.constellation}
                </span>
                <Star className="h-4 w-4 text-[#65DDF5]" />
              </div>

              <h3 className="mt-4 font-display text-3xl font-bold text-[#EAF5FF]">
                {selectedStar.label}
              </h3>

              <p className="mt-4 text-base leading-relaxed text-[#EAF5FF]/85">
                {selectedStar.description}
              </p>

              {/* Connected Star Links */}
              <div className="mt-7">
                <span className="font-interface text-xs uppercase tracking-[0.18em] text-[#EAF5FF]/60">
                  Connected Stars
                </span>
                <div className="mt-3 flex flex-wrap gap-2">
                  {selectedStar.connections.map((cid) => {
                    const target = SKILL_STARS.find((s) => s.id === cid);
                    if (!target) return null;
                    return (
                      <button
                        key={cid}
                        type="button"
                        onClick={() => setSelectedId(cid)}
                        className="focus-ring rounded-full border border-[#4B8DFF]/40 bg-[#02050C]/80 px-3 py-1 font-interface text-xs text-[#EAF5FF]/85 transition-colors hover:border-[#65DDF5] hover:text-[#65DDF5]"
                      >
                        ✦ {target.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Relevant Projects */}
            <div className="mt-8 border-t border-[#4B8DFF]/15 pt-6">
              <span className="font-interface text-xs uppercase tracking-[0.18em] text-[#65DDF5]">
                Used Across Projects
              </span>
              <div className="mt-3 flex flex-wrap gap-2">
                {selectedStar.relatedProjects.map((proj) => (
                  <a
                    key={proj}
                    href="#projects"
                    className="focus-ring rounded-full border border-[#65DDF5]/35 bg-[#4B8DFF]/15 px-3.5 py-1.5 font-interface text-xs text-[#EAF5FF] transition-colors hover:bg-[#4B8DFF]/30"
                  >
                    {proj}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
