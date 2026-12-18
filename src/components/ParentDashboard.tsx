import React, { useState } from 'react';
import { BarChart3, Clock, Lock, RotateCcw, ShieldCheck, Unlock } from 'lucide-react';
import { getGradeById } from '../curriculum/grades';
import { useGame } from '../store/gameStore';

export const ParentDashboard: React.FC = () => {
  const { state, dispatch } = useGame();
  const [unlocked, setUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);
  const [nameDraft, setNameDraft] = useState(state.playerName);

  const activeGrade = getGradeById(state.activeGradeId);
  const allLevels = activeGrade.worlds.flatMap((w) => w.levels);

  const totalAnswered = Object.values(state.levelProgress).reduce((s, p) => s + p.totalCount, 0);
  const totalCorrect = Object.values(state.levelProgress).reduce((s, p) => s + p.correctCount, 0);
  const overallAcc = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;
  const minsPlayed = Math.max(0, Math.round(state.totalSecondsPlayed / 60));

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput === state.parentPin) {
      setUnlocked(true);
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

  if (!unlocked) {
    return (
      <div className="mx-auto max-w-sm py-8">
        <form
          onSubmit={handleUnlock}
          className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 text-center shadow-xl"
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/20 text-indigo-300">
            <Lock className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="mt-3 text-xl font-bold text-white">Parent Insights</h1>
          <p className="mt-1 text-xs text-slate-400">
            Enter PIN to view topic accuracy, practice time &amp; profile settings (default: <code className="text-slate-200">0000</code>).
          </p>

          <input
            type="password"
            inputMode="numeric"
            maxLength={6}
            value={pinInput}
            onChange={(e) => setPinInput(e.target.value)}
            placeholder="Enter PIN"
            aria-label="Parent PIN"
            className="mt-4 w-full rounded-2xl border border-white/15 bg-black/30 px-4 py-3 text-center font-mono text-lg tracking-widest text-white focus:border-fuchsia-400 focus:outline-none"
          />
          {pinError && <p className="mt-2 text-xs font-semibold text-rose-400">Incorrect PIN. Try 0000.</p>}

          <button
            type="submit"
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-indigo-500 px-4 py-3 text-sm font-bold text-white hover:bg-indigo-400"
          >
            <Unlock className="h-4 w-4" aria-hidden="true" />
            Unlock Stats
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-5 pb-6">
      <div className="flex items-center justify-between rounded-3xl border border-indigo-400/25 bg-indigo-500/15 p-5">
        <div>
          <p className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-indigo-300">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Parent Mode
          </p>
          <h1 className="mt-1 text-2xl font-bold text-white">{state.playerName}&apos;s Progress</h1>
        </div>
        <button
          type="button"
          onClick={() => {
            setUnlocked(false);
            setPinInput('');
          }}
          className="rounded-xl bg-white/10 px-3 py-2 text-xs font-bold text-slate-200 hover:bg-white/20"
        >
          Lock
        </button>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 text-center">
          <p className="text-[11px] font-semibold text-slate-400">Solved</p>
          <p className="mt-1 text-xl font-extrabold text-white">{totalCorrect}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 text-center">
          <p className="text-[11px] font-semibold text-slate-400">Accuracy</p>
          <p className="mt-1 text-xl font-extrabold text-emerald-300">{overallAcc}%</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 text-center">
          <p className="text-[11px] font-semibold text-slate-400 inline-flex items-center gap-1">
            <Clock className="h-3 w-3" aria-hidden="true" />
            Time
          </p>
          <p className="mt-1 text-xl font-extrabold text-cyan-300">{minsPlayed}m</p>
        </div>
      </div>

      {/* Topic Breakdown */}
      <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-4 space-y-3">
        <h2 className="flex items-center gap-2 text-sm font-bold text-white">
          <BarChart3 className="h-4 w-4 text-fuchsia-400" aria-hidden="true" />
          {activeGrade.title} Topic Mastery
        </h2>

        <div className="space-y-2.5">
          {allLevels.map((lvl) => {
            const p = state.levelProgress[lvl.id];
            const acc = p && p.totalCount > 0 ? Math.round((p.correctCount / p.totalCount) * 100) : null;
            return (
              <div key={lvl.id} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-200">{lvl.topic}</span>
                  <span className="font-mono text-slate-400">
                    {acc !== null ? `${acc}% (${p.correctCount}/${p.totalCount})` : 'Not played yet'}
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className={`h-full rounded-full ${
                      acc === null
                        ? 'bg-transparent'
                        : acc >= 80
                          ? 'bg-emerald-400'
                          : acc >= 60
                            ? 'bg-amber-400'
                            : 'bg-rose-400'
                    }`}
                    style={{ width: `${acc ?? 0}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Profile & Reset */}
      <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-4 space-y-3">
        <h2 className="text-sm font-bold text-white">Player Profile</h2>
        <div className="flex gap-2">
          <input
            type="text"
            value={nameDraft}
            onChange={(e) => setNameDraft(e.target.value)}
            aria-label="Player name"
            className="flex-1 rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-sm text-white focus:border-fuchsia-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => dispatch({ type: 'SET_PLAYER_NAME', name: nameDraft })}
            className="rounded-xl bg-fuchsia-500 px-4 py-2 text-xs font-bold text-white hover:bg-fuchsia-400"
          >
            Save
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            if (window.confirm('Reset all coins, room items, and level progress?')) {
              dispatch({ type: 'RESET_PROGRESS' });
            }
          }}
          className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs font-bold text-rose-300 hover:bg-rose-500/20"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset All Progress
        </button>
      </section>
    </div>
  );
};
