import React from 'react';

/**
 * Bespoke vector-art scenes for Gallery, About, and Live Projects so all visuals are crisp,
 * theme-matched, and never suffer from broken third-party image links.
 */
export function NexusIllustration({ variant = 'stage', className = '' }) {
  if (variant === 'pan-india') {
    return (
      <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} aria-hidden="true">
        <defs>
          <linearGradient id="panGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="55%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#c4b5fd" />
          </linearGradient>
        </defs>
        <rect width="420" height="260" rx="24" fill="#090e26" />
        <circle cx="210" cy="130" r="95" fill="none" stroke="rgba(196,181,253,0.16)" strokeDasharray="5 6" />
        <circle cx="210" cy="130" r="58" fill="none" stroke="rgba(56,189,248,0.25)" />
        {/* Network Nodes representing Delhi NCR, Mumbai, Bengaluru, Pune, Kolkata, Tier-2/3 */}
        <path
          d="M195 62 L135 128 L175 188 L268 158 L288 102 L195 62 M135 128 L268 158 M195 62 L175 188"
          stroke="url(#panGrad)"
          strokeWidth="2"
          fill="none"
          opacity="0.7"
        />
        {[
          { x: 195, y: 62, label: 'Delhi NCR' },
          { x: 135, y: 128, label: 'Mumbai' },
          { x: 155, y: 155, label: 'Pune' },
          { x: 175, y: 188, label: 'Bengaluru' },
          { x: 288, y: 102, label: 'Kolkata' },
          { x: 268, y: 158, label: '45+ Cities' },
        ].map((n) => (
          <g key={n.label}>
            <circle cx={n.x} cy={n.y} r="7" fill="#38bdf8" opacity="0.25" />
            <circle cx={n.x} cy={n.y} r="4" fill="#ffffff" />
            <text
              x={n.x + 9}
              y={n.y + 4}
              fill="#cbd5e1"
              fontSize="10"
              fontWeight="600"
              fontFamily="Inter, sans-serif"
            >
              {n.label}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 420 260" className={`w-full h-auto ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id="stageGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2563eb" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      <rect width="420" height="260" rx="24" fill="#090e26" />
      <ellipse cx="210" cy="215" rx="150" ry="24" fill="url(#stageGrad)" />
      <rect x="75" y="45" width="270" height="135" rx="18" fill="rgba(255,255,255,0.04)" stroke="rgba(196,181,253,0.22)" />
      {/* Soundwave Bars */}
      {[34, 58, 86, 62, 98, 72, 48, 90, 64, 42, 74, 50].map((h, i) => (
        <rect
          key={i}
          x={110 + i * 17}
          y={114 - h / 2}
          width="8"
          height={h}
          rx="4"
          fill={i % 2 === 0 ? '#38bdf8' : '#8b5cf6'}
          opacity="0.88"
        />
      ))}
      <text x="110" y="162" fill="#c4b5fd" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">
        CONFIDENCE • FLUENCY • EXECUTION
      </text>
    </svg>
  );
}
