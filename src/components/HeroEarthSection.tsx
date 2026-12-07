import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import { Orbit, Sparkles } from 'lucide-react';
import { IDENTITY, ORBIT_DESTINATIONS, OrbitDestination } from '../data/portfolioData';

const LazyEarthUniverseCanvas = React.lazy(() =>
  import('./EarthUniverseCanvas').then((mod) => ({ default: mod.EarthUniverseCanvas }))
);

export const HeroEarthSection: React.FC = () => {
  const handleSelectOrbit = (destination: OrbitDestination) => {
    const target = document.querySelector(destination.href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-20 pb-14"
    >
      {/* Subtle Deep-Space Nebula Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_64%_48%,rgba(75,141,255,0.18),transparent_56%),radial-gradient(circle_at_18%_24%,rgba(104,84,184,0.14),transparent_48%)]"
      />

      {/* Interactive 3D Rotating Earth & Orbital Satellites */}
      <div className="absolute inset-0 z-0 lg:left-[18%]">
        <Suspense
          fallback={
            <div className="flex h-full w-full items-center justify-center">
              <div className="h-64 w-64 animate-pulse rounded-full bg-gradient-to-br from-[#4B8DFF]/30 via-[#07152B] to-[#02050C] shadow-[0_0_80px_rgba(75,141,255,0.25)]" />
            </div>
          }
        >
          <LazyEarthUniverseCanvas
            mode="hero"
            onSelectOrbit={handleSelectOrbit}
            className="h-full w-full opacity-85 lg:opacity-100"
          />
        </Suspense>
      </div>

      {/* Editorial Cosmic Typography Overlay */}
      <div className="pointer-events-none relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#65DDF5]/30 bg-[#07152B]/75 px-4 py-1.5 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#65DDF5]" />
            <span className="font-interface text-[11px] font-medium tracking-[0.22em] text-[#EAF5FF]">
              {IDENTITY.name}
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="font-interface text-xs font-medium uppercase tracking-[0.26em] text-[#65DDF5] sm:text-sm"
          >
            {IDENTITY.roleLine}
          </motion.p>

          <h1 className="mt-4 font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.5rem]">
            <motion.span
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="block text-[#EAF5FF] drop-shadow-[0_0_22px_rgba(75,141,255,0.28)]"
            >
              A CURIOUS MIND.
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="cosmic-shimmer-text mt-1 block"
            >
              AN INFINITE POSSIBILITY.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24 }}
            className="mt-5 max-w-md text-base leading-relaxed text-[#EAF5FF]/85 drop-shadow-[0_2px_12px_rgba(2,5,12,0.9)] sm:text-lg"
          >
            {IDENTITY.heroSupport}
          </motion.p>

          {/* Exploration Prompt & Accessible Orbit Controls */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.34 }}
            className="pointer-events-auto mt-9 inline-flex flex-col gap-3 rounded-2xl border border-[#4B8DFF]/25 bg-[#02050C]/75 p-4 backdrop-blur-md"
          >
            <div className="flex items-center gap-2 font-interface text-xs font-semibold tracking-[0.2em] text-[#65DDF5]">
              <Orbit className="h-4 w-4 text-[#4B8DFF]" />
              <span>EXPLORE MY UNIVERSE</span>
            </div>
            <p className="font-interface text-[11px] tracking-[0.18em] text-[#EAF5FF]/70">
              SELECT AN ORBIT TO DISCOVER
            </p>

            {/* Quick Orbit Pills (essential for mobile & keyboard navigation alongside 3D beacons) */}
            <div className="flex flex-wrap gap-2 pt-1">
              {ORBIT_DESTINATIONS.map((dest) => (
                <button
                  key={dest.id}
                  type="button"
                  onClick={() => handleSelectOrbit(dest)}
                  className="focus-ring rounded-full border border-[#4B8DFF]/40 bg-[#07152B]/80 px-3 py-1.5 font-interface text-[11px] tracking-[0.14em] text-[#EAF5FF] transition-all hover:border-[#65DDF5] hover:bg-[#4B8DFF]/25"
                >
                  <span className="mr-1 text-[#65DDF5]">{dest.code}</span>— {dest.label}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
