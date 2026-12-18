import { Difficulty, MathQuestion, QuestionGenerator } from '../types';
import { pickOne } from './helpers';
import {
  generateIntegerOps,
  generateOrderOfOps,
  generatePercentChange,
  generateRationalCompare,
} from './integers';
import {
  generateExponentLaws,
  generateRoots,
  generateScientificNotation,
} from './exponents';
import {
  generateBothSidesEq,
  generateLikeTerms,
  generateOneStepEq,
  generateTwoStepEq,
} from './algebra';
import {
  generateEvalFunction,
  generateProportional,
  generateSlopeIntercept,
  generateSlopeTwoPoints,
} from './functions';
import {
  generateAngles,
  generatePythagoras,
  generateVolume,
} from './geometry';

export const GENERATOR_REGISTRY: Record<string, QuestionGenerator> = {
  'int-ops': generateIntegerOps,
  'order-ops': generateOrderOfOps,
  'rational-ops': generateRationalCompare,
  'percent-change': generatePercentChange,
  'exp-laws': generateExponentLaws,
  'roots': generateRoots,
  'sci-notation': generateScientificNotation,
  'like-terms': generateLikeTerms,
  'eq-1step': generateOneStepEq,
  'eq-2step': generateTwoStepEq,
  'eq-both': generateBothSidesEq,
  'slope-points': generateSlopeTwoPoints,
  'slope-intercept': generateSlopeIntercept,
  'eval-fn': generateEvalFunction,
  'proportional': generateProportional,
  'pythagoras': generatePythagoras,
  'angles': generateAngles,
  'volume': generateVolume,
};

const ALL_IDS = Object.keys(GENERATOR_REGISTRY);

export function generateQuestion(generatorId: string, difficulty: Difficulty): MathQuestion {
  if (generatorId === 'grade8-boss-mix') {
    const picked = pickOne(ALL_IDS);
    return GENERATOR_REGISTRY[picked](difficulty);
  }
  const gen = GENERATOR_REGISTRY[generatorId];
  if (!gen) {
    return generateIntegerOps(difficulty);
  }
  return gen(difficulty);
}
