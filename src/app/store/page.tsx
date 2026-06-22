"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useGameStore } from "@/store/gameStore";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { STORE_ITEMS } from "@/data/store-items";

export default function StorePage() {
  const router = useRouter();
  const user = useGameStore((s) => s.user);
  const purchaseStoreItem = useGameStore((s) => s.purchaseStoreItem);
  const purchasedItems = useGameStore((s) => s.purchasedItems);

  useEffect(() => {
    if (!user) router.replace("/auth");
  }, [user, router]);

  if (!user) return null;

  return (
    <div>
      <PageHeader
        title="Магазин"
        subtitle={`Ваш баланс: $${user.balance}`}
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {STORE_ITEMS.map((item) => {
          const owned = purchasedItems.includes(item.id);
          return (
            <Card key={item.id}>
              <div className="text-3xl mb-2">{item.icon}</div>
              <h3 className="font-bold">{item.name}</h3>
              <p className="text-sm text-muted mt-1 mb-4">{item.description}</p>
              <div className="flex justify-between items-center">
                <span className="font-mono text-accent">${item.cost}</span>
                <Button
                  size="sm"
                  disabled={owned || user.balance < item.cost}
                  onClick={() => purchaseStoreItem(item.id, item.cost)}
                >
                  {owned ? "Куплено" : "Купить"}
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
