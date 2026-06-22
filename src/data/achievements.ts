import type { Achievement } from "@/types";

const categories = {
  novice: { name: "Новичок", count: 5, coinRange: [10, 20] },
  trader: { name: "Торговец", count: 8, coinRange: [20, 70] },
  manager: { name: "Менеджер", count: 7, coinRange: [30, 60] },
  survivor: { name: "Выживший", count: 6, coinRange: [30, 100] },
  builder: { name: "Строитель", count: 6, coinRange: [30, 100] },
  compatibility: { name: "Совместимость", count: 6, coinRange: [30, 70] },
  hardcore: { name: "Хардкор", count: 5, coinRange: [20, 200] },
  legend: { name: "Легенда", count: 7, coinRange: [30, 150] },
  secret: { name: "Секретные", count: 5, coinRange: [30, 300] },
  development: { name: "Развитие", count: 5, coinRange: [40, 100] },
  draft: { name: "Драфт", count: 5, coinRange: [10, 150] },
  training: { name: "Тренировки", count: 6, coinRange: [10, 150] },
};

const icons = ["🏆", "⭐", "🎯", "💰", "🔥", "🤝", "📈", "🛡️", "🎲", "👑", "💎", "🚀"];

function buildAchievements(): Achievement[] {
  const list: Achievement[] = [];
  let id = 1;

  const templates: Record<string, string[]> = {
    novice: [
      "Создай первый клуб",
      "Заверши первую сессию",
      "Сделай первый трейд",
      "Посети тренировочный центр",
      "Получи ежедневный бонус",
    ],
    trader: [
      "Соверши 5 трейдов",
      "Соверши 10 трейдов",
      "Обменяй звезду",
      "Заключи сделку ±15% зарплат",
      "Трейд с 3+ игроками",
      "Обменяй ветерана",
      "Сделка без отказа",
      "Мастер переговоров: 25 трейдов",
    ],
    manager: [
      "Найми 5⭐ тренера",
      "Заполни весь персонал",
      "Power Score > 500",
      "Power Score > 1000",
      "Управляй 3 клубами",
      "Бюджет персонала без превышения",
      "Обнови арену до максимума",
    ],
    survivor: [
      "Переживи 5 событий",
      "Переживи травму звезды",
      "Восстановись после скандала",
      "10 сессий без удаления клуба",
      "Выживи в режиме MVP",
      "Пройди путь к чемпионству",
    ],
    builder: [
      "Арена уровня 5",
      "Раздевалка уровня 5",
      "Бренд уровня 3",
      "Инфраструктура максимум",
      "Построй империю: 5 клубов",
      "Потрать $100M на инфраструктуру",
    ],
    compatibility: [
      "Собери 3 друзей в одной команде",
      "Разведи 2 врагов",
      "Химия команды > 90%",
      "Лидер + 4 молодых",
      "Международный состав",
      "Без конфликтов за сезон",
    ],
    hardcore: [
      "Режим MVP: Power Score > 1500",
      "Championship Path: победа",
      "All-Star без травм",
      "0 отказов от игроков",
      "Хардкор: 50 сессий",
    ],
    legend: [
      "Power Score > 2000",
      "100 трейдов за карьеру",
      "50 сессий",
      "Все категории ачивок",
      "Топ-10 лидерборда",
      "Легенда: $10,000 заработано",
      "Hall of Fame менеджер",
    ],
    secret: [
      "Секретный ингредиент",
      "Теневой трейд",
      "Призрак лиги",
      "Невидимый MVP",
      "Ultimate Secret",
    ],
    development: [
      "Прокачай молодого до 80%",
      "3 игрока +2 потенциал",
      "Тренировка 10 сессий",
      "Development coach бонус",
      "Ветеран на пике формы",
    ],
    draft: [
      "Выбери в топ-4",
      "Драфт-снайпер: потенциал 90+",
      "5 драфтов за карьеру",
      "Лотерея: 1-й пик",
      "Драфт без ошибок",
    ],
    training: [
      "Первая тренировка",
      "3 игрока за сессию",
      "Attack 100%",
      "Defense 100%",
      "Полный прогресс игрока",
      "Тренировочный марафон: 20",
    ],
  };

  const secretHints = [
    "Попробуй найти 3 игроков с одним именем",
    "Сделай трейд в полночь",
    "Выбери самого дорогого новичка",
    "Не отвечай на пресс-конференции",
    "Собери всех лидеров",
  ];

  for (const [key, meta] of Object.entries(categories)) {
    const names = templates[key];
    for (let i = 0; i < meta.count; i++) {
      const isSecret = key === "secret";
      const coins =
        meta.coinRange[0] +
        Math.floor(
          ((meta.coinRange[1] - meta.coinRange[0]) * i) / Math.max(meta.count - 1, 1)
        );
      list.push({
        id: id++,
        name: names[i] ?? `${meta.name} ${i + 1}`,
        icon: icons[id % icons.length],
        category: meta.name,
        description: isSecret ? "Скрытое достижение" : names[i],
        condition: isSecret ? "secret_condition" : `${key}_${i + 1}`,
        points: 10 + i * 5,
        coins,
        isSecret,
        hint: isSecret ? secretHints[i] : undefined,
        progress: { current: 0, max: i + 1 },
      });
    }
  }

  return list;
}

export const ACHIEVEMENTS = buildAchievements();
