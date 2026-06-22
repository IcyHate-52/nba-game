"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useGameStore } from "@/store/gameStore";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export default function AuthPage() {
  const router = useRouter();
  const login = useGameStore((s) => s.login);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [isRegister, setIsRegister] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    login(email, password, isRegister ? displayName : undefined);
    router.push("/dashboard");
  };

  return (
    <div className="max-w-md mx-auto mt-12">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <Card>
          <h1 className="text-2xl font-bold mb-6">
            {isRegister ? "Регистрация" : "Вход"}
          </h1>
          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegister && (
              <input
                type="text"
                placeholder="Имя менеджера"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full bg-background border border-white/10 rounded-lg px-4 py-2 focus:border-accent outline-none"
              />
            )}
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-background border border-white/10 rounded-lg px-4 py-2 focus:border-accent outline-none"
              required
            />
            <input
              type="password"
              placeholder="Пароль"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-background border border-white/10 rounded-lg px-4 py-2 focus:border-accent outline-none"
              required
            />
            <Button type="submit" className="w-full">
              {isRegister ? "Создать аккаунт" : "Войти"}
            </Button>
          </form>
          <button
            type="button"
            onClick={() => setIsRegister(!isRegister)}
            className="text-muted text-sm mt-4 hover:text-white w-full text-center"
          >
            {isRegister ? "Уже есть аккаунт? Войти" : "Нет аккаунта? Зарегистрироваться"}
          </button>
        </Card>
      </motion.div>
    </div>
  );
}
