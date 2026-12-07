import React, { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/useCapabilities';

interface Star {
  x: number;
  y: number;
  size: number;
  depth: number; // 0.15 (far) to 1.0 (near)
  baseAlpha: number;
  twinkleSpeed: number;
  phase: number;
  color: string;
  vx: number;
  vy: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
}

interface Galaxy {
  x: number;
  y: number;
  radius: number;
  angle: number;
  rotSpeed: number;
  depth: number;
  hue: string;
}

const STAR_COLORS = ['#EAF5FF', '#EAF5FF', '#EAF5FF', '#65DDF5', '#4B8DFF', '#B9A9FF'];

export const LivingUniverseBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.75);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Offscreen pre-rendered nebula sprite for smooth 60fps drifting clouds
    const createNebulaSprite = (size: number, innerColor: string, midColor: string) => {
      const off = document.createElement('canvas');
      off.width = size;
      off.height = size;
      const octx = off.getContext('2d')!;
      const g = octx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
      g.addColorStop(0, innerColor);
      g.addColorStop(0.45, midColor);
      g.addColorStop(1, 'rgba(2, 5, 12, 0)');
      octx.fillStyle = g;
      octx.fillRect(0, 0, size, size);
      return off;
    };

    const nebulaBlue = createNebulaSprite(640, 'rgba(75, 141, 255, 0.14)', 'rgba(7, 21, 43, 0.08)');
    const nebulaPurple = createNebulaSprite(680, 'rgba(104, 84, 184, 0.13)', 'rgba(7, 21, 43, 0.06)');
    const nebulaCyan = createNebulaSprite(520, 'rgba(101, 221, 245, 0.09)', 'rgba(75, 141, 255, 0.04)');

    // Multi-depth starfield (~2,100 stars on desktop, scaled gracefully on mobile)
    const totalStars = width < 768 ? 1100 : 2200;
    const stars: Star[] = Array.from({ length: totalStars }, (_, i) => {
      const tier = i % 14;
      const depth = tier === 0 ? 0.95 : tier < 4 ? 0.55 : 0.22;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        size: depth > 0.8 ? 1.2 + Math.random() * 0.9 : depth > 0.4 ? 0.7 + Math.random() * 0.7 : 0.4 + Math.random() * 0.55,
        depth,
        baseAlpha: 0.25 + Math.random() * 0.68,
        twinkleSpeed: 0.6 + Math.random() * 1.8,
        phase: Math.random() * Math.PI * 2,
        color: STAR_COLORS[i % STAR_COLORS.length],
        vx: (Math.random() - 0.5) * 0.08 * depth,
        vy: -0.04 * depth - Math.random() * 0.06 * depth,
      };
    });

    const galaxies: Galaxy[] = [
      { x: 0.18, y: 0.26, radius: 130, angle: 0.4, rotSpeed: 0.015, depth: 0.12, hue: 'rgba(104, 84, 184, 0.18)' },
      { x: 0.82, y: 0.68, radius: 165, angle: 1.9, rotSpeed: -0.012, depth: 0.1, hue: 'rgba(75, 141, 255, 0.16)' },
    ];

    const shootingStars: ShootingStar[] = [];
    let nextShootTime = 2.4;

    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const onMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / width - 0.5) * 2;
      targetMouseY = (e.clientY / height - 0.5) * 2;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    let rafId = 0;
    let lastTime = performance.now();

    const drawFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const t = now * 0.001;
      const scrollY = window.scrollY;

      mouseX += (targetMouseX - mouseX) * 0.04;
      mouseY += (targetMouseY - mouseY) * 0.04;

      // Deep space base fill
      ctx.fillStyle = '#02050C';
      ctx.fillRect(0, 0, width, height);

      // Drifting Nebula Clouds
      const drift1X = Math.sin(t * 0.04) * 55 - mouseX * 14;
      const drift1Y = Math.cos(t * 0.03) * 35 - ((scrollY * 0.05) % 240);
      ctx.drawImage(nebulaBlue, width * 0.48 + drift1X - 320, height * 0.22 + drift1Y - 320);

      const drift2X = Math.cos(t * 0.035) * 65 - mouseX * 18;
      const drift2Y = Math.sin(t * 0.025) * 45 - ((scrollY * 0.07) % 280);
      ctx.drawImage(nebulaPurple, width * 0.22 + drift2X - 340, height * 0.65 + drift2Y - 340);

      const drift3X = Math.sin(t * 0.05 + 1.4) * 48 - mouseX * 10;
      const drift3Y = Math.cos(t * 0.04 + 0.8) * 38;
      ctx.drawImage(nebulaCyan, width * 0.78 + drift3X - 260, height * 0.48 + drift3Y - 260);

      // Distant Slowly Rotating Galaxies
      galaxies.forEach((gal) => {
        const gx = gal.x * width - mouseX * 10;
        const gy = ((gal.y * height - scrollY * gal.depth) % (height + 240) + height + 240) % (height + 240) - 120 - mouseY * 10;
        const rot = reducedMotion ? gal.angle : gal.angle + t * gal.rotSpeed;

        ctx.save();
        ctx.translate(gx, gy);
        ctx.rotate(rot);
        ctx.scale(1.6, 0.58);
        const grad = ctx.createRadialGradient(0, 0, 2, 0, 0, gal.radius);
        grad.addColorStop(0, 'rgba(234, 245, 255, 0.22)');
        grad.addColorStop(0.28, gal.hue);
        grad.addColorStop(1, 'rgba(2, 5, 12, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, gal.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Multi-Depth Twinkling & Drifting Stars + Cosmic Motes
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (!reducedMotion) {
          s.x += s.vx * (dt * 60);
          s.y += s.vy * (dt * 60);
          if (s.x < 0) s.x += width;
          if (s.x > width) s.x -= width;
          if (s.y < 0) s.y += height;
          if (s.y > height) s.y -= height;
        }

        const px = ((s.x - mouseX * 26 * s.depth) % width + width) % width;
        const py = ((s.y - scrollY * 0.16 * s.depth - mouseY * 22 * s.depth) % height + height) % height;

        const twinkle = reducedMotion
          ? 1
          : 0.62 + 0.38 * Math.sin(t * s.twinkleSpeed + s.phase);
        ctx.globalAlpha = s.baseAlpha * twinkle;
        ctx.fillStyle = s.color;

        if (s.size > 1.45) {
          ctx.beginPath();
          ctx.arc(px, py, s.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(px, py, s.size, s.size);
        }
      }
      ctx.globalAlpha = 1;

      // Occasional Subtle Shooting Stars
      if (!reducedMotion) {
        if (t > nextShootTime) {
          nextShootTime = t + 4.2 + Math.random() * 4.5;
          shootingStars.push({
            x: width * (0.2 + Math.random() * 0.7),
            y: height * (0.05 + Math.random() * 0.35),
            vx: -380 - Math.random() * 180,
            vy: 160 + Math.random() * 120,
            length: 90 + Math.random() * 75,
            life: 0,
            maxLife: 0.75 + Math.random() * 0.4,
          });
        }

        for (let i = shootingStars.length - 1; i >= 0; i--) {
          const st = shootingStars[i];
          st.life += dt;
          if (st.life >= st.maxLife) {
            shootingStars.splice(i, 1);
            continue;
          }
          st.x += st.vx * dt;
          st.y += st.vy * dt;
          const progress = st.life / st.maxLife;
          const alpha = Math.sin(progress * Math.PI) * 0.75;
          const tailNorm = Math.hypot(st.vx, st.vy);
          const tx = st.x - (st.vx / tailNorm) * st.length;
          const ty = st.y - (st.vy / tailNorm) * st.length;

          const grad = ctx.createLinearGradient(st.x, st.y, tx, ty);
          grad.addColorStop(0, `rgba(234, 245, 255, ${alpha})`);
          grad.addColorStop(0.35, `rgba(101, 221, 245, ${alpha * 0.65})`);
          grad.addColorStop(1, 'rgba(75, 141, 255, 0)');
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(st.x, st.y);
          ctx.lineTo(tx, ty);
          ctx.stroke();
        }
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    if (reducedMotion) {
      drawFrame(performance.now());
    } else {
      rafId = requestAnimationFrame(drawFrame);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
};
