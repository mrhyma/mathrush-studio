import React, { useState } from 'react';
import { Check, Coins, Gem, Sparkles } from 'lucide-react';
import { SHOP_ITEMS, ShopCategory, ShopItem } from '../data/shopItems';
import { useGame } from '../store/gameStore';
import { soundFX } from '../utils/sound';
import { DreamRoomScene } from './DreamRoomScene';

const CATEGORIES: Array<{ id: ShopCategory; label: string }> = [
  { id: 'theme', label: 'Vibe' },
  { id: 'lights', label: 'Lights' },
  { id: 'desk', label: 'Desk' },
  { id: 'pet', label: 'Pets' },
  { id: 'avatar_hair', label: 'Hair' },
  { id: 'avatar_outfit', label: 'Outfit' },
];

export const DreamRoom: React.FC = () => {
  const { state, dispatch, getEquippedItem } = useGame();
  const [activeCat, setActiveCat] = useState<ShopCategory>('theme');

  const theme = getEquippedItem('theme');
  const lights = getEquippedItem('lights');
  const desk = getEquippedItem('desk');
  const pet = getEquippedItem('pet');
  const hair = getEquippedItem('avatar_hair');
  const outfit = getEquippedItem('avatar_outfit');

  const itemsInCat = SHOP_ITEMS.filter((i) => i.category === activeCat);

  const handleAction = (item: ShopItem) => {
    const isOwned = state.ownedItems.includes(item.id);
    if (isOwned) {
      dispatch({ type: 'EQUIP_ITEM', category: item.category, itemId: item.id });
      soundFX.playCorrect(2);
      return;
    }
    const canAfford = state.coins >= item.priceCoins && state.gems >= (item.priceGems ?? 0);
    if (!canAfford) {
      soundFX.playWrong();
      return;
    }
    soundFX.muted = state.muted;
    soundFX.playPurchase();
    dispatch({ type: 'BUY_ITEM', item });
  };

  return (
    <div className="space-y-4 pb-6">
      {/* Live 2D SVG Dream Room Canvas */}
      <div className="space-y-2">
        <div className="flex items-center justify-between px-1">
          <span className="text-xs font-bold text-white/90">
            {state.playerName}&apos;s Dream Studio
          </span>
          <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-semibold text-fuchsia-200">
            {theme.emoji} {theme.name}
          </span>
        </div>
        <DreamRoomScene
          playerName={state.playerName}
          themeId={theme.id}
          lightsId={lights.id}
          deskId={desk.id}
          petId={pet.id}
          hairId={hair.id}
          outfitId={outfit.id}
        />
      </div>

      {/* Category Filter Pills */}
      <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-6">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setActiveCat(cat.id)}
            className={`rounded-xl px-2.5 py-2 text-xs font-bold transition ${
              activeCat === cat.id
                ? 'bg-fuchsia-500 text-white shadow-md'
                : 'bg-white/5 text-slate-300 hover:bg-white/10'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Shop / Wardrobe Items */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {itemsInCat.map((item) => {
          const isOwned = state.ownedItems.includes(item.id);
          const isEquipped = state.equipped[item.category] === item.id;
          const gemCost = item.priceGems ?? 0;
          const canAfford = state.coins >= item.priceCoins && state.gems >= gemCost;

          return (
            <div
              key={item.id}
              className={`flex items-center justify-between gap-3 rounded-2xl border p-3.5 transition ${
                isEquipped
                  ? 'border-fuchsia-400/60 bg-fuchsia-500/15'
                  : 'border-white/10 bg-white/[0.04]'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-2xl"
                  style={{ backgroundColor: `${item.previewColor}28`, border: `1px solid ${item.previewColor}55` }}
                >
                  {item.emoji}
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-white truncate">{item.name}</h3>
                  <p className="text-xs text-slate-400 line-clamp-1">{item.description}</p>
                </div>
              </div>

              <button
                type="button"
                disabled={isEquipped || (!isOwned && !canAfford)}
                onClick={() => handleAction(item)}
                className={`shrink-0 rounded-xl px-3 py-2 text-xs font-bold transition ${
                  isEquipped
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                    : isOwned
                      ? 'bg-white/10 text-white hover:bg-white/20'
                      : canAfford
                        ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 hover:brightness-110'
                        : 'cursor-not-allowed bg-white/5 text-slate-500'
                }`}
              >
                {isEquipped ? (
                  <span className="inline-flex items-center gap-1">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Equipped
                  </span>
                ) : isOwned ? (
                  'Equip'
                ) : gemCost > 0 ? (
                  <span className="inline-flex items-center gap-1">
                    <Gem className="h-3.5 w-3.5" aria-hidden="true" />
                    {gemCost}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1">
                    <Coins className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.priceCoins}
                  </span>
                )}
              </button>
            </div>
          );
        })}
      </div>

      {/* Quick encouragement footer */}
      <p className="flex items-center justify-center gap-1.5 text-center text-xs text-slate-400">
        <Sparkles className="h-3.5 w-3.5 text-fuchsia-400" aria-hidden="true" />
        Play 60s Rush rounds &amp; finish Daily Quests to unlock rare pets and neon decor!
      </p>
    </div>
  );
};
