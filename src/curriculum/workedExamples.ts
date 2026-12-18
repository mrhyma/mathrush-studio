export interface WorkedExample {
  title: string;
  example: string;
  steps: string[];
}

export const WORKED_EXAMPLES: Record<string, WorkedExample> = {
  'int-ops': {
    title: 'Integer Rules',
    example: '-6 - (-4) = ?',
    steps: [
      'Two minus signs in a row become a PLUS: -6 + 4.',
      'Start at -6 on the number line and move 4 steps right → -2.',
    ],
  },
  'order-ops': {
    title: 'PEMDAS Order',
    example: '3 + 4 × 2 = ?',
    steps: [
      'Multiply BEFORE adding: 4 × 2 = 8.',
      'Now add: 3 + 8 = 11.',
    ],
  },
  'rational-ops': {
    title: 'Fractions & Decimals',
    example: '3/4 + 0.5 = ?',
    steps: [
      'Convert 3/4 to a decimal: 3 ÷ 4 = 0.75.',
      'Add the decimals: 0.75 + 0.50 = 1.25.',
    ],
  },
  'percent-change': {
    title: 'Percent Off / Up',
    example: '$40 item, 25% off',
    steps: [
      'Find 25% of 40: 0.25 × 40 = 10.',
      'Subtract the discount: 40 - 10 = $30.',
    ],
  },
  'exp-laws': {
    title: 'Exponent Laws',
    example: 'x³ × x⁴ = ?',
    steps: [
      'Same base multiplying → ADD exponents: x³⁺⁴ = x⁷.',
      'Dividing → SUBTRACT; Power of a power (x³)² → MULTIPLY (x⁶).',
    ],
  },
  roots: {
    title: 'Square & Cube Roots',
    example: '√49 = ?',
    steps: [
      'Ask: what number times itself equals 49?',
      '7 × 7 = 49, so √49 = 7.',
    ],
  },
  'sci-notation': {
    title: 'Scientific Notation',
    example: '4,500 = ?',
    steps: [
      'Move the decimal after the first non-zero digit: 4.5.',
      'Count the jumps (3 places left) → 4.5 × 10³.',
    ],
  },
  'like-terms': {
    title: 'Combining Like Terms',
    example: '3x + 2x + 5 - 1',
    steps: [
      'Combine the x terms: 3x + 2x = 5x.',
      'Combine the constants: 5 - 1 = 4 → 5x + 4.',
    ],
  },
  'eq-1step': {
    title: '1-Step Equations',
    example: 'x - 6 = 10',
    steps: [
      'Do the opposite operation on both sides.',
      'Add 6 to both sides → x = 16.',
    ],
  },
  'eq-2step': {
    title: '2-Step Equations',
    example: '3x + 4 = 19',
    steps: [
      'Undo +4 first (subtract 4): 3x = 15.',
      'Undo ×3 (divide by 3): x = 5.',
    ],
  },
  'eq-both': {
    title: 'Variables Both Sides',
    example: '5x + 2 = 2x + 11',
    steps: [
      'Subtract 2x from both sides: 3x + 2 = 11.',
      'Subtract 2, then divide by 3: 3x = 9 → x = 3.',
    ],
  },
  'slope-points': {
    title: 'Slope Formula',
    example: '(1, 2) and (3, 8)',
    steps: [
      'Rise = y₂ - y₁ = 8 - 2 = 6.',
      'Run = x₂ - x₁ = 3 - 1 = 2 → Slope = 6 ÷ 2 = 3.',
    ],
  },
  'slope-intercept': {
    title: 'y = mx + b',
    example: 'y = -2x + 5',
    steps: [
      'm (in front of x) is the slope: -2.',
      'b (the plain number) is the y-intercept: 5.',
    ],
  },
  'eval-fn': {
    title: 'Evaluating f(x)',
    example: 'f(x) = 2x - 3, find f(4)',
    steps: [
      'Plug 4 in place of x: 2(4) - 3.',
      'Multiply then subtract: 8 - 3 = 5.',
    ],
  },
  proportional: {
    title: 'Unit Rate',
    example: '12 songs in 3 min → 5 min?',
    steps: [
      'Find the rate for 1 minute: 12 ÷ 3 = 4 songs/min.',
      'Multiply by 5 minutes: 4 × 5 = 20 songs.',
    ],
  },
  pythagoras: {
    title: 'Pythagorean Theorem',
    example: 'a = 3, b = 4, c = ?',
    steps: [
      'Square both legs and add: 3² + 4² = 9 + 16 = 25.',
      'Take the square root: √25 = 5.',
    ],
  },
  angles: {
    title: 'Angle Sums',
    example: 'Straight line: 120° + x° = 180°',
    steps: [
      'Straight lines & triangles always add up to 180° (right angles = 90°).',
      'Subtract what you know: 180° - 120° = 60°.',
    ],
  },
  volume: {
    title: 'Cylinder & Cone Volume',
    example: 'Cylinder r = 3, h = 5',
    steps: [
      'Cylinder: V = πr²h = π × 3² × 5 = 45π.',
      'Cone is 1/3 of a cylinder: V = (1/3)πr²h.',
    ],
  },
};
