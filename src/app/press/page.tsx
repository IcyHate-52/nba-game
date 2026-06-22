"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useGameStore } from "@/store/gameStore";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PRESS_SCENARIOS } from "@/data/press-scenarios";

export default function PressPage() {
  const router = useRouter();
  const user = useGameStore((s) => s.user);
  const pressScenarioId = useGameStore((s) => s.pressScenarioId);
  const lastResult = useGameStore((s) => s.lastResult);
  const answerPress = useGameStore((s) => s.answerPress);
  const [timer, setTimer] = useState(10);
  const [answered, setAnswered] = useState(false);

  const scenario = PRESS_SCENARIOS.find((s) => s.id === pressScenarioId);

  useEffect(() => {
    if (!user) router.replace("/auth");
    else if (!pressScenarioId && lastResult?.verdict) router.replace("/result");
    else if (!pressScenarioId && !lastResult) router.replace("/dashboard");
  }, [user, pressScenarioId, lastResult, router]);

  useEffect(() => {
    if (answered || !scenario) return;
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
  }, [answered, scenario]);

  useEffect(() => {
    if (timer === 0 && !answered && scenario) {
      setAnswered(true);
      answerPress("A");
      setTimeout(() => router.push("/result"), 500);
    }
  }, [timer, answered, scenario, answerPress, router]);

  const handleAnswer = (option: "A" | "B") => {
    if (answered) return;
    setAnswered(true);
    answerPress(option);
    setTimeout(() => router.push("/result"), 500);
  };

  if (!scenario) return null;

  return (
    <div className="max-w-2xl mx-auto">
      <PageHeader title="Пресс-конференция" subtitle="10 секунд на ответ" />

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <Card>
          <div className="text-center mb-2">
            <span className={`font-mono text-2xl ${timer <= 3 ? "text-red-400" : "text-accent"}`}>
              {timer}
            </span>
          </div>
          <blockquote className="text-lg italic border-l-4 border-accent pl-4 mb-8">
            «{scenario.question}»
          </blockquote>
          <div className="grid gap-4">
            <Button
              variant="secondary"
              className="text-left h-auto py-4 whitespace-normal"
              onClick={() => handleAnswer("A")}
              disabled={answered}
            >
              <span className="font-bold mr-2">А)</span>
              {scenario.optionA.text}
              <span className="block text-xs text-muted mt-1">
                Мораль {scenario.optionA.morale > 0 ? "+" : ""}{scenario.optionA.morale}% ·
                Бюджет {scenario.optionA.budget > 0 ? "+" : ""}{scenario.optionA.budget}%
              </span>
            </Button>
            <Button
              variant="secondary"
              className="text-left h-auto py-4 whitespace-normal"
              onClick={() => handleAnswer("B")}
              disabled={answered}
            >
              <span className="font-bold mr-2">Б)</span>
              {scenario.optionB.text}
              <span className="block text-xs text-muted mt-1">
                Мораль {scenario.optionB.morale > 0 ? "+" : ""}{scenario.optionB.morale}% ·
                Бюджет {scenario.optionB.budget > 0 ? "+" : ""}{scenario.optionB.budget}%
              </span>
            </Button>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
