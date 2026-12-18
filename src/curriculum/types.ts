export type Difficulty = 1 | 2 | 3;

export type QuestionDiagram =
  | { type: 'right-triangle'; a: string; b: string; c: string }
  | { type: 'angle-line'; a: string; b: string }
  | { type: 'angle-right'; a: string; b: string }
  | { type: 'angle-triangle'; a: string; b: string; c: string }
  | { type: 'cylinder'; r: number; h: number; isCone?: boolean }
  | { type: 'slope-grid'; x1: number; y1: number; x2: number; y2: number };

export interface MathQuestion {
  id: string;
  topicId: string;
  prompt: string;
  expression?: string;
  options: string[];
  correctAnswer: string;
  hint: string;
  explanation: string;
  difficulty: Difficulty;
  diagram?: QuestionDiagram;
  supportsNumericInput?: boolean;
}

export type QuestionGenerator = (difficulty: Difficulty) => MathQuestion;

export interface LevelDefinition {
  id: string;
  title: string;
  topic: string;
  description: string;
  generatorId: string;
  isBoss?: boolean;
}

export interface WorldDefinition {
  id: string;
  name: string;
  subtitle: string;
  gradient: string;
  accentColor: string;
  emoji: string;
  levels: LevelDefinition[];
}

export interface GradeDefinition {
  id: string;
  gradeNumber: number;
  title: string;
  subtitle: string;
  badgeColor: string;
  available: boolean;
  worlds: WorldDefinition[];
}
