"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useGameStore } from "@/store/gameStore";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PlayerCard } from "@/components/PlayerCard";
import { getSalaryDiffPercent, validateTrade } from "@/lib/trade";
import { getPlayerName } from "@/data/players";

export default function TradePage() {
  const router = useRouter();
  const user = useGameStore((s) => s.user);
  const session = useGameStore((s) => s.session);
  const players = useGameStore((s) => s.players);
  const getCurrentClub = useGameStore((s) => s.getCurrentClub);
  const tradeOutgoing = useGameStore((s) => s.tradeOutgoing);
  const tradeIncoming = useGameStore((s) => s.tradeIncoming);
  const addToTradeOutgoing = useGameStore((s) => s.addToTradeOutgoing);
  const addToTradeIncoming = useGameStore((s) => s.addToTradeIncoming);
  const removeFromTrade = useGameStore((s) => s.removeFromTrade);
  const executeTrade = useGameStore((s) => s.executeTrade);
  const endSeason = useGameStore((s) => s.endSeason);
  const pressScenarioId = useGameStore((s) => s.pressScenarioId);

  useEffect(() => {
    if (!user) router.replace("/auth");
    else if (!session) router.replace("/lobby");
    else if (pressScenarioId) router.replace("/press");
  }, [user, session, pressScenarioId, router]);

  const club = getCurrentClub();
  if (!user || !club || !session) return null;

  const myPlayers = players.filter((p) => club.playerIds.includes(p.id));
  const otherPlayers = players.filter((p) => !club.playerIds.includes(p.id));

  const outgoing = tradeOutgoing.map((id) => players.find((p) => p.id === id)!).filter(Boolean);
  const incoming = tradeIncoming.map((id) => players.find((p) => p.id === id)!).filter(Boolean);
  const validation = validateTrade(outgoing, incoming, club.name);
  const salaryDiff = getSalaryDiffPercent(outgoing, incoming);

  const handleEndSeason = () => {
    endSeason();
    router.push("/press");
  };

  return (
    <div>
      <PageHeader
        title="Доска трейдов"
        subtitle={`Режим: ${session.mode} · Трейдов: ${club.tradesThisSeason} · PS: ${club.powerScore}`}
        action={
          <Button
            onClick={handleEndSeason}
            disabled={club.tradesThisSeason < 1}
            variant="secondary"
          >
            Завершить сезон
          </Button>
        }
      />

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <h2 className="font-bold mb-3">Моя команда</h2>
          <div className="grid sm:grid-cols-2 gap-3 mb-6">
            {myPlayers.map((p) => (
              <PlayerCard
                key={p.id}
                player={p}
                selected={tradeOutgoing.includes(p.id)}
                onClick={() =>
                  tradeOutgoing.includes(p.id)
                    ? removeFromTrade(p.id, "out")
                    : addToTradeOutgoing(p.id)
                }
                warning={p.eventType ? "Слух" : undefined}
              />
            ))}
          </div>

          <h2 className="font-bold mb-3">Доступные игроки</h2>
          <div className="grid sm:grid-cols-2 gap-3 max-h-[400px] overflow-auto">
            {otherPlayers.map((p) => (
              <PlayerCard
                key={p.id}
                player={p}
                selected={tradeIncoming.includes(p.id)}
                onClick={() =>
                  tradeIncoming.includes(p.id)
                    ? removeFromTrade(p.id, "in")
                    : addToTradeIncoming(p.id)
                }
                warning={
                  p.blackListTeams.includes(club.name) ? "Отказ" : undefined
                }
              />
            ))}
          </div>
        </div>

        <div>
          <Card className="sticky top-20">
            <h2 className="font-bold mb-4">Корзина обмена</h2>
            <div className="mb-4">
              <div className="text-sm text-muted mb-2">Исходящие</div>
              {outgoing.length === 0 ? (
                <p className="text-xs text-muted">Пусто</p>
              ) : (
                outgoing.map((p) => (
                  <div key={p.id} className="text-sm py-1">
                    {getPlayerName(p)}
                  </div>
                ))
              )}
            </div>
            <div className="mb-4">
              <div className="text-sm text-muted mb-2">Входящие</div>
              {incoming.length === 0 ? (
                <p className="text-xs text-muted">Пусто</p>
              ) : (
                incoming.map((p) => (
                  <div key={p.id} className="text-sm py-1">
                    {getPlayerName(p)}
                  </div>
                ))
              )}
            </div>
            <div className="text-sm font-mono mb-2">
              Разница зарплат: {salaryDiff > 0 ? "+" : ""}{salaryDiff}%
            </div>
            {!validation.valid && validation.reason && (
              <p className="text-red-400 text-sm mb-3">{validation.reason}</p>
            )}
            <Button
              className="w-full"
              disabled={!validation.valid}
              onClick={executeTrade}
            >
              Подтвердить трейд
            </Button>

            <div className="mt-6 pt-4 border-t border-white/5">
              <div className="text-sm text-muted mb-2">Драфт-пики</div>
              <div className="flex gap-2">
                {club.draftPicks.map((pick, i) => (
                  <span key={i} className="bg-background px-2 py-1 rounded text-sm font-mono">
                    #{pick}
                  </span>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
