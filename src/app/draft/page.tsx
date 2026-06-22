"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useGameStore } from "@/store/gameStore";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { DRAFT_PROSPECTS, getProspectName } from "@/data/draft-prospects";
import { formatMoney } from "@/lib/events";

export default function DraftPage() {
  const router = useRouter();
  const user = useGameStore((s) => s.user);
  const draftLotteryPicks = useGameStore((s) => s.draftLotteryPicks);
  const draftScreening = useGameStore((s) => s.draftScreening);
  const runDraftLottery = useGameStore((s) => s.runDraftLottery);
  const selectDraftProspect = useGameStore((s) => s.selectDraftProspect);
  const [step, setStep] = useState<"lottery" | "screening" | "pick">("lottery");
  const [animating, setAnimating] = useState(false);
  const [revealedBalls, setRevealedBalls] = useState<number[]>([]);
  const [timer, setTimer] = useState(120);

  useEffect(() => {
    if (!user) router.replace("/auth");
  }, [user, router]);

  useEffect(() => {
    if (step !== "pick") return;
    const interval = setInterval(() => {
      setTimer((t) => {
        if (t <= 1) {
          clearInterval(interval);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [step]);

  const screeningProspects = draftScreening
    .map((id) => DRAFT_PROSPECTS.find((p) => p.id === id))
    .filter(Boolean);

  const runLotteryAnimation = () => {
    setAnimating(true);
    runDraftLottery();
    setRevealedBalls([]);
    const picks = [1, 2, 3, 4];
    picks.forEach((_, i) => {
      setTimeout(() => {
        setRevealedBalls((prev) => [...prev, i + 1]);
        if (i === 3) {
          setAnimating(false);
          setTimeout(() => setStep("screening"), 1000);
        }
      }, (i + 1) * 800);
    });
  };

  if (!user) return null;

  return (
    <div>
      <PageHeader title="Драфт" subtitle="Лотерея → Скрининг → Выбор" />

      {step === "lottery" && (
        <Card className="text-center py-12">
          <h2 className="text-xl font-bold mb-4">Этап 1: Лотерея</h2>
          <p className="text-muted mb-6">14 шаров, выпадают 4 топ-пика</p>
          <div className="flex justify-center gap-4 mb-8">
            <AnimatePresence>
              {revealedBalls.map((ball) => (
                <motion.div
                  key={ball}
                  initial={{ scale: 0, y: -50 }}
                  animate={{ scale: 1, y: 0 }}
                  className="w-16 h-16 rounded-full bg-accent flex items-center justify-center font-bold text-xl"
                >
                  {draftLotteryPicks[ball - 1] ?? "?"}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          {!animating && revealedBalls.length === 0 && (
            <Button onClick={runLotteryAnimation}>Запустить лотерею</Button>
          )}
          {revealedBalls.length === 4 && (
            <Button onClick={() => setStep("screening")}>К скринингу</Button>
          )}
        </Card>
      )}

      {step === "screening" && (
        <Card>
          <h2 className="text-xl font-bold mb-4">Этап 2: Скрининг</h2>
          <p className="text-muted mb-6">Скаут прислал 5 кандидатов с подсказками</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {(screeningProspects.length > 0
              ? screeningProspects
              : DRAFT_PROSPECTS.slice(0, 5)
            ).map((p) =>
              p ? (
                <Card key={p.id}>
                  <div className="font-bold">{getProspectName(p)}</div>
                  <div className="text-sm text-muted">{p.position} · {p.college}</div>
                  <div className="text-sm">{p.age} лет · {p.height}</div>
                  <div className="flex gap-1 mt-2 flex-wrap">
                    {p.hints.map((h) => (
                      <span key={h} className="text-xs bg-background px-2 py-0.5 rounded">
                        {h}
                      </span>
                    ))}
                  </div>
                </Card>
              ) : null
            )}
          </div>
          <Button onClick={() => { setStep("pick"); if (draftScreening.length === 0) runDraftLottery(); }}>
            К выбору
          </Button>
        </Card>
      )}

      {step === "pick" && (
        <Card>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Этап 3: Выбор</h2>
            <span className={`font-mono ${timer < 30 ? "text-red-400" : "text-accent"}`}>
              {Math.floor(timer / 60)}:{String(timer % 60).padStart(2, "0")}
            </span>
          </div>
          <p className="text-muted mb-6 text-sm">
            Скрытые параметры: реальные статы и потенциал
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {(screeningProspects.length > 0
              ? screeningProspects
              : DRAFT_PROSPECTS.slice(0, 5)
            ).map((p) =>
              p ? (
                <Card key={p.id}>
                  <div className="font-bold text-lg">{getProspectName(p)}</div>
                  <div className="text-muted text-sm">{p.position} · {p.college}</div>
                  <div className="font-mono text-accent mt-2">{formatMoney(p.salary)}</div>
                  <Button
                    className="mt-3 w-full"
                    size="sm"
                    onClick={() => {
                      selectDraftProspect(p.id);
                      router.push("/dashboard");
                    }}
                  >
                    Выбрать
                  </Button>
                </Card>
              ) : null
            )}
          </div>
        </Card>
      )}
    </div>
  );
}
