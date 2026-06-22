"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { useGameStore } from "@/store/gameStore";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Modal } from "@/components/ui/Modal";
import { getDailyBonusAvailable } from "@/lib/economy";

export default function DashboardPage() {
  const router = useRouter();
  const user = useGameStore((s) => s.user);
  const createClub = useGameStore((s) => s.createClub);
  const deleteClub = useGameStore((s) => s.deleteClub);
  const setCurrentClub = useGameStore((s) => s.setCurrentClub);
  const claimDailyBonus = useGameStore((s) => s.claimDailyBonus);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [newClubName, setNewClubName] = useState("");

  useEffect(() => {
    if (!user) router.replace("/auth");
  }, [user, router]);

  if (!user) return null;

  const canClaimDaily = getDailyBonusAvailable(user.lastDailyBonus);

  const handleCreateClub = () => {
    if (!newClubName.trim()) return;
    createClub(newClubName.trim());
    setNewClubName("");
    router.push("/club");
  };

  const sections = [
    { href: "/training", label: "Тренировочный центр", icon: "🏋️" },
    { href: "/achievements", label: "Достижения", icon: "🏆" },
    { href: "/store", label: "Магазин", icon: "🛒" },
    { href: "/club", label: "Управление клубом", icon: "🏟️" },
    { href: "/leaderboard", label: "Лидерборд", icon: "📊" },
  ];

  return (
    <div>
      <PageHeader
        title={`Привет, ${user.displayName}`}
        subtitle={`Баланс: $${user.balance} · Сессий: ${user.totalSessions} · Трейдов: ${user.totalTrades}`}
        action={
          canClaimDaily ? (
            <Button onClick={claimDailyBonus} variant="secondary">
              Ежедневный бонус +$10
            </Button>
          ) : undefined
        }
      />

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <Card>
          <h2 className="font-bold mb-4">Мои клубы</h2>
          {user.clubs.length === 0 ? (
            <p className="text-muted text-sm">У вас пока нет клубов</p>
          ) : (
            <div className="space-y-3">
              {user.clubs.map((club) => (
                <motion.div
                  key={club.id}
                  whileHover={{ x: 4 }}
                  className="flex items-center justify-between bg-background rounded-lg p-3"
                >
                  <div>
                    <div className="font-semibold">{club.name}</div>
                    <div className="text-sm text-muted font-mono">
                      PS: {club.powerScore} · Игроков: {club.playerIds.length}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={() => {
                        setCurrentClub(club.id);
                        router.push("/lobby");
                      }}
                    >
                      Играть
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => setDeleteId(club.id)}>
                      🗑
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
          <div className="mt-4 flex gap-2">
            <input
              value={newClubName}
              onChange={(e) => setNewClubName(e.target.value.slice(0, 30))}
              placeholder="Название клуба (макс. 30)"
              className="flex-1 bg-background border border-white/10 rounded-lg px-3 py-2 text-sm outline-none focus:border-accent"
            />
            <Button onClick={handleCreateClub}>Создать клуб</Button>
          </div>
        </Card>

        <Card>
          <h2 className="font-bold mb-4">Разделы</h2>
          <div className="grid grid-cols-2 gap-3">
            {sections.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="bg-background rounded-lg p-4 hover:border-accent/30 border border-transparent transition-colors"
              >
                <div className="text-2xl mb-1">{s.icon}</div>
                <div className="text-sm font-medium">{s.label}</div>
              </Link>
            ))}
          </div>
        </Card>
      </div>

      <Modal
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        title="Удалить клуб?"
        confirmLabel="Удалить"
        danger
        onConfirm={() => {
          if (deleteId) deleteClub(deleteId);
          setDeleteId(null);
        }}
      >
        Это действие необратимо. Все данные клуба будут удалены.
      </Modal>
    </div>
  );
}
