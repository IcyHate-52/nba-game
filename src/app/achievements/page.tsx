"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useGameStore } from "@/store/gameStore";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { ACHIEVEMENTS } from "@/data/achievements";

export default function AchievementsPage() {
  const router = useRouter();
  const user = useGameStore((s) => s.user);
  const [filter, setFilter] = useState<string>("all");

  useEffect(() => {
    if (!user) router.replace("/auth");
  }, [user, router]);

  const categories = useMemo(
    () => ["all", ...new Set(ACHIEVEMENTS.map((a) => a.category))],
    []
  );

  if (!user) return null;

  const filtered =
    filter === "all"
      ? ACHIEVEMENTS
      : ACHIEVEMENTS.filter((a) => a.category === filter);

  const unlockedCount = Object.values(user.achievements).filter((a) => a.unlocked).length;

  return (
    <div>
      <PageHeader
        title="Достижения"
        subtitle={`${unlockedCount} / ${ACHIEVEMENTS.length} разблокировано`}
      />

      <div className="flex gap-2 flex-wrap mb-6">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-3 py-1 rounded-full text-sm ${filter === cat ? "bg-accent text-white" : "bg-card text-muted"}`}
          >
            {cat === "all" ? "Все" : cat}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {filtered.map((ach) => {
          const progress = user.achievements[ach.id];
          const unlocked = progress?.unlocked;
          const current = progress?.progress ?? 0;
          const max = ach.progress?.max ?? 1;
          const showHint = ach.isSecret && current >= max * 0.5;

          return (
            <Card key={ach.id} className={unlocked ? "border-accent/30" : ""}>
              <div className="flex gap-3">
                <span className="text-2xl">{ach.icon}</span>
                <div className="flex-1">
                  <div className="font-bold flex items-center gap-2">
                    {ach.name}
                    {unlocked && <span className="text-accent text-xs">✓</span>}
                  </div>
                  <div className="text-xs text-muted">{ach.category}</div>
                  {!ach.isSecret && (
                    <p className="text-sm text-muted mt-1">{ach.description}</p>
                  )}
                  {ach.isSecret && (
                    <p className="text-sm text-muted mt-1">
                      Условие: ❓❓❓ (скрыто)
                    </p>
                  )}
                  <div className="mt-2">
                    <ProgressBar value={current} max={max} showPercent={false} />
                  </div>
                  {showHint && ach.hint && (
                    <p className="text-xs text-yellow-400 mt-2">💡 {ach.hint}</p>
                  )}
                  <div className="text-xs font-mono text-accent mt-2">
                    +${ach.coins} · {ach.points} pts
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
