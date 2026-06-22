"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useGameStore } from "@/store/gameStore";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { DIFFICULTY_MODES, type DifficultyMode } from "@/types";
import { getPlayerName } from "@/data/players";

export default function LobbyPage() {
  const router = useRouter();
  const user = useGameStore((s) => s.user);
  const getCurrentClub = useGameStore((s) => s.getCurrentClub);
  const players = useGameStore((s) => s.players);
  const session = useGameStore((s) => s.session);
  const startSession = useGameStore((s) => s.startSession);
  const [mode, setMode] = useState<DifficultyMode>("deep_strategy");

  useEffect(() => {
    if (!user) router.replace("/auth");
  }, [user, router]);

  const club = getCurrentClub();
  if (!user || !club) {
    return (
      <div className="text-center mt-20 text-muted">
        Выберите клуб на главной странице
      </div>
    );
  }

  const sickStar = session?.sickStarId
    ? players.find((p) => p.id === session.sickStarId)
    : players.filter((p) => club.playerIds.includes(p.id) && p.isStar)[0];

  const handleStart = () => {
    startSession(club.id, mode);
    router.push("/trade");
  };

  return (
    <div>
      <PageHeader title="Игровое лобби" subtitle={club.name} />

      {sickStar && (
        <Card className="mb-6 border-accent/30">
          <h2 className="text-sm text-muted mb-1">Больная звезда сезона</h2>
          <div className="text-xl font-bold">{getPlayerName(sickStar)}</div>
          <p className="text-sm text-muted mt-1">
            Вокруг этого игрока строится сюжет вашего сезона
          </p>
        </Card>
      )}

      <h2 className="font-bold mb-4">Режим сложности</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {(Object.entries(DIFFICULTY_MODES) as [DifficultyMode, typeof DIFFICULTY_MODES[DifficultyMode]][]).map(
          ([key, m]) => (
            <motion.button
              key={key}
              whileHover={{ scale: 1.02 }}
              onClick={() => setMode(key)}
              className={`text-left p-4 rounded-xl border ${mode === key ? "border-accent bg-accent/10" : "border-white/5 bg-card"}`}
            >
              <div className="font-bold">{m.label}</div>
              <div className="text-sm text-muted mt-1">{m.description}</div>
              <div className="text-xs font-mono text-accent mt-2">x{m.multiplier}</div>
            </motion.button>
          )
        )}
      </div>

      <div className="flex gap-4">
        <Button size="lg" onClick={handleStart}>
          Начать сессию
        </Button>
        <Button size="lg" variant="secondary" onClick={() => router.push("/draft")}>
          Драфт
        </Button>
      </div>
    </div>
  );
}
