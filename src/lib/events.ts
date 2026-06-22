import type { EventType, Player } from "@/types";
import { LIFE_EVENTS } from "@/data/press-scenarios";

export function getRandomEvent(excludeTrainingCamp = false): (typeof LIFE_EVENTS)[number] {
  const pool = excludeTrainingCamp ? LIFE_EVENTS : LIFE_EVENTS;
  return pool[Math.floor(Math.random() * pool.length)];
}

export function applyEventToPlayer(
  player: Player,
  eventType: EventType
): Player {
  const updated = { ...player, eventType };

  switch (eventType) {
    case "bar_injury":
      return {
        ...updated,
        injured: true,
        injuryWeeks: 3 + Math.floor(Math.random() * 4),
        salary: Math.round(player.salary * 0.6),
      };
    case "illness":
      return {
        ...updated,
        tradeBlocked: true,
        tradeBlockedUntil: Date.now() + 60_000,
      };
    case "social_scandal":
      return { ...updated, salary: Math.round(player.salary * 0.7) };
    case "child_birth":
      return {
        ...updated,
        tradeBlocked: true,
        tradeBlockedUntil: Date.now() + 90_000,
        morale: Math.min(100, player.morale + 10),
      };
    case "coach_conflict":
      return { ...updated, salary: Math.round(player.salary * 0.8) };
    case "breakout_game":
      return { ...updated, salary: Math.round(player.salary * 1.25) };
    case "legal_issues":
      return { ...updated, salary: Math.round(player.salary * 0.1) };
    case "personal_problems":
      return { ...updated, morale: Math.max(0, player.morale - 30) };
    default:
      return updated;
  }
}

export function getEventInterval(mode: string): [number, number] {
  if (mode === "mvp" || mode === "championship_path") return [45_000, 60_000];
  if (mode === "all_star") return [50_000, 75_000];
  return [60_000, 90_000];
}

export function formatMoney(amount: number): string {
  if (amount >= 1_000_000) return `$${(amount / 1_000_000).toFixed(1)}M`;
  return `$${amount.toLocaleString("ru-RU")}`;
}
