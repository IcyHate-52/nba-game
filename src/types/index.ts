export type Position = "PG" | "SG" | "SF" | "PF" | "C";
export type CoachSpecialty = "offense" | "defense" | "development";
export type DifficultyMode =
  | "training_camp"
  | "deep_strategy"
  | "all_star"
  | "mvp"
  | "championship_path";
export type TrainingFocus = "attack" | "defense" | "threePoints" | "speed";
export type EventType =
  | "bar_injury"
  | "illness"
  | "social_scandal"
  | "child_birth"
  | "coach_conflict"
  | "breakout_game"
  | "legal_issues"
  | "personal_problems";

export interface Player {
  id: number;
  firstName: string;
  lastName: string;
  team: string;
  salary: number;
  age: number;
  isStar: boolean;
  isLeader: boolean;
  nationality: string;
  blackListTeams: string[];
  isVeteran: boolean;
  morale: number;
  potential: number;
  potentialGrowth: number;
  seasonsPlayed: number;
  training: {
    attack: number;
    defense: number;
    threePoints: number;
    speed: number;
  };
  formerTeams: string[];
  compatibility: {
    friends: number[];
    enemies: number[];
  };
  injured?: boolean;
  injuryWeeks?: number;
  tradeBlocked?: boolean;
  tradeBlockedUntil?: number;
  eventType?: EventType;
}

export interface Coach {
  id: number;
  role: "head_coach";
  name: string;
  level: 1 | 2 | 3 | 4 | 5;
  bonus: number;
  cost: number;
  team: string;
  description: string;
  specialty: CoachSpecialty;
}

export interface DraftProspect {
  id: number;
  firstName: string;
  lastName: string;
  position: Position;
  college: string;
  age: number;
  height: string;
  hints: string[];
  potential: number;
  salary: number;
}

export interface Achievement {
  id: number;
  name: string;
  icon: string;
  category: string;
  description: string;
  condition: string;
  points: number;
  coins: number;
  isSecret: boolean;
  hint?: string;
  progress?: { current: number; max: number };
}

export interface StaffMember {
  role: string;
  level: 1 | 2 | 3 | 4 | 5;
  cost: number;
  bonus: number;
}

export interface Club {
  id: string;
  name: string;
  logoId: number;
  primaryColor: string;
  secondaryColor: string;
  arenaId: number;
  lockerRoomId: number;
  staff: StaffMember[];
  playerIds: number[];
  coachId: number;
  budget: number;
  staffBudget: number;
  staffBudgetUsed: number;
  powerScore: number;
  tradesThisSeason: number;
  sessionsPlayed: number;
  leagueRank: number;
  draftPicks: number[];
  brandLevel: number;
  popularity: number;
  createdAt: number;
}

export interface UserProfile {
  id: string;
  email: string;
  displayName: string;
  balance: number;
  clubs: Club[];
  achievements: Record<number, { unlocked: boolean; progress: number }>;
  lastDailyBonus?: string;
  totalSessions: number;
  totalTrades: number;
}

export interface PressScenario {
  id: number;
  question: string;
  optionA: { text: string; morale: number; budget: number; chemistry: number };
  optionB: { text: string; morale: number; budget: number; chemistry: number };
}

export interface GameSession {
  clubId: string;
  mode: DifficultyMode;
  difficultyMultiplier: number;
  tradesCompleted: number;
  eventsTriggered: EventType[];
  trainingBonus: number;
  chemistry: number;
  compatibility: number;
  startedAt: number;
  sickStarId?: number;
}

export interface LeaderboardEntry {
  rank: number;
  playerName: string;
  clubName: string;
  powerScore: number;
  mode: string;
}

export interface StoreItem {
  id: string;
  name: string;
  description: string;
  cost: number;
  icon: string;
  category: "boost" | "cosmetic" | "utility";
}

export const DIFFICULTY_MODES: Record<
  DifficultyMode,
  { label: string; multiplier: number; description: string }
> = {
  training_camp: {
    label: "Тренировочный лагерь",
    multiplier: 0.5,
    description: "Обучение, без событий",
  },
  deep_strategy: {
    label: "Глубокая стратегия",
    multiplier: 1.0,
    description: "Полный геймплей",
  },
  all_star: {
    label: "All-Star",
    multiplier: 1.5,
    description: "Сложнее, ветераны штрафуются",
  },
  mvp: {
    label: "MVP",
    multiplier: 2.0,
    description: "Максимальная сложность",
  },
  championship_path: {
    label: "Путь к чемпионству",
    multiplier: 3.5,
    description: "Хардкор: привести к титулу",
  },
};

export const STAFF_ROLES = [
  "Главный тренер",
  "Помощник тренера",
  "Скаут",
  "Врач",
  "Физиотерапевт",
  "PR-менеджер",
  "Аналитик",
  "Менеджер по персоналу",
] as const;

export const ARENAS = [
  { id: 1, name: "Муниципальная арена", boost: 5, cost: 0 },
  { id: 2, name: "Спорткомплекс", boost: 8, cost: 0 },
  { id: 3, name: "Мультиарена", boost: 10, cost: 0 },
  { id: 4, name: "Премиум-стадион", boost: 12, cost: 0 },
  { id: 5, name: "Легендарная арена", boost: 15, cost: 0 },
];

export const LOCKER_ROOMS = [
  { id: 1, name: "Базовая раздевалка", boost: 5, cost: 0 },
  { id: 2, name: "Комфортная зона", boost: 8, cost: 0 },
  { id: 3, name: "Премиум-лаунж", boost: 10, cost: 0 },
  { id: 4, name: "VIP-раздевалка", boost: 12, cost: 0 },
  { id: 5, name: "Элитный комплекс", boost: 15, cost: 0 },
];

export const LOGO_PRESETS = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  emoji: ["🏀", "⭐", "🔥", "⚡", "🦅", "🐻", "🌊", "👑", "💎", "🎯"][i],
}));
