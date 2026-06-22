"use client";

import { useEffect } from "react";
import { useGameStore } from "@/store/gameStore";
import { getEventInterval } from "@/lib/events";

export function EventTicker() {
  const session = useGameStore((s) => s.session);
  const triggerRandomEvent = useGameStore((s) => s.triggerRandomEvent);
  const notifications = useGameStore((s) => s.notifications);
  const clearNotification = useGameStore((s) => s.clearNotification);

  useEffect(() => {
    if (!session || session.mode === "training_camp") return;
    const [min, max] = getEventInterval(session.mode);
    const schedule = () => {
      const delay = min + Math.random() * (max - min);
      return setTimeout(() => {
        triggerRandomEvent();
        timer = schedule();
      }, delay);
    };
    let timer = schedule();
    return () => clearTimeout(timer);
  }, [session, triggerRandomEvent]);

  if (notifications.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 space-y-2 max-w-sm">
      {notifications.slice(-3).map((n, i) => (
        <div
          key={i}
          className="bg-card border border-accent/30 rounded-lg px-4 py-3 text-sm shadow-lg flex justify-between gap-2"
        >
          <span>{n}</span>
          <button
            onClick={() => clearNotification(notifications.indexOf(n))}
            className="text-muted hover:text-white"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}
