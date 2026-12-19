import React, { useEffect, useState } from 'react';
import { ChevronRight, FastForward, Music, Sparkles } from 'lucide-react';
import { soundEngine } from '../audio/soundEngine';
import { resolveDialogueLine } from '../data/storyAndMemories';
import { CutsceneDef, LanguageBalance } from '../types/game';
import { BiomeScene } from './BiomeScene';
import { CouplePhotoFrame, GehleeSprite, JeoSprite } from './CharacterSprites';

interface CutsceneModalProps {
  cutscene: CutsceneDef;
  playerName: string;
  language: LanguageBalance;
  equipped: Record<string, string | undefined>;
  onComplete: () => void;
}

function inferChapterForCutscene(id: string): number {
  if (id.includes('ch2') || id.includes('20')) return 2;
  if (id.includes('ch3') || id.includes('30')) return 3;
  if (id.includes('ch4') || id.includes('40')) return 4;
  if (id.includes('ch5') || id.includes('50')) return 5;
  if (id.includes('ch6') || id.includes('60')) return 6;
  if (id.includes('ch7') || id.includes('70')) return 7;
  if (id.includes('ch8') || id.includes('80')) return 8;
  if (id.includes('ch9') || id.includes('90')) return 9;
  if (id.includes('ch10') || id.includes('100')) return 10;
  return 1;
}

export const CutsceneModal: React.FC<CutsceneModalProps> = ({
  cutscene,
  playerName,
  language,
  equipped,
  onComplete,
}) => {
  const [lineIndex, setLineIndex] = useState(0);
  const [typedLen, setTypedLen] = useState(0);

  const currentLine = cutscene.lines[lineIndex];
  const fullText = resolveDialogueLine(currentLine, playerName, language);
  const isDoneTyping = typedLen >= fullText.length;
  const chapterId = inferChapterForCutscene(cutscene.id);

  useEffect(() => {
    setTypedLen(0);
  }, [lineIndex, cutscene.id]);

  useEffect(() => {
    if (typedLen >= fullText.length) return;
    const timer = window.setTimeout(() => {
      setTypedLen((prev) => {
        const next = prev + 2;
        if (next % 6 === 0) soundEngine.playDialogueTick();
        return Math.min(fullText.length, next);
      });
    }, 22);
    return () => window.clearTimeout(timer);
  }, [typedLen, fullText]);

  const handleAdvance = () => {
    soundEngine.playClick();
    if (!isDoneTyping) {
      setTypedLen(fullText.length);
      return;
    }
    if (lineIndex + 1 < cutscene.lines.length) {
      setLineIndex((i) => i + 1);
    } else {
      onComplete();
    }
  };

  const speakerLabel =
    currentLine.speaker === 'jeo'
      ? 'Jeo Ong'
      : currentLine.speaker === 'gehlee'
      ? 'Gehlee Danca'
      : currentLine.speakerName ?? 'Storyteller';

  const speakerBg =
    currentLine.speaker === 'jeo'
      ? 'bg-gradient-to-r from-red-500 to-rose-600 text-white'
      : currentLine.speaker === 'gehlee'
      ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white'
      : currentLine.speaker === 'mysterious'
      ? 'bg-slate-900 text-amber-300'
      : 'bg-gradient-to-r from-teal-700 to-emerald-700 text-white';

  const showArtworkFrame =
    (cutscene.useCouplePhoto && lineIndex === 0) ||
    (cutscene.useDuetPhoto && lineIndex <= 2);

  return (
    <div
      className={`absolute inset-0 z-50 flex flex-col justify-between bg-gradient-to-b ${cutscene.bgGradient} text-white overflow-hidden`}
    >
      {/* Rich Illustrated Chapter Backdrop */}
      <BiomeScene chapterId={chapterId} variant="map" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-slate-950/35" />

      {/* Top Carved Wood Bar */}
      <div className="relative z-10 px-4 pt-3 pb-2 flex items-center justify-between bg-[#4a260e]/90 border-b-2 border-[#f6c453] shadow-lg">
        <div className="min-w-0">
          <div className="text-[10px] font-bold uppercase tracking-wider text-amber-300 truncate flex items-center gap-1">
            {cutscene.musicMode === 'duet' && <Music className="w-3 h-3 text-amber-300" />}
            {cutscene.backdropLabel}
          </div>
          <h2 className="font-display text-sm font-bold truncate text-amber-50">{cutscene.title}</h2>
        </div>
        <button
          onClick={() => {
            soundEngine.playClick();
            onComplete();
          }}
          className="px-3 py-1.5 rounded-xl bg-gradient-to-b from-amber-300 to-amber-500 border-b-2 border-amber-800 hover:brightness-105 text-amber-950 text-xs font-extrabold flex items-center gap-1 shadow shrink-0"
        >
          Skip <FastForward className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Center Stage: Portraits, Recreated Artwork & Duet Song Card */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-end px-4 pb-2 gap-2 min-h-0">
        {cutscene.songTitle && (
          <div className="w-full max-w-[300px] px-3 py-1.5 rounded-2xl bg-[#3c210e]/90 border border-amber-300/70 text-center shadow-lg">
            <div className="text-[10px] font-extrabold uppercase tracking-wider text-amber-300 flex items-center justify-center gap-1">
              <Music className="w-3 h-3" />
              JeoLee Duet · {cutscene.songTitle}
            </div>
            {cutscene.songLyrics && (
              <div className="text-[11px] italic text-amber-100 truncate">
                {cutscene.songLyrics[lineIndex % cutscene.songLyrics.length]}
              </div>
            )}
          </div>
        )}

        {showArtworkFrame && (
          <div className="w-60 h-44 rounded-3xl p-1.5 bg-gradient-to-b from-[#9c5a25] via-[#6e3a15] to-[#3f1e09] border-2 border-[#f6c453] shadow-2xl animate-float-slow mb-auto mt-1">
            <div className="w-full h-full rounded-[18px] overflow-hidden border-2 border-amber-100">
              <CouplePhotoFrame
                variant={cutscene.useDuetPhoto ? 'duet' : 'couch'}
                className="w-full h-full"
                alt={cutscene.title}
              />
            </div>
          </div>
        )}

        <div className="flex items-end justify-center gap-3 w-full">
          <div
            className={`transition-all duration-300 flex flex-col items-center ${
              currentLine.speaker === 'jeo'
                ? 'scale-110 opacity-100 drop-shadow-[0_10px_14px_rgba(0,0,0,0.45)]'
                : currentLine.speaker === 'gehlee'
                ? 'scale-90 opacity-75'
                : 'scale-100 opacity-95'
            }`}
          >
            <JeoSprite
              expression={
                currentLine.speaker === 'jeo'
                  ? currentLine.expression
                  : currentLine.jeoExpression ?? 'happy'
              }
              equipped={equipped}
              className="w-32 h-32"
            />
          </div>

          {(currentLine.speaker === 'gehlee' ||
            cutscene.id.includes('ch1') ||
            cutscene.id.includes('100') ||
            cutscene.id.includes('10') ||
            cutscene.id.includes('20') ||
            cutscene.id.includes('40') ||
            cutscene.id.includes('80')) && (
            <div
              className={`transition-all duration-300 flex flex-col items-center ${
                currentLine.speaker === 'gehlee'
                  ? 'scale-110 opacity-100 drop-shadow-[0_10px_14px_rgba(0,0,0,0.45)]'
                  : 'scale-90 opacity-80'
              }`}
            >
              <GehleeSprite
                expression={
                  currentLine.speaker === 'gehlee'
                    ? currentLine.expression
                    : currentLine.gehleeExpression ?? 'happy'
                }
                className="w-32 h-32"
              />
            </div>
          )}
        </div>
      </div>

      {/* Ornate Parchment Dialogue Card */}
      <div className="relative z-10 p-3 pb-4 safe-bottom shrink-0">
        <div
          onClick={handleAdvance}
          className="rounded-3xl bg-gradient-to-b from-amber-50 to-amber-100 border-2 border-amber-400 border-b-4 border-b-amber-700 text-slate-900 p-4 shadow-2xl cursor-pointer active:scale-[0.99] transition"
        >
          <div className="flex items-center justify-between mb-2">
            <span className={`px-3.5 py-1 rounded-xl text-xs font-bold shadow-sm ${speakerBg}`}>
              {speakerLabel}
            </span>
            <span className="text-[11px] font-bold text-amber-800 tabular-nums">
              {lineIndex + 1} / {cutscene.lines.length}
            </span>
          </div>

          <p className="text-sm leading-relaxed font-semibold text-slate-800 min-h-[70px]">
            {fullText.slice(0, typedLen)}
            {!isDoneTyping && (
              <span className="inline-block w-1.5 h-4 bg-teal-600 ml-0.5 animate-pulse" />
            )}
          </p>

          <div className="flex items-center justify-between mt-3 pt-2 border-t border-amber-300/60">
            <span className="text-[11px] font-semibold text-amber-800 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              {isDoneTyping ? 'Tap to continue' : 'Tap to reveal'}
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleAdvance();
              }}
              className="px-4 py-2 rounded-xl bg-gradient-to-b from-teal-500 to-teal-700 border-b-2 border-b-teal-900 text-white text-xs font-bold flex items-center gap-1 shadow"
            >
              {lineIndex + 1 === cutscene.lines.length && isDoneTyping ? 'Begin!' : 'Continue'}
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
