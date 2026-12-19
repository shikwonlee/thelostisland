import React, { useId } from 'react';
import { BlockerKind, SpecialKind, TileKind } from '../types/game';

interface TileIconProps {
  kind: TileKind;
  special?: SpecialKind;
  blocker?: BlockerKind;
  blockerHp?: number;
}

export const TileIcon: React.FC<TileIconProps> = ({
  kind,
  special = 'none',
  blocker = 'none',
  blockerHp = 0,
}) => {
  const uid = useId().replace(/:/g, '');

  const renderGem = () => {
    switch (kind) {
      case 'red_crystal': {
        // Faceted Ruby Cut Gem (octagon/pentagon crown + inner table)
        return (
          <svg viewBox="0 0 60 60" className="w-full h-full drop-shadow-[0_3px_2px_rgba(0,0,0,0.45)]">
            <defs>
              <linearGradient id={`${uid}_rc1`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fca5a5" />
                <stop offset="38%" stopColor="#ef4444" />
                <stop offset="100%" stopColor="#7f1d1d" />
              </linearGradient>
              <linearGradient id={`${uid}_rc2`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fee2e2" />
                <stop offset="100%" stopColor="#dc2626" />
              </linearGradient>
            </defs>
            {/* Outer dark outline & bevel */}
            <polygon
              points="30,4 50,17 44,49 30,56 16,49 10,17"
              fill={`url(#${uid}_rc1)`}
              stroke="#450a0a"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            {/* Top-left bright bevel */}
            <polygon points="30,6 12,18 20,23 30,14" fill="#fecaca" opacity="0.85" />
            {/* Right dark bevel */}
            <polygon points="48,18 43,48 35,41 39,23" fill="#991b1b" opacity="0.7" />
            {/* Bottom deep facet */}
            <polygon points="17,48 30,54 43,48 35,41 25,41" fill="#7f1d1d" opacity="0.85" />
            {/* Inner crown table */}
            <polygon
              points="30,14 40,23 36,41 24,41 20,23"
              fill={`url(#${uid}_rc2)`}
              stroke="#fecaca"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            {/* Specular glint */}
            <ellipse cx="23" cy="18" rx="4.5" ry="2.2" transform="rotate(-30 23 18)" fill="#ffffff" opacity="0.95" />
            <circle cx="38" cy="39" r="1.5" fill="#fecaca" opacity="0.9" />
          </svg>
        );
      }
      case 'blue_gem': {
        // Faceted Ocean Sapphire Teardrop with carved jewel rim
        return (
          <svg viewBox="0 0 60 60" className="w-full h-full drop-shadow-[0_3px_2px_rgba(0,0,0,0.45)]">
            <defs>
              <radialGradient id={`${uid}_bg1`} cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#e0f2fe" />
                <stop offset="42%" stopColor="#0ea5e9" />
                <stop offset="100%" stopColor="#1e3a8a" />
              </radialGradient>
            </defs>
            <path
              d="M30 5 C41 18 49 27 49 37 C49 48 41 55 30 55 C19 55 11 48 11 37 C11 27 19 18 30 5 Z"
              fill={`url(#${uid}_bg1)`}
              stroke="#082f49"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            {/* Facet ribs */}
            <path d="M30 6 L23 35 L30 54 L37 35 Z" fill="#7dd3fc" opacity="0.28" />
            <path
              d="M30 14 C36 23 41 29 41 36 C41 43 36 48 30 48 C24 48 19 43 19 36 C19 29 24 23 30 14 Z"
              fill="#bae6fd"
              opacity="0.32"
              stroke="#e0f2fe"
              strokeWidth="1.1"
            />
            <ellipse cx="22" cy="28" rx="4" ry="7.5" transform="rotate(-22 22 28)" fill="#ffffff" opacity="0.72" />
            <circle cx="22" cy="20" r="2.6" fill="#ffffff" />
          </svg>
        );
      }
      case 'green_leaf': {
        // Carved Tropical Emerald Leaf with golden dewdrop
        return (
          <svg viewBox="0 0 60 60" className="w-full h-full drop-shadow-[0_3px_2px_rgba(0,0,0,0.45)]">
            <defs>
              <linearGradient id={`${uid}_gl1`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#bbf7d0" />
                <stop offset="45%" stopColor="#22c55e" />
                <stop offset="100%" stopColor="#14532d" />
              </linearGradient>
            </defs>
            <path
              d="M49 9 C24 9 10 24 10 43 C10 46 13 48 16 48 C35 48 49 34 49 9 Z"
              fill={`url(#${uid}_gl1)`}
              stroke="#052e16"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            {/* Lower shade */}
            <path d="M16 47 C34 47 48 33 48 11 C40 28 29 39 16 47 Z" fill="#15803d" opacity="0.55" />
            {/* Midrib & veins */}
            <path d="M9 51 C21 39 33 27 44 15" stroke="#ecfccb" strokeWidth="3" strokeLinecap="round" fill="none" />
            <path d="M24 35 L23 23 M33 26 L32 16 M25 36 L37 35 M19 42 L29 42" stroke="#dcfce7" strokeWidth="2.1" strokeLinecap="round" />
            {/* Dewdrop */}
            <circle cx="37" cy="18" r="3" fill="#ffffff" opacity="0.9" />
          </svg>
        );
      }
      case 'gold_star': {
        // Beveled Sun-Gold Adventure Star Medal
        return (
          <svg viewBox="0 0 60 60" className="w-full h-full drop-shadow-[0_3px_2px_rgba(0,0,0,0.45)]">
            <defs>
              <linearGradient id={`${uid}_gs1`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fef9c3" />
                <stop offset="45%" stopColor="#fbbf24" />
                <stop offset="100%" stopColor="#b45309" />
              </linearGradient>
            </defs>
            <polygon
              points="30,4 37.5,19.5 54.5,22 42.2,34 45.2,51 30,43 14.8,51 17.8,34 5.5,22 22.5,19.5"
              fill={`url(#${uid}_gs1)`}
              stroke="#451a03"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            {/* Beveled facet lines */}
            <polygon points="30,4 30,29 22.5,19.5" fill="#ffffff" opacity="0.55" />
            <polygon points="30,4 37.5,19.5 30,29" fill="#fef08a" opacity="0.6" />
            <polygon points="5.5,22 22.5,19.5 30,29 17.8,34" fill="#fde047" opacity="0.45" />
            <polygon points="30,29 45.2,51 30,43" fill="#92400e" opacity="0.45" />
            <circle cx="30" cy="29" r="5" fill="#fef9c3" stroke="#d97706" strokeWidth="1.4" />
            <circle cx="24" cy="18" r="2" fill="#ffffff" />
          </svg>
        );
      }
      case 'purple_stone': {
        // Faceted Amethyst Hexagon Stone
        return (
          <svg viewBox="0 0 60 60" className="w-full h-full drop-shadow-[0_3px_2px_rgba(0,0,0,0.45)]">
            <defs>
              <linearGradient id={`${uid}_ps1`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f5d0fe" />
                <stop offset="48%" stopColor="#9333ea" />
                <stop offset="100%" stopColor="#3b0764" />
              </linearGradient>
            </defs>
            <polygon
              points="30,5 50,17 50,43 30,55 10,43 10,17"
              fill={`url(#${uid}_ps1)`}
              stroke="#2e1065"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <polygon points="30,6 11,18 20,23 30,14" fill="#fae8ff" opacity="0.65" />
            <polygon points="49,42 30,54 30,43 40,37" fill="#4c1d95" opacity="0.7" />
            <polygon points="30,14 41,21 41,39 30,46 19,39 19,21" fill="#e879f9" opacity="0.34" stroke="#f5d0fe" strokeWidth="1.2" />
            <polygon points="30,19 36,30 30,41 24,30" fill="#fdf4ff" opacity="0.9" />
            <circle cx="20" cy="18" r="2.4" fill="#ffffff" />
          </svg>
        );
      }
      case 'explorer_badge': {
        // Carved Brass & Turquoise Explorer Crest
        return (
          <svg viewBox="0 0 60 60" className="w-full h-full drop-shadow-[0_3px_2px_rgba(0,0,0,0.45)]">
            <defs>
              <linearGradient id={`${uid}_eb1`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#99f6e4" />
                <stop offset="50%" stopColor="#0d9488" />
                <stop offset="100%" stopColor="#134e4a" />
              </linearGradient>
            </defs>
            <path
              d="M30 5 L50 13 V29 C50 42 41 50 30 55 C19 50 10 42 10 29 V13 Z"
              fill={`url(#${uid}_eb1)`}
              stroke="#042f2e"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <path
              d="M30 9 L46 15 V28 C46 39 38 46 30 50 C22 46 14 39 14 28 V15 Z"
              fill="none"
              stroke="#5eead4"
              strokeWidth="1.4"
              opacity="0.7"
            />
            <circle cx="30" cy="29" r="11.5" fill="#fef3c7" stroke="#92400e" strokeWidth="2.6" />
            <polygon points="30,20 34,29 30,38 26,29" fill="#ef4444" stroke="#7f1d1d" strokeWidth="1" />
            <circle cx="30" cy="29" r="2.3" fill="#451a03" />
          </svg>
        );
      }
      case 'wood': {
        return (
          <svg viewBox="0 0 60 60" className="w-full h-full drop-shadow-[0_3px_2px_rgba(0,0,0,0.45)]">
            <rect x="6" y="12" width="48" height="15" rx="4.5" fill="#b45309" stroke="#451a03" strokeWidth="2.6" />
            <rect x="8" y="31" width="44" height="16" rx="4.5" fill="#d97706" stroke="#451a03" strokeWidth="2.6" />
            <line x1="12" y1="19" x2="42" y2="19" stroke="#78350f" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="14" y1="39" x2="41" y2="39" stroke="#92400e" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="46" cy="19.5" r="3" fill="#fde68a" stroke="#78350f" strokeWidth="1.5" />
            <circle cx="14" cy="39" r="2.6" fill="#fde68a" stroke="#78350f" strokeWidth="1.4" />
          </svg>
        );
      }
      case 'rope': {
        return (
          <svg viewBox="0 0 60 60" className="w-full h-full drop-shadow-[0_3px_2px_rgba(0,0,0,0.45)]">
            <circle cx="29" cy="28" r="18" fill="none" stroke="#451a03" strokeWidth="12" />
            <circle cx="29" cy="28" r="18" fill="none" stroke="#f59e0b" strokeWidth="8" strokeDasharray="7 3" />
            <circle cx="29" cy="28" r="10" fill="none" stroke="#fde047" strokeWidth="4.5" />
            <path d="M38 41 L51 52" stroke="#b45309" strokeWidth="6.5" strokeLinecap="round" />
            <path d="M38 41 L51 52" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
          </svg>
        );
      }
      case 'key': {
        return (
          <svg viewBox="0 0 60 60" className="w-full h-full drop-shadow-[0_3px_2px_rgba(0,0,0,0.45)]">
            <circle cx="20" cy="21" r="12" fill="#fbbf24" stroke="#451a03" strokeWidth="2.8" />
            <circle cx="20" cy="21" r="5" fill="#fef9c3" stroke="#78350f" strokeWidth="1.8" />
            <path
              d="M28 28 L50 48 L45 53 L40 48 L36 52 L30 46 L24 34 Z"
              fill="#f59e0b"
              stroke="#451a03"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            <circle cx="16" cy="16" r="2.2" fill="#ffffff" />
          </svg>
        );
      }
    }
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center p-0.5">
      {special === 'rainbow' ? (
        <svg viewBox="0 0 60 60" className="w-full h-full drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]">
          <defs>
            <linearGradient id={`${uid}_rain`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f43f5e" />
              <stop offset="25%" stopColor="#f59e0b" />
              <stop offset="50%" stopColor="#10b981" />
              <stop offset="75%" stopColor="#0ea5e9" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
          </defs>
          <circle cx="30" cy="30" r="23" fill={`url(#${uid}_rain)`} stroke="#ffffff" strokeWidth="3" />
          <polygon points="30,10 36,24 50,30 36,36 30,50 24,36 10,30 24,24" fill="#ffffff" opacity="0.94" />
          <circle cx="30" cy="30" r="5.5" fill="#fef08a" stroke="#f59e0b" strokeWidth="1.5" />
        </svg>
      ) : (
        renderGem()
      )}

      {/* Striped / Bomb / Seeker indicators */}
      {special === 'row_stripe' && (
        <div className="pointer-events-none absolute inset-x-0.5 top-1/2 -translate-y-1/2 h-2.5 rounded-full bg-gradient-to-r from-amber-300 via-white to-amber-300 border border-amber-700 shadow-md flex items-center justify-between px-1">
          <span className="w-1.5 h-1.5 rounded-full bg-rose-600" />
          <span className="w-1.5 h-1.5 rounded-full bg-rose-600" />
        </div>
      )}
      {special === 'col_stripe' && (
        <div className="pointer-events-none absolute inset-y-0.5 left-1/2 -translate-x-1/2 w-2.5 rounded-full bg-gradient-to-b from-amber-300 via-white to-amber-300 border border-amber-700 shadow-md flex flex-col items-center justify-between py-1">
          <span className="w-1.5 h-1.5 rounded-full bg-rose-600" />
          <span className="w-1.5 h-1.5 rounded-full bg-rose-600" />
        </div>
      )}
      {special === 'bomb' && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-amber-300 to-orange-600 border-2 border-white shadow-lg flex items-center justify-center">
            <div className="w-2.5 h-2.5 rounded-full bg-rose-600 animate-ping" />
          </div>
        </div>
      )}
      {special === 'seeker' && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-yellow-200 via-amber-400 to-orange-500 border-2 border-white shadow-[0_0_8px_rgba(253,224,71,0.9)] flex items-center justify-center">
            <svg viewBox="0 0 24 24" className="w-4 h-4 text-amber-950" fill="currentColor">
              <path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z" />
            </svg>
          </div>
        </div>
      )}

      {/* Detailed Blocker Overlays */}
      {blocker === 'crate' && (
        <div className="pointer-events-none absolute inset-0.5 rounded-lg bg-gradient-to-br from-amber-700 to-amber-900 border-2 border-amber-950 shadow-md flex items-center justify-center overflow-hidden">
          <div className="w-full h-1.5 bg-amber-500/70 rotate-45 absolute" />
          <div className="w-full h-1.5 bg-amber-500/70 -rotate-45 absolute" />
          <div className="w-5 h-5 rounded border border-amber-300/70 bg-amber-800/80 shadow-inner" />
          <span className="absolute top-0.5 left-0.5 w-1 h-1 rounded-full bg-amber-200" />
          <span className="absolute top-0.5 right-0.5 w-1 h-1 rounded-full bg-amber-200" />
          <span className="absolute bottom-0.5 left-0.5 w-1 h-1 rounded-full bg-amber-200" />
          <span className="absolute bottom-0.5 right-0.5 w-1 h-1 rounded-full bg-amber-200" />
        </div>
      )}
      {blocker === 'ice' && (
        <div className="pointer-events-none absolute inset-0.5 rounded-lg bg-gradient-to-br from-sky-100/70 via-cyan-200/55 to-sky-400/65 border-2 border-white shadow-inner flex items-end justify-end p-0.5">
          <div className="absolute top-1 left-1 w-3 h-1 rounded-full bg-white/80 rotate-[-30deg]" />
          {blockerHp > 1 && (
            <span className="text-[9px] font-extrabold bg-sky-800 text-white rounded px-1 leading-tight shadow">
              2
            </span>
          )}
        </div>
      )}
      {blocker === 'vine' && (
        <svg viewBox="0 0 48 48" className="pointer-events-none absolute inset-0 w-full h-full drop-shadow">
          <path d="M4 14 Q24 26 44 10 M6 36 Q24 20 42 38" stroke="#14532d" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M4 14 Q24 26 44 10 M6 36 Q24 20 42 38" stroke="#22c55e" strokeWidth="3.2" fill="none" strokeLinecap="round" />
          <ellipse cx="14" cy="18" rx="4.5" ry="2.8" transform="rotate(-25 14 18)" fill="#86efac" stroke="#14532d" strokeWidth="1.2" />
          <ellipse cx="34" cy="30" rx="4.5" ry="2.8" transform="rotate(20 34 30)" fill="#86efac" stroke="#14532d" strokeWidth="1.2" />
        </svg>
      )}
      {blocker === 'stone' && (
        <div className="pointer-events-none absolute inset-0.5 rounded-lg bg-gradient-to-br from-stone-400 to-stone-700 border-2 border-stone-900 shadow-md flex items-center justify-center">
          <div className="w-6 h-4 rounded-full bg-stone-500 border border-stone-300/40" />
          {blockerHp > 1 && (
            <span className="absolute bottom-0.5 right-1 text-[9px] font-extrabold text-amber-200">2</span>
          )}
        </div>
      )}
      {blocker === 'shadow' && (
        <div className="pointer-events-none absolute inset-0.5 rounded-lg bg-gradient-to-br from-slate-900/85 to-slate-950/90 border-2 border-slate-600 flex items-center justify-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-300 shadow-[0_0_4px_#fde047]" />
          <span className="w-1.5 h-1.5 rounded-full bg-amber-300 shadow-[0_0_4px_#fde047]" />
        </div>
      )}
      {blocker === 'lock' && (
        <div className="pointer-events-none absolute inset-0.5 rounded-lg bg-slate-900/65 border-2 border-amber-400 flex items-center justify-center shadow-inner">
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-amber-300 drop-shadow" fill="currentColor">
            <path d="M17 9h-1V7a4 4 0 00-8 0v2H7a2 2 0 00-2 2v8a2 2 0 002 2h10a2 2 0 002-2v-8a2 2 0 00-2-2zm-7-2a2 2 0 114 0v2h-4V7z" />
          </svg>
          {blockerHp > 1 && (
            <span className="absolute bottom-0.5 right-1 text-[9px] font-extrabold text-amber-200">2</span>
          )}
        </div>
      )}
    </div>
  );
};
