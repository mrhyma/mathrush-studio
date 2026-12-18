import { Difficulty, MathQuestion } from '../types';
import { buildUniqueOptions, nextQuestionId, pickOne, randInt } from './helpers';

const PYTHAG_TRIPLES: Array<[number, number, number]> = [
  [3, 4, 5],
  [6, 8, 10],
  [5, 12, 13],
  [8, 15, 17],
  [9, 12, 15],
  [7, 24, 25],
];

export function generatePythagoras(difficulty: Difficulty): MathQuestion {
  const [a, b, c] = pickOne(difficulty === 1 ? PYTHAG_TRIPLES.slice(0, 3) : PYTHAG_TRIPLES);
  const findHypotenuse = difficulty === 1 || Math.random() > 0.45;

  if (findHypotenuse) {
    return {
      id: nextQuestionId('pythagoras'),
      topicId: 'pythagoras',
      prompt: 'Right triangle legs are a and b. Find hypotenuse c:',
      expression: `a = ${a}, b = ${b}, c = ?`,
      options: buildUniqueOptions(String(c), [String(a + b), String(c + 2), String(c - 1)], c),
      correctAnswer: String(c),
      hint: 'Use a² + b² = c², then take the square root.',
      explanation: `${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c}, and √${c * c} = ${c}.`,
      difficulty,
      diagram: { type: 'right-triangle', a: String(a), b: String(b), c: 'c = ?' },
      supportsNumericInput: true,
    };
  }

  return {
    id: nextQuestionId('pythagoras'),
    topicId: 'pythagoras',
    prompt: 'Right triangle has leg a and hypotenuse c. Find leg b:',
    expression: `a = ${a}, c = ${c}, b = ?`,
    options: buildUniqueOptions(String(b), [String(c - a), String(b + 2), String(c + a)], b),
    correctAnswer: String(b),
    hint: 'Rearrange a² + b² = c² to b² = c² − a².',
    explanation: `${c}² − ${a}² = ${c * c} − ${a * a} = ${b * b}, and √${b * b} = ${b}.`,
    difficulty,
    diagram: { type: 'right-triangle', a: String(a), b: 'b = ?', c: String(c) },
    supportsNumericInput: true,
  };
}

export function generateAngles(difficulty: Difficulty): MathQuestion {
  const type = pickOne(difficulty === 1 ? (['supplementary', 'triangle'] as const) : (['supplementary', 'complementary', 'triangle'] as const));

  if (type === 'supplementary') {
    const a = randInt(35, 145);
    const ans = 180 - a;
    return {
      id: nextQuestionId('angles'),
      topicId: 'angles',
      prompt: 'Two angles form a straight line (supplementary). Find x:',
      expression: `${a}° + x° = 180°`,
      options: buildUniqueOptions(String(ans), [String(90 - a > 0 ? 90 - a : ans + 15), String(a), String(ans + 10)], ans).map((v) => `${v}°`),
      correctAnswer: `${ans}°`,
      hint: 'Angles on a straight line add up to 180°.',
      explanation: `180° − ${a}° = ${ans}°.`,
      difficulty,
      diagram: { type: 'angle-line', a: `${a}°`, b: 'x°' },
    };
  }

  if (type === 'complementary') {
    const a = randInt(15, 75);
    const ans = 90 - a;
    return {
      id: nextQuestionId('angles'),
      topicId: 'angles',
      prompt: 'Two angles form a right angle (complementary). Find x:',
      expression: `${a}° + x° = 90°`,
      options: buildUniqueOptions(String(ans), [String(180 - a), String(ans + 10), String(a)], ans).map((v) => `${v}°`),
      correctAnswer: `${ans}°`,
      hint: 'Complementary angles add up to 90°.',
      explanation: `90° − ${a}° = ${ans}°.`,
      difficulty,
      diagram: { type: 'angle-right', a: `${a}°`, b: 'x°' },
    };
  }

  const a = randInt(35, 75);
  const b = randInt(35, 75);
  const ans = 180 - a - b;
  return {
    id: nextQuestionId('angles'),
    topicId: 'angles',
    prompt: 'A triangle has angles of ' + a + '° and ' + b + '°. Find the 3rd angle:',
    expression: `${a}° + ${b}° + x° = 180°`,
    options: buildUniqueOptions(String(ans), [String(a + b), String(ans + 15), String(ans - 10)], ans).map((v) => `${v}°`),
    correctAnswer: `${ans}°`,
    hint: 'All 3 angles inside a triangle add up to 180°.',
    explanation: `180° − (${a}° + ${b}°) = 180° − ${a + b}° = ${ans}°.`,
    difficulty,
    diagram: { type: 'angle-triangle', a: `${a}°`, b: `${b}°`, c: 'x°' },
  };
}

export function generateVolume(difficulty: Difficulty): MathQuestion {
  const r = randInt(2, difficulty === 1 ? 4 : 6);
  const h = randInt(3, 9);
  const isCone = difficulty > 1 && Math.random() > 0.5;

  if (isCone) {
    const adjustedH = h % 3 === 0 ? h : h + (3 - (h % 3));
    const coef = (r * r * adjustedH) / 3;
    const correct = `${coef}π`;
    return {
      id: nextQuestionId('volume'),
      topicId: 'volume',
      prompt: 'Find the exact volume of a CONE (in terms of π):',
      expression: `r = ${r}, h = ${adjustedH}`,
      options: buildUniqueOptions(correct, [`${r * r * adjustedH}π`, `${r * adjustedH}π`, `${coef + r}π`]),
      correctAnswer: correct,
      hint: 'Cone volume is V = (1/3)πr²h.',
      explanation: `V = (1/3) × π × ${r}² × ${adjustedH} = ${coef}π.`,
      difficulty,
      diagram: { type: 'cylinder', r, h: adjustedH, isCone: true },
    };
  }

  const coef = r * r * h;
  const correct = `${coef}π`;
  return {
    id: nextQuestionId('volume'),
    topicId: 'volume',
    prompt: 'Find the exact volume of a CYLINDER (in terms of π):',
    expression: `r = ${r}, h = ${h}`,
    options: buildUniqueOptions(correct, [`${2 * r * h}π`, `${r * h}π`, `${coef + h}π`]),
    correctAnswer: correct,
    hint: 'Cylinder volume is V = πr²h.',
    explanation: `V = π × ${r}² × ${h} = ${r * r} × ${h}π = ${coef}π.`,
    difficulty,
    diagram: { type: 'cylinder', r, h, isCone: false },
  };
}
