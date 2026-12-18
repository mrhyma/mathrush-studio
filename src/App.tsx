import React, { useEffect, useState } from 'react';
import { BarChart3, Coins, Gamepad2, Gem, Home, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { DailyQuests } from './components/DailyQuests';
import { DreamRoom } from './components/DreamRoom';
import { ParentDashboard } from './components/ParentDashboard';
import { PlayArena } from './components/PlayArena';
import { PlayMode, WorldMap } from './components/WorldMap';
import { LevelDefinition } from './curriculum/types';
import { GameProvider, useGame } from './store/gameStore';

type Tab = 'play' | 'room' | 'quests' | 'stats';

const AppShell: React.FC = () => {
  const { state, dispatch } = useGame();
  const [activeTab, setActiveTab] = useState<Tab>('play');
  const [activeLevel, setActiveLevel] = useState<LevelDefinition | null>(null);
  const [playMode, setPlayMode] = useState<PlayMode>('rush');

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [activeLevel, activeTab]);

  const claimableCount = state.dailyQuests.filter((q) => !q.claimed && q.progress >= q.target).length;

  return (
    <div className="min-h-dvh bg-[#13111c] text-white flex flex-col">
      {/* Top Status Bar */}
      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#13111c]/85 backdrop-blur-md">
        <div
          className="mx-auto flex max-w-2xl items-center justify-between px-4 py-3"
          style={{ paddingTop: 'max(0.75rem, env(safe-area-inset-top, 0px))' }}
        >
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500 to-indigo-500 font-black text-white shadow-md">
              M
            </div>
            <div>
              <p className="text-sm font-extrabold leading-none tracking-tight text-white">MathRush</p>
              <p className="text-[10px] font-semibold text-fuchsia-300">Studio</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex items-center gap-1 rounded-full border border-amber-400/25 bg-amber-400/10 px-2.5 py-1 text-xs font-bold text-amber-300">
              <Coins className="h-3.5 w-3.5" aria-hidden="true" />
              {state.coins}
            </div>
            <div className="inline-flex items-center gap-1 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-2.5 py-1 text-xs font-bold text-cyan-300">
              <Gem className="h-3.5 w-3.5" aria-hidden="true" />
              {state.gems}
            </div>
            <button
              type="button"
              onClick={() => dispatch({ type: 'TOGGLE_MUTE' })}
              aria-label={state.muted ? 'Unmute sound effects' : 'Mute sound effects'}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
            >
              {state.muted ? <VolumeX className="h-4 w-4" aria-hidden="true" /> : <Volume2 className="h-4 w-4" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Scrollable Content */}
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 pt-4 pb-28">
        {activeLevel ? (
          <PlayArena
            level={activeLevel}
            mode={playMode}
            onExit={() => setActiveLevel(null)}
            onVisitRoom={() => {
              setActiveLevel(null);
              setActiveTab('room');
            }}
          />
        ) : activeTab === 'play' ? (
          <WorldMap
            mode={playMode}
            onModeChange={setPlayMode}
            onStartLevel={(lvl) => setActiveLevel(lvl)}
          />
        ) : activeTab === 'room' ? (
          <DreamRoom />
        ) : activeTab === 'quests' ? (
          <DailyQuests />
        ) : (
          <ParentDashboard />
        )}
      </main>

      {/* Bottom Tab Navigation (hidden during active 60s Rush) */}
      {!activeLevel && (
        <nav
          aria-label="Primary navigation"
          className="fixed bottom-0 left-0 right-0 z-20 border-t border-white/10 bg-[#171423]/95 backdrop-blur-lg"
          style={{
            paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom, 0px))',
            paddingLeft: 'max(0.75rem, env(safe-area-inset-left, 0px))',
            paddingRight: 'max(0.75rem, env(safe-area-inset-right, 0px))',
          }}
        >
          <div className="mx-auto grid max-w-md grid-cols-4 gap-1 pt-1.5">
            {(
              [
                { id: 'play', label: 'Play', icon: Gamepad2 },
                { id: 'room', label: 'My Room', icon: Home },
                { id: 'quests', label: 'Quests', icon: Sparkles, badge: claimableCount },
                { id: 'stats', label: 'Parent', icon: BarChart3 },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex flex-col items-center justify-center rounded-2xl py-2 text-[11px] font-bold transition ${
                    active ? 'text-fuchsia-300 bg-fuchsia-500/15' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                  <span className="mt-0.5">{tab.label}</span>
                  {'badge' in tab && tab.badge > 0 && (
                    <span className="absolute top-1.5 right-4 flex h-4 w-4 items-center justify-center rounded-full bg-cyan-400 text-[10px] font-black text-slate-950">
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
};

export function App() {
  return (
    <GameProvider>
      <AppShell />
    </GameProvider>
  );
}

export default App;
