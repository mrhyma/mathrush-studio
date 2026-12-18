import { GradeDefinition } from '../types';
import { grade8 } from './grade8';

/**
 * Extensible Grade Registry.
 * To add Grade 7, Grade 9, Grade 10, etc., create a new GradeDefinition file
 * (e.g. `grade9.ts`) and add it to this array.
 */
export const GRADES: GradeDefinition[] = [
  grade8,
  {
    id: 'grade-9',
    gradeNumber: 9,
    title: 'Grade 9 Maths',
    subtitle: 'Quadratics, Polynomials & Systems',
    badgeColor: 'from-emerald-500 to-cyan-500',
    available: false,
    worlds: [],
  },
  {
    id: 'grade-10',
    gradeNumber: 10,
    title: 'Grade 10 Maths',
    subtitle: 'Trigonometry, Proofs & Functions',
    badgeColor: 'from-amber-500 to-rose-500',
    available: false,
    worlds: [],
  },
];

export function getGradeById(gradeId: string): GradeDefinition {
  return GRADES.find((g) => g.id === gradeId) ?? grade8;
}

export function findLevelById(grade: GradeDefinition, levelId: string) {
  for (const world of grade.worlds) {
    const level = world.levels.find((l) => l.id === levelId);
    if (level) return { world, level };
  }
  return null;
}
