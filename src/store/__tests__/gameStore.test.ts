import { describe, expect, it } from 'vitest';
import { SHOP_ITEMS } from '../../data/shopItems';
import { gameReducer, INITIAL_STATE } from '../gameStore';

describe('Game Store Reducer', () => {
  it('awards coins, gems, stars, and updates daily quests on round completion', () => {
    const next = gameReducer(INITIAL_STATE, {
      type: 'COMPLETE_ROUND',
      payload: {
        levelId: 'g8-int-ops',
        score: 850,
        maxCombo: 6,
        correct: 13,
        total: 14,
        coinsEarned: 95,
        gemsEarned: 2,
        secondsPlayed: 60,
      },
    });

    expect(next.coins).toBe(INITIAL_STATE.coins + 95);
    expect(next.gems).toBe(INITIAL_STATE.gems + 2);
    expect(next.levelProgress['g8-int-ops'].stars).toBe(3);
    expect(next.dailyQuests.find((q) => q.id === 'q-combo')?.progress).toBe(5);
    expect(next.dailyQuests.find((q) => q.id === 'q-rounds')?.progress).toBe(1);
  });

  it('allows buying and equipping a room item when affordable', () => {
    const pet = SHOP_ITEMS.find((i) => i.id === 'pet-cat')!;
    const richState = { ...INITIAL_STATE, coins: 500 };
    const afterBuy = gameReducer(richState, { type: 'BUY_ITEM', item: pet });

    expect(afterBuy.coins).toBe(500 - pet.priceCoins);
    expect(afterBuy.ownedItems).toContain('pet-cat');
    expect(afterBuy.equipped.pet).toBe('pet-cat');
  });

  it('prevents buying an item when coins are insufficient', () => {
    const pet = SHOP_ITEMS.find((i) => i.id === 'pet-cat')!;
    const poorState = { ...INITIAL_STATE, coins: 10 };
    const afterBuy = gameReducer(poorState, { type: 'BUY_ITEM', item: pet });

    expect(afterBuy.ownedItems).not.toContain('pet-cat');
    expect(afterBuy.coins).toBe(10);
  });
});
