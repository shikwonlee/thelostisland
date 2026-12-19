import React, { useState } from 'react';
import { BookOpen, Compass, HelpCircle, Music, Play, Settings, Star, User } from 'lucide-react';
import { soundEngine } from '../audio/soundEngine';
import { SaveData } from '../types/game';
import { BiomeScene } from './BiomeScene';
import { CouplePhotoFrame, JeoSprite } from './CharacterSprites';
import { TileIcon } from './TileIcon';

interface TitleScreenProps {
  save: SaveData;
  onStartNewGame: () => void;
  onContinueGame: () => void;
  onOpenMemories: () => void;
  onOpenSettings: () => void;
  onOpenGuide: () => void;
  onChangePlayerName: (name: string) => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  save,
  onStartNewGame,
  onContinueGame,
  onOpenMemories,
  onOpenSettings,
  onOpenGuide,
  onChangePlayerName,
}) => {
  const [duetPlaying, setDuetPlaying] = useState(false);
  const hasProgress = save.started || save.highestUnlockedLevel > 1;
  const totalStars = Object.values(save.levelProgress).reduce(
    (sum, p) => sum + (p?.stars ?? 0),
    0
  );

  return (
    <div className="relative flex flex-col justify-between w-full h-full overflow-hidden bg-gradient-to-b from-sky-400 via-teal-500 to-amber-300 text-white">
      {/* Illustrated Palawan Cove Background */}
      <BiomeScene chapterId={1} variant="title" />

      {/* Top Row (Carved Wood Arcade Buttons) */}
      <div className="relative z-10 px-3 pt-2.5 flex items-center justify-between gap-2">
        <button
          onClick={() => {
            soundEngine.playClick();
            onOpenSettings();
          }}
          aria-label="Open Settings"
          className="min-w-[40px] min-h-[40px] rounded-xl bg-gradient-to-b from-[#7a441e] to-[#4a260e] hover:brightness-110 border-2 border-[#f6c453] border-b-4 border-b-[#2c1506] flex items-center justify-center shadow-lg transition active:translate-y-0.5"
        >
          <Settings className="w-5 h-5 text-amber-100" />
        </button>

        <div className="flex items-center gap-1.5">
          {hasProgress && (
            <div className="px-2 py-1.5 rounded-xl bg-[#4a260e] border-2 border-[#f6c453] text-xs font-bold text-amber-200 flex items-center gap-1 tabular-nums shadow">
              <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
              {totalStars}
            </div>
          )}
          <button
            onClick={() => {
              soundEngine.unlock();
              soundEngine.playClick();
              if (duetPlaying) {
                soundEngine.setTrack('menu');
                setDuetPlaying(false);
              } else {
                soundEngine.setTrack('duet');
                setDuetPlaying(true);
              }
            }}
            aria-label="Play JeoLee Song"
            title="Play JeoLee Duet Song"
            className={`px-2.5 min-h-[40px] rounded-xl border-2 border-b-4 text-xs font-bold flex items-center gap-1 shadow-lg transition active:translate-y-0.5 ${
              duetPlaying
                ? 'bg-gradient-to-b from-rose-500 to-rose-700 border-amber-200 border-b-rose-950 text-white'
                : 'bg-gradient-to-b from-[#7a441e] to-[#4a260e] border-[#f6c453] border-b-[#2c1506] text-amber-100'
            }`}
          >
            <Music className="w-3.5 h-3.5 text-amber-300" />
            {duetPlaying ? 'Duet ♪' : 'Song'}
          </button>
          <button
            onClick={() => {
              soundEngine.playClick();
              onOpenGuide();
            }}
            aria-label="Adventure Guide"
            className="px-2.5 min-h-[40px] rounded-xl bg-gradient-to-b from-[#7a441e] to-[#4a260e] hover:brightness-110 border-2 border-[#f6c453] border-b-4 border-b-[#2c1506] text-xs font-bold flex items-center gap-1 shadow-lg transition active:translate-y-0.5"
          >
            <HelpCircle className="w-4 h-4 text-sky-300" />
            Guide
          </button>
          <button
            onClick={() => {
              soundEngine.playClick();
              onOpenMemories();
            }}
            className="px-2.5 min-h-[40px] rounded-xl bg-gradient-to-b from-[#7a441e] to-[#4a260e] hover:brightness-110 border-2 border-[#f6c453] border-b-4 border-b-[#2c1506] text-xs font-bold flex items-center gap-1 shadow-lg transition active:translate-y-0.5"
          >
            <BookOpen className="w-4 h-4 text-amber-300" />
            Album
          </button>
        </div>
      </div>

      {/* Centerpiece: Carved Game Emblem + Ornate JeoLee Frame */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 text-center">
        {/* Custom Illustrated Title Crest */}
        <div className="relative mb-2 w-full max-w-[310px]">
          <svg viewBox="0 0 320 112" className="w-full h-auto drop-shadow-[0_6px_12px_rgba(15,23,42,0.45)]">
            <defs>
              <linearGradient id="titleGold" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fef9c3" />
                <stop offset="45%" stopColor="#fbbf24" />
                <stop offset="100%" stopColor="#d97706" />
              </linearGradient>
              <linearGradient id="ribbonTeal" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#0f766e" />
                <stop offset="50%" stopColor="#0d9488" />
                <stop offset="100%" stopColor="#0f766e" />
              </linearGradient>
            </defs>
            {/* Palm leaf & hibiscus flourishes */}
            <path d="M22 48 Q6 32 24 22 Q36 32 28 48 Z" fill="#16a34a" stroke="#14532d" strokeWidth="2" />
            <path d="M298 48 Q314 32 296 22 Q284 32 292 48 Z" fill="#16a34a" stroke="#14532d" strokeWidth="2" />
            <circle cx="30" cy="48" r="6" fill="#fb7185" stroke="#881337" strokeWidth="1.5" />
            <circle cx="290" cy="48" r="6" fill="#fb7185" stroke="#881337" strokeWidth="1.5" />

            {/* Main JEOLEE Wordmark */}
            <text
              x="160"
              y="62"
              textAnchor="middle"
              fontFamily="Fredoka, sans-serif"
              fontSize="54"
              fontWeight="700"
              fill="url(#titleGold)"
              stroke="#78350f"
              strokeWidth="7"
              paintOrder="stroke"
              letterSpacing="2"
            >
              JEOLEE
            </text>

            {/* Curved Adventure Ribbon */}
            <path
              d="M34 74 Q160 66 286 74 L276 102 Q160 94 44 102 Z"
              fill="url(#ribbonTeal)"
              stroke="#fef3c7"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <text
              x="160"
              y="91"
              textAnchor="middle"
              fontFamily="Fredoka, sans-serif"
              fontSize="16"
              fontWeight="700"
              fill="#fef9c3"
              letterSpacing="2.2"
            >
              THE LOST ADVENTURE
            </text>
          </svg>
        </div>

        {/* Ornate Storybook Frame featuring User's Sent JeoLee Artwork */}
        <div className="relative animate-float-slow my-1">
          {/* Decorative orbiting adventure gems */}
          <div className="absolute -top-3 -left-3 w-8 h-8 z-20 rotate-[-12deg]">
            <TileIcon kind="red_crystal" />
          </div>
          <div className="absolute -top-3 -right-3 w-8 h-8 z-20 rotate-[12deg]">
            <TileIcon kind="gold_star" />
          </div>
          <div className="absolute -bottom-2 -left-3 w-8 h-8 z-20 rotate-[-8deg]">
            <TileIcon kind="blue_gem" />
          </div>

          <div className="w-64 h-48 rounded-[26px] p-1.5 bg-gradient-to-b from-[#9c5a25] via-[#6e3a15] to-[#3f1e09] border-2 border-[#f6c453] shadow-[0_14px_34px_rgba(0,0,0,0.5)]">
            <div className="w-full h-full rounded-[19px] overflow-hidden border-2 border-amber-100 bg-amber-100 relative">
              <CouplePhotoFrame variant="couch" className="w-full h-full" alt="Jeo and Gehlee Chibi Illustration" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-9 bg-gradient-to-t from-amber-950/75 to-transparent" />
              <div className="absolute bottom-1.5 left-2.5 text-[10px] font-bold text-amber-100 drop-shadow flex items-center gap-1">
                <Compass className="w-3 h-3 text-amber-300" />
                Palawan Island Edition
              </div>
            </div>
          </div>

          {/* Live Customizable Jeo Mascot Badge */}
          <div className="absolute -bottom-3 -right-4 w-16 h-16 z-20 drop-shadow-xl">
            <JeoSprite expression="cheering" equipped={save.equipped} className="w-full h-full" />
          </div>
        </div>

        <div className="mt-2.5 px-4 py-1.5 rounded-2xl bg-[#fff8e7] border-2 border-[#c27c38] border-b-4 border-b-[#874c19] text-[#4a260e] text-xs font-extrabold shadow-md">
          10 Realms · 100 Levels · Slide &amp; 2×2 Box Combos
        </div>
      </div>

      {/* Bottom 3D Glossy Arcade CTA Buttons */}
      <div className="relative z-10 px-5 pb-4 safe-bottom flex flex-col gap-2">
        <div className="px-3 py-1.5 rounded-2xl bg-[#4a260e]/90 border-2 border-[#f6c453] flex items-center gap-2 shadow-lg">
          <User className="w-4 h-4 text-amber-300 shrink-0" />
          <label htmlFor="title-player-name" className="text-[11px] font-bold text-amber-100 whitespace-nowrap">
            Explorer Name:
          </label>
          <input
            id="title-player-name"
            type="text"
            maxLength={16}
            value={save.settings.playerName}
            onChange={(e) => onChangePlayerName(e.target.value)}
            onBlur={() => {
              if (!save.settings.playerName.trim()) {
                onChangePlayerName('Explorer');
              }
            }}
            placeholder="Explorer"
            className="flex-1 min-w-0 px-2.5 py-1 rounded-xl bg-amber-50/95 text-amber-950 text-xs font-bold border border-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-300"
          />
        </div>

        {hasProgress && (
          <button
            onClick={() => {
              soundEngine.unlock();
              soundEngine.playClick();
              onContinueGame();
            }}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-b from-emerald-400 to-teal-700 hover:from-emerald-300 hover:to-teal-600 text-white font-display text-lg font-bold shadow-xl border-2 border-emerald-200 border-b-4 border-b-teal-950 flex items-center justify-center gap-2 active:translate-y-0.5 transition"
          >
            <Play className="w-5 h-5 fill-current" />
            Continue Adventure · Lv {save.highestUnlockedLevel}
          </button>
        )}

        <button
          onClick={() => {
            soundEngine.unlock();
            soundEngine.playClick();
            onStartNewGame();
          }}
          className="w-full py-3.5 rounded-2xl bg-gradient-to-b from-amber-300 via-amber-400 to-orange-500 hover:from-amber-200 hover:to-orange-400 text-amber-950 font-display text-lg font-bold shadow-xl border-2 border-amber-100 border-b-4 border-b-orange-800 flex items-center justify-center gap-2 active:translate-y-0.5 transition"
        >
          <Play className="w-5 h-5 fill-current" />
          {hasProgress ? 'New Adventure' : 'Start Adventure'}
        </button>

        <div className="text-center text-[11px] font-bold text-amber-950 drop-shadow-sm">
          Tap or swipe gems to match 3 · Portrait Adventure
        </div>
      </div>
    </div>
  );
};
