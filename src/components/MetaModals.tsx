import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  Check,
  Coins,
  Compass,
  Gift,
  Lock,
  Maximize2,
  Minimize2,
  RotateCcw,
  Shield,
  ShieldCheck,
  Shirt,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { soundEngine } from '../audio/soundEngine';
import {
  ACHIEVEMENTS,
  DAILY_MISSIONS,
  DAILY_REWARDS,
  EQUIPMENT_CATALOG,
} from '../data/equipmentAndMeta';
import { MEMORIES } from '../data/storyAndMemories';
import { getTodayKey } from '../storage/saveSystem';
import {
  EquipmentItem,
  EquipmentSlot,
  GraphicsQuality,
  LanguageBalance,
  SaveData,
  SettingsState,
} from '../types/game';
import { CouplePhotoFrame, JeoSprite } from './CharacterSprites';

/* Custom Illustrated Equipment Badge Icon */
const EquipmentBadgeIcon: React.FC<{ item: EquipmentItem; locked: boolean }> = ({
  item,
  locked,
}) => {
  return (
    <div
      className="relative w-12 h-12 rounded-2xl border-2 border-amber-950/25 shadow-md shrink-0 flex items-center justify-center overflow-hidden"
      style={{
        background: `linear-gradient(135deg, ${item.colorPrimary}, ${item.colorSecondary})`,
      }}
    >
      <span className="pointer-events-none absolute top-0.5 inset-x-1.5 h-2 rounded-full bg-white/35" />
      {locked ? (
        <Lock className="w-5 h-5 text-slate-950/80 drop-shadow" />
      ) : item.slot === 'tool' ? (
        item.id.includes('compass') ? (
          <Compass className="w-6 h-6 text-slate-950 drop-shadow" />
        ) : (
          <Shield className="w-6 h-6 text-white drop-shadow" />
        )
      ) : item.slot === 'relic' ? (
        <Sparkles className="w-6 h-6 text-amber-200 drop-shadow" />
      ) : (
        <Shirt className="w-6 h-6 text-slate-950/85 drop-shadow" />
      )}
    </div>
  );
};

/* ==================== 1. CHARACTER & INVENTORY MODAL ==================== */
interface ClosetModalProps {
  save: SaveData;
  onClose: () => void;
  onEquip: (slot: EquipmentSlot, itemId: string) => void;
  onBuyEquipment: (itemId: string, cost: number) => void;
}

const SLOT_TABS: Array<{ slot: EquipmentSlot; label: string }> = [
  { slot: 'headgear', label: 'Head' },
  { slot: 'outfit', label: 'Outfit' },
  { slot: 'footwear', label: 'Boots' },
  { slot: 'gloves', label: 'Gloves' },
  { slot: 'backpack', label: 'Pack' },
  { slot: 'tool', label: 'Tools' },
  { slot: 'accessory', label: 'Gear' },
  { slot: 'relic', label: 'Relics' },
];

export const ClosetModal: React.FC<ClosetModalProps> = ({
  save,
  onClose,
  onEquip,
  onBuyEquipment,
}) => {
  const [activeSlot, setActiveSlot] = useState<EquipmentSlot>('headgear');
  const items = EQUIPMENT_CATALOG.filter((e) => e.slot === activeSlot);

  return (
    <div className="absolute inset-0 z-40 bg-slate-950/80 flex items-center justify-center p-3">
      <div className="w-full h-full max-h-[670px] rounded-3xl bg-amber-50 border-2 border-amber-400 flex flex-col overflow-hidden shadow-2xl text-slate-900">
        <div className="px-4 py-3 bg-gradient-to-r from-teal-700 via-teal-600 to-emerald-700 text-white flex items-center justify-between shrink-0 border-b-2 border-teal-900">
          <div>
            <h2 className="font-display text-lg font-bold leading-tight">Jeo’s Adventure Closet</h2>
            <p className="text-[11px] text-teal-100">
              {save.unlockedEquipment.length}/{EQUIPMENT_CATALOG.length} gear collected
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="px-2.5 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-bold flex items-center gap-1 tabular-nums shadow">
              <Coins className="w-3.5 h-3.5" />
              {save.coins}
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
        </div>

        {/* Live Customizable Palawan Preview Stage */}
        <div className="px-4 py-3 bg-gradient-to-b from-sky-200 via-teal-100 to-amber-100 border-b-2 border-amber-300 flex items-center gap-4 shrink-0">
          <div className="w-24 h-24 rounded-2xl bg-white/85 border-2 border-amber-400 flex items-center justify-center shadow-inner shrink-0">
            <JeoSprite expression="cheering" equipped={save.equipped} className="w-22 h-22" />
          </div>
          <div className="min-w-0">
            <div className="font-display text-base font-bold text-teal-950">
              Jeo Ong · Explorer Loadout
            </div>
            <p className="text-xs text-slate-700 mt-0.5 leading-snug">
              Equip unlocked outfits, armor, boots, tools, and relics—every item renders live on Jeo!
            </p>
          </div>
        </div>

        {/* Slot Tabs */}
        <div className="px-3 py-2 flex gap-1.5 overflow-x-auto bg-amber-100 border-b border-amber-200 shrink-0 game-scroll">
          {SLOT_TABS.map((t) => (
            <button
              key={t.slot}
              onClick={() => {
                soundEngine.playClick();
                setActiveSlot(t.slot);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 border-b-2 transition ${
                activeSlot === t.slot
                  ? 'bg-teal-600 text-white border-teal-900 shadow'
                  : 'bg-white text-slate-700 border-amber-200'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2.5 game-scroll">
          {items.map((item) => {
            const unlocked = save.unlockedEquipment.includes(item.id);
            const equipped = save.equipped[item.slot] === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-2xl p-3 border-2 flex items-center justify-between gap-3 shadow-sm ${
                  equipped
                    ? 'bg-teal-50 border-teal-500'
                    : unlocked
                    ? 'bg-white border-amber-200'
                    : 'bg-slate-100 border-slate-200 opacity-90'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <EquipmentBadgeIcon item={item} locked={!unlocked} />
                  <div className="min-w-0">
                    <div className="font-display text-sm font-bold truncate">{item.name}</div>
                    <div className="text-[11px] text-slate-600 line-clamp-2">{item.description}</div>
                    <div className="text-[10px] font-bold text-teal-700 mt-0.5">
                      {item.perkLabel} · {unlocked ? 'Owned' : item.unlockHint}
                    </div>
                  </div>
                </div>

                {unlocked ? (
                  <button
                    onClick={() => {
                      soundEngine.playClick();
                      onEquip(item.slot, item.id);
                    }}
                    className={`px-3 py-2 rounded-xl text-xs font-bold border-b-2 shrink-0 ${
                      equipped
                        ? 'bg-teal-600 border-teal-900 text-white'
                        : 'bg-amber-400 hover:bg-amber-500 border-amber-700 text-slate-950'
                    }`}
                  >
                    {equipped ? 'Equipped' : 'Equip'}
                  </button>
                ) : item.costCoins ? (
                  <button
                    disabled={save.coins < item.costCoins}
                    onClick={() => {
                      soundEngine.playChest();
                      onBuyEquipment(item.id, item.costCoins!);
                    }}
                    className="px-3 py-2 rounded-xl text-xs font-bold border-b-2 border-amber-800 shrink-0 bg-amber-500 disabled:bg-slate-300 disabled:border-slate-400 text-slate-950 tabular-nums"
                  >
                    {item.costCoins} Coins
                  </button>
                ) : (
                  <span className="text-[11px] font-bold text-slate-500 shrink-0">Boss Drop</span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* ==================== 2. DAILY REWARDS, MISSIONS & ACHIEVEMENTS ==================== */
interface MetaHubModalProps {
  save: SaveData;
  initialTab?: 'rewards' | 'missions' | 'achievements';
  onClose: () => void;
  onClaimDailyReward: () => void;
  onClaimMission: (missionId: string) => void;
  onClaimAchievement: (achId: string) => void;
}

export const MetaHubModal: React.FC<MetaHubModalProps> = ({
  save,
  initialTab = 'rewards',
  onClose,
  onClaimDailyReward,
  onClaimMission,
  onClaimAchievement,
}) => {
  const [tab, setTab] = useState<'rewards' | 'missions' | 'achievements'>(initialTab);
  const today = getTodayKey();
  const canClaimDaily = save.dailyReward.lastClaimDate !== today;

  return (
    <div className="absolute inset-0 z-40 bg-slate-950/80 flex items-center justify-center p-3">
      <div className="w-full h-full max-h-[670px] rounded-3xl bg-amber-50 border-2 border-amber-400 flex flex-col overflow-hidden shadow-2xl text-slate-900">
        <div className="px-4 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 flex items-center justify-between shrink-0 border-b-2 border-orange-700">
          <div className="flex items-center gap-2">
            <Gift className="w-5 h-5" />
            <h2 className="font-display text-lg font-bold">Explorer Rewards &amp; Quests</h2>
          </div>
          <button
            onClick={() => {
              soundEngine.playClick();
              onClose();
            }}
            className="p-1.5 rounded-xl bg-black/10 hover:bg-black/20"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-1.5 p-2 bg-amber-100 border-b border-amber-200 shrink-0">
          {[
            { id: 'rewards', label: '7-Day Login' },
            { id: 'missions', label: 'Missions' },
            { id: 'achievements', label: 'Badges' },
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

        <div className="flex-1 overflow-y-auto p-3 space-y-2.5 game-scroll">
          {tab === 'rewards' && (
            <>
              <div className="rounded-2xl bg-white border-2 border-amber-200 p-3 text-center shadow-sm">
                <div className="font-display text-base font-bold text-teal-900">
                  7-Day Island Streak
                </div>
                <p className="text-xs text-slate-600">
                  {canClaimDaily
                    ? `Day ${save.dailyReward.streakDay + 1} reward is ready to claim!`
                    : 'Today’s reward claimed! Come back tomorrow for the next gift.'}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {DAILY_REWARDS.map((r, idx) => {
                  const isCurrent = idx === save.dailyReward.streakDay;
                  const claimedBefore = idx < save.dailyReward.streakDay;
                  return (
                    <div
                      key={r.day}
                      className={`rounded-2xl p-3 border-2 flex flex-col justify-between ${
                        idx === 6 ? 'col-span-2' : ''
                      } ${
                        isCurrent && canClaimDaily
                          ? 'bg-amber-100 border-amber-500 ring-2 ring-amber-400'
                          : claimedBefore
                          ? 'bg-emerald-50 border-emerald-300'
                          : 'bg-white border-amber-200'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-bold mb-1">
                        <span className="text-teal-800">Day {r.day}</span>
                        {claimedBefore && <Check className="w-4 h-4 text-emerald-600" />}
                      </div>
                      <div className="text-xs font-semibold text-slate-800 mb-2">{r.label}</div>
                      {isCurrent && canClaimDaily && (
                        <button
                          onClick={() => {
                            soundEngine.playChest();
                            onClaimDailyReward();
                          }}
                          className="w-full py-2 rounded-xl bg-teal-600 border-b-2 border-teal-900 hover:bg-teal-700 text-white text-xs font-bold"
                        >
                          Claim Gift
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {tab === 'missions' &&
            DAILY_MISSIONS.map((m) => {
              const current = Math.min(m.target, save.dailyMissions.progress[m.statKey] ?? 0);
              const done = current >= m.target;
              const claimed = save.dailyMissions.claimed.includes(m.id);
              return (
                <div
                  key={m.id}
                  className="rounded-2xl p-3 bg-white border-2 border-amber-200 flex items-center justify-between gap-3"
                >
                  <div className="flex-1 min-w-0">
                    <div className="font-display text-sm font-bold">{m.title}</div>
                    <div className="text-[11px] text-slate-500 mb-1.5 tabular-nums">
                      Progress: {current}/{m.target} · +{m.rewardCoins} Coins
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden border border-slate-200">
                      <div
                        className="h-full bg-gradient-to-r from-teal-400 to-emerald-500 transition-all"
                        style={{ width: `${Math.round((current / m.target) * 100)}%` }}
                      />
                    </div>
                  </div>
                  {claimed ? (
                    <span className="px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-700 text-xs font-bold">
                      Claimed
                    </span>
                  ) : (
                    <button
                      disabled={!done}
                      onClick={() => {
                        soundEngine.playChest();
                        onClaimMission(m.id);
                      }}
                      className="px-3 py-2 rounded-xl bg-amber-400 border-b-2 border-amber-700 disabled:bg-slate-200 disabled:border-slate-300 disabled:text-slate-400 text-slate-950 text-xs font-bold shrink-0"
                    >
                      Claim
                    </button>
                  )}
                </div>
              );
            })}

          {tab === 'achievements' &&
            ACHIEVEMENTS.map((a) => {
              const current = Math.min(a.target, save.stats[a.statKey] ?? 0);
              const done = current >= a.target;
              const claimed = save.claimedAchievements.includes(a.id);
              return (
                <div
                  key={a.id}
                  className="rounded-2xl p-3 bg-white border-2 border-amber-200 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-11 h-11 rounded-xl border-2 flex items-center justify-center shrink-0 ${
                        done
                          ? 'bg-amber-400 border-amber-600 text-slate-950'
                          : 'bg-slate-100 border-slate-200 text-slate-400'
                      }`}
                    >
                      <Award className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-display text-sm font-bold">{a.title}</div>
                      <div className="text-[11px] text-slate-600">{a.description}</div>
                      <div className="text-[10px] font-bold text-teal-700 tabular-nums">
                        {current}/{a.target} · +{a.rewardCoins} Coins
                      </div>
                    </div>
                  </div>
                  {claimed ? (
                    <span className="px-2.5 py-1.5 rounded-xl bg-emerald-100 text-emerald-700 text-xs font-bold shrink-0">
                      Done
                    </span>
                  ) : (
                    <button
                      disabled={!done}
                      onClick={() => {
                        soundEngine.playVictory();
                        onClaimAchievement(a.id);
                      }}
                      className="px-3 py-2 rounded-xl bg-teal-600 border-b-2 border-teal-900 disabled:bg-slate-200 disabled:border-slate-300 disabled:text-slate-400 text-white text-xs font-bold shrink-0"
                    >
                      Claim
                    </button>
                  )}
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
};

/* ==================== 3. MEMORY ALBUM MODAL ==================== */
interface MemoryAlbumModalProps {
  unlockedMemories: string[];
  equipped: Record<string, string | undefined>;
  onClose: () => void;
}

export const MemoryAlbumModal: React.FC<MemoryAlbumModalProps> = ({
  unlockedMemories,
  equipped,
  onClose,
}) => {
  const [selectedMemId, setSelectedMemId] = useState<string | null>(null);
  const activeMem = MEMORIES.find((m) => m.id === selectedMemId);

  return (
    <div className="absolute inset-0 z-40 bg-slate-950/80 flex items-center justify-center p-3">
      <div className="w-full h-full max-h-[670px] rounded-3xl bg-amber-50 border-2 border-amber-400 flex flex-col overflow-hidden shadow-2xl text-slate-900">
        <div className="px-4 py-3 bg-gradient-to-r from-rose-500 to-amber-500 text-white flex items-center justify-between shrink-0 border-b-2 border-rose-700">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5" />
            <div>
              <h2 className="font-display text-lg font-bold leading-tight">JeoLee Memory Album</h2>
              <p className="text-[11px] text-rose-100">
                {unlockedMemories.length}/{MEMORIES.length} postcards collected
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

        <div className="flex-1 overflow-y-auto p-3 game-scroll">
          {activeMem ? (
            <div className="rounded-3xl bg-white border-2 border-amber-300 overflow-hidden shadow-lg p-2.5">
              <div
                className={`h-52 rounded-2xl bg-gradient-to-br ${activeMem.sceneColor} relative flex items-center justify-center overflow-hidden border border-amber-200`}
              >
                {activeMem.useSentImage ? (
                  <CouplePhotoFrame
                    variant={
                      activeMem.id === 'mem_first_adventure' ||
                      activeMem.id === 'mem_promise' ||
                      activeMem.id === 'mem_reunion'
                        ? 'duet'
                        : 'couch'
                    }
                    className="w-full h-full"
                    alt={activeMem.title}
                  />
                ) : (
                  <div className="flex items-center gap-4">
                    <JeoSprite expression="happy" equipped={equipped} className="w-28 h-28" />
                    <Sparkles className="w-7 h-7 text-amber-600" />
                  </div>
                )}
                <span className="absolute top-2 right-2 px-2.5 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-bold shadow">
                  Ch {activeMem.chapterId}
                </span>
              </div>
              <div className="p-3">
                <h3 className="font-display text-xl font-bold text-slate-900 mb-1">
                  {activeMem.title}
                </h3>
                <p className="text-xs text-slate-600 mb-3">{activeMem.caption}</p>
                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs italic text-slate-800 mb-4">
                  {activeMem.dialogueSnippet}
                </div>
                <button
                  onClick={() => setSelectedMemId(null)}
                  className="w-full py-2.5 rounded-xl bg-teal-600 border-b-2 border-teal-900 text-white text-xs font-bold"
                >
                  Back to Postcards
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2.5">
              {MEMORIES.map((mem) => {
                const unlocked = unlockedMemories.includes(mem.id);
                return (
                  <button
                    key={mem.id}
                    disabled={!unlocked}
                    onClick={() => {
                      soundEngine.playClick();
                      setSelectedMemId(mem.id);
                    }}
                    className={`rounded-2xl border-2 p-1.5 text-left transition ${
                      unlocked
                        ? 'bg-white border-amber-300 shadow hover:scale-[1.02]'
                        : 'bg-slate-200/70 border-slate-300 opacity-75'
                    }`}
                  >
                    <div
                      className={`h-24 rounded-xl bg-gradient-to-br ${mem.sceneColor} flex items-center justify-center relative overflow-hidden`}
                    >
                      {unlocked ? (
                        mem.useSentImage ? (
                          <CouplePhotoFrame
                            variant={
                              mem.id === 'mem_first_adventure' ||
                              mem.id === 'mem_promise' ||
                              mem.id === 'mem_reunion'
                                ? 'duet'
                                : 'couch'
                            }
                            className="w-full h-full"
                            alt={mem.title}
                          />
                        ) : (
                          <JeoSprite expression="happy" equipped={equipped} className="w-16 h-16" />
                        )
                      ) : (
                        <Lock className="w-6 h-6 text-slate-500" />
                      )}
                    </div>
                    <div className="p-2">
                      <div className="font-display text-xs font-bold truncate">
                        {unlocked ? mem.title : 'Locked Postcard'}
                      </div>
                      <div className="text-[10px] text-slate-500 truncate">
                        {unlocked ? `Chapter ${mem.chapterId}` : mem.unlockHint}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ==================== 4. SETTINGS MODAL ==================== */
interface SettingsModalProps {
  settings: SettingsState;
  isFullscreen: boolean;
  fullscreenSupported: boolean;
  onToggleFullscreen: () => void;
  onUpdateSettings: (next: SettingsState) => void;
  onResetProgress: () => void;
  onBackToMenu: () => void;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  settings,
  isFullscreen,
  fullscreenSupported,
  onToggleFullscreen,
  onUpdateSettings,
  onResetProgress,
  onBackToMenu,
  onClose,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);
  const [showCredits, setShowCredits] = useState(false);

  const patch = (partial: Partial<SettingsState>) => {
    onUpdateSettings({ ...settings, ...partial });
  };

  return (
    <div className="absolute inset-0 z-50 bg-slate-950/80 flex items-center justify-center p-3">
      <div className="w-full h-full max-h-[670px] rounded-3xl bg-amber-50 border-2 border-amber-400 flex flex-col overflow-hidden shadow-2xl text-slate-900">
        <div className="px-4 py-3 bg-gradient-to-r from-teal-700 to-teal-900 text-white flex items-center justify-between shrink-0 border-b-2 border-teal-950">
          <h2 className="font-display text-lg font-bold">Game Settings</h2>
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

        <div className="flex-1 overflow-y-auto p-4 space-y-4 game-scroll">
          {showCredits ? (
            <div className="space-y-3">
              <div className="rounded-2xl bg-white border-2 border-amber-200 p-4 text-center space-y-2 shadow">
                <CouplePhotoFrame className="w-32 h-28 rounded-2xl mx-auto border-2 border-amber-300" />
                <h3 className="font-display text-lg font-bold text-teal-900">
                  JeoLee: The Lost Adventure
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  A fan-made 2D adventure puzzle game inspired by Jeo Ong &amp; Gehlee Danca (PBB Collab 3.0).
                  Featuring 10 chapters, 100 handcrafted levels, 10 unique boss battles, Taglish &amp; English storytelling,
                  and procedural island music.
                </p>
              </div>
              <button
                onClick={() => setShowCredits(false)}
                className="w-full py-2.5 rounded-xl bg-teal-600 text-white text-xs font-bold"
              >
                Back to Settings
              </button>
            </div>
          ) : (
            <>
              <div className="rounded-2xl bg-white border-2 border-amber-200 p-3">
                <label className="block text-xs font-bold text-teal-900 mb-1.5">
                  Player Name (Used in Story Dialogue)
                </label>
                <input
                  type="text"
                  maxLength={18}
                  value={settings.playerName}
                  onChange={(e) => patch({ playerName: e.target.value })}
                  placeholder="Enter your name..."
                  className="w-full px-3 py-2 rounded-xl border border-amber-300 bg-amber-50/50 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div className="rounded-2xl bg-white border-2 border-amber-200 p-3 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-teal-900">Audio &amp; Volume</span>
                  <button
                    onClick={() => patch({ muted: !settings.muted })}
                    className={`px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 ${
                      settings.muted ? 'bg-rose-100 text-rose-700' : 'bg-teal-100 text-teal-800'
                    }`}
                  >
                    {settings.muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                    {settings.muted ? 'Muted' : 'Active'}
                  </button>
                </div>

                {[
                  { label: 'Master Volume', key: 'masterVolume' as const },
                  { label: 'Music Volume', key: 'musicVolume' as const },
                  { label: 'Sound Effects', key: 'sfxVolume' as const },
                ].map((slider) => (
                  <div key={slider.key} className="space-y-1">
                    <div className="flex justify-between text-[11px] font-semibold text-slate-600">
                      <span>{slider.label}</span>
                      <span className="tabular-nums">{Math.round(settings[slider.key] * 100)}%</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={Math.round(settings[slider.key] * 100)}
                      onChange={(e) => patch({ [slider.key]: Number(e.target.value) / 100 })}
                      className="w-full accent-teal-600"
                    />
                  </div>
                ))}
              </div>

              <div className="rounded-2xl bg-white border-2 border-amber-200 p-3">
                <div className="text-xs font-bold text-teal-900 mb-2">Graphics Quality</div>
                <div className="grid grid-cols-3 gap-1.5">
                  {(['low', 'medium', 'high'] as GraphicsQuality[]).map((g) => (
                    <button
                      key={g}
                      onClick={() => {
                        soundEngine.playClick();
                        patch({ graphics: g });
                      }}
                      className={`py-2 rounded-xl text-xs font-bold capitalize ${
                        settings.graphics === g
                          ? 'bg-teal-600 text-white'
                          : 'bg-amber-50 text-slate-700 border border-amber-200'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-white border-2 border-amber-200 p-3">
                <div className="text-xs font-bold text-teal-900 mb-2">Dialogue Language Style</div>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { id: 'authentic' as LanguageBalance, label: 'Taglish Mix' },
                    { id: 'more_tagalog' as LanguageBalance, label: 'More Tagalog' },
                    { id: 'more_english' as LanguageBalance, label: 'More English' },
                  ].map((l) => (
                    <button
                      key={l.id}
                      onClick={() => {
                        soundEngine.playClick();
                        patch({ language: l.id });
                      }}
                      className={`py-2 px-1 rounded-xl text-[11px] font-bold ${
                        settings.language === l.id
                          ? 'bg-teal-600 text-white'
                          : 'bg-amber-50 text-slate-700 border border-amber-200'
                      }`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <button
                  onClick={onToggleFullscreen}
                  className="w-full py-2.5 rounded-xl bg-white border-2 border-amber-300 text-xs font-bold flex items-center justify-center gap-2"
                >
                  {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                  {isFullscreen
                    ? 'Exit Fullscreen'
                    : fullscreenSupported
                    ? 'Enter Fullscreen'
                    : 'Fullscreen Unavailable on Browser'}
                </button>

                <button
                  onClick={() => setShowCredits(true)}
                  className="w-full py-2.5 rounded-xl bg-white border-2 border-amber-300 text-xs font-bold flex items-center justify-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4 text-teal-600" /> Credits &amp; About
                </button>

                <button
                  onClick={() => {
                    soundEngine.playClick();
                    onBackToMenu();
                  }}
                  className="w-full py-2.5 rounded-xl bg-slate-800 text-white text-xs font-bold"
                >
                  Back to Main Menu
                </button>

                {!confirmReset ? (
                  <button
                    onClick={() => setConfirmReset(true)}
                    className="w-full py-2.5 rounded-xl bg-rose-100 text-rose-700 text-xs font-bold flex items-center justify-center gap-2"
                  >
                    <RotateCcw className="w-4 h-4" /> Reset Game Progress
                  </button>
                ) : (
                  <div className="p-3 rounded-xl bg-rose-50 border border-rose-300 space-y-2">
                    <div className="text-xs font-bold text-rose-800 text-center">
                      Reset all 100 levels, coins, and memories?
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setConfirmReset(false)}
                        className="flex-1 py-2 rounded-lg bg-white border border-slate-300 text-xs font-bold"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => {
                          setConfirmReset(false);
                          onResetProgress();
                        }}
                        className="flex-1 py-2 rounded-lg bg-rose-600 text-white text-xs font-bold"
                      >
                        Confirm Reset
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
