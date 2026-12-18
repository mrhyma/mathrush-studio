import React from 'react';
import { Delete } from 'lucide-react';

interface ProNumpadProps {
  value: string;
  onChange: (next: string) => void;
  onSubmit: () => void;
  disabled?: boolean;
}

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '-', '0', '.'];

export const ProNumpad: React.FC<ProNumpadProps> = ({ value, onChange, onSubmit, disabled }) => {
  const handleKey = (k: string) => {
    if (disabled) return;
    if (k === '-') {
      onChange(value.startsWith('-') ? value.slice(1) : `-${value}`);
      return;
    }
    if (k === '.' && value.includes('.')) return;
    if (value.length >= 8) return;
    onChange(value + k);
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between rounded-2xl border border-cyan-400/40 bg-black/40 px-4 py-3">
        <span className="text-xs font-bold uppercase tracking-wider text-cyan-300">Answer</span>
        <span className="font-math text-2xl font-bold text-white min-h-[2rem]">
          {value || <span className="text-slate-600">?</span>}
        </span>
        <button
          type="button"
          disabled={disabled || !value}
          onClick={() => onChange(value.slice(0, -1))}
          aria-label="Backspace"
          className="rounded-xl bg-white/10 p-2 text-slate-200 hover:bg-white/20 disabled:opacity-40"
        >
          <Delete className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="grid grid-cols-3 gap-1.5">
        {KEYS.map((k) => (
          <button
            key={k}
            type="button"
            disabled={disabled}
            onClick={() => handleKey(k)}
            className="font-math rounded-xl border border-white/10 bg-white/[0.07] py-2.5 text-base font-bold text-white transition hover:bg-white/15 active:scale-95"
          >
            {k}
          </button>
        ))}
      </div>

      <button
        type="button"
        disabled={disabled || !value || value === '-'}
        onClick={onSubmit}
        className="w-full rounded-2xl bg-gradient-to-r from-cyan-400 to-fuchsia-500 py-3.5 text-sm font-black text-slate-950 shadow-lg transition hover:brightness-110 active:scale-[0.98] disabled:opacity-40"
      >
        Submit (+50% Pro Bonus)
      </button>
    </div>
  );
};
