import React, { useRef } from 'react';
import { ChevronRight, Flame, Lock, Sparkles, Star, Trophy } from 'lucide-react';
import { GRADES, getGradeById } from '../curriculum/grades';
import { LevelDefinition } from '../curriculum/types';
import { useGame } from '../store/gameStore';

export type PlayMode = 'rush' | 'learn';

interface WorldMapProps {
  mode: PlayMode;
  onModeChange: (mode: PlayMode) => void;
  onStartLevel: (level: LevelDefinition) => void;
}

export const WorldMap: React.FC<WorldMapProps> = ({ mode, onModeChange, onStartLevel }) => {
  const { state, dispatch } = useGame();
  const activeGrade = getGradeById(state.activeGradeId);
  const gradeDialogRef = useRef<HTMLDialogElement>(null);

  const activeLevelIds = new Set(activeGrade.worlds.flatMap((w) => w.levels.map((l) => l.id)));
  const totalStars = Object.entries(state.levelProgress)
    .filter(([id]) => activeLevelIds.has(id))
    .reduce((sum, [, p]) => sum + p.stars, 0);
  const maxStars = activeGrade.worlds.reduce((sum, w) => sum + w.levels.length * 3, 0);

  // Pick a smart 1-tap Quick Rush level (lowest-played or boss mix)
  const allLevels = activeGrade.worlds.flatMap((w) => w.levels);
  const quickRushLevel =
    allLevels.find((l) => (state.levelProgress[l.id]?.roundsPlayed ?? 0) === 0) ??
    allLevels[Math.floor(Math.random() * allLevels.length)];

  return (
    <div className="space-y-5 pb-6">
      {/* Hero Banner / Grade Switcher */}
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-fuchsia-600/25 via-indigo-600/20 to-slate-900/80 p-5 shadow-xl">
        <div className="flex items-start justify-between gap-3">
          <div>
            <button
              type="button"
              onClick={() => gradeDialogRef.current?.showModal()}
              className="inline-flex items-center gap-1.5 rounded-full border border-fuchsia-400/30 bg-fuchsia-500/15 px-3 py-1 text-xs font-bold tracking-wide text-fuchsia-200 transition hover:bg-fuchsia-500/25"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {activeGrade.title}
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <h1 className="mt-2.5 text-2xl font-bold tracking-tight text-white">
              {mode === 'rush' ? 'Ready to crush a 60s Rush?' : 'Learn at your own pace'}
            </h1>
            <p className="mt-1 text-sm text-slate-300">
              Build combos, hit <span className="font-semibold text-amber-300">5x Fever</span>, and earn Coins for your Dream Room.
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-1.5">
            <div className="inline-flex items-center gap-1.5 rounded-2xl bg-amber-400/15 px-3 py-1.5 text-sm font-bold text-amber-300 border border-amber-400/25">
              <Star className="h-4 w-4 fill-amber-300" aria-hidden="true" />
              {totalStars}/{maxStars}
            </div>
            <div className="inline-flex items-center gap-1 text-xs font-semibold text-orange-300">
              <Flame className="h-3.5 w-3.5 fill-orange-400" aria-hidden="true" />
              {state.streakDays}d streak
            </div>
          </div>
        </div>

        {quickRushLevel && (
          <div className="mt-4 space-y-2.5">
            <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-black/30 p-1">
              <button
                type="button"
                onClick={() => onModeChange('rush')}
                className={`rounded-xl py-2 text-xs font-extrabold transition ${
                  mode === 'rush'
                    ? 'bg-gradient-to-r from-fuchsia-500 to-indigo-500 text-white shadow'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                ⚡ 60s Rush
              </button>
              <button
                type="button"
                onClick={() => onModeChange('learn')}
                className={`rounded-xl py-2 text-xs font-extrabold transition ${
                  mode === 'learn'
                    ? 'bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 shadow'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                📖 Chill Learn
              </button>
            </div>

            <button
              type="button"
              onClick={() => onStartLevel(quickRushLevel)}
              className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left shadow-lg transition hover:brightness-110 active:scale-[0.98] ${
                mode === 'rush'
                  ? 'bg-gradient-to-r from-fuchsia-500 via-pink-500 to-amber-400 text-slate-950'
                  : 'bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950'
              }`}
            >
              <div>
                <p className="text-[11px] font-black uppercase tracking-wider opacity-80">
                  {mode === 'rush' ? '⚡ 1-Tap Instant Rush' : '📖 1-Tap Guided Practice'}
                </p>
                <p className="text-base font-extrabold">{quickRushLevel.title} — {quickRushLevel.topic}</p>
              </div>
              <span className="shrink-0 whitespace-nowrap rounded-xl bg-slate-950/20 px-3 py-1.5 text-xs font-black text-white">
                GO →
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Worlds & Levels */}
      <div className="space-y-6">
        {activeGrade.worlds.map((world, wIdx) => (
          <section key={world.id} className="space-y-3">
            <div className={`rounded-2xl border border-white/10 bg-gradient-to-r ${world.gradient} px-4 py-3`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="text-2xl" aria-hidden="true">{world.emoji}</span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-white/60">
                      World {wIdx + 1}
                    </p>
                    <h2 className="text-lg font-bold text-white">{world.name}</h2>
                  </div>
                </div>
                <span className="text-xs font-medium text-white/75 hidden sm:inline">{world.subtitle}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {world.levels.map((level) => {
                const prog = state.levelProgress[level.id];
                const stars = prog?.stars ?? 0;
                const best = prog?.bestScore ?? 0;

                return (
                  <button
                    key={level.id}
                    type="button"
                    onClick={() => onStartLevel(level)}
                    className={`group relative flex items-center justify-between gap-3 rounded-2xl border p-4 text-left transition active:scale-[0.98] ${
                      level.isBoss
                        ? 'border-amber-400/40 bg-gradient-to-br from-amber-500/20 to-rose-600/20 hover:border-amber-300/70'
                        : 'border-white/10 bg-white/[0.04] hover:border-fuchsia-400/40 hover:bg-white/[0.08]'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-fuchsia-300">
                          {level.topic}
                        </span>
                        {level.isBoss && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/20 px-2 py-0.5 text-[10px] font-bold text-amber-300">
                            <Trophy className="h-3 w-3" aria-hidden="true" />
                            BOSS MIX
                          </span>
                        )}
                      </div>
                      <h3 className="mt-0.5 text-base font-bold text-white group-hover:text-fuchsia-200">
                        {level.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-400 line-clamp-1">
                        {level.description}
                      </p>
                      {best > 0 && (
                        <p className="mt-1.5 text-[11px] font-semibold text-cyan-300">
                          Best: {best.toLocaleString()} pts • {prog.bestCombo}x combo
                        </p>
                      )}
                    </div>

                    <div className="flex shrink-0 flex-col items-end gap-2">
                      <div className="flex items-center gap-0.5" aria-label={`${stars} of 3 stars`}>
                        {[1, 2, 3].map((n) => (
                          <Star
                            key={n}
                            className={`h-4 w-4 ${
                              n <= stars ? 'fill-amber-300 text-amber-300' : 'text-white/20'
                            }`}
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <span className="rounded-xl bg-fuchsia-500/20 px-2.5 py-1 text-xs font-bold text-fuchsia-200 group-hover:bg-fuchsia-500 group-hover:text-white transition">
                        Play
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      {/* Extensible Grade Selector Modal */}
      <dialog
        ref={gradeDialogRef}
        closedby="any"
        aria-labelledby="grade-modal-title"
        className="m-auto w-[min(92vw,28rem)] rounded-3xl border border-white/15 bg-[#1b1829] p-5 text-white shadow-2xl"
      >
        <div className="flex items-center justify-between">
          <h1 id="grade-modal-title" className="text-xl font-bold">
            Choose Grade Level
          </h1>
          <form method="dialog">
            <button
              type="submit"
              className="rounded-xl bg-white/10 px-3 py-1.5 text-xs font-bold text-slate-200 hover:bg-white/20"
            >
              Close
            </button>
          </form>
        </div>
        <p className="mt-1 text-xs text-slate-400">
          More grades plug in as new worlds & levels as you level up!
        </p>

        <div className="mt-4 space-y-2.5">
          {GRADES.map((g) => {
            const isSelected = g.id === state.activeGradeId;
            return (
              <button
                key={g.id}
                type="button"
                disabled={!g.available}
                onClick={() => {
                  if (g.available) {
                    dispatch({ type: 'SET_GRADE', gradeId: g.id });
                    gradeDialogRef.current?.close();
                  }
                }}
                className={`flex w-full items-center justify-between rounded-2xl border p-3.5 text-left transition ${
                  g.available
                    ? isSelected
                      ? 'border-fuchsia-400 bg-fuchsia-500/20'
                      : 'border-white/10 bg-white/5 hover:bg-white/10'
                    : 'cursor-not-allowed border-white/5 bg-white/[0.02] opacity-60'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white">{g.title}</span>
                    {!g.available && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-bold text-slate-300">
                        <Lock className="h-3 w-3" aria-hidden="true" />
                        Coming Soon
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-slate-400">{g.subtitle}</p>
                </div>
                {isSelected && (
                  <span className="rounded-full bg-fuchsia-500 px-2.5 py-0.5 text-xs font-bold text-white">
                    Active
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </dialog>
    </div>
  );
};
