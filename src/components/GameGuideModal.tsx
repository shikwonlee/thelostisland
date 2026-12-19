import React, { useState } from 'react';
import { BookOpen, Compass, Flame, Hammer, HelpCircle, Music, Plus, ShieldAlert, Sparkles, X } from 'lucide-react';
import { soundEngine } from '../audio/soundEngine';
import { CHAPTERS } from '../data/chaptersAndLevels';
import { BOOSTER_META } from '../data/equipmentAndMeta';
import { JEOLEE_SONG_LYRICS, JEOLEE_SONG_TITLE } from '../data/storyAndMemories';
import { GehleeSprite, JeoSprite } from './CharacterSprites';
import { TileIcon } from './TileIcon';

interface GameGuideModalProps {
  equipped: Record<string, string | undefined>;
  highestUnlockedLevel: number;
  initialTab?: 'basics' | 'items' | 'boosters' | 'characters';
  onClose: () => void;
}

export const GameGuideModal: React.FC<GameGuideModalProps> = ({
  equipped,
  highestUnlockedLevel,
  initialTab = 'basics',
  onClose,
}) => {
  const [tab, setTab] = useState<'basics' | 'items' | 'boosters' | 'characters'>(initialTab);
  const currentChapter = Math.ceil(highestUnlockedLevel / 10);

  return (
    <div className="absolute inset-0 z-[55] bg-slate-950/85 flex items-center justify-center p-3">
      <div className="w-full h-full max-h-[675px] rounded-3xl bg-amber-50 border-2 border-amber-400 flex flex-col overflow-hidden shadow-2xl text-slate-900">
        {/* Header */}
        <div className="px-4 py-3 bg-gradient-to-r from-teal-700 via-teal-600 to-emerald-700 text-white flex items-center justify-between shrink-0 border-b-2 border-teal-900">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-amber-300" />
            <div>
              <h2 className="font-display text-lg font-bold leading-tight">
                Adventure Guide &amp; Info
              </h2>
              <p className="text-[11px] text-teal-100">
                Everything you need to conquer all 10 realms
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              soundEngine.playClick();
              onClose();
            }}
            className="p-1.5 rounded-xl bg-white/15 hover:bg-white/25"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Section Tabs */}
        <div className="grid grid-cols-4 gap-1 p-2 bg-amber-100 border-b border-amber-200 shrink-0">
          {[
            { id: 'basics', label: 'Combos' },
            { id: 'items', label: 'Items' },
            { id: 'boosters', label: 'Boosts' },
            { id: 'characters', label: 'Story' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => {
                soundEngine.playClick();
                setTab(t.id as typeof tab);
              }}
              className={`py-2 rounded-xl text-xs font-bold border-b-2 transition ${
                tab === t.id
                  ? 'bg-teal-600 border-teal-900 text-white shadow'
                  : 'bg-white border-amber-200 text-slate-700'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Tab Body */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2.5 game-scroll">
          {tab === 'basics' && (
            <>
              <div className="rounded-2xl bg-white border-2 border-amber-300 p-3">
                <div className="font-display text-sm font-bold text-teal-900 mb-1">
                  Slide-to-Swap &amp; Kilig Fever
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  <strong>Slide</strong> any gem smoothly toward a neighbor (or tap two tiles) to match 3 or more! Every combo charges your <strong>Kilig Fever Meter</strong>—hit 100% for +400 Bonus points and a free Star Bomb!
                </p>
              </div>

              {[
                {
                  title: '2×2 Box → Seeker Star',
                  desc: 'Match 4 gems in a 2×2 square box! Forges a Seeker Star that flies straight to a Blocker, Collectible, or Objective tile.',
                  kind: 'explorer_badge' as const,
                  special: 'seeker' as const,
                },
                {
                  title: '4 in a Row → Striped Gem',
                  desc: 'Match 4 gems in a line to forge a Striped Gem. Matching it blasts an entire row or column!',
                  kind: 'blue_gem' as const,
                  special: 'row_stripe' as const,
                },
                {
                  title: 'L or T Shape → Explorer Bomb',
                  desc: 'Intersect two matches (L or T shape) to create a Bomb that detonates a 3×3 explosion!',
                  kind: 'red_crystal' as const,
                  special: 'bomb' as const,
                },
                {
                  title: '5 in a Row → Rainbow Crystal',
                  desc: 'Match 5 in a line! Swap it with any gem to clear every tile of that color on the whole board.',
                  kind: 'gold_star' as const,
                  special: 'rainbow' as const,
                },
              ].map((entry) => (
                <div
                  key={entry.title}
                  className="rounded-2xl bg-white border-2 border-amber-200 p-3 flex items-center gap-3"
                >
                  <div className="w-12 h-12 rounded-xl bg-teal-950 p-1 shrink-0">
                    <TileIcon kind={entry.kind} special={entry.special} />
                  </div>
                  <div className="min-w-0">
                    <div className="font-display text-sm font-bold text-slate-900">
                      {entry.title}
                    </div>
                    <p className="text-[11px] text-slate-600 leading-snug mt-0.5">{entry.desc}</p>
                  </div>
                </div>
              ))}

              <div className="rounded-2xl bg-amber-100 border border-amber-300 p-3 text-xs text-amber-950">
                <span className="font-bold">Pro Tip:</span> Swap a Seeker Star or Rainbow Crystal with any adjacent gem to trigger an instant special strike!
              </div>
            </>
          )}

          {tab === 'items' && (
            <>
              <div className="rounded-2xl bg-teal-50 border-2 border-teal-300 p-3">
                <div className="font-display text-sm font-bold text-teal-900 mb-1">
                  Collecting Planks, Ropes &amp; Keys
                </div>
                <p className="text-xs text-teal-800 leading-relaxed mb-2">
                  Match gems <strong>right next to</strong> a Plank, Rope, or Key—or blast them with a Striped/Bomb/Hammer—to collect them immediately! Dropping them to the very bottom row also collects them.
                </p>
                <div className="flex items-center justify-around bg-white rounded-xl p-2 border border-teal-200">
                  <div className="flex flex-col items-center text-[10px] font-bold">
                    <div className="w-9 h-9">
                      <TileIcon kind="wood" />
                    </div>
                    Plank
                  </div>
                  <div className="flex flex-col items-center text-[10px] font-bold">
                    <div className="w-9 h-9">
                      <TileIcon kind="rope" />
                    </div>
                    Rope
                  </div>
                  <div className="flex flex-col items-center text-[10px] font-bold">
                    <div className="w-9 h-9">
                      <TileIcon kind="key" />
                    </div>
                    Key
                  </div>
                </div>
              </div>

              {[
                {
                  title: 'Wooden Crate & Stone',
                  desc: 'Match gems adjacent to Crates or Stones (or hit with specials) to break them open.',
                  blocker: 'crate' as const,
                },
                {
                  title: 'Forest Vines & Shadow Mist',
                  desc: 'Locks a gem in place until an adjacent match or special clears the vine/mist.',
                  blocker: 'vine' as const,
                },
                {
                  title: 'Frost Ice & Brass Padlock',
                  desc: 'Some thick Ice and Padlocks need 2 hits (shown with "2") before the tile unlocks!',
                  blocker: 'lock' as const,
                },
              ].map((b) => (
                <div
                  key={b.title}
                  className="rounded-2xl bg-white border-2 border-amber-200 p-3 flex items-center gap-3"
                >
                  <div className="w-12 h-12 rounded-xl bg-teal-950 p-1 shrink-0">
                    <TileIcon kind="green_leaf" blocker={b.blocker} blockerHp={b.blocker === 'lock' ? 2 : 1} />
                  </div>
                  <div>
                    <div className="font-display text-sm font-bold">{b.title}</div>
                    <p className="text-[11px] text-slate-600 leading-snug mt-0.5">{b.desc}</p>
                  </div>
                </div>
              ))}
            </>
          )}

          {tab === 'boosters' && (
            <>
              {[
                { kind: 'hammer' as const, icon: Hammer },
                { kind: 'rainbow' as const, icon: Sparkles },
                { kind: 'extra_moves' as const, icon: Plus },
                { kind: 'bomb' as const, icon: Flame },
                { kind: 'compass' as const, icon: Compass },
              ].map(({ kind, icon: Icon }) => (
                <div
                  key={kind}
                  className="rounded-2xl bg-white border-2 border-amber-200 p-3 flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-display text-sm font-bold">
                      {BOOSTER_META[kind].name}{' '}
                      <span className="text-xs font-semibold text-amber-700">
                        ({BOOSTER_META[kind].costCoins} Coins)
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600">{BOOSTER_META[kind].description}</p>
                  </div>
                </div>
              ))}

              <div className="rounded-2xl bg-rose-50 border-2 border-rose-300 p-3">
                <div className="flex items-center gap-1.5 font-display text-sm font-bold text-rose-900 mb-1">
                  <ShieldAlert className="w-4 h-4 text-rose-600" />
                  Boss Levels (Every 10th Stage)
                </div>
                <p className="text-xs text-rose-900 leading-relaxed">
                  Every match damages the Boss HP bar, and 4-tile combos or Special tiles deal massive critical hits! Watch each Boss’s unique mechanic banner at the top of the board.
                </p>
              </div>
            </>
          )}

          {tab === 'characters' && (
            <>
              <div className="rounded-2xl bg-white border-2 border-amber-200 p-3 flex items-center gap-3">
                <JeoSprite expression="cheering" equipped={equipped} className="w-16 h-16 shrink-0" />
                <div>
                  <div className="font-display text-base font-bold text-red-600">Jeo Ong</div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    Adventurous, playful, and caring island explorer from Palawan. Speaks natural Tagalog/Taglish, gets a little shy around Gehlee, and never gives up on a promise!
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-white border-2 border-amber-200 p-3 flex items-center gap-3">
                <GehleeSprite expression="happy" className="w-16 h-16 shrink-0" />
                <div>
                  <div className="font-display text-base font-bold text-orange-600">Gehlee Danca</div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    Sweet, confident, and teasing K-pop-inspired dreamer. Speaks conversational English with warm Taglish cheers, taken to the Hidden Kingdom by the Cloaked Watchers.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-gradient-to-br from-indigo-900 via-teal-900 to-amber-900 text-white border-2 border-amber-400 p-3 shadow">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-1.5 font-display text-sm font-bold text-amber-300">
                    <Music className="w-4 h-4" />
                    JeoLee Duet Song: {JEOLEE_SONG_TITLE}
                  </div>
                  <button
                    onClick={() => {
                      soundEngine.unlock();
                      soundEngine.playClick();
                      soundEngine.setTrack('duet');
                    }}
                    className="px-2.5 py-1 rounded-lg bg-amber-400 hover:bg-amber-300 text-amber-950 text-[10px] font-extrabold shrink-0"
                  >
                    Play Song
                  </button>
                </div>
                <div className="space-y-0.5 text-[11px] italic text-amber-100">
                  {JEOLEE_SONG_LYRICS.map((line) => (
                    <div key={line}>{line}</div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-white border-2 border-amber-200 p-3">
                <div className="flex items-center gap-1.5 font-display text-sm font-bold text-teal-900 mb-2">
                  <BookOpen className="w-4 h-4 text-teal-600" />
                  Your 10-Realm Journey (Currently Chapter {currentChapter})
                </div>
                <div className="space-y-1.5">
                  {CHAPTERS.map((ch) => {
                    const reached = ch.id <= currentChapter;
                    return (
                      <div
                        key={ch.id}
                        className={`px-2.5 py-1.5 rounded-xl text-[11px] flex items-center justify-between ${
                          reached
                            ? 'bg-teal-50 text-teal-950 font-semibold border border-teal-200'
                            : 'bg-slate-100 text-slate-400'
                        }`}
                      >
                        <span>
                          {ch.id}. {ch.name}
                        </span>
                        <span>Lv {(ch.id - 1) * 10 + 1}–{ch.id * 10}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
