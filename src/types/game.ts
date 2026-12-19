export type GemType =
  | 'red_crystal'
  | 'blue_gem'
  | 'green_leaf'
  | 'gold_star'
  | 'purple_stone'
  | 'explorer_badge';

export type CollectibleItemType = 'wood' | 'rope' | 'key';

export type TileKind = GemType | CollectibleItemType;

export type SpecialKind = 'none' | 'row_stripe' | 'col_stripe' | 'bomb' | 'seeker' | 'rainbow';

export type BlockerKind =
  | 'none'
  | 'crate'
  | 'ice'
  | 'vine'
  | 'stone'
  | 'shadow'
  | 'lock';

export interface TileCell {
  id: string;
  kind: TileKind;
  special: SpecialKind;
  blocker: BlockerKind;
  blockerHp: number;
  clearing?: boolean;
  fresh?: boolean;
}

export type ObjectiveKind =
  | GemType
  | 'wood'
  | 'rope'
  | 'key'
  | 'blockers'
  | 'boss_hp';

export interface LevelObjective {
  kind: ObjectiveKind;
  label: string;
  target: number;
}

export type BossMechanic =
  | 'bridge_build'
  | 'vine_guardian'
  | 'rising_tide'
  | 'castle_locks'
  | 'buried_key'
  | 'shadow_spread'
  | 'frozen_gate'
  | 'sky_wind'
  | 'multi_barrier'
  | 'final_rescue';

export interface BossConfig {
  name: string;
  title: string;
  mechanic: BossMechanic;
  description: string;
  maxHp: number;
  badgeText: string;
}

export interface LevelDef {
  id: number;
  chapterId: number;
  levelInChapter: number;
  title: string;
  subtitle: string;
  moves: number;
  starThresholds: [number, number, number];
  objectives: LevelObjective[];
  allowedGems: GemType[];
  presetBlockers: Array<{ row: number; col: number; blocker: BlockerKind; hp: number }>;
  spawnCollectibles?: CollectibleItemType[];
  isBoss: boolean;
  boss?: BossConfig;
  coinReward: number;
  unlockEquipmentId?: string;
  unlockMemoryId?: string;
}

export interface ChapterDef {
  id: number;
  name: string;
  subtitle: string;
  biomeSummary: string;
  skyFrom: string;
  skyTo: string;
  accentColor: string;
  pathColor: string;
  cardBg: string;
  chestLevel: number;
  chestReward: {
    coins: number;
    booster?: BoosterKind;
    boosterCount?: number;
    equipmentId?: string;
    memoryId?: string;
    label: string;
  };
}

export type Expression =
  | 'happy'
  | 'shy'
  | 'teasing'
  | 'surprised'
  | 'determined'
  | 'worried'
  | 'cheering';

export type SpeakerId = 'jeo' | 'gehlee' | 'narrator' | 'mysterious';

export interface CutsceneLine {
  speaker: SpeakerId;
  speakerName?: string;
  expression: Expression;
  gehleeExpression?: Expression;
  jeoExpression?: Expression;
  showBoth?: boolean;
  text: string;
  textTagalog?: string;
  textEnglish?: string;
}

export interface CutsceneDef {
  id: string;
  title: string;
  backdropLabel: string;
  bgGradient: string;
  musicMode: 'story' | 'boss' | 'menu' | 'duet';
  useCouplePhoto?: boolean;
  useDuetPhoto?: boolean;
  songTitle?: string;
  songLyrics?: string[];
  lines: CutsceneLine[];
}

export type EquipmentSlot =
  | 'headgear'
  | 'outfit'
  | 'footwear'
  | 'gloves'
  | 'backpack'
  | 'tool'
  | 'accessory'
  | 'relic';

export interface EquipmentItem {
  id: string;
  name: string;
  slot: EquipmentSlot;
  description: string;
  unlockHint: string;
  colorPrimary: string;
  colorSecondary: string;
  perkLabel: string;
  unlockChapter?: number;
  costCoins?: number;
}

export type BoosterKind =
  | 'hammer'
  | 'rainbow'
  | 'extra_moves'
  | 'bomb'
  | 'compass';

export interface MemoryDef {
  id: string;
  title: string;
  chapterId: number;
  caption: string;
  dialogueSnippet: string;
  useSentImage: boolean;
  sceneColor: string;
  unlockHint: string;
}

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  target: number;
  rewardCoins: number;
  statKey:
    | 'levelsCompleted'
    | 'threeStars'
    | 'treasuresOpened'
    | 'retriesWon'
    | 'bossesDefeated'
    | 'memoriesUnlocked'
    | 'finalReunion';
}

export interface DailyMissionDef {
  id: string;
  title: string;
  target: number;
  rewardCoins: number;
  rewardBooster?: BoosterKind;
  statKey: 'dailyLevels' | 'dailyCrystals' | 'dailyThreeStars' | 'dailyBoosters' | 'dailyBoss';
}

export type GraphicsQuality = 'low' | 'medium' | 'high';
export type LanguageBalance = 'authentic' | 'more_tagalog' | 'more_english';

export interface SettingsState {
  playerName: string;
  masterVolume: number;
  musicVolume: number;
  sfxVolume: number;
  muted: boolean;
  graphics: GraphicsQuality;
  language: LanguageBalance;
}

export interface LevelProgress {
  stars: number;
  highScore: number;
  completed: boolean;
  attempts: number;
}

export interface SaveData {
  version: number;
  started: boolean;
  highestUnlockedLevel: number;
  currentMapChapter: number;
  coins: number;
  levelProgress: Record<number, LevelProgress>;
  boosters: Record<BoosterKind, number>;
  unlockedEquipment: string[];
  equipped: Partial<Record<EquipmentSlot, string>>;
  unlockedMemories: string[];
  openedChests: number[];
  claimedAchievements: string[];
  seenCutscenes: string[];
  stats: {
    levelsCompleted: number;
    threeStars: number;
    treasuresOpened: number;
    retriesWon: number;
    bossesDefeated: number;
    memoriesUnlocked: number;
    finalReunion: number;
    totalCrystalsMatched: number;
  };
  dailyReward: {
    lastClaimDate: string | null;
    streakDay: number; // 0..6 next day index
  };
  dailyMissions: {
    date: string;
    progress: Record<'dailyLevels' | 'dailyCrystals' | 'dailyThreeStars' | 'dailyBoosters' | 'dailyBoss', number>;
    claimed: string[];
  };
  settings: SettingsState;
}
