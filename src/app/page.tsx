"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { useGameStore } from "@/store/gameStore";
import { Button } from "@/components/ui/Button";

export default function HomePage() {
  const router = useRouter();
  const user = useGameStore((s) => s.user);

  useEffect(() => {
    if (user) router.replace("/dashboard");
  }, [user, router]);

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl"
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          NBA: <span className="text-accent">SECRET MANAGER</span>
        </h1>
        <p className="text-muted text-lg mb-8">
          Симулятор генменеджера. Вы видите только имена и зарплаты.
          Решения — на интуиции и стратегии.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/auth">
            <Button size="lg">Начать игру</Button>
          </Link>
        </div>
        <p className="text-xs text-muted mt-12">
          Все названия команд и имена изменены. Не аффилировано с NBA.
        </p>
      </motion.div>
    </div>
  );
}
