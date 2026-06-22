"use client";

import { Card } from "./ui/Card";
import { formatSalary, getPlayerName } from "@/data/players";
import type { Player } from "@/types";

interface PlayerCardProps {
  player: Player;
  onClick?: () => void;
  selected?: boolean;
  warning?: string;
  showDetails?: boolean;
}

export function PlayerCard({
  player,
  onClick,
  selected,
  warning,
  showDetails = false,
}: PlayerCardProps) {
  return (
    <Card onClick={onClick} highlight={selected} className="relative">
      {player.isStar && (
        <span className="absolute top-2 right-2 text-accent text-sm">⭐</span>
      )}
      {warning && (
        <span className="absolute top-2 left-2 text-yellow-400 text-xs">⚠️ {warning}</span>
      )}
      {player.eventType && (
        <span className="absolute bottom-2 right-2 text-xs text-red-400">🔴 Событие</span>
      )}
      <div className="font-semibold text-white">{getPlayerName(player)}</div>
      <div className="font-mono text-accent text-lg mt-1">{formatSalary(player.salary)}</div>
      {showDetails && (
        <div className="mt-2 text-xs text-muted space-y-0.5">
          <div>{player.team} · {player.age} лет</div>
          {player.isLeader && <div className="text-yellow-400">👑 Лидер</div>}
        </div>
      )}
    </Card>
  );
}
