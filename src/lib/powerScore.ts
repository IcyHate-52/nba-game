import type { Club, DifficultyMode, GameSession, Player } from "@/types";
import { ARENAS, LOCKER_ROOMS } from "@/types";
import { getPlayerById } from "@/data/players";
import { getCoachById } from "@/data/coaches";

export function calculateStarBonus(players: Player[]): number {
  const stars = players.filter((p) => p.isStar).length;
  return 1 + stars * 0.05;
}

export function calculateChemistry(players: Player[]): number {
  if (players.length === 0) return 1;
  const avgMorale = players.reduce((s, p) => s + p.morale, 0) / players.length;
  const leaders = players.filter((p) => p.isLeader).length;
  return (avgMorale / 100) * (1 + leaders * 0.02);
}

export function calculateCompatibility(players: Player[]): number {
  let score = 1;
  const ids = new Set(players.map((p) => p.id));
  for (const p of players) {
    for (const fid of p.compatibility.friends) {
      if (ids.has(fid)) score += 0.03;
    }
    for (const eid of p.compatibility.enemies) {
      if (ids.has(eid)) score -= 0.05;
    }
  }
  return Math.max(0.5, score);
}

export function calculateStaffCoefficient(club: Club): number {
  if (club.staff.length === 0) return 1;
  const avgBonus =
    club.staff.reduce((s, m) => s + m.bonus, 0) / club.staff.length;
  return 1 + avgBonus / 100;
}

export function calculateInfrastructureCoefficient(club: Club): number {
  const arena = ARENAS.find((a) => a.id === club.arenaId);
  const locker = LOCKER_ROOMS.find((l) => l.id === club.lockerRoomId);
  const arenaBoost = (arena?.boost ?? 5) / 100;
  const lockerBoost = (locker?.boost ?? 5) / 100;
  return 1 + arenaBoost + lockerBoost;
}

export function calculateDevelopmentCoefficient(players: Player[]): number {
  const young = players.filter((p) => p.age <= 25).length;
  return 1 + young * 0.02;
}

export function calculateTrainingBonus(players: Player[]): number {
  return players.reduce((s, p) => {
    const avg =
      (p.training.attack +
        p.training.defense +
        p.training.threePoints +
        p.training.speed) /
      4;
    return s + avg * 0.1;
  }, 0);
}

export function calculatePowerScore(
  club: Club,
  players: Player[],
  difficultyMultiplier: number,
  session?: Partial<GameSession>
): number {
  const salarySum = players.reduce((s, p) => s + p.salary, 0);
  const base = salarySum / 1_000_000;
  const starBonus = calculateStarBonus(players);
  const chemistry = session?.chemistry ?? calculateChemistry(players);
  const compatibility = session?.compatibility ?? calculateCompatibility(players);
  const staff = calculateStaffCoefficient(club);
  const infra = calculateInfrastructureCoefficient(club);
  const dev = calculateDevelopmentCoefficient(players);
  const pickBonus = club.draftPicks.length * 10;
  const activityBonus = club.tradesThisSeason * 5;
  const trainingBonus = session?.trainingBonus ?? calculateTrainingBonus(players);

  const score =
    base *
      starBonus *
      difficultyMultiplier *
      chemistry *
      compatibility *
      staff *
      infra *
      dev +
    pickBonus +
    activityBonus +
    trainingBonus;

  return Math.round(score);
}

export function calculateSessionEarnings(powerScore: number, mode: DifficultyMode): number {
  let earnings = 50;
  if (powerScore > 500) earnings += 100;
  if (powerScore > 750) earnings += 200;
  if (powerScore > 1000) earnings += 300;
  if (powerScore > 1500) earnings += 500;
  if (mode === "championship_path" && powerScore > 1200) earnings += 100;
  return earnings;
}

export function getVerdict(powerScore: number, mode: DifficultyMode): string {
  const thresholds: Record<DifficultyMode, number[]> = {
    training_camp: [200, 400, 600],
    deep_strategy: [400, 700, 1000],
    all_star: [600, 900, 1200],
    mvp: [800, 1100, 1500],
    championship_path: [1000, 1400, 1800],
  };
  const [low, mid, high] = thresholds[mode];
  if (powerScore >= high) return "Легендарный сезон! Вы — настоящий генменеджер.";
  if (powerScore >= mid) return "Отличная работа! Команда на правильном пути.";
  if (powerScore >= low) return "Неплохой сезон, но есть куда расти.";
  return "Сложный сезон. Пора пересмотреть стратегию.";
}

export function getClubPlayers(club: Club): Player[] {
  return club.playerIds
    .map((id) => getPlayerById(id))
    .filter((p): p is Player => p !== undefined);
}

export function getCoachBonus(club: Club): number {
  const coach = getCoachById(club.coachId);
  return coach?.bonus ?? 0;
}
