import { Difficulty, MathQuestion } from '../types';
import { buildUniqueOptions, formatSignedTerm, nextQuestionId, pickOne, randInt, randNonZero } from './helpers';

export function generateSlopeTwoPoints(difficulty: Difficulty): MathQuestion {
  const m = randNonZero(difficulty === 1 ? 1 : -5, 6);
  const x1 = randInt(-3, 4);
  const dx = randInt(1, 4);
  const x2 = x1 + dx;
  const y1 = randInt(-6, 6);
  const y2 = y1 + m * dx;

  const distractors = [
    String(-m),
    String(m + 1),
    String(m - 1),
    `${dx}/${m * dx}`,
  ];

  return {
    id: nextQuestionId('slope-points'),
    topicId: 'slope-points',
    prompt: 'Find the slope (m) between these two points:',
    expression: `(${x1}, ${y1}) and (${x2}, ${y2})`,
    options: buildUniqueOptions(String(m), distractors, m),
    correctAnswer: String(m),
    hint: 'Use rise over run: (y₂ − y₁) ÷ (x₂ − x₁).',
    explanation: `(${y2} − ${y1}) ÷ (${x2} − ${x1}) = ${y2 - y1} ÷ ${dx} = ${m}.`,
    difficulty,
    diagram: { type: 'slope-grid', x1, y1, x2, y2 },
    supportsNumericInput: true,
  };
}

export function generateSlopeIntercept(difficulty: Difficulty): MathQuestion {
  const m = randNonZero(-6, 6);
  const b = randNonZero(-10, 10);
  const askSlope = Math.random() > 0.45;
  const eq = `y = ${formatSignedTerm(m, 'x')} ${b > 0 ? `+ ${b}` : `- ${Math.abs(b)}`}`;

  if (askSlope) {
    return {
      id: nextQuestionId('slope-intercept'),
      topicId: 'slope-intercept',
      prompt: 'What is the slope of the line?',
      expression: eq,
      options: buildUniqueOptions(String(m), [String(b), String(-m), String(m + 1)], m),
      correctAnswer: String(m),
      hint: 'In y = mx + b, m is the number multiplying x.',
      explanation: `In ${eq}, the coefficient of x is ${m}, so slope m = ${m}.`,
      difficulty,
      supportsNumericInput: true,
    };
  }

  return {
    id: nextQuestionId('slope-intercept'),
    topicId: 'slope-intercept',
    prompt: 'What is the y-intercept (b) of the line?',
    expression: eq,
    options: buildUniqueOptions(String(b), [String(m), String(-b), String(b + 2)], b),
    correctAnswer: String(b),
    hint: 'In y = mx + b, b is the constant term (when x = 0).',
    explanation: `When x = 0, y = ${b}, so the y-intercept is ${b}.`,
    difficulty,
    supportsNumericInput: true,
  };
}

export function generateEvalFunction(difficulty: Difficulty): MathQuestion {
  const m = randNonZero(-5, 6);
  const b = randNonZero(-8, 8);
  const x = randInt(difficulty === 1 ? 1 : -4, 6);
  const y = m * x + b;

  const fnExpr = `f(x) = ${formatSignedTerm(m, 'x')} ${b > 0 ? `+ ${b}` : `- ${Math.abs(b)}`}`;

  return {
    id: nextQuestionId('eval-fn'),
    topicId: 'eval-fn',
    prompt: `Find f(${x}) for:`,
    expression: fnExpr,
    options: buildUniqueOptions(String(y), [String(y + m), String(y - b), String(-y)], y),
    correctAnswer: String(y),
    hint: `Replace x with ${x} and calculate ${m}(${x}) ${b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`}.`,
    explanation: `f(${x}) = ${m}(${x}) ${b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`} = ${m * x} ${b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`} = ${y}.`,
    difficulty,
    supportsNumericInput: true,
  };
}

export function generateProportional(difficulty: Difficulty): MathQuestion {
  const k = randInt(2, difficulty === 1 ? 6 : 12);
  const x1 = randInt(2, 5);
  const x2 = randInt(6, 10);
  const y1 = k * x1;
  const y2 = k * x2;

  const useTable = pickOne([true, false]);
  const prompt = useTable
    ? `y is proportional to x. If y = ${y1} when x = ${x1}, find y when x = ${x2}.`
    : `A playlist downloads ${y1} songs in ${x1} minutes at a constant rate. How many songs in ${x2} minutes?`;

  return {
    id: nextQuestionId('proportional'),
    topicId: 'proportional',
    prompt,
    expression: `(${x1}, ${y1}) → (${x2}, ?)`,
    options: buildUniqueOptions(String(y2), [String(y1 + (x2 - x1)), String(k), String(y2 + k)], y2),
    correctAnswer: String(y2),
    hint: `First find the unit rate k = ${y1} ÷ ${x1}, then multiply by ${x2}.`,
    explanation: `Unit rate k = ${y1} ÷ ${x1} = ${k}. Then ${k} × ${x2} = ${y2}.`,
    difficulty,
    supportsNumericInput: true,
  };
}
