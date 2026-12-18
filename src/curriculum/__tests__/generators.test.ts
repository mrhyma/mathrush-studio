import { describe, expect, it } from 'vitest';
import { GENERATOR_REGISTRY, generateQuestion } from '../generators';
import { GRADES, getGradeById } from '../grades';
import { Difficulty } from '../types';
import { WORKED_EXAMPLES } from '../workedExamples';

describe('Grade 8 Procedural Math Generators', () => {
  const generatorIds = Object.keys(GENERATOR_REGISTRY);
  const difficulties: Difficulty[] = [1, 2, 3];

  it('covers all Grade 8 levels in the registry', () => {
    const grade8 = getGradeById('grade-8');
    const levelGenIds = grade8.worlds.flatMap((w) => w.levels.map((l) => l.generatorId));
    for (const id of levelGenIds) {
      if (id !== 'grade8-boss-mix') {
        expect(GENERATOR_REGISTRY[id]).toBeDefined();
      }
    }
  });

  it('supports extensible grade registry', () => {
    expect(GRADES.length).toBeGreaterThanOrEqual(2);
    expect(getGradeById('grade-8').available).toBe(true);
  });

  it.each(generatorIds)('generator "%s" produces valid, unique 4-option questions', (genId) => {
    for (const diff of difficulties) {
      for (let i = 0; i < 20; i++) {
        const q = generateQuestion(genId, diff);
        expect(q.prompt.length).toBeGreaterThan(0);
        expect(q.hint.length).toBeGreaterThan(0);
        expect(q.explanation.length).toBeGreaterThan(0);
        expect(q.options).toHaveLength(4);
        expect(new Set(q.options).size).toBe(4);
        expect(q.options).toContain(q.correctAnswer);
      }
    }
  });

  it('boss mix generator produces valid questions across topics', () => {
    const seenTopics = new Set<string>();
    for (let i = 0; i < 40; i++) {
      const q = generateQuestion('grade8-boss-mix', 2);
      seenTopics.add(q.topicId);
      expect(q.options).toHaveLength(4);
      expect(q.options).toContain(q.correctAnswer);
    }
    expect(seenTopics.size).toBeGreaterThan(3);
  });

  it('provides worked examples for all Grade 8 generators and diagrams for geometry/slope', () => {
    for (const id of generatorIds) {
      expect(WORKED_EXAMPLES[id]).toBeDefined();
      expect(WORKED_EXAMPLES[id].steps.length).toBeGreaterThanOrEqual(2);
    }
    expect(generateQuestion('pythagoras', 1).diagram?.type).toBe('right-triangle');
    expect(generateQuestion('slope-points', 1).diagram?.type).toBe('slope-grid');
    expect(generateQuestion('volume', 1).diagram?.type).toBe('cylinder');
  });
});
