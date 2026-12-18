import { Difficulty, MathQuestion } from '../types';
import { buildUniqueOptions, nextQuestionId, pickOne, randInt } from './helpers';

const SUPERSCRIPTS: Record<string, string> = {
  '-': '⁻',
  '0': '⁰',
  '1': '¹',
  '2': '²',
  '3': '³',
  '4': '⁴',
  '5': '⁵',
  '6': '⁶',
  '7': '⁷',
  '8': '⁸',
  '9': '⁹',
};

function toSup(n: number): string {
  return String(n)
    .split('')
    .map((ch) => SUPERSCRIPTS[ch] ?? ch)
    .join('');
}

export function generateExponentLaws(difficulty: Difficulty): MathQuestion {
  const base = pickOne(['x', 'a', '2', '3', '5']);
  const e1 = randInt(2, difficulty === 1 ? 5 : 8);
  const e2 = randInt(2, difficulty === 1 ? 5 : 7);

  const mode = difficulty === 1 ? pickOne(['product', 'quotient'] as const) : pickOne(['product', 'quotient', 'power'] as const);

  let expr: string;
  let ansExp: number;
  let hint: string;
  let explanation: string;

  if (mode === 'product') {
    ansExp = e1 + e2;
    expr = `${base}${toSup(e1)} × ${base}${toSup(e2)}`;
    hint = 'When multiplying with the same base, ADD the exponents.';
    explanation = `${base}${toSup(e1)} × ${base}${toSup(e2)} = ${base}${toSup(e1)}⁺${toSup(e2)} = ${base}${toSup(ansExp)}.`;
  } else if (mode === 'quotient') {
    const top = Math.max(e1, e2) + randInt(1, 3);
    const bot = Math.min(e1, e2);
    ansExp = top - bot;
    expr = `${base}${toSup(top)} ÷ ${base}${toSup(bot)}`;
    hint = 'When dividing with the same base, SUBTRACT the exponents.';
    explanation = `${base}${toSup(top)} ÷ ${base}${toSup(bot)} = ${base}${toSup(top)}⁻${toSup(bot)} = ${base}${toSup(ansExp)}.`;
  } else {
    ansExp = e1 * e2;
    expr = `(${base}${toSup(e1)})${toSup(e2)}`;
    hint = 'Power of a power: MULTIPLY the exponents!';
    explanation = `(${base}${toSup(e1)})${toSup(e2)} = ${base}${toSup(e1 * e2)}.`;
  }

  const correct = ansExp === 1 ? base : `${base}${toSup(ansExp)}`;
  const distractors = [
    `${base}${toSup(e1 * e2)}`,
    `${base}${toSup(e1 + e2)}`,
    `${base}${toSup(Math.abs(e1 - e2) + 1)}`,
    `${base}${toSup(ansExp + 2)}`,
  ];

  return {
    id: nextQuestionId('exp-laws'),
    topicId: 'exp-laws',
    prompt: 'Simplify using exponent laws:',
    expression: expr,
    options: buildUniqueOptions(correct, distractors),
    correctAnswer: correct,
    hint,
    explanation,
    difficulty,
  };
}

export function generateRoots(difficulty: Difficulty): MathQuestion {
  const squares = difficulty === 1 ? [4, 9, 16, 25, 36, 49, 64, 81, 100] : [49, 64, 81, 100, 121, 144, 169, 196, 225];
  const useCube = difficulty === 3 && Math.random() > 0.45;

  if (useCube) {
    const root = pickOne([2, 3, 4, 5]);
    const cube = root ** 3;
    return {
      id: nextQuestionId('roots'),
      topicId: 'roots',
      prompt: 'Find the cube root:',
      expression: `∛${cube}`,
      options: buildUniqueOptions(String(root), [String(root + 1), String(root * 2), String(cube / 3)], root),
      correctAnswer: String(root),
      hint: 'What number multiplied by itself 3 times equals ' + cube + '?',
      explanation: `${root} × ${root} × ${root} = ${cube}, so ∛${cube} = ${root}.`,
      difficulty,
      supportsNumericInput: true,
    };
  }

  const sq = pickOne(squares);
  const root = Math.sqrt(sq);
  const distractors = [String(sq / 2), String(root + 1), String(root - 1), String(root + 2)];

  return {
    id: nextQuestionId('roots'),
    topicId: 'roots',
    prompt: 'Evaluate the square root:',
    expression: `√${sq}`,
    options: buildUniqueOptions(String(root), distractors, root),
    correctAnswer: String(root),
    hint: `What positive number squared equals ${sq}?`,
    explanation: `${root}² = ${sq}, so √${sq} = ${root}.`,
    difficulty,
    supportsNumericInput: true,
  };
}

export function generateScientificNotation(difficulty: Difficulty): MathQuestion {
  const coeff = difficulty === 1 ? randInt(2, 9) : Number((randInt(12, 95) / 10).toFixed(1));
  const power = difficulty === 1 ? randInt(2, 5) : pickOne([-3, -2, 3, 4, 5]);
  const standard = Number((coeff * 10 ** power).toPrecision(6));
  const correct = `${coeff} × 10${toSup(power)}`;

  const distractors = [
    `${coeff} × 10${toSup(power + 1)}`,
    `${coeff} × 10${toSup(power - 1)}`,
    `${coeff} × 10${toSup(-power)}`,
    `${Number((coeff * 10).toFixed(1))} × 10${toSup(power)}`,
  ];

  return {
    id: nextQuestionId('sci-notation'),
    topicId: 'sci-notation',
    prompt: 'Write in scientific notation:',
    expression: String(standard),
    options: buildUniqueOptions(correct, distractors),
    correctAnswer: correct,
    hint: 'Move the decimal until there is 1 non-zero digit in front, and count the jumps.',
    explanation: `${standard} = ${correct}.`,
    difficulty,
  };
}
