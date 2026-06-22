import type { Player } from "@/types";

const SALARY_TOLERANCE = 0.15;

export function salariesMatch(outgoing: Player[], incoming: Player[]): boolean {
  const outSum = outgoing.reduce((s, p) => s + p.salary, 0);
  const inSum = incoming.reduce((s, p) => s + p.salary, 0);
  if (outSum === 0 && inSum === 0) return true;
  const max = Math.max(outSum, inSum);
  if (max === 0) return true;
  return Math.abs(outSum - inSum) / max <= SALARY_TOLERANCE;
}

export function canPlayerJoinTeam(player: Player, teamName: string): boolean {
  return !player.blackListTeams.includes(teamName);
}

export function validateTrade(
  outgoing: Player[],
  incoming: Player[],
  userTeam: string
): { valid: boolean; reason?: string } {
  if (outgoing.length === 0 && incoming.length === 0) {
    return { valid: false, reason: "Добавьте игроков в корзину" };
  }

  for (const p of incoming) {
    if (!canPlayerJoinTeam(p, userTeam)) {
      return {
        valid: false,
        reason: `${p.firstName} ${p.lastName} отказывается ехать в вашу команду`,
      };
    }
    if (p.tradeBlocked) {
      return {
        valid: false,
        reason: `${p.firstName} ${p.lastName} временно недоступен для трейда`,
      };
    }
  }

  if (!salariesMatch(outgoing, incoming)) {
    return {
      valid: false,
      reason: "Зарплаты не совпадают (допуск ±15%)",
    };
  }

  return { valid: true };
}

export function getSalaryDiffPercent(outgoing: Player[], incoming: Player[]): number {
  const outSum = outgoing.reduce((s, p) => s + p.salary, 0);
  const inSum = incoming.reduce((s, p) => s + p.salary, 0);
  const max = Math.max(outSum, inSum, 1);
  return Math.round(((inSum - outSum) / max) * 100);
}
