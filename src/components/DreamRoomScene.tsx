import React from 'react';

interface DreamRoomSceneProps {
  playerName: string;
  themeId: string;
  lightsId: string;
  deskId: string;
  petId: string;
  hairId: string;
  outfitId: string;
}

const THEME_PALETTES: Record<string, { wall: string; floor: string; sky1: string; sky2: string; accent: string }> = {
  'theme-lofi': { wall: '#2e1065', floor: '#1e1b4b', sky1: '#f43f5e', sky2: '#6d28d9', accent: '#f472b6' },
  'theme-cyber': { wall: '#083344', floor: '#0f172a', sky1: '#06b6d4', sky2: '#7e22ce', accent: '#22d3ee' },
  'theme-matcha': { wall: '#064e3b', floor: '#1c2b24', sky1: '#6ee7b7', sky2: '#047857', accent: '#a7f3d0' },
  'theme-starry': { wall: '#0b102b', floor: '#111638', sky1: '#1e1b4b', sky2: '#020617', accent: '#fde047' },
};

export const DreamRoomScene: React.FC<DreamRoomSceneProps> = ({
  playerName,
  themeId,
  lightsId,
  deskId,
  petId,
  hairId,
  outfitId,
}) => {
  const p = THEME_PALETTES[themeId] ?? THEME_PALETTES['theme-lofi'];

  return (
    <svg
      viewBox="0 0 400 230"
      className="w-full h-auto rounded-2xl border border-white/15 shadow-2xl"
      role="img"
      aria-label={`${playerName}'s Dream Room`}
    >
      <defs>
        <linearGradient id="windowSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.sky1} />
          <stop offset="100%" stopColor={p.sky2} />
        </linearGradient>
      </defs>

      {/* Wall & Floor */}
      <rect width="400" height="170" fill={p.wall} />
      <rect y="170" width="400" height="60" fill={p.floor} />
      <line x1="0" y1="170" x2="400" y2="170" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />

      {/* Rug */}
      <ellipse cx="205" cy="202" rx="125" ry="18" fill="rgba(255,255,255,0.08)" stroke={p.accent} strokeOpacity="0.35" strokeWidth="1.5" />

      {/* Window */}
      <g transform="translate(36, 36)">
        <rect width="92" height="82" rx="10" fill="url(#windowSky)" stroke="rgba(255,255,255,0.28)" strokeWidth="3" />
        {/* Stars / City */}
        <circle cx="22" cy="22" r="2" fill="#fff" opacity="0.85" />
        <circle cx="68" cy="18" r="1.5" fill="#fff" opacity="0.7" />
        <circle cx="52" cy="34" r="1.5" fill="#fde047" opacity="0.9" />
        <rect x="8" y="56" width="16" height="24" fill="rgba(15,23,42,0.55)" />
        <rect x="28" y="48" width="20" height="32" fill="rgba(15,23,42,0.65)" />
        <rect x="54" y="58" width="18" height="22" fill="rgba(15,23,42,0.55)" />
        <line x1="46" y1="0" x2="46" y2="82" stroke="rgba(255,255,255,0.22)" strokeWidth="2" />
        <line x1="0" y1="41" x2="92" y2="41" stroke="rgba(255,255,255,0.22)" strokeWidth="2" />
      </g>

      {/* Wall Lights */}
      {lightsId === 'lights-fairy' && (
        <g>
          <path d="M 10 14 Q 100 32 200 16 T 390 18" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
          {[35, 85, 140, 195, 250, 305, 360].map((cx, i) => (
            <circle key={cx} cx={cx} cy={i % 2 === 0 ? 22 : 18} r="4" fill="#fde047" opacity="0.9" />
          ))}
        </g>
      )}
      {lightsId === 'lights-neon-heart' && (
        <g transform="translate(260, 42)">
          <rect width="58" height="48" rx="10" fill="rgba(236,72,153,0.12)" stroke="rgba(244,114,182,0.4)" />
          <path
            d="M29 38 C29 38 12 27 12 17 C12 11 17 8 22 8 C25.5 8 28 10 29 13 C30 10 32.5 8 36 8 C41 8 46 11 46 17 C46 27 29 38 29 38 Z"
            fill="none"
            stroke="#f472b6"
            strokeWidth="3"
          />
        </g>
      )}
      {lightsId === 'lights-led-strip' && (
        <g>
          <rect x="20" y="10" width="360" height="6" rx="3" fill={p.accent} opacity="0.85" />
          <rect x="20" y="16" width="360" height="12" fill={p.accent} opacity="0.12" />
        </g>
      )}
      {lightsId === 'lights-moon' && (
        <g transform="translate(278, 36)">
          <circle cx="24" cy="24" r="22" fill="rgba(251,191,36,0.15)" />
          <path d="M30 10 A14 14 0 1 0 36 34 A11 11 0 1 1 30 10 Z" fill="#fde047" />
        </g>
      )}

      {/* Desk Setup */}
      <g transform="translate(155, 118)">
        {/* Desk table */}
        <rect x="0" y="34" width="110" height="10" rx="3" fill="#475569" />
        <rect x="10" y="44" width="8" height="30" fill="#334155" />
        <rect x="92" y="44" width="8" height="30" fill="#334155" />

        {deskId === 'desk-starter' && (
          <g>
            <rect x="34" y="10" width="42" height="24" rx="3" fill="#1e293b" stroke="#94a3b8" strokeWidth="2" />
            <rect x="38" y="14" width="34" height="16" fill="#38bdf8" opacity="0.35" />
          </g>
        )}
        {deskId === 'desk-boba' && (
          <g>
            <rect x="24" y="14" width="38" height="20" rx="3" fill="#1e293b" stroke="#f472b6" strokeWidth="2" />
            {/* Boba cup */}
            <rect x="74" y="14" width="14" height="20" rx="3" fill="#fde68a" />
            <rect x="74" y="25" width="14" height="9" rx="2" fill="#92400e" />
            <line x1="81" y1="6" x2="81" y2="20" stroke="#f43f5e" strokeWidth="2.5" />
          </g>
        )}
        {deskId === 'desk-streamer' && (
          <g>
            <rect x="12" y="6" width="40" height="26" rx="3" fill="#0f172a" stroke="#22d3ee" strokeWidth="2" />
            <rect x="56" y="6" width="40" height="26" rx="3" fill="#0f172a" stroke="#e879f9" strokeWidth="2" />
            <rect x="28" y="31" width="52" height="3" rx="1.5" fill="#ec4899" />
          </g>
        )}
        {deskId === 'desk-vinyl' && (
          <g>
            <rect x="22" y="16" width="42" height="18" rx="3" fill="#78350f" />
            <circle cx="40" cy="25" r="7" fill="#0f172a" />
            <circle cx="40" cy="25" r="2" fill="#f59e0b" />
            {/* Plant */}
            <rect x="76" y="20" width="14" height="14" rx="2" fill="#e2e8f0" />
            <ellipse cx="78" cy="14" rx="6" ry="9" fill="#10b981" />
            <ellipse cx="88" cy="14" rx="6" ry="9" fill="#34d399" />
          </g>
        )}
      </g>

      {/* Avatar */}
      <g transform="translate(82, 108)">
        {/* Hair back */}
        {hairId === 'hair-waves' && (
          <path d="M8 24 Q4 52 10 68 L42 68 Q48 52 44 24 Z" fill="#06b6d4" opacity="0.85" />
        )}
        {hairId === 'hair-buns' && (
          <g>
            <circle cx="11" cy="12" r="8" fill="#c084fc" />
            <circle cx="41" cy="12" r="8" fill="#c084fc" />
          </g>
        )}
        {/* Body / Outfit */}
        <path
          d="M10 46 Q26 38 42 46 L46 80 L6 80 Z"
          fill={outfitId === 'outfit-varsity' ? '#ec4899' : outfitId === 'outfit-headphones' ? '#0891b2' : '#8b5cf6'}
        />
        {/* Head */}
        <circle cx="26" cy="26" r="15" fill="#fde68a" />
        {/* Eyes */}
        <circle cx="21" cy="26" r="2" fill="#1e1b4b" />
        <circle cx="31" cy="26" r="2" fill="#1e1b4b" />
        <path d="M22 32 Q26 35 30 32" fill="none" stroke="#1e1b4b" strokeWidth="1.8" strokeLinecap="round" />
        {/* Hair front */}
        <path
          d="M11 24 Q14 8 26 9 Q38 8 41 24 Q33 16 26 18 Q18 16 11 24 Z"
          fill={hairId === 'hair-waves' ? '#22d3ee' : hairId === 'hair-buns' ? '#a855f7' : '#312e81'}
        />
        {/* Cat-ear headphones */}
        {outfitId === 'outfit-headphones' && (
          <g>
            <path d="M10 24 Q26 2 42 24" fill="none" stroke="#22d3ee" strokeWidth="3" />
            <polygon points="10,16 15,6 20,14" fill="#ec4899" />
            <polygon points="42,16 37,6 32,14" fill="#ec4899" />
          </g>
        )}
      </g>

      {/* Pet */}
      {petId === 'pet-cat' && (
        <g transform="translate(298, 160)">
          <ellipse cx="20" cy="24" rx="14" ry="11" fill="#fb923c" />
          <circle cx="20" cy="12" r="10" fill="#fed7aa" />
          <polygon points="11,8 14,0 18,6" fill="#fb923c" />
          <polygon points="29,8 26,0 22,6" fill="#fb923c" />
          <circle cx="17" cy="12" r="1.5" fill="#1e1b4b" />
          <circle cx="23" cy="12" r="1.5" fill="#1e1b4b" />
        </g>
      )}
      {petId === 'pet-shiba' && (
        <g transform="translate(298, 158)">
          <ellipse cx="20" cy="26" rx="15" ry="11" fill="#facc15" />
          <circle cx="20" cy="13" r="11" fill="#fde047" />
          <polygon points="10,7 13,-1 18,5" fill="#eab308" />
          <polygon points="30,7 27,-1 22,5" fill="#eab308" />
          <rect x="13" y="21" width="14" height="4" rx="2" fill="#ef4444" />
          <circle cx="16" cy="12" r="1.6" fill="#1e1b4b" />
          <circle cx="24" cy="12" r="1.6" fill="#1e1b4b" />
        </g>
      )}
      {petId === 'pet-axolotl' && (
        <g transform="translate(296, 162)">
          <ellipse cx="22" cy="22" rx="16" ry="10" fill="#f9a8d4" />
          <circle cx="22" cy="14" r="10" fill="#fbcfe8" />
          <line x1="8" y1="12" x2="13" y2="14" stroke="#ec4899" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="36" y1="12" x2="31" y2="14" stroke="#ec4899" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="18" cy="14" r="1.6" fill="#1e1b4b" />
          <circle cx="26" cy="14" r="1.6" fill="#1e1b4b" />
        </g>
      )}
    </svg>
  );
};
