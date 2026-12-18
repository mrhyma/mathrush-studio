import React from 'react';
import { CheckCircle2, Flame, Gem, Sparkles } from 'lucide-react';
import { useGame } from '../store/gameStore';
import { soundFX } from '../utils/sound';

export const DailyQuests: React.FC = () => {
  const { state, dispatch } = useGame();

  return (
    <div className="space-y-4 pb-6">
      <div className="rounded-3xl border border-cyan-400/25 bg-gradient-to-br from-cyan-500/20 via-indigo-600/15 to-slate-900 p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-cyan-300">Daily Drops</p>
            <h1 className="mt-1 text-2xl font-bold text-white">Today&apos;s Quests</h1>
            <p className="mt-0.5 text-xs text-slate-300">
              Complete quick challenges to earn rare Star Gems for pets &amp; themes.
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-center rounded-2xl bg-orange-500/15 px-3.5 py-2 border border-orange-400/30">
            <Flame className="h-5 w-5 fill-orange-400 text-orange-400" aria-hidden="true" />
            <span className="mt-0.5 whitespace-nowrap text-xs font-extrabold text-orange-200">
              {state.streakDays} {state.streakDays === 1 ? 'Day' : 'Days'}
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {state.dailyQuests.map((q) => {
          const pct = Math.min(100, Math.round((q.progress / q.target) * 100));
          const ready = q.progress >= q.target && !q.claimed;

          return (
            <div
              key={q.id}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-sm font-bold text-white">{q.title}</h2>
                  <p className="mt-0.5 text-xs text-slate-400">
                    {q.progress} / {q.target}
                  </p>
                </div>

                {q.claimed ? (
                  <span className="inline-flex items-center gap-1 rounded-xl bg-emerald-500/15 px-3 py-1.5 text-xs font-bold text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    Claimed
                  </span>
                ) : ready ? (
                  <button
                    type="button"
                    onClick={() => {
                      soundFX.muted = state.muted;
                      soundFX.playPurchase();
                      dispatch({ type: 'CLAIM_QUEST', questId: q.id });
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-400 to-fuchsia-500 px-3.5 py-2 text-xs font-extrabold text-slate-950 shadow-lg hover:brightness-110 active:scale-95"
                  >
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    Claim +{q.rewardGems}
                  </button>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-xl bg-cyan-400/10 px-3 py-1.5 text-xs font-bold text-cyan-300">
                    <Gem className="h-3.5 w-3.5" aria-hidden="true" />
                    +{q.rewardGems}
                  </span>
                )}
              </div>

              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-400 transition-all duration-500"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
