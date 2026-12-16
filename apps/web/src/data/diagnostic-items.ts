export interface DiagnosticItem {
  id: string;
  subject: 'PSAD' | 'AMSTHC' | 'HGE';
  topic: string;
  prompt: string;
  formula?: string;
  clue: string;
  choices: [string, string, string, string];
  /** UI-only mock index for diagnostic preview; real grading moves to Supabase RPC later. */
  previewAnswerIndex: 0 | 1 | 2 | 3;
}

export const DIAGNOSTIC_ITEMS: DiagnosticItem[] = [
  {
    id: 'diag-psad-1',
    subject: 'PSAD',
    topic: 'Beam Flexure',
    prompt:
      'A simply supported beam of span L = 6.0 m carries a uniform factored load w = 24 kN/m across its full length. What is the maximum bending moment?',
    formula: 'M_{\\max} = \\frac{w L^2}{8}',
    clue: 'Substitute w = 24 and L = 6: (24 × 36) / 8 = 108 kN·m.',
    choices: ['72 kN·m', '108 kN·m', '144 kN·m', '216 kN·m'],
    previewAnswerIndex: 1,
  },
  {
    id: 'diag-hge-1',
    subject: 'HGE',
    topic: 'Phase Relationships',
    prompt:
      'A saturated soil sample has a void ratio of e = 0.75. What is its porosity n expressed as a percentage?',
    formula: 'n = \\frac{e}{1 + e}',
    clue: 'Divide 0.75 by 1.75 → 0.4286, or 42.9%.',
    choices: ['37.5%', '42.9%', '57.1%', '75.0%'],
    previewAnswerIndex: 1,
  },
  {
    id: 'diag-amsthc-1',
    subject: 'AMSTHC',
    topic: 'Horizontal Curves',
    prompt:
      'A simple circular highway curve has radius R = 250 m and intersection angle I = 36°. What is the tangent distance T?',
    formula: 'T = R \\tan\\left(\\frac{I}{2}\\right)',
    clue: 'Half of 36° is 18° → 250 × tan(18°) ≈ 81.2 m.',
    choices: ['76.4 m', '81.2 m', '157.1 m', '181.6 m'],
    previewAnswerIndex: 1,
  },
  {
    id: 'diag-hge-2',
    subject: 'HGE',
    topic: 'Open Channel Flow',
    prompt:
      'In Manning’s equation for uniform open-channel flow (SI units), how does velocity V vary with hydraulic radius R?',
    formula: 'V = \\frac{1}{n} R^{2/3} S^{1/2}',
    clue: 'Check the exponent directly on R in the formula: R^(2/3).',
    choices: [
      'Proportional to R^(1/2)',
      'Proportional to R^(2/3)',
      'Proportional to R^(3/2)',
      'Inversely proportional to R^(2/3)',
    ],
    previewAnswerIndex: 1,
  },
  {
    id: 'diag-psad-2',
    subject: 'PSAD',
    topic: 'Column Buckling',
    prompt:
      'For an ideal pin-ended slender column of length L, doubling its unbraced length changes its Euler critical buckling load by what factor?',
    formula: 'P_{cr} = \\frac{\\pi^2 E I}{(K L)^2}',
    clue: 'L is squared in the denominator: (2L)² = 4L², so load drops to 1/4.',
    choices: ['1/2 of original', '1/4 of original', '2 times original', '4 times original'],
    previewAnswerIndex: 1,
  },
];
