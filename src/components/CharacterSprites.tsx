import React, { useState } from 'react';
import { EQUIPMENT_CATALOG } from '../data/equipmentAndMeta';
import { COUPLE_IMAGE_PATH, DUET_IMAGE_PATH } from '../data/storyAndMemories';
import { BossMechanic, Expression } from '../types/game';

interface CouplePhotoProps {
  variant?: 'couch' | 'duet';
  className?: string;
  alt?: string;
}

export const CouplePhotoFrame: React.FC<CouplePhotoProps> = ({
  variant = 'couch',
  className = '',
  alt = 'Jeo Ong and Gehlee Danca chibi illustration',
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const src = variant === 'duet' ? DUET_IMAGE_PATH : COUPLE_IMAGE_PATH;

  if (imgFailed) {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-amber-200 via-orange-200 to-teal-200 flex items-center justify-center p-2 ${className}`}
      >
        <div className="flex items-end justify-center gap-1">
          <GehleeSprite expression="happy" className="w-16 h-16" />
          <JeoSprite expression="cheering" className="w-16 h-16" />
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-amber-100 ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="w-full h-full object-cover object-center"
      />
    </div>
  );
};

interface SpriteProps {
  expression?: Expression;
  equipped?: Record<string, string | undefined>;
  className?: string;
}

function getEquipColor(id: string | undefined, fallbackPrimary: string, fallbackSecondary: string) {
  const item = EQUIPMENT_CATALOG.find((e) => e.id === id);
  return {
    primary: item?.colorPrimary ?? fallbackPrimary,
    secondary: item?.colorSecondary ?? fallbackSecondary,
  };
}

export const JeoSprite: React.FC<SpriteProps> = ({
  expression = 'happy',
  equipped = {},
  className = 'w-24 h-24',
}) => {
  const headgearId = equipped.headgear ?? 'starter_bandana';
  const outfitId = equipped.outfit ?? 'starter_tee';
  const footwearId = equipped.footwear ?? 'starter_slides';
  const hasBackpack = Boolean(equipped.backpack);
  const hasGloves = Boolean(equipped.gloves);
  const hasTool = equipped.tool;
  const hasAccessory = equipped.accessory;
  const hasRelic = equipped.relic;

  const headCol = getEquipColor(headgearId, '#ef4444', '#fecaca');
  const outfitCol = getEquipColor(outfitId, '#ffffff', '#ef4444');
  const footCol = getEquipColor(footwearId, '#1e293b', '#f8fafc');
  const gloveCol = getEquipColor(equipped.gloves, '#f97316', '#fed7aa');
  const packCol = getEquipColor(equipped.backpack, '#15803d', '#d97706');
  const relicCol = getEquipColor(equipped.relic, '#0f172a', '#14b8a6');

  const renderMouth = () => {
    if (expression === 'happy' || expression === 'cheering') {
      return (
        <path
          d="M52 67 Q60 74 68 67 Z"
          fill="#fb7185"
          stroke="#1e293b"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      );
    }
    if (expression === 'shy') {
      return <path d="M56 68 Q60 70.5 64 68" stroke="#1e293b" strokeWidth="2.2" fill="none" strokeLinecap="round" />;
    }
    if (expression === 'surprised') {
      return <ellipse cx="60" cy="68.5" rx="3.5" ry="4.2" fill="#f43f5e" stroke="#1e293b" strokeWidth="1.8" />;
    }
    if (expression === 'worried') {
      return <path d="M54 70.5 Q60 66.5 66 70.5" stroke="#1e293b" strokeWidth="2.2" fill="none" strokeLinecap="round" />;
    }
    if (expression === 'teasing') {
      return <path d="M54 67 Q61 71.5 66 65.5" stroke="#1e293b" strokeWidth="2.3" fill="none" strokeLinecap="round" />;
    }
    return <path d="M54 68 L66 68" stroke="#1e293b" strokeWidth="2.4" strokeLinecap="round" />;
  };

  return (
    <svg viewBox="0 0 124 132" className={className} aria-label="Jeo character sprite">
      <defs>
        <radialGradient id="jeoSkin" cx="45%" cy="38%" r="60%">
          <stop offset="0%" stopColor="#ffedd5" />
          <stop offset="100%" stopColor="#fed7aa" />
        </radialGradient>
      </defs>

      {/* Soft ground shadow */}
      <ellipse cx="62" cy="124" rx="26" ry="5" fill="#0f172a" opacity="0.22" />

      {/* Twilight Cape / Relic behind */}
      {hasRelic === 'shadow_cloak' && (
        <path
          d="M34 74 L19 116 L105 116 L88 74 Z"
          fill={relicCol.primary}
          stroke="#0f172a"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      )}

      {/* Canopy Rucksack */}
      {hasBackpack && (
        <g>
          <rect x="78" y="74" width="20" height="26" rx="7" fill={packCol.primary} stroke="#1e293b" strokeWidth="2.5" />
          <rect x="81" y="79" width="14" height="7" rx="2.5" fill={packCol.secondary} stroke="#1e293b" strokeWidth="1.3" />
          <circle cx="88" cy="84" r="1.5" fill="#1e293b" />
        </g>
      )}

      {/* Legs & Beige Cargo Pants */}
      <rect x="44" y="98" width="14" height="17" rx="5" fill="#e7d7c1" stroke="#1e293b" strokeWidth="2.4" />
      <rect x="65" y="98" width="14" height="17" rx="5" fill="#e7d7c1" stroke="#1e293b" strokeWidth="2.4" />
      <line x1="45" y1="109" x2="57" y2="109" stroke="#bfa686" strokeWidth="1.6" />
      <line x1="66" y1="109" x2="78" y2="109" stroke="#bfa686" strokeWidth="1.6" />

      {/* Footwear */}
      <rect x="42" y="112" width="18" height="10" rx="4.5" fill={footCol.primary} stroke="#0f172a" strokeWidth="2.2" />
      <rect x="63" y="112" width="18" height="10" rx="4.5" fill={footCol.primary} stroke="#0f172a" strokeWidth="2.2" />
      <line x1="45" y1="116" x2="57" y2="116" stroke={footCol.secondary} strokeWidth="2.6" />
      <line x1="66" y1="116" x2="78" y2="116" stroke={footCol.secondary} strokeWidth="2.6" />

      {/* Torso / Outfit */}
      <rect
        x="39"
        y="74"
        width="45"
        height="27"
        rx="10"
        fill={outfitCol.primary}
        stroke="#1e293b"
        strokeWidth="2.6"
      />
      {/* Shirt collar & clip-on mic like sent photo */}
      <path d="M53 74 Q61.5 81 70 74" fill="none" stroke="#94a3b8" strokeWidth="1.8" />
      <circle cx="67" cy="79" r="2.2" fill="#0f172a" />

      {/* Nametag JEO */}
      <rect x="62" y="84" width="17" height="8.5" rx="2" fill={outfitCol.secondary} stroke="#1e293b" strokeWidth="1.3" />
      <text x="70.5" y="90.5" textAnchor="middle" fontSize="5.8" fontWeight="800" fill="#ffffff">
        JEO
      </text>

      {/* Rope/Lantern Accessory Belt */}
      {hasAccessory && (
        <g>
          <rect x="39" y="93" width="45" height="5.5" rx="2.5" fill="#d97706" stroke="#1e293b" strokeWidth="1.6" />
          <circle cx="45" cy="98" r="5" fill="#fef08a" stroke="#b45309" strokeWidth="1.8" />
        </g>
      )}

      {/* Reunion Heart Pin */}
      {hasRelic === 'jeolee_crown_pin' && (
        <circle cx="48" cy="84" r="4.5" fill="#f43f5e" stroke="#fde047" strokeWidth="1.8" />
      )}

      {/* Arms + Beaded Bracelet + Gloves */}
      <rect x="29" y="77" width="11" height="17" rx="5" fill="url(#jeoSkin)" stroke="#1e293b" strokeWidth="2.2" />
      <rect x="83" y="77" width="11" height="17" rx="5" fill="url(#jeoSkin)" stroke="#1e293b" strokeWidth="2.2" />
      {/* Black beaded bracelet */}
      <circle cx="32" cy="89" r="1.4" fill="#0f172a" />
      <circle cx="35" cy="89.5" r="1.4" fill="#0f172a" />
      <circle cx="38" cy="89" r="1.4" fill="#0f172a" />
      {hasGloves && (
        <>
          <rect x="29" y="87" width="11" height="8" rx="3" fill={gloveCol.primary} stroke="#1e293b" strokeWidth="1.8" />
          <rect x="83" y="87" width="11" height="8" rx="3" fill={gloveCol.primary} stroke="#1e293b" strokeWidth="1.8" />
        </>
      )}

      {/* Shield / Compass Tool */}
      {hasTool === 'summit_shield' && (
        <g>
          <circle cx="24" cy="90" r="11" fill="#b45309" stroke="#1e293b" strokeWidth="2.4" />
          <circle cx="24" cy="90" r="7" fill="#d97706" />
          <polygon points="24,84 28,90 24,96 20,90" fill="#fde047" />
        </g>
      )}
      {hasTool === 'crystal_compass_tool' && (
        <g>
          <circle cx="98" cy="89" r="9" fill="#fbbf24" stroke="#1e293b" strokeWidth="2.2" />
          <circle cx="98" cy="89" r="5" fill="#38bdf8" />
          <polygon points="98,85 100,89 98,93 96,89" fill="#ffffff" />
        </g>
      )}

      {/* Ears + Hoop Earrings */}
      <circle cx="30" cy="54" r="6.2" fill="url(#jeoSkin)" stroke="#1e293b" strokeWidth="2.4" />
      <circle cx="93" cy="54" r="6.2" fill="url(#jeoSkin)" stroke="#1e293b" strokeWidth="2.4" />
      <circle cx="29" cy="60.5" r="2.8" fill="none" stroke="#94a3b8" strokeWidth="1.9" />
      <circle cx="94" cy="60.5" r="2.8" fill="none" stroke="#94a3b8" strokeWidth="1.9" />

      {/* Head */}
      <ellipse cx="61.5" cy="49" rx="29.5" ry="26.5" fill="url(#jeoSkin)" stroke="#1e293b" strokeWidth="2.6" />

      {/* Dark wavy hair peeking below bandana */}
      <path d="M31 49 Q34 37 43 36 L80 36 Q89 37 92 49 Q88 43 83 45 Q77 38 61.5 39 Q46 38 40 45 Q35 43 31 49 Z" fill="#1c1410" />

      {/* Headgear: Bandana or Straw Hat */}
      {headgearId === 'palawan_hat' ? (
        <g>
          <ellipse cx="61.5" cy="30" rx="38" ry="9.5" fill={headCol.primary} stroke="#1e293b" strokeWidth="2.4" />
          <path d="M38 29 Q41 10 61.5 10 Q82 10 85 29 Z" fill={headCol.primary} stroke="#1e293b" strokeWidth="2.4" />
          <path d="M39 26 Q61.5 30 84 26" stroke={headCol.secondary} strokeWidth="4.2" fill="none" />
        </g>
      ) : (
        <g>
          <path
            d="M31 40 C31 15, 92 15, 92 40 C81 35, 42 35, 31 40 Z"
            fill={headCol.primary}
            stroke="#1e293b"
            strokeWidth="2.6"
          />
          {/* Paisley accents */}
          <ellipse cx="46" cy="28" rx="4.2" ry="2.2" transform="rotate(-20 46 28)" fill="none" stroke={headCol.secondary} strokeWidth="1.6" />
          <ellipse cx="65" cy="24" rx="4.2" ry="2.2" transform="rotate(15 65 24)" fill="none" stroke={headCol.secondary} strokeWidth="1.6" />
          <ellipse cx="79" cy="31" rx="3.8" ry="2" transform="rotate(-15 79 31)" fill="none" stroke={headCol.secondary} strokeWidth="1.6" />
          {/* Bandana knot tails */}
          <path d="M30 41 L21 48 L28 53 Z" fill={headCol.primary} stroke="#1e293b" strokeWidth="2.1" />
        </g>
      )}

      {/* Expressive Eyebrows */}
      <path
        d={expression === 'determined' ? 'M41 44 L52 47.5' : 'M41 45 Q46.5 41.5 52 45'}
        stroke="#1e293b"
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d={expression === 'determined' ? 'M82 44 L71 47.5' : 'M71 45 Q76.5 41.5 82 45'}
        stroke="#1e293b"
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="none"
      />

      {/* Big Glossy Chibi Eyes */}
      <ellipse cx="47.5" cy="54" rx="6.5" ry="7.4" fill="#181210" />
      <ellipse cx="75.5" cy="54" rx="6.5" ry="7.4" fill="#181210" />
      <circle cx="45.2" cy="51.2" r="2.5" fill="#ffffff" />
      <circle cx="73.2" cy="51.2" r="2.5" fill="#ffffff" />
      <circle cx="49.5" cy="57" r="1.1" fill="#ffffff" opacity="0.85" />
      <circle cx="77.5" cy="57" r="1.1" fill="#ffffff" opacity="0.85" />

      {/* Shy / Warm Blush */}
      <ellipse cx="39" cy="61.5" rx="5" ry="2.5" fill="#fb7185" opacity={expression === 'shy' ? 0.72 : 0.38} />
      <ellipse cx="84" cy="61.5" rx="5" ry="2.5" fill="#fb7185" opacity={expression === 'shy' ? 0.72 : 0.38} />

      {renderMouth()}

      {/* Emotion Effect Badges */}
      {expression === 'cheering' && (
        <polygon points="103,24 106,30 112,31 107,35 108,41 103,38 98,41 99,35 94,31 100,30" fill="#fde047" stroke="#b45309" strokeWidth="1.2" />
      )}
      {expression === 'worried' && (
        <path d="M96 36 Q100 42 96 47 Q92 42 96 36 Z" fill="#38bdf8" stroke="#0369a1" strokeWidth="1.2" />
      )}
    </svg>
  );
};

export const GehleeSprite: React.FC<SpriteProps> = ({
  expression = 'happy',
  className = 'w-24 h-24',
}) => {
  const renderMouth = () => {
    if (expression === 'happy' || expression === 'cheering') {
      return (
        <path
          d="M52 67 Q60 74 68 67 Z"
          fill="#fb7185"
          stroke="#1e293b"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      );
    }
    if (expression === 'teasing') {
      return <path d="M54 67 Q61 71.5 67 65.5" stroke="#1e293b" strokeWidth="2.3" fill="none" strokeLinecap="round" />;
    }
    if (expression === 'surprised') {
      return <ellipse cx="60" cy="68.5" rx="3.3" ry="4.1" fill="#fb7185" stroke="#1e293b" strokeWidth="1.8" />;
    }
    if (expression === 'worried') {
      return <path d="M55 70 Q60 66 65 70" stroke="#1e293b" strokeWidth="2.2" fill="none" strokeLinecap="round" />;
    }
    return <path d="M55 68 Q60 70.5 65 68" stroke="#1e293b" strokeWidth="2.2" fill="none" strokeLinecap="round" />;
  };

  return (
    <svg viewBox="0 0 120 132" className={className} aria-label="Gehlee character sprite">
      <defs>
        <radialGradient id="gehSkin" cx="45%" cy="38%" r="60%">
          <stop offset="0%" stopColor="#ffedd5" />
          <stop offset="100%" stopColor="#fed7aa" />
        </radialGradient>
      </defs>

      <ellipse cx="60" cy="124" rx="25" ry="5" fill="#0f172a" opacity="0.22" />

      {/* Long Wavy Dark Brown Hair Back */}
      <path
        d="M23 46 C15 72, 19 96, 31 100 L89 100 C101 96, 105 72, 97 46 C94 17, 26 17, 23 46 Z"
        fill="#3b2113"
        stroke="#1e293b"
        strokeWidth="2.6"
      />
      {/* Hair waves */}
      <path d="M27 65 Q33 78 29 90 M93 65 Q87 78 91 90" stroke="#5c3621" strokeWidth="2.5" fill="none" strokeLinecap="round" />

      {/* Skirt & Shoes */}
      <path d="M39 93 L34 111 L86 111 L81 93 Z" fill="#1e293b" stroke="#0f172a" strokeWidth="2.4" />
      <rect x="46" y="109" width="8" height="10" fill="url(#gehSkin)" stroke="#1e293b" strokeWidth="2" />
      <rect x="66" y="109" width="8" height="10" fill="url(#gehSkin)" stroke="#1e293b" strokeWidth="2" />
      <rect x="43" y="116" width="13" height="7" rx="3.2" fill="#0f172a" />
      <rect x="64" y="116" width="13" height="7" rx="3.2" fill="#0f172a" />

      {/* Warm Orange Wrap / Shawl with Drape Folds */}
      <path
        d="M35 73 Q60 69 85 73 L89 96 Q60 102 31 96 Z"
        fill="#f97316"
        stroke="#1e293b"
        strokeWidth="2.5"
      />
      <path d="M38 82 Q60 89 83 78" stroke="#c2410c" strokeWidth="2.2" fill="none" />
      <path d="M44 90 Q62 94 82 86" stroke="#fdba74" strokeWidth="1.6" fill="none" opacity="0.65" />

      {/* Head */}
      <ellipse cx="60" cy="49" rx="27.5" ry="25.5" fill="url(#gehSkin)" stroke="#1e293b" strokeWidth="2.6" />

      {/* Wavy Hair Front Curtains & Gloss Highlight */}
      <path
        d="M30 48 C29 21, 58 19, 60 29 C62 19, 91 21, 90 48 C84 34, 72 29, 60 32 C48 29, 36 34, 30 48 Z"
        fill="#3b2113"
        stroke="#1e293b"
        strokeWidth="2.3"
      />
      <path d="M40 27 Q48 24 53 28 M67 28 Q72 24 80 27" stroke="#7c4d32" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* Eyebrows */}
      <path d="M42 44 Q47 40.5 52 44" stroke="#1e293b" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M68 44 Q73 40.5 78 44" stroke="#1e293b" strokeWidth="2.2" fill="none" strokeLinecap="round" />

      {/* Big Expressive Eyes with Lashes */}
      {expression === 'teasing' ? (
        <>
          <ellipse cx="47" cy="54" rx="6.2" ry="7" fill="#181210" />
          <circle cx="45" cy="51.2" r="2.3" fill="#ffffff" />
          <path d="M68 54 Q73.5 48.5 79 54" stroke="#181210" strokeWidth="2.9" fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <ellipse cx="47" cy="54" rx="6.2" ry="7" fill="#181210" />
          <ellipse cx="73" cy="54" rx="6.2" ry="7" fill="#181210" />
          <circle cx="45" cy="51.2" r="2.3" fill="#ffffff" />
          <circle cx="71" cy="51.2" r="2.3" fill="#ffffff" />
          <circle cx="48.5" cy="57" r="1.1" fill="#ffffff" opacity="0.85" />
          <circle cx="74.5" cy="57" r="1.1" fill="#ffffff" opacity="0.85" />
        </>
      )}

      {/* Soft Blush */}
      <ellipse cx="38.5" cy="61" rx="4.8" ry="2.4" fill="#fb7185" opacity="0.48" />
      <ellipse cx="81.5" cy="61" rx="4.8" ry="2.4" fill="#fb7185" opacity="0.48" />

      {renderMouth()}

      {expression === 'cheering' && (
        <polygon points="17,24 20,30 26,31 21,35 22,41 17,38 12,41 13,35 8,31 14,30" fill="#fde047" stroke="#b45309" strokeWidth="1.2" />
      )}
    </svg>
  );
};

export const BossEmblem: React.FC<{ mechanic: BossMechanic; className?: string }> = ({
  mechanic,
  className = 'w-12 h-12',
}) => {
  switch (mechanic) {
    case 'bridge_build':
      return (
        <svg viewBox="0 0 48 48" className={className}>
          <circle cx="24" cy="24" r="22" fill="#0f766e" stroke="#fde047" strokeWidth="2.5" />
          <path d="M6 34 Q15 28 24 34 T42 34" stroke="#38bdf8" strokeWidth="3.5" fill="none" />
          <path d="M8 24 L20 26 M28 26 L40 24" stroke="#b45309" strokeWidth="5" strokeLinecap="round" />
          <path d="M18 22 L22 28 M27 22 L30 28" stroke="#fde68a" strokeWidth="2" />
        </svg>
      );
    case 'vine_guardian':
      return (
        <svg viewBox="0 0 48 48" className={className}>
          <circle cx="24" cy="24" r="22" fill="#14532d" stroke="#84cc16" strokeWidth="2.5" />
          <ellipse cx="24" cy="25" rx="12" ry="13" fill="#3f6212" stroke="#bef264" strokeWidth="2" />
          <circle cx="19" cy="22" r="2.5" fill="#fde047" />
          <circle cx="29" cy="22" r="2.5" fill="#fde047" />
          <path d="M17 30 Q24 27 31 30" stroke="#bef264" strokeWidth="2" fill="none" />
        </svg>
      );
    case 'rising_tide':
      return (
        <svg viewBox="0 0 48 48" className={className}>
          <circle cx="24" cy="24" r="22" fill="#0369a1" stroke="#7dd3fc" strokeWidth="2.5" />
          <path d="M8 28 Q16 14 28 20 Q34 23 32 30 Q22 36 10 32 Z" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="2" />
        </svg>
      );
    case 'castle_locks':
      return (
        <svg viewBox="0 0 48 48" className={className}>
          <circle cx="24" cy="24" r="22" fill="#7c2d12" stroke="#fbbf24" strokeWidth="2.5" />
          <rect x="13" y="18" width="22" height="19" rx="3" fill="#451a03" stroke="#fde68a" strokeWidth="2" />
          <path d="M17 18 V14 A7 7 0 0 1 31 14 V18" fill="none" stroke="#fde68a" strokeWidth="3" />
          <circle cx="24" cy="27" r="3" fill="#fbbf24" />
        </svg>
      );
    case 'buried_key':
      return (
        <svg viewBox="0 0 48 48" className={className}>
          <circle cx="24" cy="24" r="22" fill="#78350f" stroke="#fbbf24" strokeWidth="2.5" />
          <circle cx="19" cy="21" r="6" fill="#fbbf24" stroke="#451a03" strokeWidth="2" />
          <path d="M24 25 L35 35 L32 38 L27 33" stroke="#fbbf24" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'shadow_spread':
      return (
        <svg viewBox="0 0 48 48" className={className}>
          <circle cx="24" cy="24" r="22" fill="#0f172a" stroke="#fb923c" strokeWidth="2.5" />
          <path d="M13 33 Q12 13 24 12 Q36 13 35 33 Q29 29 24 34 Q19 29 13 33 Z" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.5" />
          <circle cx="19" cy="22" r="2.8" fill="#fbbf24" />
          <circle cx="29" cy="22" r="2.8" fill="#fbbf24" />
        </svg>
      );
    case 'frozen_gate':
      return (
        <svg viewBox="0 0 48 48" className={className}>
          <circle cx="24" cy="24" r="22" fill="#1e3a8a" stroke="#bae6fd" strokeWidth="2.5" />
          <polygon points="24,8 30,22 40,24 30,28 24,40 18,28 8,24 18,22" fill="#7dd3fc" stroke="#ffffff" strokeWidth="2" />
        </svg>
      );
    case 'sky_wind':
      return (
        <svg viewBox="0 0 48 48" className={className}>
          <circle cx="24" cy="24" r="22" fill="#0284c7" stroke="#fde047" strokeWidth="2.5" />
          <path d="M10 20 H30 A4 4 0 1 0 26 16 M12 28 H34 A4 4 0 1 1 30 32" stroke="#ffffff" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'multi_barrier':
      return (
        <svg viewBox="0 0 48 48" className={className}>
          <circle cx="24" cy="24" r="22" fill="#9a3412" stroke="#fde047" strokeWidth="2.5" />
          <polygon points="24,9 37,16 37,32 24,39 11,32 11,16" fill="#f59e0b" stroke="#ffffff" strokeWidth="2" />
          <polygon points="24,15 31,20 31,28 24,33 17,28 17,20" fill="#fef08a" />
        </svg>
      );
    case 'final_rescue':
      return (
        <svg viewBox="0 0 48 48" className={className}>
          <circle cx="24" cy="24" r="22" fill="#be123c" stroke="#fde047" strokeWidth="2.8" />
          <path d="M12 31 L15 16 L24 23 L33 16 L36 31 Z" fill="#fde047" stroke="#78350f" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="24" cy="26" r="3" fill="#f43f5e" />
        </svg>
      );
  }
};
