export type RankTierId =
  'initiate' | 'vector' | 'catalyst' | 'apex' | 'event-horizon' | 'singularity';

export type SubjectCode = 'PSAD' | 'AMSTHC' | 'HGE';

export interface PlayerDossier {
  handle: string;
  title: string;
  university: string;
  accountLevel: number;
  levelXp: number;
  levelXpMax: number;
  courseElo: number;
  rankTier: RankTierId;
  studyCoins: number;
  streakDays: number;
  projectedRating: number;
  isProvisional: boolean;
  stabilityShields: number;
  stabilityProgress: number;
  stabilityTarget: number;
  subjects: {
    code: SubjectCode;
    name: string;
    weightPct: number;
    ratingPct: number;
    elo: number;
    itemsSolved: number;
  }[];
}

export interface RaidBoss {
  id: string;
  name: string;
  subject: SubjectCode;
  subtitle: string;
  hp: number;
  maxHp: number;
  weakness: string;
  rewardCoins: number;
}

export interface ArenaQuestion {
  id: string;
  subject: SubjectCode;
  topic: string;
  difficulty: 'Moderate' | 'Board-Calibrated' | 'Boss-Grade';
  prompt: string;
  formula?: string;
  choices: [string, string, string, string];
  correctIndex: number;
  derivationSteps: {
    title: string;
    text: string;
    latex?: string;
  }[];
  calcTech: {
    model: 'fx-991ES PLUS' | 'fx-991EX';
    summary: string;
    keys: string[];
  }[];
}

export interface DailyQuest {
  id: string;
  title: string;
  description: string;
  progress: number;
  target: number;
  rewardCoins: number;
  tag: string;
}

export interface MistakeItem {
  id: string;
  box: 1 | 2 | 3;
  subject: SubjectCode;
  topic: string;
  promptPreview: string;
  formula?: string;
  dueLabel: string;
  misses: number;
}

export interface LeaderboardEntry {
  rank: number;
  handle: string;
  title: string;
  university: string;
  tier: RankTierId;
  elo: number;
  weeklyDelta: number;
  isCurrentUser?: boolean;
}

export interface VaultCardItem {
  id: string;
  subject: SubjectCode;
  topic: string;
  title: string;
  formula: string;
  variables: string;
  calcTip: string;
  defaultBookmarked?: boolean;
}

export const PLAYER_DOSSIER: PlayerDossier = {
  handle: 'Engr. Nova',
  title: 'Structural Vector',
  university: 'UP Diliman',
  accountLevel: 14,
  levelXp: 1420,
  levelXpMax: 2000,
  courseElo: 1485,
  rankTier: 'catalyst',
  studyCoins: 640,
  streakDays: 9,
  projectedRating: 73.4,
  isProvisional: true,
  stabilityShields: 2,
  stabilityProgress: 7,
  stabilityTarget: 10,
  subjects: [
    {
      code: 'PSAD',
      name: 'Structural Engineering & Construction',
      weightPct: 35,
      ratingPct: 76.2,
      elo: 1540,
      itemsSolved: 84,
    },
    {
      code: 'AMSTHC',
      name: 'Applied Math, Surveying & Transportation',
      weightPct: 35,
      ratingPct: 79.5,
      elo: 1590,
      itemsSolved: 96,
    },
    {
      code: 'HGE',
      name: 'Hydraulics & Geotechnical Engineering',
      weightPct: 30,
      ratingPct: 52.8,
      elo: 1310,
      itemsSolved: 41,
    },
  ],
};

export const RAID_BOSSES: RaidBoss[] = [
  {
    id: 'psad-colossus',
    name: 'PSAD Colossus',
    subject: 'PSAD',
    subtitle: 'Indeterminate Frames & Reinforced Concrete',
    hp: 1200,
    maxHp: 2000,
    weakness: 'Moment Distribution & Shear Envelopes',
    rewardCoins: 250,
  },
  {
    id: 'amsthc-automaton',
    name: 'AMSTHC Automaton',
    subject: 'AMSTHC',
    subtitle: 'Differential Equations, Curves & Surveying',
    hp: 650,
    maxHp: 1800,
    weakness: 'Spiral Curves & CalcTech Integration',
    rewardCoins: 220,
  },
  {
    id: 'hge-leviathan',
    name: 'HGE Leviathan',
    subject: 'HGE',
    subtitle: 'Seepage, Consolidation & Open Channels',
    hp: 1950,
    maxHp: 2200,
    weakness: 'Darcy Flow & Terzaghi Bearing Capacity',
    rewardCoins: 300,
  },
];

export const ARENA_QUESTIONS: ArenaQuestion[] = [
  {
    id: 'cele-psad-101',
    subject: 'PSAD',
    topic: 'Flexural Stress & Moment',
    difficulty: 'Board-Calibrated',
    prompt:
      'A simply supported rectangular timber beam spans 6.0 m and carries a uniform load of 12 kN/m over its entire length. Determine the maximum bending moment at midspan.',
    formula: 'M_{\\max} = \\frac{wL^2}{8}',
    choices: ['36 kN·m', '54 kN·m', '72 kN·m', '108 kN·m'],
    correctIndex: 1,
    derivationSteps: [
      {
        title: '1. Identify boundary conditions',
        text: 'For a simply supported span under uniform gravity load w, peak positive bending moment occurs at x = L/2 where shear V = 0.',
      },
      {
        title: '2. Substitute span and load intensity',
        text: 'Plug w = 12 kN/m and L = 6.0 m into the midspan moment expression:',
        latex: 'M_{\\max} = \\frac{12(6.0)^2}{8} = \\frac{432}{8} = 54\\text{ kN}\\cdot\\text{m}',
      },
      {
        title: '3. Sanity check units',
        text: 'kN/m × m² yields kN·m. Half-span reaction R = 36 kN gives R(3) − 12(3)(1.5) = 108 − 54 = 54 kN·m.',
      },
    ],
    calcTech: [
      {
        model: 'fx-991ES PLUS',
        summary: 'Direct fraction evaluation in COMP mode (MODE 1):',
        keys: ['[a/b]', '12', '×', '6', '[x²]', '▼', '8', '='],
      },
      {
        model: 'fx-991EX',
        summary: 'Use CALC formula memory for rapid multi-span checks:',
        keys: ['ALPHA', 'A', '×', 'ALPHA', 'B', '[x²]', '÷', '8', 'CALC', '12', '=', '6', '='],
      },
    ],
  },
  {
    id: 'cele-hge-204',
    subject: 'HGE',
    topic: 'Hydrostatic Pressure',
    difficulty: 'Moderate',
    prompt:
      'Calculate the gauge pressure at the base of a 4.5 m deep freshwater tank (unit weight γ = 9.81 kN/m³).',
    formula: 'p = \\gamma h',
    choices: ['22.07 kPa', '39.24 kPa', '44.15 kPa', '58.86 kPa'],
    correctIndex: 2,
    derivationSteps: [
      {
        title: '1. Apply hydrostatic pressure law',
        text: 'For an incompressible fluid at rest, gauge pressure increases linearly with vertical depth h.',
      },
      {
        title: '2. Compute pressure in kPa',
        text: 'Multiply unit weight by depth:',
        latex:
          'p = 9.81\\text{ kN/m}^3 \\times 4.5\\text{ m} = 44.145\\text{ kPa} \\approx 44.15\\text{ kPa}',
      },
    ],
    calcTech: [
      {
        model: 'fx-991ES PLUS',
        summary: 'Standard numeric product rounded to 2 decimal places:',
        keys: ['9.81', '×', '4.5', '=', 'S⇔D'],
      },
      {
        model: 'fx-991EX',
        summary: 'Store γ = 9.81 in memory A for repeated hydraulics items:',
        keys: ['9.81', 'STO', 'A', 'ALPHA', 'A', '×', '4.5', '='],
      },
    ],
  },
  {
    id: 'cele-amsthc-309',
    subject: 'AMSTHC',
    topic: 'Horizontal Circular Curves',
    difficulty: 'Boss-Grade',
    prompt:
      'A simple horizontal curve has a radius R = 200 m and a central deflection angle I = 36°. Find the tangent distance T.',
    formula: 'T = R \\tan\\left(\\frac{I}{2}\\right)',
    choices: ['58.42 m', '64.98 m', '72.65 m', '81.14 m'],
    correctIndex: 1,
    derivationSteps: [
      {
        title: '1. Halve the deflection angle',
        text: 'With I = 36°, the half-angle is I/2 = 18°.',
      },
      {
        title: '2. Evaluate tangent length',
        text: 'Ensure calculator is in Degree mode (D):',
        latex: 'T = 200 \\tan(18^\\circ) = 200(0.32492) = 64.98\\text{ m}',
      },
    ],
    calcTech: [
      {
        model: 'fx-991ES PLUS',
        summary: 'Verify DEG indicator on screen, then evaluate directly:',
        keys: ['200', 'tan', '36', '÷', '2', ')', '='],
      },
      {
        model: 'fx-991EX',
        summary: 'Evaluate and store tangent T into variable C for stationing:',
        keys: ['200', 'tan', '18', ')', '=', 'STO', 'C'],
      },
    ],
  },
];

export const DAILY_QUESTS: DailyQuest[] = [
  {
    id: 'dq-sprint',
    title: 'Velocity Check',
    description: 'Complete 1 Concept Sprint session with at least 80% accuracy.',
    progress: 1,
    target: 1,
    rewardCoins: 60,
    tag: 'Sprint',
  },
  {
    id: 'dq-hge',
    title: 'Patch the Floor',
    description: 'Solve 5 HGE items to push your Hydraulics & Geotech rating above 55%.',
    progress: 3,
    target: 5,
    rewardCoins: 90,
    tag: 'HGE Focus',
  },
  {
    id: 'dq-boss',
    title: 'Fracture the Colossus',
    description: 'Deal 600+ damage to any CELE Raid Boss in Boss Battle mode.',
    progress: 360,
    target: 600,
    rewardCoins: 120,
    tag: 'Boss Raid',
  },
];

export const MISTAKE_ITEMS: MistakeItem[] = [
  {
    id: 'm-1',
    box: 1,
    subject: 'HGE',
    topic: 'Consolidation Settlement',
    promptPreview:
      'Normally consolidated clay layer (H = 4 m, e₀ = 0.85, Cc = 0.32) experiences a vertical stress jump from 80 kPa to 160 kPa.',
    formula:
      'S_c = \\frac{C_c H}{1 + e_0} \\log_{10}\\left(\\frac{\\sigma_0 + \\Delta\\sigma}{\\sigma_0}\\right)',
    dueLabel: 'Due now · +1d',
    misses: 2,
  },
  {
    id: 'm-2',
    box: 1,
    subject: 'PSAD',
    topic: 'RC Beam Minimum Steel',
    promptPreview:
      'Compute minimum flexural reinforcement area As,min per NSCP 2015 for a 300 × 500 mm beam with f’c = 28 MPa, fy = 415 MPa.',
    formula:
      "A_{s,\\min} = \\max\\left(\\frac{0.25\\sqrt{f_c'}}{f_y}, \\frac{1.4}{f_y}\\right) b_w d",
    dueLabel: 'Due now · +1d',
    misses: 3,
  },
  {
    id: 'm-3',
    box: 2,
    subject: 'AMSTHC',
    topic: 'Compound Curves',
    promptPreview:
      'Determine the stationing of PT given PC at 10+240, R₁ = 180 m (I₁ = 24°), and R₂ = 260 m (I₂ = 18°).',
    dueLabel: 'Due in 2d · +3d',
    misses: 1,
  },
  {
    id: 'm-4',
    box: 3,
    subject: 'PSAD',
    topic: 'Column Slenderness',
    promptPreview:
      'Check critical Euler buckling load for a pin-ended W14×90 steel column of length 6.5 m.',
    formula: 'P_{cr} = \\frac{\\pi^2 E I}{(K L)^2}',
    dueLabel: 'Due in 5d · +7d',
    misses: 1,
  },
];

export const LEADERBOARD_WEEKLY: LeaderboardEntry[] = [
  {
    rank: 1,
    handle: 'Engr. Solis',
    title: 'Event Horizon Architect',
    university: 'UP Diliman',
    tier: 'singularity',
    elo: 2140,
    weeklyDelta: 184,
  },
  {
    rank: 2,
    handle: 'K. Mendoza',
    title: 'Apex Structuralist',
    university: 'Mapúa Univ.',
    tier: 'event-horizon',
    elo: 1965,
    weeklyDelta: 162,
  },
  {
    rank: 3,
    handle: 'R. Villanueva',
    title: 'Hydraulics Tactician',
    university: 'UST',
    tier: 'apex',
    elo: 1810,
    weeklyDelta: 145,
  },
  {
    rank: 4,
    handle: 'M. Dela Cruz',
    title: 'CalcTech Specialist',
    university: 'DLSU',
    tier: 'apex',
    elo: 1742,
    weeklyDelta: 118,
  },
  {
    rank: 5,
    handle: 'Engr. Nova',
    title: 'Structural Vector',
    university: 'UP Diliman',
    tier: 'catalyst',
    elo: 1485,
    weeklyDelta: 96,
    isCurrentUser: true,
  },
  {
    rank: 6,
    handle: 'J. Bautista',
    title: 'Beam Solver',
    university: 'PUP',
    tier: 'vector',
    elo: 1360,
    weeklyDelta: 74,
  },
];

export const VAULT_CARDS: VaultCardItem[] = [
  {
    id: 'v-psad-1',
    subject: 'PSAD',
    topic: 'Beam Deflection',
    title: 'Simply Supported Uniform Load — Max Deflection',
    formula: '\\delta_{\\max} = \\frac{5 w L^4}{384 E I}',
    variables:
      'w = uniform load (N/mm), L = span (mm), E = elastic modulus (MPa), I = moment of inertia (mm⁴)',
    calcTip: 'Convert L to mm first (×10³) so N, mm, and MPa cancel cleanly without 10⁶ errors.',
    defaultBookmarked: true,
  },
  {
    id: 'v-psad-2',
    subject: 'PSAD',
    topic: 'Shear Stress',
    title: 'Flexural Shear Flow & Stress',
    formula: '\\tau = \\frac{V Q}{I b}',
    variables:
      'V = internal shear, Q = first moment of area above cut, I = centroidal inertia, b = web width',
    calcTip: 'For solid rectangles, shortcut τ_max = 1.5 V / A directly in Sprint mode.',
  },
  {
    id: 'v-amsthc-1',
    subject: 'AMSTHC',
    topic: 'Vertical Parabolic Curves',
    title: 'Offset from Tangent on Symmetrical Curve',
    formula: 'y = \\frac{(g_2 - g_1)}{2 L} x^2',
    variables:
      'g₁, g₂ = entry & exit grades (decimal), L = total horizontal length, x = distance from PVC',
    calcTip: 'Use TABLE mode (MODE 7) with step x = 20 m to read multiple stations at once.',
    defaultBookmarked: true,
  },
  {
    id: 'v-hge-1',
    subject: 'HGE',
    topic: 'Open Channel Flow',
    title: 'Manning’s Velocity Equation (SI)',
    formula: 'v = \\frac{1}{n} R^{2/3} S^{1/2}',
    variables: 'n = Manning roughness, R = A/P hydraulic radius (m), S = channel bed slope',
    calcTip: 'Store R in A and S in B, then compute (1/n)·A^(2/3)·√B to avoid nested parentheses.',
  },
  {
    id: 'v-hge-2',
    subject: 'HGE',
    topic: 'Soil Phase Relations',
    title: 'Fundamental Se = wG Identity',
    formula: 'S e = w G_s',
    variables:
      'S = degree of saturation, e = void ratio, w = water content, G_s = specific gravity of solids',
    calcTip: 'Keep S and w both as decimals (or both as %) — never mix formats.',
    defaultBookmarked: true,
  },
];
