import {
  BlockerKind,
  BossConfig,
  ChapterDef,
  CollectibleItemType,
  GemType,
  LevelDef,
  LevelObjective,
} from '../types/game';

export const ALL_GEMS: GemType[] = [
  'red_crystal',
  'blue_gem',
  'green_leaf',
  'gold_star',
  'purple_stone',
  'explorer_badge',
];

export const TILE_LABELS: Record<GemType | CollectibleItemType, string> = {
  red_crystal: 'Adventure Crystals',
  blue_gem: 'Water Gems',
  green_leaf: 'Forest Leaves',
  gold_star: 'Golden Stars',
  purple_stone: 'Magical Stones',
  explorer_badge: 'Explorer Badges',
  wood: 'Driftwood Planks',
  rope: 'Adventure Ropes',
  key: 'Hidden Keys',
};

export const CHAPTERS: ChapterDef[] = [
  {
    id: 1,
    name: 'Palawan Island',
    subtitle: 'The Beginning',
    biomeSummary: 'Sunlit turquoise coves, coconut palms, and golden coral shores where Jeo meets Gehlee.',
    skyFrom: '#0ea5e9',
    skyTo: '#14b8a6',
    accentColor: '#f59e0b',
    pathColor: '#fef3c7',
    cardBg: 'from-teal-500/20 to-amber-500/20',
    chestLevel: 5,
    chestReward: {
      coins: 150,
      booster: 'hammer',
      boosterCount: 2,
      equipmentId: 'palawan_hat',
      memoryId: 'mem_first_adventure',
      label: 'Palawan Explorer Hat + 150 Coins',
    },
  },
  {
    id: 2,
    name: 'Enchanted Forest',
    subtitle: 'Whispering Canopy',
    biomeSummary: 'Glowing emerald ferns, ancient banyan roots, and playful forest spirits.',
    skyFrom: '#10b981',
    skyTo: '#047857',
    accentColor: '#84cc16',
    pathColor: '#dcfce7',
    cardBg: 'from-emerald-500/20 to-lime-500/20',
    chestLevel: 15,
    chestReward: {
      coins: 200,
      booster: 'bomb',
      boosterCount: 2,
      equipmentId: 'forest_backpack',
      memoryId: 'mem_funny_banter',
      label: 'Canopy Rucksack + 200 Coins',
    },
  },
  {
    id: 3,
    name: 'Crystal Valley',
    subtitle: 'Prism Cavern',
    biomeSummary: 'Echoing sunlit canyons filled with singing quartz and sparkling riverbeds.',
    skyFrom: '#06b6d4',
    skyTo: '#0284c7',
    accentColor: '#f97316',
    pathColor: '#cffafe',
    cardBg: 'from-cyan-500/20 to-sky-500/20',
    chestLevel: 25,
    chestReward: {
      coins: 250,
      booster: 'rainbow',
      boosterCount: 1,
      equipmentId: 'crystal_gloves',
      label: 'Prism Grip Gloves + Rainbow Crystal',
    },
  },
  {
    id: 4,
    name: 'Waterfall Kingdom',
    subtitle: 'Cascading Mist',
    biomeSummary: 'Terraced jade cliffs, rainbow spray bridges, and rushing river rapids.',
    skyFrom: '#0284c7',
    skyTo: '#0d9488',
    accentColor: '#fbbf24',
    pathColor: '#e0f2fe',
    cardBg: 'from-sky-500/20 to-teal-500/20',
    chestLevel: 35,
    chestReward: {
      coins: 300,
      booster: 'extra_moves',
      boosterCount: 2,
      equipmentId: 'reef_boots',
      memoryId: 'mem_first_picture',
      label: 'Tidewalker Boots + First Picture Memory',
    },
  },
  {
    id: 5,
    name: 'Forgotten Mountains',
    subtitle: 'Highland Trails',
    biomeSummary: 'Wind-carved stone ridges, cloud bridges, and buried explorer relics.',
    skyFrom: '#d97706',
    skyTo: '#78350f',
    accentColor: '#f59e0b',
    pathColor: '#fef3c7',
    cardBg: 'from-amber-500/20 to-orange-500/20',
    chestLevel: 45,
    chestReward: {
      coins: 350,
      booster: 'compass',
      boosterCount: 2,
      equipmentId: 'summit_shield',
      memoryId: 'mem_lost_map',
      label: 'Highland Shield + Lost Map Memory',
    },
  },
  {
    id: 6,
    name: 'The Dark Forest',
    subtitle: 'Lantern Path',
    biomeSummary: 'Twilight timberlands shrouded in drifting mist where courage lights the way.',
    skyFrom: '#1e293b',
    skyTo: '#0f172a',
    accentColor: '#fb923c',
    pathColor: '#cbd5e1',
    cardBg: 'from-slate-700/30 to-teal-900/30',
    chestLevel: 55,
    chestReward: {
      coins: 400,
      booster: 'bomb',
      boosterCount: 2,
      equipmentId: 'lantern_charm',
      label: 'Firefly Lantern Charm + 400 Coins',
    },
  },
  {
    id: 7,
    name: 'The Ancient Castle',
    subtitle: 'Stone Courtyards',
    biomeSummary: 'Ivy-draped stone keeps, secret iron gates, and echoing royal halls.',
    skyFrom: '#9a3412',
    skyTo: '#451a03',
    accentColor: '#fbbf24',
    pathColor: '#fde68a',
    cardBg: 'from-orange-700/25 to-amber-700/25',
    chestLevel: 65,
    chestReward: {
      coins: 450,
      booster: 'hammer',
      boosterCount: 3,
      equipmentId: 'knight_tunic',
      label: 'Island Vanguard Tunic + 450 Coins',
    },
  },
  {
    id: 8,
    name: 'The Frozen Kingdom',
    subtitle: 'Glacier Spire',
    biomeSummary: 'Shimmering aurora ice arches and crystal-clear frozen waterfalls.',
    skyFrom: '#0ea5e9',
    skyTo: '#1e3a8a',
    accentColor: '#38bdf8',
    pathColor: '#e0f2fe',
    cardBg: 'from-sky-400/25 to-blue-700/25',
    chestLevel: 75,
    chestReward: {
      coins: 500,
      booster: 'rainbow',
      boosterCount: 2,
      equipmentId: 'aurora_parka',
      label: 'Aurora Explorer Coat + 500 Coins',
    },
  },
  {
    id: 9,
    name: 'The Sky Kingdom',
    subtitle: 'Cloud Archipelago',
    biomeSummary: 'Floating sunlit islands, gentle trade winds, and golden star temples.',
    skyFrom: '#38bdf8',
    skyTo: '#f59e0b',
    accentColor: '#fde047',
    pathColor: '#fef9c3',
    cardBg: 'from-sky-400/25 to-amber-400/25',
    chestLevel: 85,
    chestReward: {
      coins: 600,
      booster: 'extra_moves',
      boosterCount: 3,
      equipmentId: 'sky_compass',
      memoryId: 'mem_promise',
      label: 'Skyward Compass + Promise Memory',
    },
  },
  {
    id: 10,
    name: "Gehlee's Hidden Kingdom",
    subtitle: 'Citadel of Dawn',
    biomeSummary: 'The radiant hidden sanctuary beyond the clouds where JeoLee finally reunites.',
    skyFrom: '#f43f5e',
    skyTo: '#f59e0b',
    accentColor: '#fef08a',
    pathColor: '#ffe4e6',
    cardBg: 'from-rose-500/25 to-amber-400/25',
    chestLevel: 95,
    chestReward: {
      coins: 800,
      booster: 'rainbow',
      boosterCount: 2,
      equipmentId: 'royal_bandana',
      label: 'Crimson Royal Bandana + 800 Coins',
    },
  },
];

const BOSS_CONFIGS: Record<number, BossConfig> = {
  10: {
    name: 'The Broken Bridge',
    title: 'Chapter 1 Obstacle',
    mechanic: 'bridge_build',
    description: 'Match tiles beside Driftwood Planks & Adventure Ropes to collect them and rebuild the bridge!',
    maxHp: 90,
    badgeText: 'Build the Bridge',
  },
  20: {
    name: 'The Forest Guardian',
    title: 'Chapter 2 Boss',
    mechanic: 'vine_guardian',
    description: 'Clear tangled vines and strike the Guardian using 4+ tile combos!',
    maxHp: 140,
    badgeText: 'Vines Grow When Unhit',
  },
  30: {
    name: 'The Dangerous River',
    title: 'Chapter 3 Boss',
    mechanic: 'rising_tide',
    description: 'Gather raft materials and calm the surging river tide before moves run out!',
    maxHp: 160,
    badgeText: 'Surging Rapids',
  },
  40: {
    name: 'The Mysterious Castle',
    title: 'Chapter 4 Boss',
    mechanic: 'castle_locks',
    description: 'Break padlocks and collect Hidden Keys to breach the outer gates!',
    maxHp: 180,
    badgeText: 'Unlock Iron Gates',
  },
  50: {
    name: 'The Hidden Key',
    title: 'Chapter 5 Boss',
    mechanic: 'buried_key',
    description: 'Excavate crates and stone blocks to rescue the Master Keys!',
    maxHp: 200,
    badgeText: 'Excavate Master Keys',
  },
  60: {
    name: 'The Shadow Creature',
    title: 'Chapter 6 Boss',
    mechanic: 'shadow_spread',
    description: 'Use Golden Stars and specials to dispel creeping shadow mist!',
    maxHp: 230,
    badgeText: 'Cleansing Light',
  },
  70: {
    name: 'The Frozen Gate',
    title: 'Chapter 7 Boss',
    mechanic: 'frozen_gate',
    description: 'Shatter thick ice barriers before the frost chills more tiles!',
    maxHp: 260,
    badgeText: 'Frost Surge',
  },
  80: {
    name: 'The Sky Guardian',
    title: 'Chapter 8 Boss',
    mechanic: 'sky_wind',
    description: 'Channel Wind & Star matches while gale gusts shift tiles every 3 turns!',
    maxHp: 290,
    badgeText: 'Sky Gale Gusts',
  },
  90: {
    name: "The Final Kingdom's Barrier",
    title: 'Chapter 9 Boss',
    mechanic: 'multi_barrier',
    description: 'Shatter multi-layered crystal seals guarding the Hidden Kingdom!',
    maxHp: 330,
    badgeText: 'Royal Seal Barrier',
  },
  100: {
    name: 'The Final Rescue',
    title: 'Grand Finale Boss',
    mechanic: 'final_rescue',
    description: 'Break every shadow lock, gather the final keys, and reunite Jeo & Gehlee!',
    maxHp: 400,
    badgeText: 'Final JeoLee Showdown',
  },
};

const CHAPTER_LEVEL_TITLES: Record<number, string[]> = {
  1: [
    'Sunny Shore Arrival',
    'Shells & Signals',
    'Coconut Grove',
    'Lagoon Footprints',
    'Hidden Cove Chest',
    'Tidepool Riddle',
    'Coral Stepping Stones',
    'Driftwood Trail',
    'Rope Knot Challenge',
    'The Broken Bridge',
  ],
  2: [
    'Canopy Entrance',
    'Dewdrop Leaves',
    'Mossy Archway',
    'Firefly Clearing',
    'Banyan Treasure',
    'Tangled Roots',
    'Whispering Vines',
    'Emerald Crossing',
    'Guardian Echoes',
    'The Forest Guardian',
  ],
  3: [
    'Quartz Gateway',
    'Prism Stream',
    'Singing Cavern',
    'Sunbeam Shafts',
    'Valley Chest',
    'Glittering Falls',
    'Amethyst Ridge',
    'Raft Timber',
    'Rapids Edge',
    'The Dangerous River',
  ],
  4: [
    'Mist Landing',
    'Jade Steps',
    'Rainbow Spray',
    'Cascade Terrace',
    'Waterfall Vault',
    'Twin Streams',
    'Stone Aqueduct',
    'Moat Bridge',
    'Outer Courtyard',
    'The Mysterious Castle',
  ],
  5: [
    'Foothill Camp',
    'Pine Switchback',
    'Cloud Overlook',
    'Breeze Ridge',
    'Summit Stash',
    'Cracked Mesa',
    'Echo Gorge',
    'Excavation Site',
    'Deep Vault',
    'The Hidden Key',
  ],
  6: [
    'Dusk Boundary',
    'Lantern Sparks',
    'Hollow Pines',
    'Misty Hollow',
    'Watchman Cache',
    'Creeping Fog',
    'Starlight Clearing',
    'Whispering Woods',
    'Shadow Edge',
    'The Shadow Creature',
  ],
  7: [
    'Ivy Ramparts',
    'Torch Hallway',
    'Shield Armory',
    'Courtyard Fountain',
    'Royal Pantry',
    'Locked Balcony',
    'Tapestry Gallery',
    'Chill Corridor',
    'Frost Archway',
    'The Frozen Gate',
  ],
  8: [
    'Snowflake Trail',
    'Glacier Crossing',
    'Icicle Bridge',
    'Aurora Overlook',
    'Icebound Chest',
    'Crystalline Steps',
    'Sleet Tunnel',
    'Updraft Cliff',
    'Cloudline Ascent',
    'The Sky Guardian',
  ],
  9: [
    'Zephyr Dock',
    'Sunbeam Spire',
    'Floating Gardens',
    'Starlight Bridge',
    'Celestial Cache',
    'Thunderhead Rim',
    'Gale Gate',
    'Prism Bastion',
    'Outer Seal',
    "The Final Kingdom's Barrier",
  ],
  10: [
    'Dawn Threshold',
    'Rose Petal Walk',
    'Golden Courtyard',
    'Memory Hall',
    'Royal Treasury',
    'Mirror Terrace',
    'Starlight Stair',
    'Inner Sanctum',
    'Heart of the Citadel',
    'The Final Rescue',
  ],
};

function buildBlockers(
  chapterId: number,
  levelInChapter: number,
  isBoss: boolean
): Array<{ row: number; col: number; blocker: BlockerKind; hp: number }> {
  const result: Array<{ row: number; col: number; blocker: BlockerKind; hp: number }> = [];
  if (chapterId === 1 && levelInChapter <= 2) return result;

  const blockerPool: BlockerKind[] =
    chapterId === 1
      ? ['crate']
      : chapterId === 2
      ? ['vine', 'crate']
      : chapterId === 3
      ? ['stone', 'crate']
      : chapterId === 4
      ? ['lock', 'crate']
      : chapterId === 5
      ? ['stone', 'crate']
      : chapterId === 6
      ? ['shadow', 'vine']
      : chapterId === 7
      ? ['lock', 'stone']
      : chapterId === 8
      ? ['ice', 'stone']
      : chapterId === 9
      ? ['ice', 'lock']
      : ['shadow', 'ice', 'lock'];

  if (isBoss) {
    if (chapterId === 1) {
      // Rocks blocking river crossing columns
      [
        [5, 2],
        [5, 5],
        [6, 3],
        [6, 4],
      ].forEach(([r, c]) => result.push({ row: r, col: c, blocker: 'crate', hp: 1 }));
    } else if (chapterId === 2) {
      [
        [2, 2],
        [2, 5],
        [3, 3],
        [3, 4],
        [5, 2],
        [5, 5],
      ].forEach(([r, c]) => result.push({ row: r, col: c, blocker: 'vine', hp: 1 }));
    } else if (chapterId === 3) {
      for (let c = 1; c < 7; c++) {
        result.push({ row: 6, col: c, blocker: c % 2 === 0 ? 'stone' : 'crate', hp: 1 });
      }
    } else if (chapterId === 4 || chapterId === 7 || chapterId === 9) {
      [
        [2, 2],
        [2, 5],
        [4, 1],
        [4, 6],
        [5, 3],
        [5, 4],
      ].forEach(([r, c]) => result.push({ row: r, col: c, blocker: 'lock', hp: chapterId >= 7 ? 2 : 1 }));
    } else if (chapterId === 5) {
      for (let r = 4; r <= 6; r++) {
        for (let c = 2; c <= 5; c++) {
          result.push({ row: r, col: c, blocker: (r + c) % 2 === 0 ? 'stone' : 'crate', hp: 1 });
        }
      }
    } else if (chapterId === 6) {
      for (let c = 1; c <= 6; c++) {
        result.push({ row: 3, col: c, blocker: 'shadow', hp: 1 });
        if (c % 2 === 0) result.push({ row: 5, col: c, blocker: 'shadow', hp: 1 });
      }
    } else if (chapterId === 8) {
      for (let c = 1; c <= 6; c++) {
        result.push({ row: 2, col: c, blocker: 'ice', hp: 2 });
        result.push({ row: 5, col: c, blocker: 'ice', hp: 1 });
      }
    } else {
      // Lv 100 Final Rescue fortress pattern
      [
        [2, 2],
        [2, 5],
        [3, 3],
        [3, 4],
        [4, 2],
        [4, 5],
        [5, 3],
        [5, 4],
      ].forEach(([r, c], idx) =>
        result.push({
          row: r,
          col: c,
          blocker: idx % 3 === 0 ? 'lock' : idx % 3 === 1 ? 'shadow' : 'ice',
          hp: 2,
        })
      );
    }
    return result;
  }

  // Deterministic interesting blocker geometry per level
  const count = Math.min(10, 2 + Math.floor((chapterId + levelInChapter) / 2));
  for (let i = 0; i < count; i++) {
    const row = 2 + ((levelInChapter * 3 + i * 2) % 5);
    const col = 1 + ((chapterId * 2 + i * 3 + levelInChapter) % 6);
    if (!result.some((b) => b.row === row && b.col === col)) {
      const blocker = blockerPool[(i + levelInChapter) % blockerPool.length];
      const hp = chapterId >= 7 && (blocker === 'ice' || blocker === 'stone') ? 2 : 1;
      result.push({ row, col, blocker, hp });
    }
  }
  return result;
}

function createLevel(id: number): LevelDef {
  const chapterId = Math.ceil(id / 10);
  const levelInChapter = ((id - 1) % 10) + 1;
  const isBoss = levelInChapter === 10;
  const title = CHAPTER_LEVEL_TITLES[chapterId]?.[levelInChapter - 1] ?? `Stage ${id}`;

  // Chapter 1 starts friendly with 5 gem colors; later chapters use all 6
  const allowedGems: GemType[] =
    chapterId === 1 && levelInChapter <= 4
      ? ['red_crystal', 'blue_gem', 'green_leaf', 'gold_star', 'purple_stone']
      : ALL_GEMS;

  const presetBlockers = buildBlockers(chapterId, levelInChapter, isBoss);
  const objectives: LevelObjective[] = [];
  const spawnCollectibles: CollectibleItemType[] = [];

  if (isBoss) {
    const boss = BOSS_CONFIGS[id];
    objectives.push({
      kind: 'boss_hp',
      label: `Defeat ${boss.name}`,
      target: boss.maxHp,
    });

    if (id === 10) {
      spawnCollectibles.push('wood', 'rope');
      objectives.push({ kind: 'wood', label: 'Driftwood Planks', target: 3 });
      objectives.push({ kind: 'rope', label: 'Adventure Ropes', target: 2 });
    } else if (id === 30) {
      spawnCollectibles.push('wood', 'rope');
      objectives.push({ kind: 'wood', label: 'Raft Planks', target: 3 });
      objectives.push({ kind: 'blue_gem', label: 'Calm Water Gems', target: 16 });
    } else if (id === 40 || id === 50 || id === 100) {
      spawnCollectibles.push('key');
      objectives.push({
        kind: 'key',
        label: id === 100 ? 'Citadel Master Keys' : 'Hidden Keys',
        target: id === 100 ? 3 : 2,
      });
    } else if (id === 20) {
      objectives.push({ kind: 'green_leaf', label: 'Forest Leaves', target: 18 });
    } else if (id === 60) {
      objectives.push({ kind: 'gold_star', label: 'Golden Stars', target: 20 });
    } else if (id === 70) {
      objectives.push({ kind: 'blockers', label: 'Shatter Ice Gates', target: Math.max(6, presetBlockers.length) });
    } else if (id === 80) {
      objectives.push({ kind: 'explorer_badge', label: 'Sky Badges', target: 18 });
    } else if (id === 90) {
      objectives.push({ kind: 'purple_stone', label: 'Royal Seals', target: 22 });
    }

    const moves = id === 10 ? 26 : id === 100 ? 32 : 25 + Math.floor(chapterId / 2);
    const baseScore = 1800 + id * 65;

    return {
      id,
      chapterId,
      levelInChapter,
      title,
      subtitle: boss.title,
      moves,
      starThresholds: [baseScore, Math.round(baseScore * 1.45), Math.round(baseScore * 1.95)],
      objectives,
      allowedGems,
      presetBlockers,
      spawnCollectibles: spawnCollectibles.length ? spawnCollectibles : undefined,
      isBoss: true,
      boss,
      coinReward: 120 + chapterId * 25,
      unlockEquipmentId:
        id === 10
          ? 'river_rope_belt'
          : id === 30
          ? 'crystal_compass_tool'
          : id === 60
          ? 'shadow_cloak'
          : id === 100
          ? 'jeolee_crown_pin'
          : undefined,
      unlockMemoryId:
        id === 10
          ? 'mem_broken_bridge'
          : id === 20
          ? 'mem_forest_guardian'
          : id === 50
          ? 'mem_hidden_key'
          : id === 100
          ? 'mem_final_reunion'
          : undefined,
    };
  }

  // Regular levels 1-9 in each chapter with varied, meaningful objectives
  const primaryGem = allowedGems[(id - 1) % allowedGems.length];
  const secondaryGem = allowedGems[(id + 2) % allowedGems.length];
  const baseQty = 10 + chapterId * 2 + levelInChapter;

  if (id === 1) {
    objectives.push({ kind: 'blue_gem', label: 'Water Gems', target: 12 });
    objectives.push({ kind: 'gold_star', label: 'Golden Stars', target: 8 });
  } else if (id === 2) {
    objectives.push({ kind: 'red_crystal', label: 'Adventure Crystals', target: 14 });
    objectives.push({ kind: 'green_leaf', label: 'Forest Leaves', target: 12 });
  } else if (levelInChapter === 4 || levelInChapter === 8) {
    // Wood/Rope/Key collection levels
    const item: CollectibleItemType =
      chapterId <= 2 ? (levelInChapter === 4 ? 'wood' : 'rope') : 'key';
    spawnCollectibles.push(item);
    objectives.push({
      kind: item,
      label: TILE_LABELS[item],
      target: chapterId >= 6 ? 3 : 2,
    });
    objectives.push({
      kind: primaryGem,
      label: TILE_LABELS[primaryGem],
      target: Math.max(12, baseQty - 2),
    });
  } else if (presetBlockers.length >= 4 && levelInChapter % 3 === 0) {
    objectives.push({
      kind: 'blockers',
      label: 'Clear Obstacles',
      target: presetBlockers.length,
    });
    objectives.push({
      kind: primaryGem,
      label: TILE_LABELS[primaryGem],
      target: baseQty,
    });
  } else {
    objectives.push({
      kind: primaryGem,
      label: TILE_LABELS[primaryGem],
      target: baseQty,
    });
    if (levelInChapter >= 3) {
      objectives.push({
        kind: secondaryGem,
        label: TILE_LABELS[secondaryGem],
        target: Math.max(10, Math.round(baseQty * 0.75)),
      });
    }
  }

  const moves = Math.max(16, 22 - Math.floor(levelInChapter / 3) + Math.floor(chapterId / 3));
  const baseScore = 950 + id * 55;

  return {
    id,
    chapterId,
    levelInChapter,
    title,
    subtitle: `Chapter ${chapterId} · Stage ${levelInChapter}`,
    moves,
    starThresholds: [baseScore, Math.round(baseScore * 1.45), Math.round(baseScore * 1.9)],
    objectives,
    allowedGems,
    presetBlockers,
    spawnCollectibles: spawnCollectibles.length ? spawnCollectibles : undefined,
    isBoss: false,
    coinReward: 40 + chapterId * 8 + levelInChapter * 2,
    unlockMemoryId: id === 1 ? 'mem_first_meeting' : undefined,
  };
}

export const LEVELS: LevelDef[] = Array.from({ length: 100 }, (_, i) => createLevel(i + 1));

export function getLevelById(id: number): LevelDef {
  return LEVELS[Math.max(0, Math.min(99, id - 1))];
}

export function getChapterById(id: number): ChapterDef {
  return CHAPTERS[Math.max(0, Math.min(9, id - 1))];
}
