export function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function randNonZero(min: number, max: number): number {
  let val = 0;
  while (val === 0) {
    val = randInt(min, max);
  }
  return val;
}

export function pickOne<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

export function shuffle<T>(items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

let qCounter = 0;
export function nextQuestionId(topicId: string): string {
  qCounter += 1;
  return `${topicId}-${Date.now()}-${qCounter}`;
}

/**
 * Ensures 4 unique string options containing `correct`.
 * Uses candidate distractors first, then generates nearby numeric fallbacks if needed.
 */
export function buildUniqueOptions(
  correct: string,
  candidates: string[],
  numericFallback?: number,
): string[] {
  const set = new Set<string>([correct]);
  for (const c of candidates) {
    if (c && c !== correct) {
      set.add(c);
    }
    if (set.size === 4) break;
  }

  let offset = 1;
  while (set.size < 4) {
    if (numericFallback !== undefined && Number.isFinite(numericFallback)) {
      const plus = String(numericFallback + offset);
      const minus = String(numericFallback - offset);
      if (!set.has(plus)) set.add(plus);
      if (set.size < 4 && !set.has(minus)) set.add(minus);
    } else {
      const fallback = `${correct} (${offset})`;
      if (!set.has(fallback)) set.add(fallback);
    }
    offset += 1;
  }

  return shuffle(Array.from(set).slice(0, 4));
}

export function formatSignedTerm(coeff: number, variable = ''): string {
  if (coeff === 0) return '0';
  if (!variable) return String(coeff);
  if (coeff === 1) return variable;
  if (coeff === -1) return `-${variable}`;
  return `${coeff}${variable}`;
}
