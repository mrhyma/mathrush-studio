import React, { createContext, useContext, useEffect, useReducer } from 'react';
import { DEFAULT_OWNED_ITEMS, SHOP_ITEMS, ShopCategory, ShopItem } from '../data/shopItems';

export interface LevelProgress {
  bestScore: number;
  bestCombo: number;
  stars: number; // 0..3
  roundsPlayed: number;
  correctCount: number;
  totalCount: number;
}

export interface DailyQuest {
  id: string;
  title: string;
  target: number;
  progress: number;
  rewardGems: number;
  claimed: boolean;
  type: 'rounds' | 'combo' | 'correct';
}

export interface EquippedLoadout {
  theme: string;
  lights: string;
  desk: string;
  pet: string;
  avatar_hair: string;
  avatar_outfit: string;
}

export interface GameState {
  playerName: string;
  activeGradeId: string;
  coins: number;
  gems: number;
  xp: number;
  streakDays: number;
  lastPlayedDate: string | null;
  totalSecondsPlayed: number;
  muted: boolean;
  parentPin: string;
  ownedItems: string[];
  equipped: EquippedLoadout;
  levelProgress: Record<string, LevelProgress>;
  questDate: string;
  dailyQuests: DailyQuest[];
}

const STORAGE_KEY = 'mathrush_studio_state_v1';

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

function createDailyQuests(): DailyQuest[] {
  return [
    {
      id: 'q-rounds',
      title: 'Play 3 Arcade Rounds',
      target: 3,
      progress: 0,
      rewardGems: 3,
      claimed: false,
      type: 'rounds',
    },
    {
      id: 'q-combo',
      title: 'Hit a 5x Fever Combo',
      target: 5,
      progress: 0,
      rewardGems: 4,
      claimed: false,
      type: 'combo',
    },
    {
      id: 'q-correct',
      title: 'Solve 20 Maths Problems',
      target: 20,
      progress: 0,
      rewardGems: 5,
      claimed: false,
      type: 'correct',
    },
  ];
}

export const INITIAL_STATE: GameState = {
  playerName: 'Star',
  activeGradeId: 'grade-8',
  coins: 120,
  gems: 3,
  xp: 0,
  streakDays: 1,
  lastPlayedDate: null,
  totalSecondsPlayed: 0,
  muted: false,
  parentPin: '0000',
  ownedItems: [...DEFAULT_OWNED_ITEMS],
  equipped: {
    theme: 'theme-lofi',
    lights: 'lights-fairy',
    desk: 'desk-starter',
    pet: 'pet-none',
    avatar_hair: 'hair-bob',
    avatar_outfit: 'outfit-hoodie',
  },
  levelProgress: {},
  questDate: todayISO(),
  dailyQuests: createDailyQuests(),
};

export interface RoundResultPayload {
  levelId: string;
  score: number;
  maxCombo: number;
  correct: number;
  total: number;
  coinsEarned: number;
  gemsEarned: number;
  secondsPlayed: number;
}

export type GameAction =
  | { type: 'COMPLETE_ROUND'; payload: RoundResultPayload }
  | { type: 'BUY_ITEM'; item: ShopItem }
  | { type: 'EQUIP_ITEM'; category: ShopCategory; itemId: string }
  | { type: 'CLAIM_QUEST'; questId: string }
  | { type: 'SET_GRADE'; gradeId: string }
  | { type: 'TOGGLE_MUTE' }
  | { type: 'SET_PLAYER_NAME'; name: string }
  | { type: 'SET_PARENT_PIN'; pin: string }
  | { type: 'RESET_PROGRESS' };

function computeStars(correct: number, total: number): number {
  if (total === 0) return 0;
  const acc = correct / total;
  if (correct >= 12 && acc >= 0.85) return 3;
  if (correct >= 7 && acc >= 0.7) return 2;
  if (correct >= 3) return 1;
  return 0;
}

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'COMPLETE_ROUND': {
      const { levelId, score, maxCombo, correct, total, coinsEarned, gemsEarned, secondsPlayed } = action.payload;
      const today = todayISO();

      // Daily streak calculation
      let streakDays = state.streakDays;
      if (state.lastPlayedDate && state.lastPlayedDate !== today) {
        const prev = new Date(state.lastPlayedDate);
        const curr = new Date(today);
        const diffDays = Math.round((curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24));
        streakDays = diffDays === 1 ? state.streakDays + 1 : 1;
      }

      const prevProg = state.levelProgress[levelId] ?? {
        bestScore: 0,
        bestCombo: 0,
        stars: 0,
        roundsPlayed: 0,
        correctCount: 0,
        totalCount: 0,
      };

      const earnedStars = computeStars(correct, total);
      const updatedLevel: LevelProgress = {
        bestScore: Math.max(prevProg.bestScore, score),
        bestCombo: Math.max(prevProg.bestCombo, maxCombo),
        stars: Math.max(prevProg.stars, earnedStars),
        roundsPlayed: prevProg.roundsPlayed + 1,
        correctCount: prevProg.correctCount + correct,
        totalCount: prevProg.totalCount + total,
      };

      const baseQuests = state.questDate === today ? state.dailyQuests : createDailyQuests();
      const updatedQuests = baseQuests.map((q) => {
        if (q.type === 'rounds') {
          return { ...q, progress: Math.min(q.target, q.progress + 1) };
        }
        if (q.type === 'combo') {
          return { ...q, progress: Math.min(q.target, Math.max(q.progress, maxCombo)) };
        }
        return { ...q, progress: Math.min(q.target, q.progress + correct) };
      });

      return {
        ...state,
        coins: state.coins + coinsEarned,
        gems: state.gems + gemsEarned,
        xp: state.xp + score,
        streakDays,
        lastPlayedDate: today,
        totalSecondsPlayed: state.totalSecondsPlayed + secondsPlayed,
        levelProgress: {
          ...state.levelProgress,
          [levelId]: updatedLevel,
        },
        questDate: today,
        dailyQuests: updatedQuests,
      };
    }

    case 'BUY_ITEM': {
      const { item } = action;
      if (state.ownedItems.includes(item.id)) return state;
      const gemCost = item.priceGems ?? 0;
      if (state.coins < item.priceCoins || state.gems < gemCost) return state;

      return {
        ...state,
        coins: state.coins - item.priceCoins,
        gems: state.gems - gemCost,
        ownedItems: [...state.ownedItems, item.id],
        equipped: {
          ...state.equipped,
          [item.category]: item.id,
        },
      };
    }

    case 'EQUIP_ITEM': {
      if (!state.ownedItems.includes(action.itemId)) return state;
      return {
        ...state,
        equipped: {
          ...state.equipped,
          [action.category]: action.itemId,
        },
      };
    }

    case 'CLAIM_QUEST': {
      const quest = state.dailyQuests.find((q) => q.id === action.questId);
      if (!quest || quest.claimed || quest.progress < quest.target) return state;
      return {
        ...state,
        gems: state.gems + quest.rewardGems,
        dailyQuests: state.dailyQuests.map((q) =>
          q.id === action.questId ? { ...q, claimed: true } : q,
        ),
      };
    }

    case 'SET_GRADE':
      return { ...state, activeGradeId: action.gradeId };

    case 'TOGGLE_MUTE':
      return { ...state, muted: !state.muted };

    case 'SET_PLAYER_NAME':
      return { ...state, playerName: action.name.trim() || 'Star' };

    case 'SET_PARENT_PIN':
      return { ...state, parentPin: action.pin };

    case 'RESET_PROGRESS':
      return { ...INITIAL_STATE, questDate: todayISO(), dailyQuests: createDailyQuests() };

    default:
      return state;
  }
}

function loadState(): GameState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw) as Partial<GameState>;
    const today = todayISO();
    const isSameDay = parsed.questDate === today;

    return {
      ...INITIAL_STATE,
      ...parsed,
      equipped: { ...INITIAL_STATE.equipped, ...(parsed.equipped ?? {}) },
      ownedItems: Array.from(new Set([...DEFAULT_OWNED_ITEMS, ...(parsed.ownedItems ?? [])])),
      questDate: today,
      dailyQuests: isSameDay && parsed.dailyQuests ? parsed.dailyQuests : createDailyQuests(),
    };
  } catch {
    return INITIAL_STATE;
  }
}

interface GameContextValue {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
  getEquippedItem: (cat: ShopCategory) => ShopItem;
}

const GameContext = createContext<GameContextValue | null>(null);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(gameReducer, undefined, loadState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const getEquippedItem = (cat: ShopCategory): ShopItem => {
    const id = state.equipped[cat];
    return SHOP_ITEMS.find((i) => i.id === id) ?? SHOP_ITEMS.find((i) => i.category === cat)!;
  };

  return (
    <GameContext.Provider value={{ state, dispatch, getEquippedItem }}>
      {children}
    </GameContext.Provider>
  );
};

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
}
