import React from 'react';

interface BiomeSceneProps {
  chapterId: number;
  variant?: 'map' | 'board' | 'title';
}

export const BiomeScene: React.FC<BiomeSceneProps> = ({ chapterId, variant = 'map' }) => {
  // Rich, layered 2D cartoon SVG scenery unique to each realm
  const renderElements = () => {
    switch (chapterId) {
      case 1:
        // Palawan Island: Sun, limestone karsts, swaying palms, turquoise waves, sailboat
        return (
          <>
            <defs>
              <radialGradient id="palSun" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fef08a" stopOpacity="0.95" />
                <stop offset="55%" stopColor="#fde047" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#fde047" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="315" cy="85" r="85" fill="url(#palSun)" />
            <circle cx="315" cy="85" r="30" fill="#fef08a" stroke="#f59e0b" strokeWidth="2.5" />
            {/* Clouds */}
            <g fill="#ffffff" opacity="0.75">
              <ellipse cx="75" cy="68" rx="34" ry="12" />
              <ellipse cx="92" cy="60" rx="22" ry="11" />
              <ellipse cx="220" cy="112" rx="28" ry="10" />
            </g>
            {/* Distant Palawan Limestone Karst Cliffs */}
            <path d="M-10,275 L25,185 L58,195 L88,165 L128,205 L155,275 Z" fill="#0f766e" opacity="0.55" />
            <path d="M250,275 L282,190 L320,175 L355,205 L410,275 Z" fill="#115e59" opacity="0.6" />
            {/* Ocean horizon & shimmering ripples */}
            <rect x="0" y="265" width="400" height="460" fill="#0d9488" opacity="0.35" />
            <path d="M0,280 Q100,268 200,280 T400,280 L400,320 L0,320 Z" fill="#2dd4bf" opacity="0.3" />
            <path d="M40,315 H115 M235,340 H315 M95,410 H165" stroke="#ccfbf1" strokeWidth="2.5" strokeLinecap="round" opacity="0.45" />
            {/* Little Sailboat */}
            <g transform="translate(275,248)">
              <path d="M0,18 L34,18 L28,26 L6,26 Z" fill="#92400e" stroke="#451a03" strokeWidth="1.5" />
              <path d="M16,17 L16,0 L30,14 Z" fill="#fef3c7" stroke="#b45309" strokeWidth="1.3" />
            </g>
            {/* Golden Sandy Cove & Coconut Palms */}
            {variant !== 'board' && (
              <>
                <path d="M0,610 Q140,565 260,605 T400,595 L400,720 L0,720 Z" fill="#fde68a" opacity="0.55" />
                <g transform="translate(-8, 430)">
                  <path d="M22,220 Q42,130 58,45" stroke="#78350f" strokeWidth="12" fill="none" strokeLinecap="round" />
                  <path d="M22,220 Q42,130 58,45" stroke="#b45309" strokeWidth="6" fill="none" strokeLinecap="round" />
                  <path d="M58,45 Q15,20 0,48 M58,45 Q95,12 115,42 M58,45 Q30,65 12,92 M58,45 Q90,62 104,90" stroke="#15803d" strokeWidth="9" fill="none" strokeLinecap="round" />
                  <circle cx="54" cy="52" r="5" fill="#78350f" />
                  <circle cx="62" cy="54" r="5" fill="#78350f" />
                </g>
              </>
            )}
          </>
        );
      case 2:
        // Enchanted Forest: Layered emerald canopy, banyan trunks, hanging vines, fireflies
        return (
          <>
            <path d="M0,0 L70,0 L45,700 L0,700 Z" fill="#064e3b" opacity="0.45" />
            <path d="M335,0 L400,0 L400,700 L355,700 Z" fill="#064e3b" opacity="0.45" />
            <ellipse cx="90" cy="40" rx="110" ry="60" fill="#15803d" opacity="0.55" />
            <ellipse cx="310" cy="50" rx="115" ry="65" fill="#166534" opacity="0.55" />
            <path d="M60,0 Q75,70 55,140 M340,0 Q320,85 345,165" stroke="#4ade80" strokeWidth="4" fill="none" opacity="0.45" />
            {/* Fireflies */}
            <g fill="#fef08a" opacity="0.8">
              <circle cx="65" cy="180" r="3.5" />
              <circle cx="325" cy="230" r="4" />
              <circle cx="115" cy="420" r="3" />
              <circle cx="290" cy="510" r="3.5" />
            </g>
          </>
        );
      case 3:
        // Crystal Valley: Giant glowing crystal spires & canyon ridges
        return (
          <>
            <polygon points="15,320 55,160 95,320" fill="#67e8f9" opacity="0.35" stroke="#cffafe" strokeWidth="2" />
            <polygon points="300,340 345,150 385,340" fill="#22d3ee" opacity="0.35" stroke="#cffafe" strokeWidth="2" />
            <polygon points="65,640 105,510 145,640" fill="#a5f3fc" opacity="0.28" />
            <path d="M0,450 Q180,410 400,455 L400,720 L0,720 Z" fill="#0e7490" opacity="0.35" />
          </>
        );
      case 4:
        // Waterfall Kingdom: Twin cascading falls & mist clouds
        return (
          <>
            <rect x="35" y="90" width="46" height="540" rx="18" fill="#bae6fd" opacity="0.32" />
            <rect x="318" y="110" width="48" height="520" rx="18" fill="#7dd3fc" opacity="0.3" />
            <path d="M20,620 Q90,590 160,620 T300,620 T400,610 L400,720 L0,720 Z" fill="#e0f2fe" opacity="0.35" />
            <path d="M60,210 Q200,130 340,210" stroke="#fde047" strokeWidth="6" fill="none" opacity="0.3" />
          </>
        );
      case 5:
        // Forgotten Mountains: Layered golden peaks & cloud ribbons
        return (
          <>
            <polygon points="-20,420 110,165 240,420" fill="#92400e" opacity="0.4" />
            <polygon points="150,430 290,145 420,430" fill="#78350f" opacity="0.45" />
            <ellipse cx="140" cy="240" rx="75" ry="16" fill="#fef3c7" opacity="0.3" />
            <ellipse cx="290" cy="310" rx="85" ry="18" fill="#fde68a" opacity="0.25" />
          </>
        );
      case 6:
        // Dark Forest: Pine silhouettes & warm lantern glows
        return (
          <>
            <polygon points="10,720 45,220 80,720" fill="#020617" opacity="0.55" />
            <polygon points="320,720 358,200 395,720" fill="#020617" opacity="0.55" />
            <circle cx="52" cy="340" r="24" fill="#fb923c" opacity="0.25" />
            <circle cx="52" cy="340" r="6" fill="#fef08a" opacity="0.8" />
            <circle cx="348" cy="270" r="26" fill="#fb923c" opacity="0.25" />
            <circle cx="348" cy="270" r="6" fill="#fef08a" opacity="0.8" />
          </>
        );
      case 7:
        // Ancient Castle: Battlements, arch towers & torchlight
        return (
          <>
            <rect x="0" y="95" width="44" height="625" fill="#451a03" opacity="0.45" />
            <rect x="356" y="95" width="44" height="625" fill="#451a03" opacity="0.45" />
            <path d="M0,95 H15 V75 H30 V95 H44" fill="#78350f" opacity="0.55" />
            <path d="M356,95 H370 V75 H385 V95 H400" fill="#78350f" opacity="0.55" />
            <circle cx="34" cy="180" r="18" fill="#fbbf24" opacity="0.3" />
            <circle cx="366" cy="180" r="18" fill="#fbbf24" opacity="0.3" />
          </>
        );
      case 8:
        // Frozen Kingdom: Aurora ribbons, icicles & snowflakes
        return (
          <>
            <path d="M0,120 Q120,60 220,130 T400,90" stroke="#67e8f9" strokeWidth="26" fill="none" opacity="0.22" strokeLinecap="round" />
            <polygon points="20,0 38,0 29,48" fill="#e0f2fe" opacity="0.5" />
            <polygon points="355,0 375,0 365,55" fill="#e0f2fe" opacity="0.5" />
            <g fill="#ffffff" opacity="0.7">
              <circle cx="70" cy="180" r="3" />
              <circle cx="195" cy="140" r="2.5" />
              <circle cx="310" cy="240" r="3.5" />
              <circle cx="95" cy="460" r="3" />
              <circle cx="330" cy="520" r="2.5" />
            </g>
          </>
        );
      case 9:
        // Sky Kingdom: Floating sunlit islands & golden sunbeams
        return (
          <>
            <ellipse cx="75" cy="210" rx="68" ry="22" fill="#ffffff" opacity="0.45" />
            <ellipse cx="320" cy="155" rx="75" ry="24" fill="#ffffff" opacity="0.45" />
            <ellipse cx="200" cy="560" rx="135" ry="34" fill="#fef9c3" opacity="0.3" />
            <polygon points="180,0 230,0 320,680 90,680" fill="#fef08a" opacity="0.12" />
          </>
        );
      default:
        // Chapter 10: Gehlee's Hidden Kingdom — Radiant Citadel Towers & Petals
        return (
          <>
            <circle cx="200" cy="130" r="110" fill="#fef08a" opacity="0.2" />
            <path d="M20,680 L45,250 L68,210 L90,250 L110,680 Z" fill="#881337" opacity="0.28" />
            <path d="M290,680 L310,250 L332,210 L355,250 L380,680 Z" fill="#881337" opacity="0.28" />
            <g fill="#ffe4e6" opacity="0.75">
              <ellipse cx="90" cy="170" rx="5" ry="2.5" transform="rotate(25 90 170)" />
              <ellipse cx="310" cy="215" rx="5" ry="2.5" transform="rotate(-30 310 215)" />
              <ellipse cx="145" cy="430" rx="4.5" ry="2.2" transform="rotate(40 145 430)" />
              <ellipse cx="265" cy="500" rx="5" ry="2.5" transform="rotate(-20 265 500)" />
            </g>
          </>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 400 720"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 w-full h-full"
      aria-hidden="true"
    >
      {renderElements()}
    </svg>
  );
};
