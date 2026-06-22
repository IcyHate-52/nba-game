"use client";

import { useEffect, useMemo, useRef } from "react";
import { useRouter } from "next/navigation";
import { useVirtualizer } from "@tanstack/react-virtual";
import { useGameStore } from "@/store/gameStore";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/Card";
import { generateLeaderboard } from "@/lib/economy";

export default function LeaderboardPage() {
  const router = useRouter();
  const user = useGameStore((s) => s.user);
  const parentRef = useRef<HTMLDivElement>(null);

  const entries = useMemo(() => generateLeaderboard(1000), []);

  const rowVirtualizer = useVirtualizer({
    count: entries.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 52,
    overscan: 10,
  });

  useEffect(() => {
    if (!user) router.replace("/auth");
  }, [user, router]);

  if (!user) return null;

  return (
    <div>
      <PageHeader title="Лидерборд" subtitle="Топ-1000 менеджеров" />

      <Card>
        <div className="grid grid-cols-4 gap-2 text-xs text-muted font-medium px-3 pb-2 border-b border-white/5">
          <span>#</span>
          <span>Менеджер</span>
          <span>Клуб</span>
          <span className="text-right">Power Score</span>
        </div>
        <div ref={parentRef} className="h-[600px] overflow-auto">
          <div
            style={{ height: `${rowVirtualizer.getTotalSize()}px`, position: "relative" }}
          >
            {rowVirtualizer.getVirtualItems().map((virtualRow) => {
              const entry = entries[virtualRow.index];
              return (
                <div
                  key={virtualRow.index}
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: `${virtualRow.size}px`,
                    transform: `translateY(${virtualRow.start}px)`,
                  }}
                  className="grid grid-cols-4 gap-2 items-center px-3 border-b border-white/5 text-sm"
                >
                  <span className="text-muted">{entry.rank}</span>
                  <span>{entry.playerName}</span>
                  <span className="text-muted truncate">{entry.clubName}</span>
                  <span className="font-mono text-accent text-right">{entry.powerScore}</span>
                </div>
              );
            })}
          </div>
        </div>
      </Card>
    </div>
  );
}
