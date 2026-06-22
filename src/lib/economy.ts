import type { Club } from "@/types";

export function calculateClubIncome(club: Club, starCount: number): number {
  const arenaCapacity = club.arenaId * 0.2 + 0.8;
  const tickets = 5_000_000 * arenaCapacity * club.popularity;
  const sponsors = 8_000_000 * club.brandLevel;
  const merch = 3_000_000 * Math.max(1, starCount);
  return Math.round(tickets + sponsors + merch);
}

export function getDailyBonusAvailable(lastDailyBonus?: string): boolean {
  if (!lastDailyBonus) return true;
  const today = new Date().toISOString().split("T")[0];
  return lastDailyBonus !== today;
}

export function generateLeaderboard(count = 100): Array<{
  rank: number;
  playerName: string;
  clubName: string;
  powerScore: number;
  mode: string;
}> {
  const names = ["ProGM", "TradeKing", "DraftMaster", "HoopsBoss", "SecretAgent"];
  const clubs = ["Ястребы FC", "Кельты Pro", "Гром Squad", "Озера Elite", "Гармония"];
  const modes = ["MVP", "All-Star", "Deep Strategy", "Championship"];

  return Array.from({ length: count }, (_, i) => ({
    rank: i + 1,
    playerName: `${names[i % names.length]}${Math.floor(Math.random() * 999)}`,
    clubName: clubs[i % clubs.length],
    powerScore: Math.max(100, 2000 - i * 15 + Math.floor(Math.random() * 50)),
    mode: modes[i % modes.length],
  }));
}
