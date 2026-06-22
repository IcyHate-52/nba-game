"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useGameStore } from "@/store/gameStore";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ARENAS, LOCKER_ROOMS, LOGO_PRESETS, STAFF_ROLES } from "@/types";
import { COACHES } from "@/data/coaches";
import { formatMoney } from "@/lib/events";

export default function ClubPage() {
  const router = useRouter();
  const user = useGameStore((s) => s.user);
  const currentClubId = useGameStore((s) => s.currentClubId);
  const updateClub = useGameStore((s) => s.updateClub);
  const hireStaff = useGameStore((s) => s.hireStaff);
  const getCurrentClub = useGameStore((s) => s.getCurrentClub);

  useEffect(() => {
    if (!user) router.replace("/auth");
    else if (!currentClubId && user.clubs[0]) {
      useGameStore.getState().setCurrentClub(user.clubs[0].id);
    }
  }, [user, currentClubId, router]);

  const club = getCurrentClub();
  if (!user || !club) {
    return (
      <div className="text-center text-muted mt-20">
        <p>Сначала создайте клуб на главной странице</p>
        <Button className="mt-4" onClick={() => router.push("/dashboard")}>
          На главную
        </Button>
      </div>
    );
  }

  const coach = COACHES.find((c) => c.id === club.coachId);

  return (
    <div>
      <PageHeader title="Управление клубом" subtitle={club.name} />

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="font-bold mb-4">Основные настройки</h2>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-muted">Название команды</label>
              <input
                value={club.name}
                maxLength={30}
                onChange={(e) => updateClub(club.id, { name: e.target.value })}
                className="w-full mt-1 bg-background border border-white/10 rounded-lg px-3 py-2 outline-none focus:border-accent"
              />
            </div>
            <div>
              <label className="text-sm text-muted">Логотип</label>
              <div className="flex gap-2 mt-2 flex-wrap">
                {LOGO_PRESETS.map((l) => (
                  <button
                    key={l.id}
                    onClick={() => updateClub(club.id, { logoId: l.id })}
                    className={`w-10 h-10 rounded-lg text-xl ${club.logoId === l.id ? "ring-2 ring-accent" : "bg-background"}`}
                  >
                    {l.emoji}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-muted">Основной цвет</label>
                <input
                  type="color"
                  value={club.primaryColor}
                  onChange={(e) => updateClub(club.id, { primaryColor: e.target.value })}
                  className="w-full h-10 mt-1 rounded cursor-pointer"
                />
              </div>
              <div>
                <label className="text-sm text-muted">Доп. цвет</label>
                <input
                  type="color"
                  value={club.secondaryColor}
                  onChange={(e) => updateClub(club.id, { secondaryColor: e.target.value })}
                  className="w-full h-10 mt-1 rounded cursor-pointer"
                />
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <h2 className="font-bold mb-4">Инфраструктура</h2>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-muted">Арена (домашний буст)</label>
              <select
                value={club.arenaId}
                onChange={(e) => updateClub(club.id, { arenaId: Number(e.target.value) })}
                className="w-full mt-1 bg-background border border-white/10 rounded-lg px-3 py-2"
              >
                {ARENAS.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name} (+{a.boost}%)
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm text-muted">Раздевалка (командный дух)</label>
              <select
                value={club.lockerRoomId}
                onChange={(e) => updateClub(club.id, { lockerRoomId: Number(e.target.value) })}
                className="w-full mt-1 bg-background border border-white/10 rounded-lg px-3 py-2"
              >
                {LOCKER_ROOMS.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.name} (+{l.boost}%)
                  </option>
                ))}
              </select>
            </div>
            <div className="text-sm text-muted">
              Бюджет клуба: <span className="font-mono text-white">{formatMoney(club.budget)}</span>
            </div>
            <div className="text-sm text-muted">
              Бюджет персонала:{" "}
              <span className="font-mono text-white">
                {formatMoney(club.staffBudgetUsed)} / {formatMoney(club.staffBudget)}
              </span>
              {club.staffBudgetUsed > club.staffBudget && (
                <span className="text-red-400 ml-2">⚠️ Превышен!</span>
              )}
            </div>
          </div>
        </Card>

        <Card className="lg:col-span-2">
          <h2 className="font-bold mb-4">Персонал (8 ролей, 1–5⭐)</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {STAFF_ROLES.map((role, idx) => {
              const hired = club.staff.find((s) => s.role === role);
              return (
                <div key={role} className="bg-background rounded-lg p-3">
                  <div className="font-medium text-sm">{role}</div>
                  {hired ? (
                    <div className="text-accent text-sm mt-1">{"⭐".repeat(hired.level)}</div>
                  ) : (
                    <div className="text-muted text-xs mt-1">Не нанят</div>
                  )}
                  <div className="flex gap-1 mt-2">
                    {([1, 2, 3, 4, 5] as const).map((lvl) => (
                      <button
                        key={lvl}
                        onClick={() => hireStaff(club.id, idx, lvl)}
                        className="text-xs px-2 py-1 bg-card rounded hover:bg-accent/20"
                      >
                        {lvl}⭐
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {coach && (
          <Card className="lg:col-span-2">
            <h2 className="font-bold mb-2">Главный тренер</h2>
            <div className="flex justify-between items-center">
              <div>
                <div className="font-semibold">{coach.name}</div>
                <div className="text-sm text-muted">{coach.description}</div>
              </div>
              <div className="text-right">
                <div className="text-accent">{"⭐".repeat(coach.level)}</div>
                <div className="text-sm font-mono">+{coach.bonus}%</div>
              </div>
            </div>
            <select
              value={club.coachId}
              onChange={(e) => updateClub(club.id, { coachId: Number(e.target.value) })}
              className="w-full mt-4 bg-background border border-white/10 rounded-lg px-3 py-2"
            >
              {COACHES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} — {c.team} ({c.specialty})
                </option>
              ))}
            </select>
          </Card>
        )}
      </div>
    </div>
  );
}
