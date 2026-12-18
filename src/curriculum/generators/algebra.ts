import { Difficulty, MathQuestion } from '../types';
import { buildUniqueOptions, formatSignedTerm, nextQuestionId, randInt, randNonZero } from './helpers';

export function generateOneStepEq(difficulty: Difficulty): MathQuestion {
  const x = randNonZero(-12, 12);
  const useMult = difficulty > 1 && Math.random() > 0.5;

  if (useMult) {
    const a = randNonZero(2, 8);
    const rhs = a * x;
    return {
      id: nextQuestionId('eq-1step'),
      topicId: 'eq-1step',
      prompt: 'Solve for x:',
      expression: `${a}x = ${rhs}`,
      options: buildUniqueOptions(String(x), [String(-x), String(rhs - a), String(x + 2)], x),
      correctAnswer: String(x),
      hint: `Divide both sides by ${a}.`,
      explanation: `x = ${rhs} ÷ ${a} = ${x}.`,
      difficulty,
      supportsNumericInput: true,
    };
  }

  const b = randNonZero(-15, 15);
  const rhs = x + b;
  const expr = b > 0 ? `x + ${b} = ${rhs}` : `x - ${Math.abs(b)} = ${rhs}`;

  return {
    id: nextQuestionId('eq-1step'),
    topicId: 'eq-1step',
    prompt: 'Solve for x:',
    expression: expr,
    options: buildUniqueOptions(String(x), [String(rhs + b), String(-x), String(x + 1)], x),
    correctAnswer: String(x),
    hint: b > 0 ? `Subtract ${b} from both sides.` : `Add ${Math.abs(b)} to both sides.`,
    explanation: `x = ${rhs} ${b > 0 ? '-' : '+'} ${Math.abs(b)} = ${x}.`,
    difficulty,
    supportsNumericInput: true,
  };
}

export function generateTwoStepEq(difficulty: Difficulty): MathQuestion {
  const a = randInt(2, difficulty === 1 ? 5 : 9);
  const x = randNonZero(difficulty === 1 ? 1 : -9, 10);
  const b = randNonZero(-12, 12);
  const rhs = a * x + b;
  const expr = b > 0 ? `${a}x + ${b} = ${rhs}` : `${a}x - ${Math.abs(b)} = ${rhs}`;

  const distractors = [
    String(-x),
    String(x + 1),
    String(x - 1),
    String(Math.round((rhs + b) / a)),
  ];

  return {
    id: nextQuestionId('eq-2step'),
    topicId: 'eq-2step',
    prompt: 'Solve for x:',
    expression: expr,
    options: buildUniqueOptions(String(x), distractors, x),
    correctAnswer: String(x),
    hint: `${b > 0 ? `Subtract ${b}` : `Add ${Math.abs(b)}`} on both sides first, then divide by ${a}.`,
    explanation: `${a}x = ${rhs - b}, so x = ${rhs - b} ÷ ${a} = ${x}.`,
    difficulty,
    supportsNumericInput: true,
  };
}

export function generateLikeTerms(difficulty: Difficulty): MathQuestion {
  const a = randNonZero(-7, 9);
  const b = randNonZero(-7, 9);
  const c = randNonZero(-9, 9);
  const d = difficulty === 1 ? 0 : randNonZero(-9, 9);

  const coeffSum = a + b;
  const constSum = c + d;

  const partB = b > 0 ? `+ ${formatSignedTerm(b, 'x')}` : `- ${formatSignedTerm(Math.abs(b), 'x')}`;
  const partC = c > 0 ? `+ ${c}` : `- ${Math.abs(c)}`;
  const partD = d === 0 ? '' : d > 0 ? ` + ${d}` : ` - ${Math.abs(d)}`;
  const expr = `${formatSignedTerm(a, 'x')} ${partB} ${partC}${partD}`;

  const xPart = coeffSum === 0 ? '' : formatSignedTerm(coeffSum, 'x');
  let correct: string;
  if (!xPart) {
    correct = String(constSum);
  } else if (constSum === 0) {
    correct = xPart;
  } else {
    correct = constSum > 0 ? `${xPart} + ${constSum}` : `${xPart} - ${Math.abs(constSum)}`;
  }

  const wrong1 = `${formatSignedTerm(a - b || 1, 'x')} ${constSum >= 0 ? `+ ${constSum}` : `- ${Math.abs(constSum)}`}`;
  const wrong2 = `${formatSignedTerm(coeffSum + 1, 'x')} ${constSum >= 0 ? `+ ${constSum}` : `- ${Math.abs(constSum)}`}`;
  const wrong3 = `${formatSignedTerm(coeffSum || 2, 'x')} ${constSum >= 0 ? `- ${Math.abs(constSum) + 1}` : `+ ${Math.abs(constSum)}`}`;

  return {
    id: nextQuestionId('like-terms'),
    topicId: 'like-terms',
    prompt: 'Simplify by combining like terms:',
    expression: expr,
    options: buildUniqueOptions(correct, [wrong1, wrong2, wrong3]),
    correctAnswer: correct,
    hint: 'Group the x terms together and the plain numbers together.',
    explanation: `(${a} + ${b})x = ${coeffSum}x, and constants total ${constSum}, giving ${correct}.`,
    difficulty,
  };
}

export function generateBothSidesEq(difficulty: Difficulty): MathQuestion {
  const x = randNonZero(-8, 8);
  const a = randInt(3, 8);
  const c = randInt(1, a - 1);
  const b = randNonZero(-10, 10);
  const d = (a - c) * x + b;

  const lhs = `${a}x ${b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`}`;
  const rhs = `${c}x ${d >= 0 ? `+ ${d}` : `- ${Math.abs(d)}`}`;

  return {
    id: nextQuestionId('eq-both'),
    topicId: 'eq-both',
    prompt: 'Solve for x:',
    expression: `${lhs} = ${rhs}`,
    options: buildUniqueOptions(String(x), [String(-x), String(x + 2), String(x - 2)], x),
    correctAnswer: String(x),
    hint: `Subtract ${c}x from both sides so all x terms are on the left.`,
    explanation: `${a - c}x = ${d - b}, so x = ${x}.`,
    difficulty,
    supportsNumericInput: true,
  };
}
