"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useGameStore } from "@/store/gameStore";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export default function ResultPage() {
  const router = useRouter();
  const user = useGameStore((s) => s.user);
  const lastResult = useGameStore((s) => s.lastResult);
  const getCurrentClub = useGameStore((s) => s.getCurrentClub);

  useEffect(() => {
    if (!user) router.replace("/auth");
    else if (!lastResult?.verdict) router.replace("/dashboard");
  }, [user, lastResult, router]);

  if (!lastResult?.verdict) return null;

  const club = getCurrentClub();

  return (
    <div className="max-w-2xl mx-auto text-center">
      <PageHeader title="Результат сезона" subtitle={club?.name} />

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200 }}
      >
        <Card className="py-10">
          <div className="text-6xl font-mono font-bold text-accent mb-4">
            {lastResult.powerScore}
          </div>
          <div className="text-sm text-muted uppercase tracking-wider mb-6">
            Power Score
          </div>
          <p className="text-lg mb-8">{lastResult.verdict}</p>
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-background rounded-lg p-4">
              <div className="text-muted text-sm">Заработано</div>
              <div className="font-mono text-accent text-xl">+${lastResult.earnings}</div>
            </div>
            <div className="bg-background rounded-lg p-4">
              <div className="text-muted text-sm">Баланс</div>
              <div className="font-mono text-white text-xl">${user?.balance}</div>
            </div>
          </div>
          <div className="flex gap-4 justify-center">
            <Button onClick={() => router.push("/lobby")}>Новая сессия</Button>
            <Button variant="secondary" onClick={() => router.push("/dashboard")}>
              Главное меню
            </Button>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
