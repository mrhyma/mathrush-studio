import { Difficulty, MathQuestion } from '../types';
import { buildUniqueOptions, nextQuestionId, pickOne, randInt, randNonZero } from './helpers';

export function generateIntegerOps(difficulty: Difficulty): MathQuestion {
  const max = difficulty === 1 ? 12 : difficulty === 2 ? 25 : 40;
  const a = randNonZero(-max, max);
  const b = randNonZero(-max, max);
  const op = difficulty === 1 ? pickOne(['+', '-'] as const) : pickOne(['+', '-', '×'] as const);

  let ans: number;
  let expr: string;
  let hint: string;
  let explanation: string;

  if (op === '+') {
    ans = a + b;
    const bStr = b < 0 ? `(${b})` : `${b}`;
    expr = `${a} + ${bStr}`;
    hint = b < 0 ? 'Adding a negative is the same as subtracting.' : 'Move right on the number line.';
    explanation = `${a} + ${bStr} = ${ans}.`;
  } else if (op === '-') {
    ans = a - b;
    const bStr = b < 0 ? `(${b})` : `${b}`;
    expr = `${a} - ${bStr}`;
    hint = b < 0 ? 'Subtracting a negative turns into adding a positive!' : 'Move left on the number line.';
    explanation = b < 0 ? `${a} - (${b}) = ${a} + ${Math.abs(b)} = ${ans}.` : `${a} - ${b} = ${ans}.`;
  } else {
    const smA = randNonZero(-12, 12);
    const smB = randNonZero(-12, 12);
    ans = smA * smB;
    const bStr = smB < 0 ? `(${smB})` : `${smB}`;
    expr = `${smA} × ${bStr}`;
    hint = 'Same signs give +, different signs give −.';
    explanation = `${smA} × ${bStr} = ${ans}.`;
  }

  const distractors = [
    String(-ans),
    String(ans + 2),
    String(ans - 2),
    String(op === '-' ? a + b : a - b),
  ];

  return {
    id: nextQuestionId('int-ops'),
    topicId: 'int-ops',
    prompt: 'Evaluate:',
    expression: expr,
    options: buildUniqueOptions(String(ans), distractors, ans),
    correctAnswer: String(ans),
    hint,
    explanation,
    difficulty,
    supportsNumericInput: true,
  };
}

export function generateOrderOfOps(difficulty: Difficulty): MathQuestion {
  const a = randInt(2, difficulty === 1 ? 6 : 10);
  const b = randInt(2, difficulty === 1 ? 5 : 8);
  const c = randInt(1, 9);

  let expr: string;
  let ans: number;
  let hint: string;
  let explanation: string;

  if (difficulty === 1) {
    ans = c + a * b;
    expr = `${c} + ${a} × ${b}`;
    hint = 'PEMDAS: Multiply before you add!';
    explanation = `First ${a} × ${b} = ${a * b}, then ${c} + ${a * b} = ${ans}.`;
  } else if (difficulty === 2) {
    const d = randInt(2, 5);
    ans = a * (b + c) - d;
    expr = `${a}(${b} + ${c}) - ${d}`;
    hint = 'Parentheses first, then multiply, then subtract.';
    explanation = `${b} + ${c} = ${b + c}, then ${a} × ${b + c} = ${a * (b + c)}, minus ${d} = ${ans}.`;
  } else {
    const base = randInt(2, 5);
    ans = base * base + a * b - c;
    expr = `${base}² + ${a} × ${b} - ${c}`;
    hint = 'Exponents first, then multiplication, then left-to-right add/subtract.';
    explanation = `${base}² = ${base * base}, ${a} × ${b} = ${a * b}, so ${base * base} + ${a * b} - ${c} = ${ans}.`;
  }

  const distractors = [
    String((c + a) * b),
    String(ans + a),
    String(ans - c),
    String(ans + 4),
  ];

  return {
    id: nextQuestionId('order-ops'),
    topicId: 'order-ops',
    prompt: 'Simplify using order of operations:',
    expression: expr,
    options: buildUniqueOptions(String(ans), distractors, ans),
    correctAnswer: String(ans),
    hint,
    explanation,
    difficulty,
    supportsNumericInput: true,
  };
}

export function generatePercentChange(difficulty: Difficulty): MathQuestion {
  const base = pickOne(difficulty === 1 ? [20, 40, 50, 80, 100] : [25, 40, 60, 80, 120, 200]);
  const pct = pickOne(difficulty === 1 ? [10, 20, 25, 50] : [15, 20, 25, 30, 40, 75]);
  const isIncrease = difficulty > 1 && Math.random() > 0.5;
  const delta = (base * pct) / 100;
  const ans = isIncrease ? base + delta : base - delta;

  const prompt = isIncrease
    ? `A \$${base} hoodie goes up in price by ${pct}%. What is the new price?`
    : `A \$${base} item is ${pct}% off! What is the sale price?`;

  const distractors = [
    String(delta),
    String(isIncrease ? base - delta : base + delta),
    String(ans + 5),
    String(base - pct),
  ];

  return {
    id: nextQuestionId('percent-change'),
    topicId: 'percent-change',
    prompt,
    expression: `${pct}% of ${base} = ${delta}`,
    options: buildUniqueOptions(String(ans), distractors, ans).map((v) => `$${v}`),
    correctAnswer: `$${ans}`,
    hint: `Find ${pct}% of ${base} first, then ${isIncrease ? 'add it to' : 'subtract it from'} ${base}.`,
    explanation: `${pct}% of ${base} is ${delta}. ${base} ${isIncrease ? '+' : '-'} ${delta} = $${ans}.`,
    difficulty,
  };
}

export function generateRationalCompare(difficulty: Difficulty): MathQuestion {
  const pairs: Array<{ expr: string; ans: number; hint: string; exp: string }> = [
    { expr: '3/4 + 1/2', ans: 1.25, hint: '3/4 = 0.75 and 1/2 = 0.50.', exp: '0.75 + 0.50 = 1.25' },
    { expr: '1.5 - 3/4', ans: 0.75, hint: 'Convert 3/4 to 0.75.', exp: '1.5 - 0.75 = 0.75' },
    { expr: '2/5 + 0.6', ans: 1, hint: '2/5 = 0.4.', exp: '0.4 + 0.6 = 1' },
    { expr: '0.25 × 8', ans: 2, hint: '0.25 is the same as 1/4.', exp: '1/4 of 8 = 2' },
    { expr: '-1.5 + 2.25', ans: 0.75, hint: 'Find the difference between 2.25 and 1.5.', exp: '2.25 - 1.5 = 0.75' },
    { expr: '3/5 - 0.8', ans: -0.2, hint: '3/5 = 0.6.', exp: '0.6 - 0.8 = -0.2' },
    { expr: '-0.5 × (-6)', ans: 3, hint: 'Negative times negative is positive; half of 6 is 3.', exp: '-0.5 × -6 = 3' },
    { expr: '7/4 - 0.75', ans: 1, hint: '7/4 = 1.75.', exp: '1.75 - 0.75 = 1' },
  ];

  const chosen = pickOne(pairs);
  const ansStr = String(chosen.ans);
  const distractors = [
    String(Number((chosen.ans + 0.5).toFixed(2))),
    String(Number((chosen.ans - 0.5).toFixed(2))),
    String(Number((-chosen.ans).toFixed(2))),
    String(Number((chosen.ans + 0.25).toFixed(2))),
  ];

  return {
    id: nextQuestionId('rational-ops'),
    topicId: 'rational-ops',
    prompt: 'Calculate as a decimal or whole number:',
    expression: chosen.expr,
    options: buildUniqueOptions(ansStr, distractors),
    correctAnswer: ansStr,
    hint: chosen.hint,
    explanation: chosen.exp,
    difficulty,
    supportsNumericInput: true,
  };
}
