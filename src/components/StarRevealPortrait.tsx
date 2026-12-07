import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Sparkles } from 'lucide-react';
import { usePrefersReducedMotion } from '../hooks/useCapabilities';

interface StarRevealPortraitProps {
  src: string;
  alt: string;
}

interface OrbitParticle {
  angle: number;
  radius: number;
  speed: number;
  size: number;
  alpha: number;
  color: string;
  driftPhase: number;
}

export const StarRevealPortrait: React.FC<StarRevealPortraitProps> = ({ src, alt }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  const [started, setStarted] = useState(false);
  const [revealKey, setRevealKey] = useState(0);
  const startTimeRef = useRef<number>(0);

  // Trigger Star Birth when scrolled into view
  useEffect(() => {
    if (reducedMotion) {
      setStarted(true);
      return;
    }
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setStarted(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.28 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  // Animated Star Birth Particle & Celestial Flare Canvas
  useEffect(() => {
    if (!started) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = 500;
    canvas.width = size;
    canvas.height = size;
    const cx = size / 2;
    const cy = size / 2;

    const particles: OrbitParticle[] = Array.from({ length: 150 }, (_, i) => ({
      angle: (i / 150) * Math.PI * 2 + Math.random() * 0.25,
      radius: 95 + Math.random() * 145,
      speed: (0.08 + Math.random() * 0.22) * (i % 2 === 0 ? 1 : -1),
      size: 0.9 + Math.random() * 2.1,
      alpha: 0.35 + Math.random() * 0.65,
      color: i % 5 === 0 ? '#65DDF5' : i % 3 === 0 ? '#4B8DFF' : '#EAF5FF',
      driftPhase: Math.random() * Math.PI * 2,
    }));

    startTimeRef.current = performance.now();
    let rafId = 0;

    const render = (now: number) => {
      const elapsed = reducedMotion ? 4.5 : (now - startTimeRef.current) / 1000;
      ctx.clearRect(0, 0, size, size);

      // Phase 1-2: Star ignition -> celestial expansion flare (0s -> 3.0s)
      const flareIntensity =
        elapsed < 1.1
          ? Math.min(1, elapsed / 0.85)
          : Math.max(0.18, 1 - (elapsed - 1.1) * 0.34);

      const coreRadius =
        elapsed < 1.2
          ? 24 + elapsed * 145
          : Math.min(235, 198 + (elapsed - 1.2) * 14);

      // Soft blue-white celestial nebula aura behind portrait
      const aura = ctx.createRadialGradient(cx, cy, 8, cx, cy, coreRadius);
      aura.addColorStop(0, `rgba(234, 245, 255, ${0.42 * flareIntensity})`);
      aura.addColorStop(0.32, `rgba(101, 221, 245, ${0.26 * flareIntensity})`);
      aura.addColorStop(0.65, `rgba(75, 141, 255, ${0.14})`);
      aura.addColorStop(1, 'rgba(2, 5, 12, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(cx, cy, coreRadius, 0, Math.PI * 2);
      ctx.fill();

      // Starlight cross diffraction spikes during ignition & emergence
      if (flareIntensity > 0.22) {
        const spikeLen = 70 + flareIntensity * 165;
        ctx.save();
        ctx.translate(cx, cy);
        for (let r = 0; r < 2; r++) {
          ctx.rotate((r * Math.PI) / 2);
          const g = ctx.createLinearGradient(-spikeLen, 0, spikeLen, 0);
          g.addColorStop(0, 'rgba(101, 221, 245, 0)');
          g.addColorStop(0.5, `rgba(234, 245, 255, ${0.72 * flareIntensity})`);
          g.addColorStop(1, 'rgba(101, 221, 245, 0)');
          ctx.fillStyle = g;
          ctx.fillRect(-spikeLen, -1.2, spikeLen * 2, 2.4);
        }
        ctx.restore();
      }

      // Spreading & settling cosmic light particles around the emerging star/portrait
      const spreadProgress = Math.min(1, Math.max(0, (elapsed - 0.35) / 2.2));
      const easedSpread = 1 - Math.pow(1 - spreadProgress, 3);

      particles.forEach((p, idx) => {
        const curAngle = p.angle + (reducedMotion ? 0 : elapsed * p.speed * 0.45);
        const curRadius =
          12 + (p.radius - 12) * easedSpread + Math.sin(elapsed * 1.4 + p.driftPhase) * 6;
        const px = cx + Math.cos(curAngle) * curRadius;
        const py = cy + Math.sin(curAngle) * curRadius * (idx % 3 === 0 ? 1.06 : 0.96);

        ctx.globalAlpha = p.alpha * Math.min(1, elapsed * 1.1);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      if (!reducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [started, revealKey, reducedMotion]);

  const replaySequence = () => {
    setRevealKey((k) => k + 1);
  };

  return (
    <div ref={containerRef} className="relative flex flex-col items-center">
      <div className="relative flex h-[370px] w-[370px] items-center justify-center sm:h-[450px] sm:w-[450px]">
        {/* Animated Star Ignition & Particle Halo Canvas */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        />

        {/* Core Star Flash Sphere (Peak brightness before portrait emergence) */}
        {started && !reducedMotion && (
          <motion.div
            key={`flash-${revealKey}`}
            aria-hidden="true"
            initial={{ scale: 0.12, opacity: 0.95 }}
            animate={{ scale: [0.12, 1.18, 1.55], opacity: [0.95, 0.85, 0] }}
            transition={{ duration: 2.3, times: [0, 0.42, 1], ease: 'easeOut' }}
            className="pointer-events-none absolute h-40 w-40 rounded-full bg-[radial-gradient(circle,#EAF5FF_0%,#65DDF5_45%,rgba(75,141,255,0)_75%)] blur-md"
          />
        )}

        {/* Logana's Unaltered Portrait Emerging From the Star Center */}
        <motion.div
          key={`portrait-${revealKey}`}
          initial={
            reducedMotion
              ? { opacity: 1, scale: 1 }
              : { opacity: 0, scale: 0.45, filter: 'brightness(1.55) blur(5px)' }
          }
          animate={
            started
              ? { opacity: 1, scale: 1, filter: 'brightness(1) blur(0px)' }
              : undefined
          }
          transition={{ duration: 1.35, delay: reducedMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 h-[285px] w-[285px] sm:h-[345px] sm:w-[345px]"
        >
          {/* Subtle blue-white cosmic rim halo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-3 rounded-full bg-[radial-gradient(circle,rgba(101,221,245,0.28)_0%,rgba(75,141,255,0.16)_52%,transparent_74%)] blur-xl"
          />

          {/* Soft feathered cosmic mask so the portrait merges naturally into starlight */}
          <div
            className="relative h-full w-full overflow-hidden rounded-full"
            style={{
              WebkitMaskImage:
                'radial-gradient(circle at 50% 48%, rgba(0,0,0,1) 64%, rgba(0,0,0,0.86) 76%, rgba(0,0,0,0) 96%)',
              maskImage:
                'radial-gradient(circle at 50% 48%, rgba(0,0,0,1) 64%, rgba(0,0,0,0.86) 76%, rgba(0,0,0,0) 96%)',
            }}
          >
            <img
              src={src}
              alt={alt}
              className="h-full w-full object-cover object-[50%_18%]"
            />
          </div>
        </motion.div>
      </div>

      {/* Subtle Replay Control */}
      {!reducedMotion && (
        <button
          type="button"
          onClick={replaySequence}
          className="focus-ring mt-1 inline-flex items-center gap-1.5 rounded-full border border-[#4B8DFF]/30 bg-[#07152B]/65 px-3.5 py-1.5 font-interface text-[11px] tracking-[0.16em] text-[#65DDF5]/90 backdrop-blur-sm transition-colors hover:border-[#65DDF5] hover:text-[#EAF5FF]"
        >
          <Sparkles className="h-3 w-3" />
          <span>STAR REVEAL</span>
          <RotateCcw className="h-3 w-3 opacity-75" />
        </button>
      )}
    </div>
  );
};
