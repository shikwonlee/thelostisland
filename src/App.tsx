import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Maximize2, Smartphone, X } from 'lucide-react';
import { soundEngine } from './audio/soundEngine';
import { CouplePhotoFrame } from './components/CharacterSprites';
import { CutsceneModal } from './components/CutsceneModal';
import { GameGuideModal } from './components/GameGuideModal';
import { Match3Board } from './components/Match3Board';
import {
  ClosetModal,
  MemoryAlbumModal,
  MetaHubModal,
  SettingsModal,
} from './components/MetaModals';
import { TitleScreen } from './components/TitleScreen';
import { WorldMap } from './components/WorldMap';
import { getChapterById, getLevelById } from './data/chaptersAndLevels';
import { ACHIEVEMENTS, DAILY_MISSIONS, DAILY_REWARDS } from './data/equipmentAndMeta';
import { CUTSCENES } from './data/storyAndMemories';
import {
  getTodayKey,
  loadSaveData,
  persistSaveData,
  resetSaveData,
} from './storage/saveSystem';
import {
  BoosterKind,
  CutsceneDef,
  EquipmentSlot,
  LevelDef,
  SaveData,
  SettingsState,
} from './types/game';

type ScreenMode = 'title' | 'map' | 'playing';
type ActiveModal =
  | null
  | 'closet'
  | 'rewards'
  | 'missions'
  | 'achievements'
  | 'memories'
  | 'settings'
  | 'guide';

const LEVEL_CUTSCENE_TRIGGERS: Record<number, string> = {
  1: 'intro_ch1',
  3: 'first_adv_ch1',
  6: 'mid_ch1',
  10: 'pre_boss_10',
  11: 'intro_ch2',
  20: 'pre_boss_20',
  21: 'intro_ch3',
  31: 'intro_ch4',
  41: 'intro_ch5',
  51: 'intro_ch6',
  61: 'intro_ch7',
  71: 'intro_ch8',
  81: 'intro_ch9',
  91: 'intro_ch10',
  100: 'pre_boss_100',
};

export default function App() {
  const [save, setSave] = useState<SaveData>(() => loadSaveData());
  const [screen, setScreen] = useState<ScreenMode>('title');
  const [activeLevel, setActiveLevel] = useState<LevelDef | null>(null);
  const [activeCutscene, setActiveCutscene] = useState<CutsceneDef | null>(null);
  const [pendingAfterCutscene, setPendingAfterCutscene] = useState<(() => void) | null>(null);
  const [modal, setModal] = useState<ActiveModal>(null);
  const [toast, setToast] = useState<string | null>(null);

  // Fullscreen & Orientation states
  const shellRef = useRef<HTMLDivElement | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fullscreenSupported, setFullscreenSupported] = useState(true);
  const [showFullscreenPrompt, setShowFullscreenPrompt] = useState(true);
  const [isMobileLandscape, setIsMobileLandscape] = useState(false);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 3200);
  }, []);

  // Persist save changes
  useEffect(() => {
    persistSaveData(save);
    soundEngine.updateSettings(save.settings);
  }, [save]);

  // Sync active BGM track
  useEffect(() => {
    if (activeCutscene) {
      soundEngine.setTrack(activeCutscene.musicMode);
    } else if (screen === 'playing' && activeLevel) {
      soundEngine.setTrack(activeLevel.isBoss ? 'boss' : 'puzzle');
    } else if (screen === 'title' || screen === 'map') {
      soundEngine.setTrack('menu');
    }
  }, [activeCutscene, activeLevel, screen]);

  // Unlock Web Audio on first user interaction
  useEffect(() => {
    const unlock = () => soundEngine.unlock();
    window.addEventListener('pointerdown', unlock, { once: true });
    return () => window.removeEventListener('pointerdown', unlock);
  }, []);

  // Fullscreen listener & orientation detection
  useEffect(() => {
    const checkSupport =
      typeof document !== 'undefined' &&
      Boolean(
        document.fullscreenEnabled ||
          (document as unknown as { webkitFullscreenEnabled?: boolean }).webkitFullscreenEnabled
      );
    setFullscreenSupported(checkSupport);

    const onFsChange = () => {
      const fsEl =
        document.fullscreenElement ||
        (document as unknown as { webkitFullscreenElement?: Element | null })
          .webkitFullscreenElement;
      const active = Boolean(fsEl);
      setIsFullscreen(active);
      if (active) {
        setShowFullscreenPrompt(false);
      }
    };
    onFsChange();

    const checkOrientation = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      // Show landscape reminder on mobile/short landscape viewports without blocking desktop monitors
      const coarse = window.matchMedia('(pointer: coarse)').matches;
      setIsMobileLandscape(w > h && (coarse || h < 560));
    };

    checkOrientation();
    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('webkitfullscreenchange', onFsChange);
    window.addEventListener('resize', checkOrientation);

    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      document.removeEventListener('webkitfullscreenchange', onFsChange);
      window.removeEventListener('resize', checkOrientation);
    };
  }, []);

  const handleToggleFullscreen = async () => {
    soundEngine.playClick();
    const doc = document as unknown as {
      fullscreenElement?: Element | null;
      webkitFullscreenElement?: Element | null;
      exitFullscreen?: () => Promise<void>;
      webkitExitFullscreen?: () => Promise<void>;
    };
    const currentlyFs = Boolean(doc.fullscreenElement || doc.webkitFullscreenElement);

    if (currentlyFs) {
      try {
        if (doc.exitFullscreen) await doc.exitFullscreen();
        else if (doc.webkitExitFullscreen) await doc.webkitExitFullscreen();
      } catch {
        // Browser prevented exit
      }
      return;
    }

    const target = document.documentElement as unknown as {
      requestFullscreen?: () => Promise<void>;
      webkitRequestFullscreen?: () => Promise<void>;
    };

    if (!target.requestFullscreen && !target.webkitRequestFullscreen) {
      showToast('Fullscreen is not supported in this mobile browser.');
      return;
    }

    try {
      if (target.requestFullscreen) {
        await target.requestFullscreen();
      } else if (target.webkitRequestFullscreen) {
        await target.webkitRequestFullscreen();
      }
      // Optional portrait orientation lock enhancement
      try {
        const ori = window.screen.orientation as unknown as { lock?: (mode: string) => Promise<void> };
        if (ori?.lock) {
          await ori.lock('portrait');
        }
      } catch {
        // Orientation lock optional
      }
    } catch {
      showToast('Fullscreen request was blocked by the browser.');
    }
  };

  const triggerCutscene = useCallback(
    (cutsceneId: string, after?: () => void, force = false) => {
      const def = CUTSCENES[cutsceneId];
      if (!def) {
        after?.();
        return;
      }
      if (!force && save.seenCutscenes.includes(cutsceneId)) {
        after?.();
        return;
      }
      setActiveCutscene(def);
      setPendingAfterCutscene(() => () => {
        setSave((prev) => ({
          ...prev,
          seenCutscenes: prev.seenCutscenes.includes(cutsceneId)
            ? prev.seenCutscenes
            : [...prev.seenCutscenes, cutsceneId],
        }));
        setActiveCutscene(null);
        after?.();
      });
    },
    [save.seenCutscenes]
  );

  const handleStartNewGame = () => {
    const fresh = resetSaveData();
    fresh.started = true;
    fresh.settings = { ...save.settings };
    setSave(fresh);
    setScreen('map');
    triggerCutscene('intro_ch1', () => {
      const lv1 = getLevelById(1);
      setActiveLevel(lv1);
      setScreen('playing');
    }, true);
  };

  const handleContinueGame = () => {
    setSave((prev) => ({ ...prev, started: true }));
    setScreen('map');
    if (!save.seenCutscenes.includes('intro_ch1')) {
      triggerCutscene('intro_ch1');
    }
  };

  const handlePlayLevel = (level: LevelDef) => {
    const launch = () => {
      setActiveLevel(level);
      setScreen('playing');
    };

    const cutsceneId = LEVEL_CUTSCENE_TRIGGERS[level.id];
    if (cutsceneId && !save.seenCutscenes.includes(cutsceneId)) {
      triggerCutscene(cutsceneId, launch);
    } else {
      launch();
    }
  };

  const handleUseBooster = (booster: BoosterKind, boughtWithCoins: boolean, cost: number) => {
    setSave((prev) => {
      const nextBoosters = { ...prev.boosters };
      let nextCoins = prev.coins;
      if (boughtWithCoins) {
        nextCoins = Math.max(0, prev.coins - cost);
      } else {
        nextBoosters[booster] = Math.max(0, (nextBoosters[booster] ?? 0) - 1);
      }
      return {
        ...prev,
        coins: nextCoins,
        boosters: nextBoosters,
        dailyMissions: {
          ...prev.dailyMissions,
          progress: {
            ...prev.dailyMissions.progress,
            dailyBoosters: prev.dailyMissions.progress.dailyBoosters + 1,
          },
        },
      };
    });
  };

  const handleLevelComplete = (result: {
    levelId: number;
    score: number;
    stars: number;
    tilesMatched: number;
    usedBooster: boolean;
  }) => {
    const level = getLevelById(result.levelId);
    setSave((prev) => {
      const existing = prev.levelProgress[result.levelId];
      const wasCompleted = Boolean(existing?.completed);
      const prevStars = existing?.stars ?? 0;
      const newStars = Math.max(prevStars, result.stars);
      const hadFailedBefore = !wasCompleted && (existing?.attempts ?? 0) > 0;

      const unlockedEq = [...prev.unlockedEquipment];
      if (level.unlockEquipmentId && !unlockedEq.includes(level.unlockEquipmentId)) {
        unlockedEq.push(level.unlockEquipmentId);
      }

      const unlockedMem = [...prev.unlockedMemories];
      if (level.unlockMemoryId && !unlockedMem.includes(level.unlockMemoryId)) {
        unlockedMem.push(level.unlockMemoryId);
      }

      const nextHighest = Math.max(prev.highestUnlockedLevel, Math.min(100, result.levelId + 1));
      const nextThreeStars =
        prev.stats.threeStars + (prevStars < 3 && newStars === 3 ? 1 : 0);

      return {
        ...prev,
        highestUnlockedLevel: nextHighest,
        currentMapChapter: Math.ceil(nextHighest / 10),
        coins: prev.coins + level.coinReward,
        unlockedEquipment: unlockedEq,
        unlockedMemories: unlockedMem,
        levelProgress: {
          ...prev.levelProgress,
          [result.levelId]: {
            stars: newStars,
            highScore: Math.max(existing?.highScore ?? 0, result.score),
            completed: true,
            attempts: (existing?.attempts ?? 0) + 1,
          },
        },
        stats: {
          ...prev.stats,
          levelsCompleted: prev.stats.levelsCompleted + (wasCompleted ? 0 : 1),
          threeStars: nextThreeStars,
          retriesWon: prev.stats.retriesWon + (hadFailedBefore ? 1 : 0),
          bossesDefeated: prev.stats.bossesDefeated + (level.isBoss && !wasCompleted ? 1 : 0),
          memoriesUnlocked: unlockedMem.length,
          finalReunion: result.levelId === 100 ? 1 : prev.stats.finalReunion,
          totalCrystalsMatched: prev.stats.totalCrystalsMatched + result.tilesMatched,
        },
        dailyMissions: {
          ...prev.dailyMissions,
          progress: {
            ...prev.dailyMissions.progress,
            dailyLevels: prev.dailyMissions.progress.dailyLevels + 1,
            dailyCrystals: prev.dailyMissions.progress.dailyCrystals + result.tilesMatched,
            dailyThreeStars:
              prev.dailyMissions.progress.dailyThreeStars + (result.stars === 3 ? 1 : 0),
            dailyBoss: prev.dailyMissions.progress.dailyBoss + (level.isBoss ? 1 : 0),
          },
        },
      };
    });
  };

  const handleLevelFail = (levelId: number) => {
    setSave((prev) => {
      const existing = prev.levelProgress[levelId];
      return {
        ...prev,
        levelProgress: {
          ...prev.levelProgress,
          [levelId]: {
            stars: existing?.stars ?? 0,
            highScore: existing?.highScore ?? 0,
            completed: existing?.completed ?? false,
            attempts: (existing?.attempts ?? 0) + 1,
          },
        },
      };
    });
  };

  const handleExitPuzzleToMap = () => {
    const finishedId = activeLevel?.id;
    const wasWon = finishedId ? Boolean(save.levelProgress[finishedId]?.completed) : false;
    setActiveLevel(null);
    setScreen('map');

    if (finishedId && wasWon) {
      const postBossId = `post_boss_${finishedId}`;
      if (CUTSCENES[postBossId] && !save.seenCutscenes.includes(postBossId)) {
        triggerCutscene(postBossId);
      }
    }
  };

  const handleOpenChest = (chapterId: number) => {
    if (save.openedChests.includes(chapterId)) return;
    const chapter = getChapterById(chapterId);
    const r = chapter.chestReward;
    setSave((prev) => {
      const nextEq = [...prev.unlockedEquipment];
      if (r.equipmentId && !nextEq.includes(r.equipmentId)) nextEq.push(r.equipmentId);
      const nextMem = [...prev.unlockedMemories];
      if (r.memoryId && !nextMem.includes(r.memoryId)) nextMem.push(r.memoryId);
      const nextBoosters = { ...prev.boosters };
      if (r.booster && r.boosterCount) {
        nextBoosters[r.booster] = (nextBoosters[r.booster] ?? 0) + r.boosterCount;
      }
      return {
        ...prev,
        coins: prev.coins + r.coins,
        boosters: nextBoosters,
        unlockedEquipment: nextEq,
        unlockedMemories: nextMem,
        openedChests: [...prev.openedChests, chapterId],
        stats: {
          ...prev.stats,
          treasuresOpened: prev.stats.treasuresOpened + 1,
          memoriesUnlocked: nextMem.length,
        },
      };
    });
    showToast(`Chest Opened: ${r.label}!`);
  };

  const handleEquip = (slot: EquipmentSlot, itemId: string) => {
    setSave((prev) => ({
      ...prev,
      equipped: { ...prev.equipped, [slot]: itemId },
    }));
  };

  const handleBuyEquipment = (itemId: string, cost: number) => {
    setSave((prev) => {
      if (prev.coins < cost || prev.unlockedEquipment.includes(itemId)) return prev;
      return {
        ...prev,
        coins: prev.coins - cost,
        unlockedEquipment: [...prev.unlockedEquipment, itemId],
      };
    });
  };

  const handleClaimDailyReward = () => {
    const today = getTodayKey();
    if (save.dailyReward.lastClaimDate === today) return;
    const idx = save.dailyReward.streakDay % 7;
    const reward = DAILY_REWARDS[idx];
    setSave((prev) => {
      const nextBoosters = { ...prev.boosters };
      if (reward.booster && reward.boosterCount) {
        nextBoosters[reward.booster] = (nextBoosters[reward.booster] ?? 0) + reward.boosterCount;
      }
      const nextEq = [...prev.unlockedEquipment];
      if (reward.equipmentId && !nextEq.includes(reward.equipmentId)) {
        nextEq.push(reward.equipmentId);
      }
      return {
        ...prev,
        coins: prev.coins + reward.coins,
        boosters: nextBoosters,
        unlockedEquipment: nextEq,
        dailyReward: {
          lastClaimDate: today,
          streakDay: (idx + 1) % 7,
        },
      };
    });
    showToast(`Claimed Day ${idx + 1}: ${reward.label}`);
  };

  const handleClaimMission = (missionId: string) => {
    const def = DAILY_MISSIONS.find((m) => m.id === missionId);
    if (!def || save.dailyMissions.claimed.includes(missionId)) return;
    setSave((prev) => {
      const nextBoosters = { ...prev.boosters };
      if (def.rewardBooster) {
        nextBoosters[def.rewardBooster] = (nextBoosters[def.rewardBooster] ?? 0) + 1;
      }
      return {
        ...prev,
        coins: prev.coins + def.rewardCoins,
        boosters: nextBoosters,
        dailyMissions: {
          ...prev.dailyMissions,
          claimed: [...prev.dailyMissions.claimed, missionId],
        },
      };
    });
    showToast(`Mission Reward: +${def.rewardCoins} Coins!`);
  };

  const handleClaimAchievement = (achId: string) => {
    const def = ACHIEVEMENTS.find((a) => a.id === achId);
    if (!def || save.claimedAchievements.includes(achId)) return;
    setSave((prev) => ({
      ...prev,
      coins: prev.coins + def.rewardCoins,
      claimedAchievements: [...prev.claimedAchievements, achId],
    }));
    showToast(`Badge Unlocked: ${def.title} (+${def.rewardCoins} Coins)!`);
  };

  const handleUpdateSettings = (next: SettingsState) => {
    setSave((prev) => ({ ...prev, settings: next }));
  };

  const handleResetProgress = () => {
    const fresh = resetSaveData();
    setSave(fresh);
    setActiveLevel(null);
    setActiveCutscene(null);
    setModal(null);
    setScreen('title');
    showToast('Game progress reset.');
  };

  return (
    <div className="relative w-full h-[100dvh] bg-gradient-to-br from-teal-950 via-cyan-900 to-amber-900 flex items-center justify-center overflow-hidden">
      {/* Desktop Ambient Island Backdrop */}
      <div className="pointer-events-none fixed inset-0 hidden sm:block overflow-hidden opacity-45">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-teal-400/20 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-amber-400/20 blur-3xl" />
      </div>

      {/* Centered Portrait 9:16 Game Container (Edge-to-Edge on Mobile, Cabinet on Desktop) */}
      <div
        ref={shellRef}
        className={`relative w-full h-full sm:w-auto sm:aspect-[9/16] sm:max-h-[96dvh] ${
          isFullscreen ? 'sm:max-h-[100dvh]' : ''
        } sm:rounded-[32px] sm:border-[5px] sm:border-amber-200/80 sm:shadow-[0_24px_80px_rgba(0,0,0,0.65)] overflow-hidden bg-teal-950 flex flex-col`}
      >
        {/* Active Screen */}
        {screen === 'title' && (
          <TitleScreen
            save={save}
            onStartNewGame={handleStartNewGame}
            onContinueGame={handleContinueGame}
            onOpenMemories={() => setModal('memories')}
            onOpenSettings={() => setModal('settings')}
            onOpenGuide={() => setModal('guide')}
            onChangePlayerName={(name) =>
              setSave((prev) => ({
                ...prev,
                settings: { ...prev.settings, playerName: name },
              }))
            }
          />
        )}

        {screen === 'map' && (
          <WorldMap
            save={save}
            onSelectChapter={(ch) => setSave((prev) => ({ ...prev, currentMapChapter: ch }))}
            onPlayLevel={handlePlayLevel}
            onOpenChest={handleOpenChest}
            onOpenCloset={() => setModal('closet')}
            onOpenMissions={() => setModal('rewards')}
            onOpenMemories={() => setModal('memories')}
            onOpenSettings={() => setModal('settings')}
            onOpenGuide={() => setModal('guide')}
            onReplayStory={(chId) => {
              const key = `intro_ch${chId}`;
              triggerCutscene(CUTSCENES[key] ? key : 'intro_ch1', undefined, true);
            }}
          />
        )}

        {screen === 'playing' && activeLevel && (
          <Match3Board
            key={activeLevel.id}
            level={activeLevel}
            boosters={save.boosters}
            coins={save.coins}
            graphics={save.settings.graphics}
            equipped={save.equipped}
            onUseBooster={handleUseBooster}
            onExitToMap={handleExitPuzzleToMap}
            onOpenGuide={() => setModal('guide')}
            onLevelComplete={handleLevelComplete}
            onLevelFail={handleLevelFail}
          />
        )}

        {/* Story Cutscene Overlay */}
        {activeCutscene && (
          <CutsceneModal
            cutscene={activeCutscene}
            playerName={save.settings.playerName}
            language={save.settings.language}
            equipped={save.equipped}
            onComplete={() => pendingAfterCutscene?.()}
          />
        )}

        {/* Meta Modals */}
        {modal === 'closet' && (
          <ClosetModal
            save={save}
            onClose={() => setModal(null)}
            onEquip={handleEquip}
            onBuyEquipment={handleBuyEquipment}
          />
        )}

        {(modal === 'rewards' || modal === 'missions' || modal === 'achievements') && (
          <MetaHubModal
            save={save}
            initialTab={modal === 'missions' ? 'missions' : modal === 'achievements' ? 'achievements' : 'rewards'}
            onClose={() => setModal(null)}
            onClaimDailyReward={handleClaimDailyReward}
            onClaimMission={handleClaimMission}
            onClaimAchievement={handleClaimAchievement}
          />
        )}

        {modal === 'memories' && (
          <MemoryAlbumModal
            unlockedMemories={save.unlockedMemories}
            equipped={save.equipped}
            onClose={() => setModal(null)}
          />
        )}

        {modal === 'settings' && (
          <SettingsModal
            settings={save.settings}
            isFullscreen={isFullscreen}
            fullscreenSupported={fullscreenSupported}
            onToggleFullscreen={handleToggleFullscreen}
            onUpdateSettings={handleUpdateSettings}
            onResetProgress={handleResetProgress}
            onBackToMenu={() => {
              setModal(null);
              setActiveLevel(null);
              setActiveCutscene(null);
              setScreen('title');
            }}
            onClose={() => setModal(null)}
          />
        )}

        {modal === 'guide' && (
          <GameGuideModal
            equipped={save.equipped}
            highestUnlockedLevel={save.highestUnlockedLevel}
            onClose={() => setModal(null)}
          />
        )}

        {/* On-Open Fullscreen Prompt Modal */}
        {showFullscreenPrompt && !isFullscreen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="fullscreen-prompt-title"
            className="absolute inset-0 z-[65] bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-5"
          >
            <div className="relative w-full max-w-xs rounded-[26px] bg-gradient-to-b from-[#fff8e7] to-[#fde6ba] border-4 border-[#6e3a15] ring-2 ring-[#f6c453] p-5 text-center text-amber-950 shadow-[0_20px_50px_rgba(0,0,0,0.75)]">
              <button
                type="button"
                onClick={() => {
                  soundEngine.unlock();
                  soundEngine.playClick();
                  setShowFullscreenPrompt(false);
                }}
                aria-label="Close fullscreen prompt"
                className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-amber-900/15 hover:bg-amber-900/25 flex items-center justify-center text-amber-950 transition"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="mx-auto mb-3 w-32 h-24 rounded-2xl overflow-hidden border-2 border-[#6e3a15] shadow-md">
                <CouplePhotoFrame variant="couch" className="w-full h-full" />
              </div>

              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-700/25 text-[10px] font-extrabold uppercase tracking-wider text-amber-900 mb-1.5">
                <Maximize2 className="w-3 h-3" /> Best Experience
              </div>

              <h2
                id="fullscreen-prompt-title"
                className="font-display text-xl font-extrabold text-[#4a260e] leading-tight"
              >
                Play in Fullscreen?
              </h2>
              <p className="text-xs font-medium text-amber-950/80 mt-1.5 mb-4 leading-relaxed">
                Tara, full screen na natin para mas kita ang Palawan gems, kilig cutscenes, at mas smooth ang swipe!
              </p>

              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={async () => {
                    soundEngine.unlock();
                    setShowFullscreenPrompt(false);
                    await handleToggleFullscreen();
                  }}
                  className="w-full py-3 rounded-xl bg-gradient-to-b from-[#10b981] to-[#047857] hover:brightness-105 text-white font-display font-bold text-sm border-2 border-emerald-200 border-b-4 border-b-[#064e3b] shadow-lg flex items-center justify-center gap-2 active:translate-y-0.5 transition"
                >
                  <Maximize2 className="w-4 h-4" /> Enter Fullscreen
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.unlock();
                    soundEngine.playClick();
                    setShowFullscreenPrompt(false);
                  }}
                  className="w-full py-2.5 rounded-xl bg-amber-900/10 hover:bg-amber-900/20 text-[#4a260e] font-bold text-xs transition"
                >
                  Not Now
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Toast Notification */}
        {toast && (
          <div className="pointer-events-none absolute top-14 inset-x-4 z-[70] flex justify-center">
            <div className="px-4 py-2 rounded-2xl bg-slate-950/90 text-amber-200 border border-amber-300/50 text-xs font-bold shadow-xl text-center">
              {toast}
            </div>
          </div>
        )}
      </div>

      {/* Mobile Landscape Orientation Guard */}
      {isMobileLandscape && (
        <div className="fixed inset-0 z-[100] bg-teal-950/95 text-white flex flex-col items-center justify-center p-6 text-center">
          <div className="w-16 h-16 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center mb-4 animate-bounce">
            <Smartphone className="w-9 h-9" />
          </div>
          <h2 className="font-display text-2xl font-bold mb-2">Rotate to Portrait Mode</h2>
          <p className="text-sm text-teal-100 max-w-xs">
            JeoLee: The Lost Adventure is designed for vertical 9:16 gameplay. Rotate your device upright to continue right where you left off!
          </p>
        </div>
      )}
    </div>
  );
}
