import React, { useState } from 'react';
import { ProjectCaseStudy } from '../data/portfolioData';
import { usePrefersReducedMotion } from '../hooks/useCapabilities';

interface ProjectEnvironmentStageProps {
  project: ProjectCaseStudy;
  expanded?: boolean;
  onClick?: () => void;
}

export const ProjectEnvironmentStage: React.FC<ProjectEnvironmentStageProps> = ({
  project,
  expanded = false,
  onClick,
}) => {
  const reducedMotion = usePrefersReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 50, py: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || window.matchMedia('(pointer: coarse)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 7,
      ry: (x - 0.5) * 9,
      px: x * 100,
      py: y * 100,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, px: 50, py: 50 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={onClick ? `Enter ${project.title} environment` : undefined}
      onKeyDown={(e) => {
        if (onClick && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onClick();
        }
      }}
      style={{ perspective: '1100px' }}
      className={`focus-ring group relative overflow-hidden rounded-3xl border border-[#4B8DFF]/30 bg-[#02050C]/70 ${
        onClick ? 'cursor-pointer' : ''
      }`}
    >
      <div
        style={{
          transform: reducedMotion
            ? undefined
            : `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${expanded ? 1 : 1.01})`,
          transition:
            tilt.rx === 0 && tilt.ry === 0
              ? 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)'
              : 'transform 80ms linear',
        }}
        className="relative w-full"
      >
        <img
          src={project.environmentImage}
          alt={`${project.title} — ${project.environmentTag}`}
          loading="lazy"
          className={`w-full object-cover transition-transform duration-700 ${
            expanded ? 'aspect-[16/9] max-h-[460px]' : 'aspect-[16/10] group-hover:scale-105'
          }`}
        />

        {/* Dynamic atmospheric sheen responding to cursor */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at ${tilt.px}% ${tilt.py}%, rgba(101,221,245,0.18), rgba(2,5,12,0.08) 48%, rgba(2,5,12,0.58) 100%)`,
          }}
        />

        {/* Subtle bottom cosmic vignette + environment badge */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#02050C]/90 via-[#02050C]/45 to-transparent px-5 pb-4 pt-12">
          <span
            className="rounded-full border border-[#65DDF5]/35 bg-[#02050C]/80 px-3.5 py-1 font-interface text-[11px] font-medium tracking-[0.14em] text-[#EAF5FF] backdrop-blur-md"
            style={{ borderColor: `${project.accentColor}55` }}
          >
            {project.environmentTag}
          </span>
          {!expanded && (
            <span className="rounded-full border border-[#4B8DFF]/45 bg-[#07152B]/85 px-3.5 py-1 font-interface text-[11px] tracking-[0.14em] text-[#65DDF5] opacity-90 transition-opacity group-hover:opacity-100">
              EXPLORE {project.number} →
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
