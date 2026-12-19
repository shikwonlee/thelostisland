import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Compass,
  Flame,
  Hammer,
  Heart,
  HelpCircle,
  Pause,
  Plus,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Star,
  Trophy,
  X,
} from 'lucide-react';
import { soundEngine } from '../audio/soundEngine';
import { getChapterById, TILE_LABELS } from '../data/chaptersAndLevels';
import { BOOSTER_META } from '../data/equipmentAndMeta';
import {
  BlockerKind,
  BoosterKind,
  CollectibleItemType,
  GemType,
  GraphicsQuality,
  LevelDef,
  ObjectiveKind,
  SpecialKind,
  TileCell,
  TileKind,
} from '../types/game';
import { BiomeScene } from './BiomeScene';
import { BossEmblem, GehleeSprite, JeoSprite } from './CharacterSprites';
import { TileIcon } from './TileIcon';

const GRID_SIZE = 8;

interface Match3BoardProps {
  level: LevelDef;
  boosters: Record<BoosterKind, number>;
  coins: number;
  graphics: GraphicsQuality;
  equipped: Record<string, string | undefined>;
  onUseBooster: (booster: BoosterKind, boughtWithCoins: boolean, cost: number) => void;
  onExitToMap: () => void;
  onOpenGuide?: () => void;
  onLevelComplete: (result: {
    levelId: number;
    score: number;
    stars: number;
    tilesMatched: number;
    usedBooster: boolean;
  }) => void;
  onLevelFail: (levelId: number) => void;
}

interface ParticleBurst {
  id: number;
  row: number;
  col: number;
  color: string;
}

interface FloatingText {
  id: number;
  text: string;
  row: number;
  col: number;
}

interface ShockwaveRing {
  id: number;
  row: number;
  col: number;
  color: string;
}

interface LaserBeam {
  id: number;
  axis: 'row' | 'col';
  index: number;
  color: string;
}

interface HypeBanner {
  id: number;
  title: string;
  subtitle?: string;
}

const JEOLEE_HYPE_QUOTES = [
  'Jeo: "Uy, ang bilis ng kamay mo! Kaya natin ’to!"',
  'Gehlee: "Omo! Ang galing mo naman!! Keep going!"',
  'Jeo: "Grabe solid! Para kay Gehlee, all out na!"',
  'Gehlee: "Wait, are you showing off for me? Haha!"',
  'Jeo: "Boom!! Lodi ka talaga, tara na!"',
  'Gehlee: "Kaya natin ’to together! Fighting!"',
];

let tileCounter = 1;
function nextTileId(): string {
  return `t_${tileCounter++}`;
}

function isGem(kind: TileKind): kind is GemType {
  return kind !== 'wood' && kind !== 'rope' && kind !== 'key';
}

function isCollectible(kind: TileKind): kind is CollectibleItemType {
  return kind === 'wood' || kind === 'rope' || kind === 'key';
}

function gemColorHex(kind: TileKind): string {
  switch (kind) {
    case 'red_crystal':
      return '#ef4444';
    case 'blue_gem':
      return '#0ea5e9';
    case 'green_leaf':
      return '#22c55e';
    case 'gold_star':
      return '#f59e0b';
    case 'purple_stone':
      return '#a855f7';
    case 'explorer_badge':
      return '#14b8a6';
    default:
      return '#fbbf24';
  }
}

function canSwapCells(a: TileCell, b: TileCell): boolean {
  if (a.blocker === 'lock' || a.blocker === 'stone' || a.blocker === 'crate') return false;
  if (b.blocker === 'lock' || b.blocker === 'stone' || b.blocker === 'crate') return false;
  if (a.blocker === 'ice' || a.blocker === 'vine' || a.blocker === 'shadow') return false;
  if (b.blocker === 'ice' || b.blocker === 'vine' || b.blocker === 'shadow') return false;
  return true;
}

interface MatchGroup {
  cells: Array<{ r: number; c: number }>;
  kind: TileKind;
  specialCreate?: SpecialKind;
  anchor?: { r: number; c: number };
}

function findMatches(board: TileCell[][]): MatchGroup[] {
  const horizRuns: Array<{ cells: Array<{ r: number; c: number }>; kind: GemType }> = [];
  const vertRuns: Array<{ cells: Array<{ r: number; c: number }>; kind: GemType }> = [];

  for (let r = 0; r < GRID_SIZE; r++) {
    let c = 0;
    while (c < GRID_SIZE) {
      const cell = board[r][c];
      if (!isGem(cell.kind) || cell.special === 'rainbow' || cell.blocker === 'crate' || cell.blocker === 'stone') {
        c++;
        continue;
      }
      let end = c + 1;
      while (
        end < GRID_SIZE &&
        board[r][end].kind === cell.kind &&
        board[r][end].special !== 'rainbow' &&
        board[r][end].blocker !== 'crate' &&
        board[r][end].blocker !== 'stone'
      ) {
        end++;
      }
      if (end - c >= 3) {
        const cells: Array<{ r: number; c: number }> = [];
        for (let k = c; k < end; k++) cells.push({ r, c: k });
        horizRuns.push({ cells, kind: cell.kind });
      }
      c = end;
    }
  }

  for (let c = 0; c < GRID_SIZE; c++) {
    let r = 0;
    while (r < GRID_SIZE) {
      const cell = board[r][c];
      if (!isGem(cell.kind) || cell.special === 'rainbow' || cell.blocker === 'crate' || cell.blocker === 'stone') {
        r++;
        continue;
      }
      let end = r + 1;
      while (
        end < GRID_SIZE &&
        board[end][c].kind === cell.kind &&
        board[end][c].special !== 'rainbow' &&
        board[end][c].blocker !== 'crate' &&
        board[end][c].blocker !== 'stone'
      ) {
        end++;
      }
      if (end - r >= 3) {
        const cells: Array<{ r: number; c: number }> = [];
        for (let k = r; k < end; k++) cells.push({ r: k, c });
        vertRuns.push({ cells, kind: cell.kind });
      }
      r = end;
    }
  }

  const groups: MatchGroup[] = [];
  const usedVert = new Set<number>();

  for (const h of horizRuns) {
    let merged = false;
    for (let vi = 0; vi < vertRuns.length; vi++) {
      if (usedVert.has(vi)) continue;
      const v = vertRuns[vi];
      if (h.kind !== v.kind) continue;
      const intersection = h.cells.find((hc) => v.cells.some((vc) => vc.r === hc.r && vc.c === hc.c));
      if (intersection) {
        usedVert.add(vi);
        merged = true;
        const map = new Map<string, { r: number; c: number }>();
        [...h.cells, ...v.cells].forEach((p) => map.set(`${p.r},${p.c}`, p));
        const all = Array.from(map.values());
        const specialCreate: SpecialKind =
          h.cells.length >= 5 || v.cells.length >= 5 ? 'rainbow' : 'bomb';
        groups.push({
          cells: all,
          kind: h.kind,
          specialCreate,
          anchor: intersection,
        });
        break;
      }
    }
    if (!merged) {
      let specialCreate: SpecialKind | undefined;
      if (h.cells.length >= 5) specialCreate = 'rainbow';
      else if (h.cells.length === 4) specialCreate = 'col_stripe';
      groups.push({
        cells: h.cells,
        kind: h.kind,
        specialCreate,
        anchor: h.cells[Math.floor(h.cells.length / 2)],
      });
    }
  }

  vertRuns.forEach((v, vi) => {
    if (usedVert.has(vi)) return;
    let specialCreate: SpecialKind | undefined;
    if (v.cells.length >= 5) specialCreate = 'rainbow';
    else if (v.cells.length === 4) specialCreate = 'row_stripe';
    groups.push({
      cells: v.cells,
      kind: v.kind,
      specialCreate,
      anchor: v.cells[Math.floor(v.cells.length / 2)],
    });
  });

  // Also detect 2x2 Box Matches ("4 pari na box") -> creates Seeker Star!
  const covered = new Set<string>();
  groups.forEach((g) => g.cells.forEach((p) => covered.add(`${p.r},${p.c}`)));

  for (let r = 0; r < GRID_SIZE - 1; r++) {
    for (let c = 0; c < GRID_SIZE - 1; c++) {
      const tl = board[r][c];
      const tr = board[r][c + 1];
      const bl = board[r + 1][c];
      const br = board[r + 1][c + 1];
      if (!isGem(tl.kind) || tl.special === 'rainbow') continue;
      if ([tl, tr, bl, br].some((x) => x.blocker === 'crate' || x.blocker === 'stone' || x.special === 'rainbow')) {
        continue;
      }
      if (tr.kind === tl.kind && bl.kind === tl.kind && br.kind === tl.kind) {
        const boxCoords = [
          { r, c },
          { r, c: c + 1 },
          { r: r + 1, c },
          { r: r + 1, c: c + 1 },
        ];
        const allCovered = boxCoords.every((p) => covered.has(`${p.r},${p.c}`));
        if (!allCovered) {
          boxCoords.forEach((p) => covered.add(`${p.r},${p.c}`));
          groups.push({
            cells: boxCoords,
            kind: tl.kind,
            specialCreate: 'seeker',
            anchor: { r, c },
          });
        }
      }
    }
  }

  return groups;
}

function findValidMoves(board: TileCell[][]): Array<[{ r: number; c: number }, { r: number; c: number }]> {
  const valid: Array<[{ r: number; c: number }, { r: number; c: number }]> = [];
  const dirs = [
    [0, 1],
    [1, 0],
  ];

  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      for (const [dr, dc] of dirs) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr >= GRID_SIZE || nc >= GRID_SIZE) continue;
        const a = board[r][c];
        const b = board[nr][nc];
        if (!canSwapCells(a, b)) continue;
        if (a.special === 'rainbow' || b.special === 'rainbow' || a.special === 'seeker' || b.special === 'seeker') {
          valid.push([{ r, c }, { r: nr, c: nc }]);
          continue;
        }
        if (a.special !== 'none' && b.special !== 'none') {
          valid.push([{ r, c }, { r: nr, c: nc }]);
          continue;
        }
        // Test swap
        const clone = board.map((row) => row.slice());
        clone[r][c] = b;
        clone[nr][nc] = a;
        if (findMatches(clone).length > 0) {
          valid.push([{ r, c }, { r: nr, c: nc }]);
        }
      }
    }
  }
  return valid;
}

function createInitialBoard(level: LevelDef): TileCell[][] {
  const gems = level.allowedGems;
  const board: TileCell[][] = [];

  for (let r = 0; r < GRID_SIZE; r++) {
    const row: TileCell[] = [];
    for (let c = 0; c < GRID_SIZE; c++) {
      let pick = gems[Math.floor(Math.random() * gems.length)];
      let tries = 0;
      while (tries < 18) {
        const left2 = c >= 2 && row[c - 1].kind === pick && row[c - 2].kind === pick;
        const up2 = r >= 2 && board[r - 1][c].kind === pick && board[r - 2][c].kind === pick;
        const box2x2 =
          r >= 1 &&
          c >= 1 &&
          row[c - 1].kind === pick &&
          board[r - 1][c].kind === pick &&
          board[r - 1][c - 1].kind === pick;
        if (!left2 && !up2 && !box2x2) break;
        pick = gems[Math.floor(Math.random() * gems.length)];
        tries++;
      }
      row.push({
        id: nextTileId(),
        kind: pick,
        special: 'none',
        blocker: 'none',
        blockerHp: 0,
      });
    }
    board.push(row);
  }

  // Apply preset blockers
  for (const b of level.presetBlockers) {
    if (b.row >= 0 && b.row < GRID_SIZE && b.col >= 0 && b.col < GRID_SIZE) {
      board[b.row][b.col].blocker = b.blocker;
      board[b.row][b.col].blockerHp = b.hp;
    }
  }

  // Place initial collectible(s) in reachable rows 1-3 if level needs wood/rope/key
  if (level.spawnCollectibles && level.spawnCollectibles.length > 0) {
    const spots = [
      { r: 1, c: 2 },
      { r: 2, c: 5 },
      { r: 1, c: 5 },
      { r: 2, c: 2 },
    ];
    level.spawnCollectibles.forEach((item, idx) => {
      const spot = spots[idx % spots.length];
      if (board[spot.r][spot.c].blocker === 'none') {
        board[spot.r][spot.c] = {
          id: nextTileId(),
          kind: item,
          special: 'none',
          blocker: 'none',
          blockerHp: 0,
        };
      }
    });
  }

  // Ensure at least 1 valid move
  if (findValidMoves(board).length === 0) {
    return createInitialBoard(level);
  }

  return board;
}

export const Match3Board: React.FC<Match3BoardProps> = ({
  level,
  boosters,
  coins,
  graphics,
  equipped,
  onUseBooster,
  onExitToMap,
  onOpenGuide,
  onLevelComplete,
  onLevelFail,
}) => {
  const chapter = useMemo(() => getChapterById(level.chapterId), [level.chapterId]);

  const [board, setBoard] = useState<TileCell[][]>(() => createInitialBoard(level));
  const [movesLeft, setMovesLeft] = useState(level.moves);
  const [score, setScore] = useState(0);
  const [progress, setProgress] = useState<Record<ObjectiveKind, number>>(() => {
    const init: Partial<Record<ObjectiveKind, number>> = {};
    level.objectives.forEach((o) => {
      init[o.kind] = 0;
    });
    return init as Record<ObjectiveKind, number>;
  });

  const [selected, setSelected] = useState<{ r: number; c: number } | null>(null);
  const [busy, setBusy] = useState(false);
  const [activeBooster, setActiveBooster] = useState<BoosterKind | null>(null);
  const [buyPromptBooster, setBuyPromptBooster] = useState<BoosterKind | null>(null);
  const [hintCells, setHintCells] = useState<Array<{ r: number; c: number }>>([]);
  const [particles, setParticles] = useState<ParticleBurst[]>([]);
  const [floats, setFloats] = useState<FloatingText[]>([]);
  const [rings, setRings] = useState<ShockwaveRing[]>([]);
  const [beams, setBeams] = useState<LaserBeam[]>([]);
  const [hypeBanner, setHypeBanner] = useState<HypeBanner | null>(null);
  const [hypeMeter, setHypeMeter] = useState(0);
  const [feverFlash, setFeverFlash] = useState(false);
  const [cheerQuote, setCheerQuote] = useState('Jeo: "Tara! Slide o tap para mag-pair!"');
  const [dragState, setDragState] = useState<{
    r: number;
    c: number;
    startX: number;
    startY: number;
    dx: number;
    dy: number;
  } | null>(null);
  const [shaking, setShaking] = useState(false);
  const [paused, setPaused] = useState(false);
  const [outcome, setOutcome] = useState<'playing' | 'won' | 'lost'>('playing');
  const [turnsTaken, setTurnsTaken] = useState(0);
  const [bossBannerMsg, setBossBannerMsg] = useState<string | null>(
    level.isBoss && level.boss ? level.boss.description : null
  );
  const [usedBoosterFlag, setUsedBoosterFlag] = useState(false);
  const [totalMatchedCount, setTotalMatchedCount] = useState(0);

  const outcomeReportedRef = useRef(false);
  const burstIdRef = useRef(1);
  const hypeRef = useRef(0);

  const bossHpTarget = level.boss?.maxHp ?? 0;
  const bossDamageDealt = progress.boss_hp ?? 0;
  const bossHpRemaining = Math.max(0, bossHpTarget - bossDamageDealt);

  const allObjectivesMet = useMemo(() => {
    return level.objectives.every((obj) => (progress[obj.kind] ?? 0) >= obj.target);
  }, [level.objectives, progress]);

  const earnedStars = useMemo(() => {
    const [s1, s2, s3] = level.starThresholds;
    if (score >= s3) return 3;
    if (score >= s2) return 2;
    if (score >= s1 || allObjectivesMet) return Math.max(1, score >= s2 ? 2 : 1);
    return 1;
  }, [score, level.starThresholds, allObjectivesMet]);

  // Check win/loss whenever board settles
  useEffect(() => {
    if (busy || outcome !== 'playing') return;
    if (allObjectivesMet) {
      setOutcome('won');
      soundEngine.playVictory();
      if (!outcomeReportedRef.current) {
        outcomeReportedRef.current = true;
        const moveBonus = movesLeft * 120;
        const finalScore = score + moveBonus;
        const [s1, s2, s3] = level.starThresholds;
        const stars = finalScore >= s3 ? 3 : finalScore >= s2 ? 2 : finalScore >= s1 ? 2 : 1;
        setScore(finalScore);
        onLevelComplete({
          levelId: level.id,
          score: finalScore,
          stars,
          tilesMatched: totalMatchedCount,
          usedBooster: usedBoosterFlag,
        });
      }
    } else if (movesLeft <= 0) {
      setOutcome('lost');
      soundEngine.playFail();
      if (!outcomeReportedRef.current) {
        outcomeReportedRef.current = true;
        onLevelFail(level.id);
      }
    }
  }, [
    allObjectivesMet,
    busy,
    level.id,
    level.starThresholds,
    movesLeft,
    onLevelComplete,
    onLevelFail,
    outcome,
    score,
    totalMatchedCount,
    usedBoosterFlag,
  ]);

  const spawnFloat = useCallback((text: string, row: number, col: number) => {
    const id = burstIdRef.current++;
    setFloats((prev) => [...prev.slice(-4), { id, text, row, col }]);
    window.setTimeout(() => {
      setFloats((prev) => prev.filter((f) => f.id !== id));
    }, 950);
  }, []);

  const spawnBurst = useCallback(
    (cells: Array<{ r: number; c: number }>, grid: TileCell[][]) => {
      if (graphics === 'low') return;
      const maxBursts = graphics === 'high' ? 8 : 4;
      const chosen = cells.slice(0, maxBursts).map((cell) => ({
        id: burstIdRef.current++,
        row: cell.r,
        col: cell.c,
        color: gemColorHex(grid[cell.r][cell.c]?.kind ?? 'gold_star'),
      }));
      setParticles((prev) => [...prev.slice(-14), ...chosen]);
      window.setTimeout(() => {
        const ids = new Set(chosen.map((c) => c.id));
        setParticles((prev) => prev.filter((p) => !ids.has(p.id)));
      }, 360);
    },
    [graphics]
  );

  const triggerShake = useCallback(() => {
    if (graphics === 'low') return;
    setShaking(true);
    window.setTimeout(() => setShaking(false), 260);
  }, [graphics]);

  const spawnRing = useCallback((row: number, col: number, color: string) => {
    if (graphics === 'low') return;
    const id = burstIdRef.current++;
    setRings((prev) => [...prev.slice(-5), { id, row, col, color }]);
    window.setTimeout(() => {
      setRings((prev) => prev.filter((r) => r.id !== id));
    }, 440);
  }, [graphics]);

  const spawnBeam = useCallback((axis: 'row' | 'col', index: number, color: string) => {
    if (graphics === 'low') return;
    const id = burstIdRef.current++;
    setBeams((prev) => [...prev.slice(-5), { id, axis, index, color }]);
    window.setTimeout(() => {
      setBeams((prev) => prev.filter((b) => b.id !== id));
    }, 340);
  }, [graphics]);

  const triggerHypeBanner = useCallback((title: string, subtitle?: string) => {
    const id = burstIdRef.current++;
    setHypeBanner({ id, title, subtitle });
    window.setTimeout(() => {
      setHypeBanner((curr) => (curr?.id === id ? null : curr));
    }, 850);
  }, []);

  const countRemainingCollectiblesOnBoard = (grid: TileCell[][], item: CollectibleItemType): number => {
    let n = 0;
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        if (grid[r][c].kind === item) n++;
      }
    }
    return n;
  };

  // Resolve clearing, special chain reactions, gravity, and cascades
  const runResolutionCycle = useCallback(
    async (
      startGrid: TileCell[][],
      initialSpecialBurst?: Array<{ r: number; c: number }>,
      swapAnchor?: { r: number; c: number }
    ) => {
      setBusy(true);
      let grid: TileCell[][] = startGrid.map((row) =>
        row.map((cell) => ({ ...cell, fresh: false, clearing: false }))
      );
      let combo = 0;
      let cycleBossHit = false;
      let cycleMatchedTotal = 0;

      const progDelta: Partial<Record<ObjectiveKind, number>> = {};
      const addProg = (k: ObjectiveKind, amt: number) => {
        progDelta[k] = (progDelta[k] ?? 0) + amt;
      };

      const expandSpecials = (
        toClear: Set<string>,
        g: TileCell[][],
        visitedSpecials: Set<string>
      ) => {
        const queue = Array.from(toClear);
        while (queue.length > 0) {
          const key = queue.shift()!;
          if (visitedSpecials.has(key)) continue;
          const [rs, cs] = key.split(',').map(Number);
          const cell = g[rs]?.[cs];
          if (!cell || cell.special === 'none') continue;
          visitedSpecials.add(key);

          if (cell.special === 'row_stripe') {
            soundEngine.playSpecial();
            spawnBeam('row', rs, gemColorHex(cell.kind));
            for (let cc = 0; cc < GRID_SIZE; cc++) {
              const k = `${rs},${cc}`;
              if (!toClear.has(k)) {
                toClear.add(k);
                queue.push(k);
              }
            }
          } else if (cell.special === 'col_stripe') {
            soundEngine.playSpecial();
            spawnBeam('col', cs, gemColorHex(cell.kind));
            for (let rr = 0; rr < GRID_SIZE; rr++) {
              const k = `${rr},${cs}`;
              if (!toClear.has(k)) {
                toClear.add(k);
                queue.push(k);
              }
            }
          } else if (cell.special === 'bomb') {
            soundEngine.playBomb();
            triggerShake();
            spawnRing(rs, cs, '#f97316');
            for (let dr = -1; dr <= 1; dr++) {
              for (let dc = -1; dc <= 1; dc++) {
                const rr = rs + dr;
                const cc = cs + dc;
                if (rr >= 0 && rr < GRID_SIZE && cc >= 0 && cc < GRID_SIZE) {
                  const k = `${rr},${cc}`;
                  if (!toClear.has(k)) {
                    toClear.add(k);
                    queue.push(k);
                  }
                }
              }
            }
          } else if (cell.special === 'seeker') {
            soundEngine.playSeeker();
            spawnRing(rs, cs, '#fde047');
            // Find best target: blocker > collectible > incomplete objective gem > random
            let targetPos: { r: number; c: number } | null = null;
            const neededSet = new Set(
              level.objectives.filter((o) => (progress[o.kind] ?? 0) < o.target).map((o) => o.kind)
            );
            const blockerCells: Array<{ r: number; c: number }> = [];
            const collectibleCells: Array<{ r: number; c: number }> = [];
            const objectiveCells: Array<{ r: number; c: number }> = [];
            const openCells: Array<{ r: number; c: number }> = [];
            for (let rr = 0; rr < GRID_SIZE; rr++) {
              for (let cc = 0; cc < GRID_SIZE; cc++) {
                const candKey = `${rr},${cc}`;
                if (toClear.has(candKey)) continue;
                const cand = g[rr][cc];
                if (cand.blocker !== 'none') blockerCells.push({ r: rr, c: cc });
                else if (isCollectible(cand.kind)) collectibleCells.push({ r: rr, c: cc });
                else if (neededSet.has(cand.kind as ObjectiveKind)) objectiveCells.push({ r: rr, c: cc });
                else openCells.push({ r: rr, c: cc });
              }
            }
            const pool =
              blockerCells.length > 0
                ? blockerCells
                : collectibleCells.length > 0
                ? collectibleCells
                : objectiveCells.length > 0
                ? objectiveCells
                : openCells;
            if (pool.length > 0) {
              targetPos = pool[Math.floor(Math.random() * pool.length)];
              const tk = `${targetPos.r},${targetPos.c}`;
              toClear.add(tk);
              queue.push(tk);
              spawnRing(targetPos.r, targetPos.c, '#fbbf24');
              spawnFloat('Star Strike!', targetPos.r, targetPos.c);
            }
          } else if (cell.special === 'rainbow') {
            soundEngine.playSpecial();
            triggerShake();
            spawnRing(rs, cs, '#a855f7');
            const targetKind = level.allowedGems[Math.floor(Math.random() * level.allowedGems.length)];
            for (let rr = 0; rr < GRID_SIZE; rr++) {
              for (let cc = 0; cc < GRID_SIZE; cc++) {
                if (g[rr][cc].kind === targetKind) {
                  const k = `${rr},${cc}`;
                  if (!toClear.has(k)) {
                    toClear.add(k);
                    queue.push(k);
                  }
                }
              }
            }
          }
        }
      };

      const sleep = (ms: number) => new Promise((res) => window.setTimeout(res, ms));

      let forcedFirstBurst = initialSpecialBurst;

      while (true) {
        const matches = findMatches(grid);
        if (matches.length === 0 && (!forcedFirstBurst || forcedFirstBurst.length === 0)) {
          break;
        }

        combo++;
        const toClear = new Set<string>();
        const spawns: Array<{ r: number; c: number; kind: TileKind; special: SpecialKind }> = [];

        if (forcedFirstBurst && forcedFirstBurst.length > 0) {
          forcedFirstBurst.forEach((p) => toClear.add(`${p.r},${p.c}`));
          forcedFirstBurst = undefined;
        }

        for (const grp of matches) {
          grp.cells.forEach((p) => toClear.add(`${p.r},${p.c}`));
          if (grp.specialCreate) {
            const anchor =
              swapAnchor && grp.cells.some((p) => p.r === swapAnchor.r && p.c === swapAnchor.c)
                ? swapAnchor
                : grp.anchor ?? grp.cells[0];
            spawns.push({
              r: anchor.r,
              c: anchor.c,
              kind: grp.kind,
              special: grp.specialCreate,
            });
          }
        }

        const visitedSpecials = new Set<string>();
        expandSpecials(toClear, grid, visitedSpecials);

        // Damage blockers AND collect collectibles (wood/rope/key) adjacent to popped tiles!
        const blockerHits = new Set<string>();
        const adjacentCollectibles = new Set<string>();
        toClear.forEach((key) => {
          const [r, c] = key.split(',').map(Number);
          blockerHits.add(key);
          [
            [r - 1, c],
            [r + 1, c],
            [r, c - 1],
            [r, c + 1],
          ].forEach(([nr, nc]) => {
            if (nr >= 0 && nr < GRID_SIZE && nc >= 0 && nc < GRID_SIZE) {
              const neighbor = grid[nr][nc];
              if (neighbor.blocker !== 'none') {
                blockerHits.add(`${nr},${nc}`);
              } else if (isCollectible(neighbor.kind)) {
                adjacentCollectibles.add(`${nr},${nc}`);
              }
            }
          });
        });

        adjacentCollectibles.forEach((key) => {
          toClear.add(key);
        });

        // Mark clearing state for animation
        const clearedPositions: Array<{ r: number; c: number }> = [];
        toClear.forEach((key) => {
          const [r, c] = key.split(',').map(Number);
          clearedPositions.push({ r, c });
          grid[r][c].clearing = true;
          const cell = grid[r][c];
          if (isCollectible(cell.kind) && cell.blocker === 'none') {
            const label =
              cell.kind === 'wood' ? '+1 Plank!' : cell.kind === 'rope' ? '+1 Rope!' : '+1 Key!';
            spawnFloat(label, r, c);
          }
        });

        setBoard(grid.map((r) => r.slice()));
        spawnBurst(clearedPositions, grid);
        soundEngine.playMatch(combo);

        const gained = clearedPositions.length * 40 * combo + visitedSpecials.size * 75;
        setScore((s) => s + gained);
        cycleMatchedTotal += clearedPositions.length;

        // Hype & Kilig Combo Feedback!
        const hypeGain = Math.min(45, clearedPositions.length * 4 + (combo - 1) * 12 + visitedSpecials.size * 14);
        const nextHype = hypeRef.current + hypeGain;
        if (nextHype >= 100) {
          hypeRef.current = 0;
          setHypeMeter(0);
          setFeverFlash(true);
          window.setTimeout(() => setFeverFlash(false), 1100);
          soundEngine.playFever();
          triggerShake();
          triggerHypeBanner('JEOLEE KILIG FEVER!!', '+400 Bonus · Free Star Bomb!');
          setScore((s) => s + 400);
          if (level.isBoss) addProg('boss_hp', 12);
          setCheerQuote('Jeo & Gehlee: "SABAY TAYO!! KILIG OVERLOAD!!"');

          // Upgrade an open tile on the board to a Bomb or Seeker!
          const openSpots: Array<{ r: number; c: number }> = [];
          grid.forEach((row, rr) =>
            row.forEach((cell, cc) => {
              if (!cell.clearing && cell.blocker === 'none' && isGem(cell.kind) && cell.special === 'none') {
                openSpots.push({ r: rr, c: cc });
              }
            })
          );
          if (openSpots.length > 0) {
            const lucky = openSpots[Math.floor(Math.random() * openSpots.length)];
            grid[lucky.r][lucky.c].special = Math.random() < 0.5 ? 'bomb' : 'seeker';
            spawnRing(lucky.r, lucky.c, '#fde047');
          }
        } else {
          hypeRef.current = nextHype;
          setHypeMeter(nextHype);
        }

        if (combo >= 2 || visitedSpecials.size > 0 || clearedPositions.length >= 5) {
          const hypeWords = [
            'SWABE!!',
            'GRABE COMBO!!',
            'LODI!!',
            'KILIG STREAK!!',
            'SOLID PARES!!',
            'UNSTOPPABLE!!',
          ];
          const label =
            combo >= 4
              ? `UNSTOPPABLE x${combo}!!`
              : combo >= 2
              ? `${hypeWords[combo % hypeWords.length]} x${combo}`
              : spawns.some((s) => s.special === 'seeker')
              ? 'BOX STAR!!'
              : 'MEGA BLAST!!';
          triggerHypeBanner(label, `+${gained} pts`);
          setCheerQuote(JEOLEE_HYPE_QUOTES[(combo + clearedPositions.length) % JEOLEE_HYPE_QUOTES.length]);
        }

        if (combo >= 2 && clearedPositions[0]) {
          const tags = ['Galing!', `Combo x${combo}!`, 'Solid!', "Kaya natin 'to!"];
          spawnFloat(
            combo >= 3 ? `Combo x${combo}!` : tags[combo % tags.length],
            clearedPositions[0].r,
            clearedPositions[0].c
          );
        }

        await sleep(135);

        // Apply blocker damage & collect objectives
        blockerHits.forEach((key) => {
          const [r, c] = key.split(',').map(Number);
          const cell = grid[r][c];
          if (cell.blocker !== 'none') {
            cell.blockerHp -= 1;
            if (cell.blockerHp <= 0) {
              cell.blocker = 'none';
              cell.blockerHp = 0;
              addProg('blockers', 1);
            }
          }
        });

        const clearedSet = new Set<string>();
        toClear.forEach((key) => {
          const [r, c] = key.split(',').map(Number);
          const cell = grid[r][c];
          if (cell.blocker !== 'none') {
            // Blocker shielded the gem this hit; gem remains
            cell.clearing = false;
            return;
          }
          if (isGem(cell.kind)) {
            addProg(cell.kind, 1);
          } else if (isCollectible(cell.kind)) {
            addProg(cell.kind, 1);
          }
          clearedSet.add(key);
        });

        // Boss damage
        if (level.isBoss) {
          const baseDmg = clearedSet.size * 3 + visitedSpecials.size * 14 + (combo >= 2 ? combo * 5 : 0);
          const mult = level.boss?.mechanic === 'multi_barrier' && visitedSpecials.size === 0 ? 0.65 : 1.15;
          const bossDmg = Math.max(4, Math.round(baseDmg * mult));
          addProg('boss_hp', bossDmg);
          if (visitedSpecials.size > 0 || combo >= 2 || clearedSet.size >= 4) {
            cycleBossHit = true;
          }
          soundEngine.playBossHit();
        }

        // Remove cleared cells & place newly forged specials
        const spawnMap = new Map<string, { kind: TileKind; special: SpecialKind }>();
        spawns.forEach((sp) => spawnMap.set(`${sp.r},${sp.c}`, { kind: sp.kind, special: sp.special }));

        const afterClear: Array<Array<TileCell | null>> = grid.map((row, r) =>
          row.map((cell, c) => {
            const key = `${r},${c}`;
            const sp = spawnMap.get(key);
            if (sp) {
              return {
                id: nextTileId(),
                kind: sp.kind,
                special: sp.special,
                blocker: 'none',
                blockerHp: 0,
                fresh: true,
              };
            }
            if (clearedSet.has(key)) return null;
            return { ...cell, clearing: false };
          })
        );

        // Gravity drop per column (respecting immovable blockers? Keep gravity smooth across all columns, dropping through open spaces)
        for (let c = 0; c < GRID_SIZE; c++) {
          let writeRow = GRID_SIZE - 1;
          for (let r = GRID_SIZE - 1; r >= 0; r--) {
            if (afterClear[r][c] !== null) {
              const moving = afterClear[r][c]!;
              afterClear[r][c] = null;
              afterClear[writeRow][c] = moving;
              writeRow--;
            }
          }

          // Collect any collectibles that reached bottom row!
          const bottomCell = afterClear[GRID_SIZE - 1][c];
          if (bottomCell && isCollectible(bottomCell.kind)) {
            addProg(bottomCell.kind, 1);
            soundEngine.playSpecial();
            spawnFloat('Collected!', GRID_SIZE - 1, c);
            // Shift column down once more and refill top
            for (let rr = GRID_SIZE - 1; rr > 0; rr--) {
              afterClear[rr][c] = afterClear[rr - 1][c];
            }
            afterClear[0][c] = null;
            writeRow++;
          }

          // Fill empty top slots
          for (let r = writeRow; r >= 0; r--) {
            if (afterClear[r][c] === null) {
              let kind: TileKind =
                level.allowedGems[Math.floor(Math.random() * level.allowedGems.length)];

              // Spawn needed collectible at top whenever board has fewer than remaining objective target
              if (r === 0 && level.spawnCollectibles && level.spawnCollectibles.length > 0) {
                for (const item of level.spawnCollectibles) {
                  const obj = level.objectives.find((o) => o.kind === item);
                  const alreadyCollected = (progress[item] ?? 0) + (progDelta[item] ?? 0);
                  const onBoard = countRemainingCollectiblesOnBoard(
                    afterClear.map((row) =>
                      row.map(
                        (x) =>
                          x ?? {
                            id: 'tmp',
                            kind: 'red_crystal',
                            special: 'none',
                            blocker: 'none',
                            blockerHp: 0,
                          }
                      )
                    ),
                    item
                  );
                  if (obj && alreadyCollected + onBoard < obj.target) {
                    kind = item;
                    break;
                  }
                }
              }

              afterClear[r][c] = {
                id: nextTileId(),
                kind,
                special: 'none',
                blocker: 'none',
                blockerHp: 0,
                fresh: true,
              };
            }
          }
        }

        grid = afterClear as TileCell[][];
        setBoard(grid);
        await sleep(130);
      }

      // Apply accumulated objective progress & stats
      if (Object.keys(progDelta).length > 0) {
        setProgress((prev) => {
          const next = { ...prev };
          (Object.keys(progDelta) as ObjectiveKind[]).forEach((k) => {
            next[k] = (next[k] ?? 0) + (progDelta[k] ?? 0);
          });
          return next;
        });
      }
      if (cycleMatchedTotal > 0) {
        setTotalMatchedCount((prev) => prev + cycleMatchedTotal);
      }

      // Boss turn-based mechanics (unique behavior per boss!)
      if (level.isBoss && level.boss) {
        const nextTurn = turnsTaken + 1;
        setTurnsTaken(nextTurn);
        const mech = level.boss.mechanic;

        if (mech === 'vine_guardian' && !cycleBossHit && nextTurn % 2 === 0) {
          // Grow 1 vine on an open gem
          const candidates: Array<{ r: number; c: number }> = [];
          grid.forEach((row, r) =>
            row.forEach((cell, c) => {
              if (cell.blocker === 'none' && isGem(cell.kind)) candidates.push({ r, c });
            })
          );
          if (candidates.length > 0) {
            const pick = candidates[Math.floor(Math.random() * candidates.length)];
            grid[pick.r][pick.c].blocker = 'vine';
            grid[pick.r][pick.c].blockerHp = 1;
            setBossBannerMsg('Forest Guardian sprouted a vine! Hit with 4+ combos!');
          }
        } else if (mech === 'rising_tide' && nextTurn % 3 === 0) {
          // Tidal splash converts 1 bottom blocker or swaps two row cells
          const r = GRID_SIZE - 2;
          const c1 = Math.floor(Math.random() * (GRID_SIZE - 1));
          const tmp = grid[r][c1];
          grid[r][c1] = grid[r][c1 + 1];
          grid[r][c1 + 1] = tmp;
          setBossBannerMsg('River rapids surged across row 7!');
        } else if (mech === 'shadow_spread' && (progDelta.gold_star ?? 0) === 0 && nextTurn % 2 === 0) {
          const candidates: Array<{ r: number; c: number }> = [];
          grid.forEach((row, r) =>
            row.forEach((cell, c) => {
              if (cell.blocker === 'none' && isGem(cell.kind)) candidates.push({ r, c });
            })
          );
          if (candidates.length > 0) {
            const pick = candidates[Math.floor(Math.random() * candidates.length)];
            grid[pick.r][pick.c].blocker = 'shadow';
            grid[pick.r][pick.c].blockerHp = 1;
            setBossBannerMsg('Shadow mist spread! Match Golden Stars to hold it back!');
          }
        } else if (mech === 'frozen_gate' && nextTurn % 3 === 0) {
          const candidates: Array<{ r: number; c: number }> = [];
          grid.forEach((row, r) =>
            row.forEach((cell, c) => {
              if (cell.blocker === 'none' && isGem(cell.kind)) candidates.push({ r, c });
            })
          );
          if (candidates.length > 0) {
            const pick = candidates[Math.floor(Math.random() * candidates.length)];
            grid[pick.r][pick.c].blocker = 'ice';
            grid[pick.r][pick.c].blockerHp = 1;
            setBossBannerMsg('The Frozen Gate chilled another tile!');
          }
        } else if (mech === 'sky_wind' && nextTurn % 3 === 0) {
          const open: Array<{ r: number; c: number }> = [];
          grid.forEach((row, r) =>
            row.forEach((cell, c) => {
              if (cell.blocker === 'none' && isGem(cell.kind)) open.push({ r, c });
            })
          );
          if (open.length >= 2) {
            const a = open[Math.floor(Math.random() * open.length)];
            const b = open[Math.floor(Math.random() * open.length)];
            const tmp = grid[a.r][a.c];
            grid[a.r][a.c] = grid[b.r][b.c];
            grid[b.r][b.c] = tmp;
            setBossBannerMsg('Sky Guardian gust shifted two tiles!');
          }
        } else if (mech === 'final_rescue' && nextTurn % 3 === 0) {
          const candidates: Array<{ r: number; c: number }> = [];
          grid.forEach((row, r) =>
            row.forEach((cell, c) => {
              if (cell.blocker === 'none' && isGem(cell.kind)) candidates.push({ r, c });
            })
          );
          if (candidates.length > 0) {
            const pick = candidates[Math.floor(Math.random() * candidates.length)];
            grid[pick.r][pick.c].blocker = nextTurn % 6 === 0 ? 'ice' : 'shadow';
            grid[pick.r][pick.c].blockerHp = 1;
            setBossBannerMsg('Citadel Seal pulsed! Use specials & keep pushing!');
          }
        }
      }

      // Auto-shuffle if zero valid moves exist
      if (findValidMoves(grid).length === 0) {
        const gemCoords: Array<{ r: number; c: number }> = [];
        const gemKinds: TileKind[] = [];
        grid.forEach((row, r) =>
          row.forEach((cell, c) => {
            if (cell.blocker === 'none' && isGem(cell.kind)) {
              gemCoords.push({ r, c });
              gemKinds.push(cell.kind);
            }
          })
        );
        for (let i = gemKinds.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [gemKinds[i], gemKinds[j]] = [gemKinds[j], gemKinds[i]];
        }
        gemCoords.forEach((pos, idx) => {
          grid[pos.r][pos.c].kind = gemKinds[idx];
        });
        spawnFloat('Board Shuffled!', 3, 3);
      }

      setBoard(grid.map((r) => r.slice()));
      setBusy(false);
    },
    [level, progress, spawnBeam, spawnBurst, spawnFloat, spawnRing, triggerHypeBanner, triggerShake, turnsTaken]
  );

  const attemptSwap = useCallback(
    async (r1: number, c1: number, r2: number, c2: number) => {
      if (busy || outcome !== 'playing' || paused) return;
      if (Math.abs(r1 - r2) + Math.abs(c1 - c2) !== 1) return;

      const a = board[r1][c1];
      const b = board[r2][c2];
      if (!canSwapCells(a, b)) {
        soundEngine.playInvalid();
        setSelected(null);
        return;
      }

      setHintCells([]);
      setSelected(null);
      soundEngine.playSwap();

      const swapped = board.map((row) => row.slice());
      swapped[r1][c1] = { ...b };
      swapped[r2][c2] = { ...a };

      // Check Rainbow or Double-Special combo!
      if (a.special === 'rainbow' || b.special === 'rainbow') {
        setMovesLeft((m) => Math.max(0, m - 1));
        const burst: Array<{ r: number; c: number }> = [];
        if (a.special === 'rainbow' && b.special === 'rainbow') {
          for (let r = 0; r < GRID_SIZE; r++) {
            for (let c = 0; c < GRID_SIZE; c++) burst.push({ r, c });
          }
        } else {
          const rainbowPos = a.special === 'rainbow' ? { r: r2, c: c2 } : { r: r1, c: c1 };
          const targetCell = a.special === 'rainbow' ? b : a;
          burst.push(rainbowPos);
          for (let r = 0; r < GRID_SIZE; r++) {
            for (let c = 0; c < GRID_SIZE; c++) {
              if (swapped[r][c].kind === targetCell.kind) burst.push({ r, c });
            }
          }
        }
        setBoard(swapped);
        await runResolutionCycle(swapped, burst, { r: r2, c: c2 });
        return;
      }

      if (a.special === 'seeker' || b.special === 'seeker') {
        setMovesLeft((m) => Math.max(0, m - 1));
        const burst: Array<{ r: number; c: number }> = [
          { r: r1, c: c1 },
          { r: r2, c: c2 },
        ];
        setBoard(swapped);
        await runResolutionCycle(swapped, burst, { r: r2, c: c2 });
        return;
      }

      if (a.special !== 'none' && b.special !== 'none') {
        setMovesLeft((m) => Math.max(0, m - 1));
        const burst: Array<{ r: number; c: number }> = [];
        if (a.special === 'bomb' && b.special === 'bomb') {
          for (let dr = -2; dr <= 2; dr++) {
            for (let dc = -2; dc <= 2; dc++) {
              const rr = r2 + dr;
              const cc = c2 + dc;
              if (rr >= 0 && rr < GRID_SIZE && cc >= 0 && cc < GRID_SIZE) burst.push({ r: rr, c: cc });
            }
          }
        } else if (a.special === 'bomb' || b.special === 'bomb') {
          for (let d = -1; d <= 1; d++) {
            for (let k = 0; k < GRID_SIZE; k++) {
              if (r2 + d >= 0 && r2 + d < GRID_SIZE) burst.push({ r: r2 + d, c: k });
              if (c2 + d >= 0 && c2 + d < GRID_SIZE) burst.push({ r: k, c: c2 + d });
            }
          }
        } else {
          for (let k = 0; k < GRID_SIZE; k++) {
            burst.push({ r: r2, c: k });
            burst.push({ r: k, c: c2 });
          }
        }
        setBoard(swapped);
        await runResolutionCycle(swapped, burst, { r: r2, c: c2 });
        return;
      }

      const matches = findMatches(swapped);
      if (matches.length === 0) {
        soundEngine.playInvalid();
        // Brief visual snap-back
        setBoard(swapped);
        window.setTimeout(() => {
          setBoard(board.map((row) => row.slice()));
        }, 140);
        return;
      }

      setMovesLeft((m) => Math.max(0, m - 1));
      setBoard(swapped);
      await runResolutionCycle(swapped, undefined, { r: r2, c: c2 });
    },
    [board, busy, outcome, paused, runResolutionCycle]
  );

  const handleCellTap = async (r: number, c: number) => {
    if (busy || outcome !== 'playing' || paused) return;

    // Handle active targeting booster!
    if (activeBooster) {
      const targetBooster = activeBooster;
      const owned = boosters[targetBooster] ?? 0;
      const cost = BOOSTER_META[targetBooster].costCoins;
      if (owned <= 0 && coins < cost) {
        setActiveBooster(null);
        return;
      }

      setActiveBooster(null);
      setUsedBoosterFlag(true);
      onUseBooster(targetBooster, owned <= 0, cost);
      soundEngine.playSpecial();

      if (targetBooster === 'hammer') {
        await runResolutionCycle(board, [{ r, c }]);
        return;
      }
      if (targetBooster === 'bomb') {
        const burst: Array<{ r: number; c: number }> = [];
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            const rr = r + dr;
            const cc = c + dc;
            if (rr >= 0 && rr < GRID_SIZE && cc >= 0 && cc < GRID_SIZE) {
              burst.push({ r: rr, c: cc });
            }
          }
        }
        await runResolutionCycle(board, burst);
        return;
      }
      if (targetBooster === 'rainbow') {
        const targetKind = board[r][c].kind;
        const burst: Array<{ r: number; c: number }> = [];
        for (let rr = 0; rr < GRID_SIZE; rr++) {
          for (let cc = 0; cc < GRID_SIZE; cc++) {
            if (board[rr][cc].kind === targetKind) burst.push({ r: rr, c: cc });
          }
        }
        await runResolutionCycle(board, burst);
        return;
      }
    }

    if (!selected) {
      setSelected({ r, c });
      soundEngine.playClick();
      return;
    }

    if (selected.r === r && selected.c === c) {
      setSelected(null);
      return;
    }

    if (Math.abs(selected.r - r) + Math.abs(selected.c - c) === 1) {
      await attemptSwap(selected.r, selected.c, r, c);
    } else {
      setSelected({ r, c });
      soundEngine.playClick();
    }
  };

  const triggerBoosterButton = (kind: BoosterKind) => {
    if (busy || outcome !== 'playing' || paused) return;
    soundEngine.playClick();
    const owned = boosters[kind] ?? 0;

    if (owned <= 0) {
      setBuyPromptBooster(kind);
      return;
    }

    if (kind === 'extra_moves') {
      setUsedBoosterFlag(true);
      onUseBooster('extra_moves', false, 0);
      setMovesLeft((m) => m + 5);
      soundEngine.playSpecial();
      spawnFloat('+5 Moves!', 2, 3);
      return;
    }

    if (kind === 'compass') {
      const valid = findValidMoves(board);
      if (valid.length > 0) {
        setUsedBoosterFlag(true);
        onUseBooster('compass', false, 0);
        // Prefer move matching an incomplete objective gem
        const neededKinds = new Set(
          level.objectives.filter((o) => (progress[o.kind] ?? 0) < o.target).map((o) => o.kind)
        );
        const preferred =
          valid.find(
            ([a, b]) =>
              neededKinds.has(board[a.r][a.c].kind as ObjectiveKind) ||
              neededKinds.has(board[b.r][b.c].kind as ObjectiveKind)
          ) ?? valid[0];
        setHintCells(preferred);
        soundEngine.playSpecial();
      }
      return;
    }

    setActiveBooster((curr) => (curr === kind ? null : kind));
  };

  const handleConfirmBuyBooster = () => {
    if (!buyPromptBooster) return;
    const kind = buyPromptBooster;
    const cost = BOOSTER_META[kind].costCoins;
    if (coins < cost) return;
    setBuyPromptBooster(null);

    if (kind === 'extra_moves') {
      setUsedBoosterFlag(true);
      onUseBooster('extra_moves', true, cost);
      setMovesLeft((m) => m + 5);
      if (outcome === 'lost') {
        setOutcome('playing');
        outcomeReportedRef.current = false;
      }
      soundEngine.playSpecial();
      return;
    }

    if (kind === 'compass') {
      const valid = findValidMoves(board);
      if (valid.length > 0) {
        setUsedBoosterFlag(true);
        onUseBooster('compass', true, cost);
        setHintCells(valid[0]);
        soundEngine.playSpecial();
      }
      return;
    }

    setActiveBooster(kind);
  };

  const handleRestartLevel = () => {
    soundEngine.playClick();
    outcomeReportedRef.current = false;
    setBoard(createInitialBoard(level));
    setMovesLeft(level.moves);
    setScore(0);
    const init: Partial<Record<ObjectiveKind, number>> = {};
    level.objectives.forEach((o) => {
      init[o.kind] = 0;
    });
    setProgress(init as Record<ObjectiveKind, number>);
    setSelected(null);
    setDragState(null);
    setActiveBooster(null);
    setHintCells([]);
    setRings([]);
    setBeams([]);
    setHypeBanner(null);
    hypeRef.current = 0;
    setHypeMeter(0);
    setCheerQuote('Jeo: "Reset ready! Kaya natin ’to!"');
    setOutcome('playing');
    setPaused(false);
    setTurnsTaken(0);
  };

  const starPercent = Math.min(100, Math.round((score / level.starThresholds[2]) * 100));

  return (
    <div
      className="relative flex flex-col w-full h-full overflow-hidden"
      style={{
        background: `linear-gradient(180deg, ${chapter.skyFrom} 0%, ${chapter.skyTo} 60%, #0f172a 100%)`,
      }}
    >
      {/* Illustrated Biome Scenery behind Board */}
      <BiomeScene chapterId={level.chapterId} variant="board" />

      {/* Top Carved Wood & Gold HUD */}
      <div className="relative z-10 px-3 pt-2 pb-1.5 flex items-center justify-between gap-2 bg-gradient-to-b from-[#6e3a15] to-[#4a260e] border-b-2 border-[#f6c453] shadow-lg text-white shrink-0">
        <div className="flex items-center gap-1.5 min-w-0">
          <button
            onClick={() => {
              soundEngine.playClick();
              setPaused(true);
            }}
            aria-label="Pause Game"
            className="min-w-[38px] min-h-[38px] rounded-xl bg-[#3c1f0a] hover:bg-[#522b10] border-2 border-[#f6c453]/70 active:scale-95 flex items-center justify-center transition shadow shrink-0"
          >
            <Pause className="w-4 h-4 text-amber-100" />
          </button>
          {onOpenGuide && (
            <button
              onClick={() => {
                soundEngine.playClick();
                onOpenGuide();
              }}
              aria-label="Adventure Guide"
              title="Adventure Guide & Combos"
              className="min-w-[38px] min-h-[38px] rounded-xl bg-[#3c1f0a] hover:bg-[#522b10] border-2 border-[#f6c453]/70 active:scale-95 flex items-center justify-center transition shadow shrink-0"
            >
              <HelpCircle className="w-4 h-4 text-sky-200" />
            </button>
          )}
          <div className="min-w-0">
            <div className="text-[11px] font-bold text-amber-300 truncate">
              Lv {level.id} · {chapter.name}
            </div>
            <div className="font-display text-sm font-bold leading-tight truncate text-amber-50">
              {level.title}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="text-right">
            <div className="text-[10px] font-bold uppercase tracking-wider text-amber-200">Score</div>
            <div className="font-display text-sm font-bold tabular-nums text-amber-50">{score.toLocaleString()}</div>
          </div>
          <div className="px-3 py-1 rounded-xl bg-gradient-to-b from-amber-300 to-amber-500 border-2 border-amber-100 border-b-amber-800 text-amber-950 shadow-md flex flex-col items-center min-w-[54px]">
            <span className="text-[9px] font-extrabold uppercase leading-none">Moves</span>
            <span className="font-display text-lg font-bold leading-tight tabular-nums">{movesLeft}</span>
          </div>
        </div>
      </div>

      {/* Star Progress + Level Objectives Strip */}
      <div className="relative z-10 px-3 py-1.5 flex flex-col gap-1.5 shrink-0">
        <div className="flex items-center gap-2">
          <div className="flex-1 h-2.5 rounded-full bg-slate-950/50 overflow-hidden border border-amber-200/30 shadow-inner">
            <div
              className="h-full bg-gradient-to-r from-amber-300 via-yellow-400 to-orange-400 transition-all duration-300"
              style={{ width: `${starPercent}%` }}
            />
          </div>
          <div className="flex items-center gap-0.5 text-amber-300">
            {level.starThresholds.map((th, idx) => (
              <Star
                key={idx}
                className={`w-3.5 h-3.5 ${score >= th ? 'fill-amber-300 text-amber-300' : 'text-white/35'}`}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {level.objectives.map((obj) => {
            const current = Math.min(obj.target, progress[obj.kind] ?? 0);
            const done = current >= obj.target;
            return (
              <div
                key={obj.kind}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-bold border-b-2 shadow-sm transition ${
                  done
                    ? 'bg-emerald-500 border-emerald-800 text-white'
                    : 'bg-amber-50/95 border-amber-400 text-slate-900'
                }`}
              >
                {obj.kind !== 'boss_hp' && obj.kind !== 'blockers' && (
                  <div className="w-4 h-4 shrink-0">
                    <TileIcon kind={obj.kind as TileKind} />
                  </div>
                )}
                {obj.kind === 'boss_hp' && <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />}
                <span className="truncate max-w-[105px]">
                  {obj.kind === 'boss_hp' ? 'Boss HP' : obj.label}
                </span>
                <span className="tabular-nums font-extrabold">
                  {obj.kind === 'boss_hp'
                    ? `${bossHpRemaining}`
                    : `${current}/${obj.target}`}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Boss Arena Banner (Every 10th Level) */}
      {level.isBoss && level.boss && (
        <div className="relative z-10 mx-3 mb-1 px-3 py-1.5 rounded-2xl bg-slate-950/75 border-2 border-amber-400/60 text-white flex items-center gap-2.5 shrink-0 shadow-lg">
          <div className="w-10 h-10 shrink-0">
            <JeoSprite expression="determined" equipped={equipped} className="w-full h-full" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-1.5 text-xs font-bold">
              <span className="text-amber-300 truncate">{level.boss.name}</span>
              <span className="px-1.5 py-0.5 rounded bg-rose-500/30 border border-rose-300/40 text-[9px] font-extrabold uppercase text-rose-100 shrink-0">
                {level.boss.badgeText}
              </span>
              <span className="tabular-nums text-rose-200 shrink-0">
                {bossHpRemaining}/{bossHpTarget}
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-slate-800 border border-white/10 overflow-hidden mt-0.5">
              <div
                className="h-full bg-gradient-to-r from-rose-500 via-orange-400 to-amber-300 transition-all duration-300"
                style={{ width: `${Math.round((bossHpRemaining / bossHpTarget) * 100)}%` }}
              />
            </div>
            <div className="text-[10px] text-teal-100 truncate mt-0.5">
              {bossBannerMsg || level.boss.description}
            </div>
          </div>
          <BossEmblem mechanic={level.boss.mechanic} className="w-10 h-10 shrink-0" />
        </div>
      )}

      {/* Collectible Tip Banner */}
      {level.spawnCollectibles && level.spawnCollectibles.length > 0 && !activeBooster && (
        <div className="relative z-10 mx-3 mb-1 px-3 py-1 rounded-xl bg-teal-950/75 border border-teal-300/40 text-teal-100 text-[11px] font-semibold text-center shrink-0">
          Tip: Match gems right next to Planks, Ropes &amp; Keys to collect them!
        </div>
      )}

      {/* JeoLee Live Kilig Hype & Fever Meter */}
      <div className="relative z-10 mx-3 mb-1 px-2.5 py-1 rounded-xl bg-[#3c210e]/90 border-2 border-amber-400/70 text-white flex items-center gap-2 shrink-0 shadow-md">
        <div className="w-7 h-7 shrink-0">
          <JeoSprite expression={hypeMeter >= 70 || feverFlash ? 'cheering' : 'happy'} equipped={equipped} className="w-full h-full" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between text-[10px] font-bold">
            <span className="text-amber-200 truncate">{cheerQuote}</span>
            <span className="text-amber-300 tabular-nums shrink-0 ml-1">
              {feverFlash ? 'FEVER!!' : `${Math.round(hypeMeter)}%`}
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-amber-950 border border-amber-700/70 overflow-hidden mt-0.5">
            <div
              className={`h-full transition-all duration-200 ${
                feverFlash
                  ? 'bg-gradient-to-r from-rose-400 via-yellow-300 to-emerald-400'
                  : 'bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400'
              }`}
              style={{ width: `${feverFlash ? 100 : Math.min(100, hypeMeter)}%` }}
            />
          </div>
        </div>
        <div className="w-7 h-7 shrink-0">
          <GehleeSprite expression={hypeMeter >= 70 || feverFlash ? 'cheering' : 'happy'} className="w-full h-full" />
        </div>
      </div>

      {/* Active Booster Target Prompt */}
      {activeBooster && (
        <div className="relative z-10 mx-3 mb-1 px-3 py-1.5 rounded-xl bg-amber-400 text-slate-950 text-xs font-bold flex items-center justify-between shadow-md shrink-0">
          <span>
            Tap any board tile to use {BOOSTER_META[activeBooster].name}!
          </span>
          <button
            onClick={() => setActiveBooster(null)}
            className="px-2 py-0.5 rounded bg-slate-900 text-white text-[11px]"
          >
            Cancel
          </button>
        </div>
      )}

      {/* 8x8 Match-3 Game Board inside Hand-Carved Tropical Wood Frame */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-2.5 py-1 min-h-0">
        <div
          className={`relative w-full max-w-[392px] aspect-square rounded-[24px] p-2 bg-gradient-to-b from-[#9c5a25] via-[#6e3a15] to-[#3f1e09] border-2 border-[#f6c453] shadow-[0_14px_32px_rgba(0,0,0,0.55)] touch-none ${
            shaking ? 'animate-board-shake' : ''
          } ${feverFlash ? 'ring-4 ring-yellow-300' : ''}`}
        >
          {/* Brass Corner Rivets */}
          <span className="pointer-events-none absolute top-1.5 left-1.5 w-2 h-2 rounded-full bg-amber-300 border border-amber-800" />
          <span className="pointer-events-none absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-amber-300 border border-amber-800" />
          <span className="pointer-events-none absolute bottom-1.5 left-1.5 w-2 h-2 rounded-full bg-amber-300 border border-amber-800" />
          <span className="pointer-events-none absolute bottom-1.5 right-1.5 w-2 h-2 rounded-full bg-amber-300 border border-amber-800" />

          <div className="relative w-full h-full rounded-[16px] p-1 bg-[#0b2326]/90 shadow-inner border border-amber-950 overflow-hidden">
            <div className="grid grid-cols-8 grid-rows-8 gap-1 w-full h-full">
            {board.map((row, r) =>
              row.map((cell, c) => {
                const isSelected = selected?.r === r && selected?.c === c;
                const isHinted = hintCells.some((h) => h.r === r && h.c === c);
                const isDragged = dragState?.r === r && dragState?.c === c;
                const dragStyle = isDragged
                  ? {
                      transform: `translate3d(${dragState.dx}px, ${dragState.dy}px, 0) scale(1.1)`,
                      zIndex: 30,
                    }
                  : undefined;

                return (
                  <button
                    key={cell.id}
                    type="button"
                    style={dragStyle}
                    onPointerDown={(e) => {
                      if (busy || outcome !== 'playing' || paused) return;
                      try {
                        e.currentTarget.setPointerCapture(e.pointerId);
                      } catch {
                        // Pointer capture fallback
                      }
                      setDragState({
                        r,
                        c,
                        startX: e.clientX,
                        startY: e.clientY,
                        dx: 0,
                        dy: 0,
                      });
                    }}
                    onPointerMove={(e) => {
                      if (!dragState || dragState.r !== r || dragState.c !== c) return;
                      const rawDx = e.clientX - dragState.startX;
                      const rawDy = e.clientY - dragState.startY;
                      const clamp = 22;
                      const lockX = Math.abs(rawDx) >= Math.abs(rawDy);
                      const clampedDx = lockX ? Math.max(-clamp, Math.min(clamp, rawDx)) : 0;
                      const clampedDy = !lockX ? Math.max(-clamp, Math.min(clamp, rawDy)) : 0;

                      if (Math.abs(rawDx) >= 15 || Math.abs(rawDy) >= 15) {
                        const targetR = !lockX ? r + (rawDy > 0 ? 1 : -1) : r;
                        const targetC = lockX ? c + (rawDx > 0 ? 1 : -1) : c;
                        setDragState(null);
                        try {
                          if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                            e.currentTarget.releasePointerCapture(e.pointerId);
                          }
                        } catch {
                          // Safe ignore
                        }
                        if (
                          targetR >= 0 &&
                          targetR < GRID_SIZE &&
                          targetC >= 0 &&
                          targetC < GRID_SIZE
                        ) {
                          attemptSwap(r, c, targetR, targetC);
                        }
                      } else {
                        setDragState((prev) =>
                          prev && prev.r === r && prev.c === c
                            ? { ...prev, dx: clampedDx, dy: clampedDy }
                            : prev
                        );
                      }
                    }}
                    onPointerUp={(e) => {
                      try {
                        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                          e.currentTarget.releasePointerCapture(e.pointerId);
                        }
                      } catch {
                        // Safe ignore
                      }
                      if (dragState && dragState.r === r && dragState.c === c) {
                        setDragState(null);
                        handleCellTap(r, c);
                      }
                    }}
                    onPointerCancel={() => {
                      setDragState(null);
                    }}
                    className={`relative rounded-lg flex items-center justify-center ${
                      isDragged ? '' : 'transition-transform duration-150'
                    } ${
                      (r + c) % 2 === 0 ? 'bg-teal-950/45' : 'bg-teal-900/35'
                    } ${isSelected ? 'ring-2 ring-amber-300 scale-105 bg-amber-300/25 z-10' : ''} ${
                      isHinted ? 'animate-pulse-hint ring-2 ring-yellow-300 z-10' : ''
                    } ${cell.clearing ? 'animate-tile-pop' : cell.fresh ? 'animate-tile-drop' : ''}`}
                    aria-label={`${TILE_LABELS[cell.kind]} row ${r + 1} col ${c + 1}`}
                  >
                    <TileIcon
                      kind={cell.kind}
                      special={cell.special}
                      blocker={cell.blocker}
                      blockerHp={cell.blockerHp}
                    />
                  </button>
                );
              })
            )}
          </div>

          {/* Laser Beams for Striped Line Clears */}
          {beams.map((b) => (
            <div
              key={b.id}
              className={`pointer-events-none absolute z-20 rounded-full ${
                b.axis === 'row' ? 'inset-x-0 h-3 -mt-1.5 animate-beam-x' : 'inset-y-0 w-3 -ml-1.5 animate-beam-y'
              }`}
              style={{
                top: b.axis === 'row' ? `${((b.index + 0.5) / GRID_SIZE) * 100}%` : undefined,
                left: b.axis === 'col' ? `${((b.index + 0.5) / GRID_SIZE) * 100}%` : undefined,
                backgroundColor: '#fef08a',
                boxShadow: `0 0 14px 4px ${b.color}`,
              }}
            />
          ))}

          {/* Expanding Shockwave Rings */}
          {rings.map((rg) => (
            <div
              key={rg.id}
              className="pointer-events-none absolute w-14 h-14 rounded-full border-4 animate-shockwave z-20"
              style={{
                left: `${((rg.col + 0.5) / GRID_SIZE) * 100}%`,
                top: `${((rg.row + 0.5) / GRID_SIZE) * 100}%`,
                borderColor: rg.color,
                boxShadow: `0 0 16px ${rg.color}`,
              }}
            />
          ))}

          {/* Particle bursts */}
          {particles.map((p) => (
            <div
              key={p.id}
              className="pointer-events-none absolute w-8 h-8 -ml-4 -mt-4 rounded-full animate-ping z-20"
              style={{
                left: `${((p.col + 0.5) / GRID_SIZE) * 100}%`,
                top: `${((p.row + 0.5) / GRID_SIZE) * 100}%`,
                backgroundColor: p.color,
                opacity: 0.75,
              }}
            />
          ))}

          {/* Floating combo text */}
          {floats.map((f) => (
            <div
              key={f.id}
              className="pointer-events-none absolute -translate-x-1/2 font-display text-sm font-bold text-amber-200 drop-shadow-[0_2px_2px_rgba(0,0,0,0.95)] animate-combo-float z-20 whitespace-nowrap"
              style={{
                left: `${((f.col + 0.5) / GRID_SIZE) * 100}%`,
                top: `${((f.row + 0.2) / GRID_SIZE) * 100}%`,
              }}
            >
              {f.text}
            </div>
          ))}

          {/* Big Center-Board Hype Callout Banner */}
          {hypeBanner && (
            <div
              key={hypeBanner.id}
              className="pointer-events-none absolute left-1/2 top-1/2 z-30 animate-hype-pop text-center select-none"
            >
              <div className="px-4 py-1.5 rounded-2xl bg-gradient-to-b from-amber-300 via-amber-400 to-orange-500 border-2 border-white shadow-[0_10px_28px_rgba(0,0,0,0.6)]">
                <div className="font-display text-xl font-extrabold text-amber-950 tracking-wide drop-shadow-[0_1px_0_rgba(255,255,255,0.8)] whitespace-nowrap">
                  {hypeBanner.title}
                </div>
                {hypeBanner.subtitle && (
                  <div className="text-[11px] font-extrabold text-rose-950 whitespace-nowrap">
                    {hypeBanner.subtitle}
                  </div>
                )}
              </div>
            </div>
          )}
          </div>
        </div>
      </div>

      {/* Bottom Carved Wood Booster Tray (Thumb Zone) */}
      <div className="relative z-10 px-2.5 pt-2 pb-2.5 safe-bottom bg-gradient-to-t from-[#3f1e09] via-[#5a2f10] to-[#6e3a15] border-t-2 border-[#f6c453] shadow-[0_-6px_20px_rgba(0,0,0,0.45)] shrink-0">
        <div className="grid grid-cols-5 gap-1.5">
          {(
            [
              { kind: 'hammer', icon: Hammer, label: 'Hammer' },
              { kind: 'rainbow', icon: Sparkles, label: 'Rainbow' },
              { kind: 'extra_moves', icon: Plus, label: '+5 Moves' },
              { kind: 'bomb', icon: Flame, label: 'Bomb' },
              { kind: 'compass', icon: Compass, label: 'Compass' },
            ] as Array<{ kind: BoosterKind; icon: React.ComponentType<{ className?: string }>; label: string }>
          ).map(({ kind, icon: Icon, label }) => {
            const count = boosters[kind] ?? 0;
            const isActive = activeBooster === kind;
            return (
              <button
                key={kind}
                onClick={() => triggerBoosterButton(kind)}
                className={`relative min-h-[52px] rounded-xl flex flex-col items-center justify-center px-1 py-1 border-2 border-b-4 transition active:translate-y-0.5 ${
                  isActive
                    ? 'bg-gradient-to-b from-amber-300 to-amber-500 text-amber-950 border-white border-b-amber-800 shadow-lg'
                    : 'bg-gradient-to-b from-[#0d9488] to-[#115e59] hover:from-[#14b8a6] hover:to-[#0f766e] text-white border-[#f6c453]/60 border-b-[#042f2e] shadow'
                }`}
              >
                <Icon className="w-4 h-4 mb-0.5" />
                <span className="text-[10px] font-bold leading-none whitespace-nowrap">
                  {label}
                </span>
                <span
                  className={`absolute -top-1.5 -right-1 min-w-[18px] h-[18px] rounded-full text-[10px] font-bold flex items-center justify-center px-1 tabular-nums shadow border border-amber-950/30 ${
                    count > 0 ? 'bg-emerald-400 text-emerald-950' : 'bg-amber-300 text-amber-950'
                  }`}
                >
                  {count > 0 ? count : '+'}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Buy Booster Modal */}
      {buyPromptBooster && (
        <div className="absolute inset-0 z-40 bg-slate-950/75 flex items-center justify-center p-5">
          <div className="w-full max-w-xs rounded-2xl bg-amber-50 border-2 border-amber-300 p-4 text-slate-900 shadow-2xl">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-display text-lg font-bold">
                {BOOSTER_META[buyPromptBooster].name}
              </h3>
              <button
                onClick={() => setBuyPromptBooster(null)}
                className="p-1 rounded-lg hover:bg-amber-200/60"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-600 mb-3">
              {BOOSTER_META[buyPromptBooster].description}
            </p>
            <div className="text-xs font-semibold text-teal-800 mb-3 tabular-nums">
              Your Coins: {coins} · Cost: {BOOSTER_META[buyPromptBooster].costCoins} Coins
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setBuyPromptBooster(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-200 text-slate-800 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                disabled={coins < BOOSTER_META[buyPromptBooster].costCoins}
                onClick={handleConfirmBuyBooster}
                className="flex-1 py-2.5 rounded-xl bg-teal-600 disabled:bg-slate-300 text-white text-xs font-bold"
              >
                Use ({BOOSTER_META[buyPromptBooster].costCoins})
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Pause Modal */}
      {paused && (
        <div className="absolute inset-0 z-40 bg-slate-950/75 flex items-center justify-center p-5">
          <div className="w-full max-w-xs rounded-2xl bg-amber-50 border-2 border-amber-300 p-5 text-slate-900 shadow-2xl text-center">
            <h3 className="font-display text-xl font-bold mb-1">Adventure Paused</h3>
            <p className="text-xs text-slate-600 mb-4">
              Level {level.id}: {level.title}
            </p>
            <div className="flex flex-col gap-2.5">
              <button
                onClick={() => {
                  soundEngine.playClick();
                  setPaused(false);
                }}
                className="w-full py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm"
              >
                Resume Puzzle
              </button>
              {onOpenGuide && (
                <button
                  onClick={() => {
                    soundEngine.playClick();
                    onOpenGuide();
                  }}
                  className="w-full py-2.5 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-950 font-bold text-sm flex items-center justify-center gap-2"
                >
                  <HelpCircle className="w-4 h-4" /> Adventure Guide &amp; Combos
                </button>
              )}
              <button
                onClick={handleRestartLevel}
                className="w-full py-2.5 rounded-xl bg-amber-200 hover:bg-amber-300 text-slate-900 font-bold text-sm flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-4 h-4" /> Restart Level
              </button>
              <button
                onClick={() => {
                  soundEngine.playClick();
                  onExitToMap();
                }}
                className="w-full py-2.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-sm"
              >
                Back to World Map
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Victory Overlay */}
      {outcome === 'won' && (
        <div className="absolute inset-0 z-40 bg-slate-950/80 flex items-center justify-center p-5">
          <div className="w-full max-w-xs rounded-3xl bg-gradient-to-b from-amber-50 to-teal-50 border-2 border-amber-300 p-5 text-center text-slate-900 shadow-2xl">
            <div className="flex justify-center gap-2 mb-2">
              {[1, 2, 3].map((s) => (
                <Star
                  key={s}
                  className={`w-9 h-9 transition-transform ${
                    s <= earnedStars
                      ? 'fill-amber-400 text-amber-500 scale-110'
                      : 'text-slate-300'
                  }`}
                />
              ))}
            </div>
            <h2 className="font-display text-2xl font-bold text-teal-900">
              {level.isBoss ? 'Boss Cleared!' : 'Level Complete!'}
            </h2>
            <p className="text-xs font-medium text-slate-600 mt-0.5 mb-3">
              {level.isBoss
                ? '"Yes!! Kaya natin ’to! Onward to the next adventure!"'
                : '"Ang galing mo naman! Let’s keep moving!"'}
            </p>
            <div className="rounded-xl bg-white border border-amber-200 p-3 mb-4 flex justify-around text-xs">
              <div>
                <div className="text-slate-500">Final Score</div>
                <div className="font-display text-base font-bold tabular-nums text-teal-700">
                  {score.toLocaleString()}
                </div>
              </div>
              <div>
                <div className="text-slate-500">Coins Earned</div>
                <div className="font-display text-base font-bold tabular-nums text-amber-600">
                  +{level.coinReward}
                </div>
              </div>
            </div>
            <button
              onClick={() => {
                soundEngine.playClick();
                onExitToMap();
              }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 text-white font-bold text-sm shadow-lg flex items-center justify-center gap-2 active:scale-95 transition"
            >
              <Trophy className="w-4 h-4" /> Continue Adventure
            </button>
          </div>
        </div>
      )}

      {/* Failure Overlay */}
      {outcome === 'lost' && (
        <div className="absolute inset-0 z-40 bg-slate-950/80 flex items-center justify-center p-5">
          <div className="w-full max-w-xs rounded-3xl bg-amber-50 border-2 border-rose-300 p-5 text-center text-slate-900 shadow-2xl">
            <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 mx-auto mb-2 flex items-center justify-center">
              <Heart className="w-6 h-6" />
            </div>
            <h2 className="font-display text-xl font-bold text-slate-900">Out of Moves!</h2>
            <p className="text-xs text-slate-600 mt-1 mb-4">
              "Uy, muntik na! Don’t give up—isa pang try!"
            </p>
            <div className="flex flex-col gap-2">
              {((boosters.extra_moves ?? 0) > 0 || coins >= BOOSTER_META.extra_moves.costCoins) && (
                <button
                  onClick={() => {
                    const hasFree = (boosters.extra_moves ?? 0) > 0;
                    onUseBooster(
                      'extra_moves',
                      !hasFree,
                      hasFree ? 0 : BOOSTER_META.extra_moves.costCoins
                    );
                    setMovesLeft(5);
                    setOutcome('playing');
                    outcomeReportedRef.current = false;
                    soundEngine.playSpecial();
                  }}
                  className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-sm"
                >
                  {(boosters.extra_moves ?? 0) > 0
                    ? 'Use +5 Extra Moves Booster'
                    : `Keep Going (+5 Moves · ${BOOSTER_META.extra_moves.costCoins} Coins)`}
                </button>
              )}
              <button
                onClick={handleRestartLevel}
                className="w-full py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm"
              >
                Retry Level
              </button>
              <button
                onClick={() => {
                  soundEngine.playClick();
                  onExitToMap();
                }}
                className="w-full py-2 rounded-xl bg-slate-200 text-slate-700 font-semibold text-xs"
              >
                Back to World Map
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
