import type { StoreItem } from "@/types";

export const STORE_ITEMS: StoreItem[] = [
  { id: "boost_ps", name: "Буст Power Score", description: "+50 к Power Score на сессию", cost: 100, icon: "📈", category: "boost" },
  { id: "boost_budget", name: "Спонсорский контракт", description: "+$20M к бюджету клуба", cost: 150, icon: "💼", category: "boost" },
  { id: "boost_training", name: "Премиум-тренировка", description: "+25% эффективность тренировок", cost: 80, icon: "🏋️", category: "boost" },
  { id: "scout_upgrade", name: "Улучшение скаута", description: "+1 подсказка на драфте", cost: 120, icon: "🔍", category: "utility" },
  { id: "logo_gold", name: "Золотой логотип", description: "Эксклюзивный пресет логотипа", cost: 50, icon: "✨", category: "cosmetic" },
  { id: "arena_boost", name: "Аренный апгрейд", description: "+3% домашний буст", cost: 200, icon: "🏟️", category: "boost" },
  { id: "event_shield", name: "Защита от событий", description: "Блок 1 негативного события", cost: 90, icon: "🛡️", category: "utility" },
  { id: "trade_insight", name: "Инсайт трейда", description: "Показать ±% совместимости зарплат", cost: 60, icon: "💡", category: "utility" },
];
