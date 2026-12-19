import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Coins,
  Crown,
  Gift,
  HelpCircle,
  Lightbulb,
  Lock,
  Play,
  Settings,
  Shirt,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import { soundEngine } from '../audio/soundEngine';
import { CHAPTERS, LEVELS } from '../data/chaptersAndLevels';
import { EQUIPMENT_CATALOG } from '../data/equipmentAndMeta';
import { MEMORIES } from '../data/storyAndMemories';
import { getTodayKey } from '../storage/saveSystem';
import { LevelDef, SaveData } from '../types/game';
import { BiomeScene } from './BiomeScene';
import { BossEmblem, JeoSprite } from './CharacterSprites';
import { TileIcon } from './TileIcon';

interface WorldMapProps {
  save: SaveData;
  onSelectChapter: (chapterId: number) => void;
  onPlayLevel: (level: LevelDef) => void;
  onOpenChest: (chapterId: number) => void;
  onOpenCloset: () => void;
  onOpenMissions: () => void;
  onOpenMemories: () => void;
  onOpenSettings: () => void;
  onOpenGuide: () => void;
  onReplayStory: (chapterId: number) => void;
}

const NODE_X_PERCENT = [50, 74, 80, 60, 28, 20, 34, 68, 76, 50];

function buildSmoothSagaPath(): string {
  // Coordinates in 0..100 x 0..1000 space (Level 10 at top y=65, Level 1 at bottom y=935)
  const pts = NODE_X_PERCENT.map((x, idx) => ({
    x,
    y: 935 - idx * 96,
  }));
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i];
    const p1 = pts[i + 1];
    const midY = (p0.y + p1.y) / 2;
    d += ` C ${p0.x} ${midY}, ${p1.x} ${midY}, ${p1.x} ${p1.y}`;
  }
  return d;
}

const SAGA_PATH_D = buildSmoothSagaPath();

export const WorldMap: React.FC<WorldMapProps> = ({
  save,
  onSelectChapter,
  onPlayLevel,
  onOpenChest,
  onOpenCloset,
  onOpenMissions,
  onOpenMemories,
  onOpenSettings,
  onOpenGuide,
  onReplayStory,
}) => {
  const activeChapter =
    CHAPTERS.find((c) => c.id === save.currentMapChapter) ?? CHAPTERS[0];
  const [selectedLevel, setSelectedLevel] = useState<LevelDef | null>(null);

  const chapterLevels = useMemo(
    () => LEVELS.filter((l) => l.chapterId === activeChapter.id),
    [activeChapter.id]
  );

  const chapterStats = useMemo(() => {
    let completed = 0;
    let stars = 0;
    for (const l of chapterLevels) {
      const p = save.levelProgress[l.id];
      if (p?.completed) completed += 1;
      stars += p?.stars ?? 0;
    }
    return { completed, stars };
  }, [chapterLevels, save.levelProgress]);

  const totalStars = useMemo(
    () =>
      Object.values(save.levelProgress).reduce(
        (sum, p) => sum + (p?.stars ?? 0),
        0
      ),
    [save.levelProgress]
  );

  const dailyBadgeDot = save.dailyReward.lastClaimDate !== getTodayKey();
  const chestUnlocked =
    Boolean(save.levelProgress[activeChapter.chestLevel]?.completed) &&
    !save.openedChests.includes(activeChapter.id);
  const chestOpened = save.openedChests.includes(activeChapter.id);

  const jeoNodeLevelId = useMemo(() => {
    const first = chapterLevels[0].id;
    const last = chapterLevels[chapterLevels.length - 1].id;
    if (save.highestUnlockedLevel >= first && save.highestUnlockedLevel <= last) {
      return save.highestUnlockedLevel;
    }
    if (save.highestUnlockedLevel > last) return last;
    return first;
  }, [chapterLevels, save.highestUnlockedLevel]);

  return (
    <div
      className="relative flex flex-col w-full h-full overflow-hidden text-white"
      style={{
        background: `linear-gradient(180deg, ${activeChapter.skyFrom} 0%, ${activeChapter.skyTo} 100%)`,
      }}
    >
      {/* Full Illustrated Biome Scenery */}
      <BiomeScene chapterId={activeChapter.id} variant="map" />

      {/* Top Carved Wood Resource Header */}
      <div className="relative z-10 px-3 pt-2.5 pb-2 flex items-center justify-between gap-2 bg-gradient-to-b from-[#6e3a15] to-[#4a260e] border-b-2 border-[#f6c453] shrink-0 shadow-lg">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => {
              soundEngine.playClick();
              onOpenSettings();
            }}
            aria-label="Settings"
            className="min-w-[40px] min-h-[40px] rounded-xl bg-[#3c1e0a] hover:bg-[#572d10] border border-[#f6c453]/70 flex items-center justify-center shadow"
          >
            <Settings className="w-4 h-4 text-amber-100" />
          </button>
          <button
            onClick={() => {
              soundEngine.playClick();
              onOpenGuide();
            }}
            aria-label="Adventure Guide"
            title="Adventure Guide & Info"
            className="min-w-[40px] min-h-[40px] rounded-xl bg-[#3c1e0a] hover:bg-[#572d10] border border-[#f6c453]/70 flex items-center justify-center shadow"
          >
            <HelpCircle className="w-4 h-4 text-sky-200" />
          </button>
          <div className="px-2.5 py-1.5 rounded-xl bg-[#2a1406] border border-[#f6c453]/60 flex items-center gap-1.5 text-xs font-bold text-amber-200 tabular-nums shadow-inner">
            <Coins className="w-3.5 h-3.5 text-amber-400" />
            {save.coins}
          </div>
          <div className="px-2.5 py-1.5 rounded-xl bg-[#2a1406] border border-[#f6c453]/60 flex items-center gap-1.5 text-xs font-bold text-yellow-100 tabular-nums shadow-inner">
            <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
            {totalStars}/300
          </div>
        </div>
      </div>

      {/* Chapter Realm Tabs */}
      <div className="relative z-10 px-2.5 py-2 flex items-center gap-1.5 overflow-x-auto bg-[#361b0a]/85 border-b border-amber-500/35 shrink-0 game-scroll">
        {CHAPTERS.map((ch) => {
          const isUnlocked = save.highestUnlockedLevel >= (ch.id - 1) * 10 + 1;
          const isActive = ch.id === activeChapter.id;
          return (
            <button
              key={ch.id}
              onClick={() => {
                soundEngine.playClick();
                onSelectChapter(ch.id);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 flex items-center gap-1 border-b-2 transition ${
                isActive
                  ? 'bg-gradient-to-b from-amber-300 to-amber-500 text-amber-950 border-amber-800 shadow-md'
                  : isUnlocked
                  ? 'bg-[#6c3c19] text-amber-100 border-[#3f1e09] hover:bg-[#82491f]'
                  : 'bg-[#281306] text-amber-200/50 border-transparent'
              }`}
            >
              {!isUnlocked && <Lock className="w-3 h-3" />}
              Ch {ch.id}
            </button>
          );
        })}
      </div>

      {/* Parchment Chapter Title Card */}
      <div className="relative z-10 mx-3 mt-2 px-3.5 py-2 rounded-2xl bg-[#fff8e7]/95 border-2 border-[#c27c38] border-b-4 border-b-[#874c19] text-[#3f1e09] flex items-center justify-between gap-2 shrink-0 shadow-lg">
        <div className="min-w-0">
          <div className="text-[10px] font-extrabold uppercase tracking-wider text-teal-800 flex items-center gap-2">
            <span>Realm {activeChapter.id} · {activeChapter.subtitle}</span>
            <span className="text-amber-800 tabular-nums">
              ({chapterStats.completed}/10 · ★{chapterStats.stars}/30)
            </span>
          </div>
          <h2 className="font-display text-base font-bold leading-tight truncate">
            {activeChapter.name}
          </h2>
          <p className="text-[11px] text-amber-900/85 truncate">{activeChapter.biomeSummary}</p>
        </div>
        <button
          onClick={() => {
            soundEngine.playClick();
            onReplayStory(activeChapter.id);
          }}
          className="px-2.5 py-1.5 rounded-xl bg-gradient-to-b from-amber-300 to-amber-500 border-b-2 border-amber-800 hover:brightness-105 text-amber-950 text-[11px] font-extrabold shrink-0 shadow"
        >
          Story
        </button>
      </div>

      {/* Winding Illustrated Saga Path */}
      <div className="relative z-10 flex-1 overflow-y-auto px-3 py-2 game-scroll">
        <div className="relative w-full max-w-[350px] h-[720px] mx-auto">
          {/* Curved Cobblestone / Sandy Trail */}
          <svg
            viewBox="0 0 100 1000"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 w-full h-full"
          >
            <path
              d={SAGA_PATH_D}
              fill="none"
              stroke="rgba(15,23,42,0.45)"
              strokeWidth="9.5"
              strokeLinecap="round"
            />
            <path
              d={SAGA_PATH_D}
              fill="none"
              stroke={activeChapter.pathColor}
              strokeWidth="6.2"
              strokeLinecap="round"
            />
            <path
              d={SAGA_PATH_D}
              fill="none"
              stroke="rgba(217,119,6,0.55)"
              strokeWidth="1.8"
              strokeDasharray="6 7"
              strokeLinecap="round"
            />
          </svg>

          {chapterLevels.map((lvl, idx) => {
            const prog = save.levelProgress[lvl.id];
            const isUnlocked = lvl.id <= save.highestUnlockedLevel;
            const isCurrent = lvl.id === save.highestUnlockedLevel;
            const isJeoHere = lvl.id === jeoNodeLevelId;
            const xPct = NODE_X_PERCENT[idx];
            const topPct = 93.5 - idx * 9.6;
            const hasChestHere = lvl.id === activeChapter.chestLevel;

            return (
              <div
                key={lvl.id}
                className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center"
                style={{ left: `${xPct}%`, top: `${topPct}%` }}
              >
                {/* Sculpted 3D Island Medallion */}
                <button
                  disabled={!isUnlocked}
                  onClick={() => {
                    soundEngine.playClick();
                    setSelectedLevel(lvl);
                  }}
                  className={`relative w-14 h-14 rounded-full border-2 border-b-4 flex flex-col items-center justify-center shadow-xl transition active:translate-y-0.5 ${
                    lvl.isBoss
                      ? isUnlocked
                        ? 'bg-gradient-to-b from-rose-400 via-rose-500 to-amber-600 border-amber-200 border-b-rose-900 text-white scale-110'
                        : 'bg-slate-800/90 border-slate-500 border-b-slate-950 text-slate-400 scale-105'
                      : isCurrent
                      ? 'bg-gradient-to-b from-amber-300 to-orange-500 border-white border-b-orange-800 text-slate-950 ring-4 ring-amber-200/60 scale-110'
                      : prog?.completed
                      ? 'bg-gradient-to-b from-emerald-400 to-teal-700 border-emerald-200 border-b-teal-950 text-white'
                      : isUnlocked
                      ? 'bg-gradient-to-b from-white to-amber-100 border-amber-300 border-b-amber-600 text-teal-950'
                      : 'bg-slate-900/75 border-white/25 border-b-slate-950 text-white/50'
                  }`}
                >
                  {/* Glossy specular arc */}
                  <span className="pointer-events-none absolute top-1 inset-x-2.5 h-2 rounded-full bg-white/40" />

                  {lvl.isBoss ? (
                    <Crown className="w-4 h-4 mb-0.5 drop-shadow" />
                  ) : !isUnlocked ? (
                    <Lock className="w-3.5 h-3.5 mb-0.5" />
                  ) : null}
                  <span className="font-display text-base font-bold leading-none tabular-nums">
                    {lvl.id}
                  </span>

                  {/* Curved Stars beneath completed nodes */}
                  {prog?.completed && (
                    <div className="absolute -bottom-2.5 flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-slate-950/80 border border-amber-300/60">
                      {[1, 2, 3].map((s) => (
                        <Star
                          key={s}
                          className={`w-2.5 h-2.5 ${
                            s <= prog.stars
                              ? 'fill-amber-300 text-amber-300'
                              : 'text-slate-600'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </button>

                {/* Animated Jeo Mascot Standing Beside Current Level */}
                {isJeoHere && (
                  <div
                    className={`pointer-events-none absolute ${
                      xPct > 55 ? '-left-14' : '-right-14'
                    } -top-4 flex flex-col items-center animate-float-slow z-20`}
                  >
                    <div className="px-2 py-0.5 rounded-lg bg-white text-teal-950 text-[9px] font-extrabold shadow-md border border-amber-300 whitespace-nowrap mb-0.5">
                      Tara!
                    </div>
                    <JeoSprite
                      expression="cheering"
                      equipped={save.equipped}
                      className="w-12 h-12 drop-shadow-xl"
                    />
                  </div>
                )}

                {/* Ornate Treasure Chest Node on Level 5 */}
                {hasChestHere && (
                  <button
                    onClick={() => {
                      if (chestUnlocked) {
                        soundEngine.playChest();
                        onOpenChest(activeChapter.id);
                      } else {
                        soundEngine.playClick();
                      }
                    }}
                    title={activeChapter.chestReward.label}
                    className={`absolute ${
                      xPct > 50 ? '-left-20' : '-right-20'
                    } px-2 py-1 rounded-xl border-2 text-[10px] font-bold flex items-center gap-1 shadow-lg transition ${
                      chestOpened
                        ? 'bg-emerald-950/75 border-emerald-400/50 text-emerald-200'
                        : chestUnlocked
                        ? 'bg-gradient-to-b from-amber-300 to-amber-500 border-white text-slate-950 animate-bounce'
                        : 'bg-amber-950/75 border-amber-300/45 text-amber-100'
                    }`}
                  >
                    <Gift className="w-3.5 h-3.5" />
                    {chestOpened ? 'Opened' : chestUnlocked ? 'Open!' : 'Chest'}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Carved Wood Dock */}
      <div className="relative z-10 px-3 pt-2 pb-2.5 safe-bottom bg-gradient-to-b from-[#5d3012] to-[#3c1e09] border-t-2 border-[#f6c453] shrink-0 space-y-2 shadow-[0_-6px_20px_rgba(0,0,0,0.4)]">
        <button
          onClick={() => {
            soundEngine.playClick();
            const currentLvl =
              LEVELS[Math.min(99, Math.max(0, save.highestUnlockedLevel - 1))];
            setSelectedLevel(currentLvl);
          }}
          className="w-full py-2.5 rounded-2xl bg-gradient-to-b from-amber-300 via-amber-400 to-orange-500 hover:from-amber-200 hover:to-orange-400 text-amber-950 font-display text-base font-bold shadow-lg border-2 border-amber-100 border-b-4 border-b-orange-800 flex items-center justify-center gap-2 active:translate-y-0.5 transition"
        >
          <Play className="w-4 h-4 fill-current" />
          Play Level {save.highestUnlockedLevel}
        </button>

        <div className="grid grid-cols-4 gap-1.5">
          <button
            onClick={() => {
              soundEngine.playClick();
              onOpenCloset();
            }}
            className="min-h-[46px] rounded-xl bg-[#76401b] hover:bg-[#8a4d22] border border-[#f6c453]/45 border-b-2 border-b-[#2c1405] flex flex-col items-center justify-center text-[11px] font-bold text-amber-50"
          >
            <Shirt className="w-4 h-4 mb-0.5 text-amber-300" />
            Closet
          </button>

          <button
            onClick={() => {
              soundEngine.playClick();
              onOpenMissions();
            }}
            className="relative min-h-[46px] rounded-xl bg-[#76401b] hover:bg-[#8a4d22] border border-[#f6c453]/45 border-b-2 border-b-[#2c1405] flex flex-col items-center justify-center text-[11px] font-bold text-amber-50"
          >
            <Gift className="w-4 h-4 mb-0.5 text-emerald-300" />
            Quests
            {dailyBadgeDot && (
              <span className="absolute top-1.5 right-3 w-2.5 h-2.5 rounded-full bg-rose-500 ring-2 ring-white" />
            )}
          </button>

          <button
            onClick={() => {
              soundEngine.playClick();
              onOpenMemories();
            }}
            className="min-h-[46px] rounded-xl bg-[#76401b] hover:bg-[#8a4d22] border border-[#f6c453]/45 border-b-2 border-b-[#2c1405] flex flex-col items-center justify-center text-[11px] font-bold text-amber-50"
          >
            <BookOpen className="w-4 h-4 mb-0.5 text-rose-300" />
            Album
          </button>

          <button
            onClick={() => {
              soundEngine.playClick();
              onReplayStory(activeChapter.id);
            }}
            className="min-h-[46px] rounded-xl bg-[#76401b] hover:bg-[#8a4d22] border border-[#f6c453]/45 border-b-2 border-b-[#2c1405] flex flex-col items-center justify-center text-[11px] font-bold text-amber-50"
          >
            <Sparkles className="w-4 h-4 mb-0.5 text-sky-300" />
            Story
          </button>
        </div>
      </div>

      {/* Ornate Level Briefing Modal */}
      {selectedLevel && (() => {
        const unlockEq = selectedLevel.unlockEquipmentId
          ? EQUIPMENT_CATALOG.find((e) => e.id === selectedLevel.unlockEquipmentId)
          : undefined;
        const unlockMem = selectedLevel.unlockMemoryId
          ? MEMORIES.find((m) => m.id === selectedLevel.unlockMemoryId)
          : undefined;
        const hasCollectibles = Boolean(selectedLevel.spawnCollectibles?.length);
        const hasBlockers = selectedLevel.presetBlockers.length > 0;
        const levelTip = selectedLevel.isBoss
          ? '4-tile Striped, Bomb, and Rainbow combos deal massive critical hits to Boss HP!'
          : hasCollectibles
          ? 'Match gems right next to Planks, Ropes, or Keys (or drop them to the bottom) to collect them!'
          : hasBlockers
          ? 'Match gems adjacent to Crates, Ice, Vines, or Padlocks—or hit them with specials—to break them open.'
          : 'Line up 4 or 5 gems to craft Striped, Bomb, and Rainbow specials for easy 3-star scores!';

        return (
          <div className="absolute inset-0 z-40 bg-slate-950/80 flex items-center justify-center p-4">
            <div className="w-full max-w-xs max-h-[92%] overflow-y-auto rounded-3xl bg-gradient-to-b from-amber-50 to-amber-100 border-2 border-amber-400 border-b-4 border-b-amber-700 p-4 text-slate-900 shadow-2xl game-scroll">
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  {selectedLevel.isBoss && selectedLevel.boss && (
                    <BossEmblem mechanic={selectedLevel.boss.mechanic} className="w-11 h-11 shrink-0" />
                  )}
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
                      {selectedLevel.isBoss
                        ? selectedLevel.boss?.title ?? 'Boss Challenge'
                        : selectedLevel.subtitle}
                    </div>
                    <h3 className="font-display text-xl font-bold leading-tight truncate">
                      Lv {selectedLevel.id}: {selectedLevel.title}
                    </h3>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedLevel(null)}
                  className="p-1.5 rounded-xl hover:bg-amber-200/70 shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {selectedLevel.isBoss && selectedLevel.boss && (
                <div className="mb-2.5 p-2.5 rounded-xl bg-rose-100 border border-rose-300 text-xs text-rose-950 space-y-1">
                  <div className="font-extrabold uppercase tracking-wide text-[10px] text-rose-700">
                    Boss Ability: {selectedLevel.boss.badgeText}
                  </div>
                  <div className="font-semibold leading-snug">{selectedLevel.boss.description}</div>
                </div>
              )}

              <div className="rounded-2xl bg-white border border-amber-200 p-3 mb-2.5 space-y-2 shadow-inner">
                <div className="flex justify-between text-xs font-bold text-slate-600">
                  <span>Level Goals</span>
                  <span className="tabular-nums text-teal-700">{selectedLevel.moves} Moves</span>
                </div>
                {selectedLevel.objectives.map((obj) => (
                  <div key={obj.kind} className="flex items-center justify-between text-xs font-semibold">
                    <div className="flex items-center gap-2">
                      {obj.kind !== 'boss_hp' && obj.kind !== 'blockers' && (
                        <div className="w-5 h-5">
                          <TileIcon kind={obj.kind} />
                        </div>
                      )}
                      <span>{obj.label}</span>
                    </div>
                    <span className="tabular-nums font-bold text-slate-900">{obj.target}</span>
                  </div>
                ))}
              </div>

              {/* Rewards & 3-Star Targets */}
              <div className="rounded-2xl bg-amber-50 border border-amber-200 p-2.5 mb-2.5 space-y-1.5 text-[11px]">
                <div className="flex items-center justify-between font-bold text-amber-900">
                  <span className="flex items-center gap-1">
                    <Coins className="w-3.5 h-3.5 text-amber-600" />
                    Clear Reward:
                  </span>
                  <span className="tabular-nums">+{selectedLevel.coinReward} Coins</span>
                </div>
                {(unlockEq || unlockMem) && (
                  <div className="flex flex-wrap gap-1 pt-0.5">
                    {unlockEq && (
                      <span className="px-2 py-0.5 rounded-lg bg-teal-100 text-teal-900 font-bold text-[10px]">
                        Gear: {unlockEq.name}
                      </span>
                    )}
                    {unlockMem && (
                      <span className="px-2 py-0.5 rounded-lg bg-rose-100 text-rose-900 font-bold text-[10px]">
                        Memory: {unlockMem.title}
                      </span>
                    )}
                  </div>
                )}
                <div className="flex items-center justify-between text-[10px] font-semibold text-slate-600 pt-1 border-t border-amber-200/70 tabular-nums">
                  <span>Star Score Targets:</span>
                  <span>
                    ★{selectedLevel.starThresholds[0].toLocaleString()} · ★★{selectedLevel.starThresholds[1].toLocaleString()} · ★★★{selectedLevel.starThresholds[2].toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Contextual Tip */}
              <div className="rounded-xl bg-teal-50 border border-teal-200 px-2.5 py-2 mb-3 flex items-start gap-2 text-[11px] text-teal-950">
                <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span className="leading-snug">{levelTip}</span>
              </div>

              <button
                onClick={() => {
                  soundEngine.playClick();
                  const lvl = selectedLevel;
                  setSelectedLevel(null);
                  onPlayLevel(lvl);
                }}
                className="w-full py-3 rounded-2xl bg-gradient-to-b from-emerald-500 to-teal-700 border-b-4 border-b-teal-950 text-white font-display text-base font-bold shadow-lg flex items-center justify-center gap-2 active:translate-y-0.5 transition"
              >
                <Play className="w-4 h-4 fill-current" /> Start Puzzle
              </button>
            </div>
          </div>
        );
      })()}
    </div>
  );
};
