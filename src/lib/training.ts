import type { Player, TrainingFocus } from "@/types";

export function getTrainingCost(player: Player): number {
  if (player.age <= 25) return 2_000_000;
  if (player.age <= 34) return 3_000_000;
  return 5_000_000;
}

export function getAgeEfficiencyMultiplier(age: number): number {
  if (age <= 25) return 1.15;
  if (age <= 34) return 1.05;
  return 0.9;
}

export function getTrainingGain(
  player: Player,
  focus: TrainingFocus,
  hasDevCoach: boolean
): number {
  let gain = 8;
  gain *= getAgeEfficiencyMultiplier(player.age);
  if (hasDevCoach) gain *= 1.2;

  const focusBonus: Record<TrainingFocus, number> = {
    attack: 1.0,
    defense: 1.0,
    threePoints: 1.15,
    speed: 0.85,
  };
  gain *= focusBonus[focus];
  return Math.min(100, Math.round(gain));
}

export function applyTraining(
  player: Player,
  focus: TrainingFocus,
  gain: number
): Player {
  const training = { ...player.training };
  training[focus] = Math.min(100, training[focus] + gain);
  let potential = player.potential;
  if (player.age <= 25) potential = Math.min(100, potential + 2);
  else if (player.age > 35) potential = Math.max(0, potential - 1);

  return { ...player, training, potential };
}

export const TRAINING_LABELS: Record<TrainingFocus, { label: string; effect: string }> = {
  attack: { label: "Атака", effect: "+10% результативности" },
  defense: { label: "Защита", effect: "-10% пропущенных" },
  threePoints: { label: "3-очковые", effect: "+15% точности" },
  speed: { label: "Скорость", effect: "+5% к быстрым прорывам" },
};
