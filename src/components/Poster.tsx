import type { ReactNode } from 'react';
import type { Palette, Project } from '../data/portfolio';

/**
 * Generated "key art" for thumbnails — layered gradients, light falloff and a motif.
 * No stock imagery: every card is art-directed from its palette.
 */
export function PosterBackdrop({ palette, children, className = '' }: { palette: Palette; children?: ReactNode; className?: string }) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(120% 90% at 85% 10%, ${palette.via} 0%, transparent 60%),
          radial-gradient(90% 80% at 0% 100%, ${palette.from} 0%, transparent 70%),
          linear-gradient(160deg, ${palette.from} 0%, ${palette.to} 100%)`,
      }}
    >
      <div
        aria-hidden
        className="absolute -right-1/4 -top-1/3 h-[140%] w-[70%] rotate-[18deg] opacity-40 blur-2xl"
        style={{ background: `linear-gradient(90deg, transparent, ${palette.accent}55, transparent)` }}
      />
      <div aria-hidden className="absolute inset-0 opacity-[0.18] [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.06)_0px,rgba(255,255,255,0.06)_1px,transparent_1px,transparent_4px)]" />
      {children}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
    </div>
  );
}

/** Motif illustrations for each project, built from the project's own architecture. */
export function ProjectArt({ project, className = '' }: { project: Project; className?: string }) {
  const a = project.palette.accent;
  return (
    <PosterBackdrop palette={project.palette} className={className}>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <radialGradient id={`g-${project.id}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={a} stopOpacity="0.55" />
            <stop offset="100%" stopColor={a} stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="290" cy="120" r="130" fill={`url(#g-${project.id})`} />
        {project.motif === 'battery' && (
          <g transform="translate(230 58)" fill="none" stroke={a}>
            <rect x="0" y="18" width="118" height="176" rx="16" strokeWidth="3" strokeOpacity="0.85" />
            <path d="M38 0h42v18H38z" strokeWidth="3" />
            <path d="M18 58h82M18 98h82M18 138h82" strokeWidth="2" strokeOpacity="0.35" />
            <path d="M57 50 38 108h26l-15 44 38-64H61l15-38z" fill={a} fillOpacity="0.35" strokeWidth="2" strokeLinejoin="round" />
          </g>
        )}
        {project.motif === 'robot' && (
          <g transform="translate(220 62)" fill="none" stroke={a} strokeWidth="3">
            <path d="M48 30V8m-12 0h24" strokeLinecap="round" />
            <rect x="8" y="30" width="130" height="104" rx="24" strokeOpacity="0.85" />
            <circle cx="48" cy="72" r="8" fill={a} fillOpacity="0.55" />
            <circle cx="98" cy="72" r="8" fill={a} fillOpacity="0.55" />
            <path d="M48 108h50M8 62H-8m146 0h16M42 134v22m62-22v22" strokeLinecap="round" strokeOpacity="0.7" />
            <circle cx="34" cy="166" r="13" />
            <circle cx="112" cy="166" r="13" />
          </g>
        )}
      </svg>
    </PosterBackdrop>
  );
}

/** Compact personal mark used in the nav and on cards. */
export function SeriesMark({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <svg viewBox="0 0 24 32" className="h-[1.1em] w-auto" aria-hidden>
        <path d="M3 27V5l9 13 9-13v22" fill="none" stroke="#e5132b" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="font-sans text-[0.62em] font-bold tracking-[0.36em] text-mist">SHIKHAR</span>
    </span>
  );
}
