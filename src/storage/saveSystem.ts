import { SaveData } from '../types/game';

const STORAGE_KEY = 'jeolee_lost_adventure_save_v1';

export function getTodayKey(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function createInitialSave(): SaveData {
  return {
    version: 1,
    started: false,
    highestUnlockedLevel: 1,
    currentMapChapter: 1,
    coins: 200,
    levelProgress: {},
    boosters: {
      hammer: 2,
      rainbow: 1,
      extra_moves: 2,
      bomb: 2,
      compass: 3,
    },
    unlockedEquipment: ['starter_bandana', 'starter_tee', 'starter_slides'],
    equipped: {
      headgear: 'starter_bandana',
      outfit: 'starter_tee',
      footwear: 'starter_slides',
    },
    unlockedMemories: [],
    openedChests: [],
    claimedAchievements: [],
    seenCutscenes: [],
    stats: {
      levelsCompleted: 0,
      threeStars: 0,
      treasuresOpened: 0,
      retriesWon: 0,
      bossesDefeated: 0,
      memoriesUnlocked: 0,
      finalReunion: 0,
      totalCrystalsMatched: 0,
    },
    dailyReward: {
      lastClaimDate: null,
      streakDay: 0,
    },
    dailyMissions: {
      date: getTodayKey(),
      progress: {
        dailyLevels: 0,
        dailyCrystals: 0,
        dailyThreeStars: 0,
        dailyBoosters: 0,
        dailyBoss: 0,
      },
      claimed: [],
    },
    settings: {
      playerName: 'Explorer',
      masterVolume: 0.75,
      musicVolume: 0.55,
      sfxVolume: 0.85,
      muted: false,
      graphics: 'high',
      language: 'authentic',
    },
  };
}

export function loadSaveData(): SaveData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialSave();
    const parsed = JSON.parse(raw) as Partial<SaveData>;
    const base = createInitialSave();
    const today = getTodayKey();
    const dailyMissions =
      parsed.dailyMissions && parsed.dailyMissions.date === today
        ? parsed.dailyMissions
        : base.dailyMissions;

    const mergedSettings = { ...base.settings, ...(parsed.settings ?? {}) };
    if (!mergedSettings.playerName || mergedSettings.playerName.trim() === 'Bestie') {
      mergedSettings.playerName = 'Explorer';
    }

    return {
      ...base,
      ...parsed,
      boosters: { ...base.boosters, ...(parsed.boosters ?? {}) },
      equipped: { ...base.equipped, ...(parsed.equipped ?? {}) },
      stats: { ...base.stats, ...(parsed.stats ?? {}) },
      dailyReward: { ...base.dailyReward, ...(parsed.dailyReward ?? {}) },
      dailyMissions,
      settings: mergedSettings,
    };
  } catch {
    return createInitialSave();
  }
}

export function persistSaveData(data: SaveData): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function resetSaveData(): SaveData {
  const fresh = createInitialSave();
  persistSaveData(fresh);
  return fresh;
}
