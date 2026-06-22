"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useGameStore } from "@/store/gameStore";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { PlayerCard } from "@/components/PlayerCard";
import { TRAINING_LABELS, getTrainingCost } from "@/lib/training";
import type { TrainingFocus } from "@/types";
import { formatMoney } from "@/lib/events";

const FOCUSES: TrainingFocus[] = ["attack", "defense", "threePoints", "speed"];

export default function TrainingPage() {
  const router = useRouter();
  const user = useGameStore((s) => s.user);
  const players = useGameStore((s) => s.players);
  const getCurrentClub = useGameStore((s) => s.getCurrentClub);
  const trainPlayer = useGameStore((s) => s.trainPlayer);
  const [selected, setSelected] = useState<number[]>([]);
  const [focus, setFocus] = useState<TrainingFocus>("attack");

  useEffect(() => {
    if (!user) router.replace("/auth");
  }, [user, router]);

  const club = getCurrentClub();
  if (!user || !club) return null;

  const clubPlayers = players.filter((p) => club.playerIds.includes(p.id));

  const toggleSelect = (id: number) => {
    setSelected((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) return prev;
      return [...prev, id];
    });
  };

  const runTraining = () => {
    selected.forEach((id) => trainPlayer(id, focus));
    setSelected([]);
  };

  return (
    <div>
      <PageHeader
        title="Тренировочный центр"
        subtitle={`Бюджет: ${formatMoney(club.budget)} · Макс. 3 игрока за сессию`}
      />

      <Card className="mb-6">
        <h2 className="font-bold mb-3">Направление тренировки</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {FOCUSES.map((f) => (
            <button
              key={f}
              onClick={() => setFocus(f)}
              className={`p-3 rounded-lg text-left text-sm ${focus === f ? "bg-accent/20 border border-accent" : "bg-background"}`}
            >
              <div className="font-medium">{TRAINING_LABELS[f].label}</div>
              <div className="text-xs text-muted">{TRAINING_LABELS[f].effect}</div>
            </button>
          ))}
        </div>
        <Button
          className="mt-4"
          disabled={selected.length === 0}
          onClick={runTraining}
        >
          Тренировать ({selected.length}/3)
        </Button>
      </Card>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {clubPlayers.map((player) => (
          <div key={player.id}>
            <PlayerCard
              player={player}
              selected={selected.includes(player.id)}
              onClick={() => !player.injured && toggleSelect(player.id)}
              showDetails
            />
            {player.injured && (
              <div className="text-red-400 text-xs mt-1">🚑 Травмирован</div>
            )}
            <div className="mt-2 space-y-1">
              <ProgressBar value={player.training.attack} label="Атака" />
              <ProgressBar value={player.training.defense} label="Защита" />
              <ProgressBar value={player.training.threePoints} label="3PT" />
              <ProgressBar value={player.training.speed} label="Скорость" />
            </div>
            <div className="text-xs text-muted mt-1 font-mono">
              Стоимость: {formatMoney(getTrainingCost(player))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
