import type { PressScenario } from "@/types";

export const PRESS_SCENARIOS: PressScenario[] = [
  {
    id: 1,
    question: "Ваша команда проиграла 3 матча подряд. Это ваша вина или игроков?",
    optionA: { text: "Моя вина", morale: 5, budget: -5, chemistry: 3 },
    optionB: { text: "Игроки ленятся", morale: -10, budget: 5, chemistry: -10 },
  },
  {
    id: 2,
    question: "Слухи о трейде звезды. Подтверждаете?",
    optionA: { text: "Мы рассматриваем все варианты", morale: -5, budget: 0, chemistry: -5 },
    optionB: { text: "Это спекуляции", morale: 3, budget: 0, chemistry: 5 },
  },
  {
    id: 3,
    question: "Владелец требует немедленных результатов. Ваш ответ?",
    optionA: { text: "Мы на правильном пути", morale: 5, budget: -3, chemistry: 5 },
    optionB: { text: "Нужно время", morale: -3, budget: 5, chemistry: 0 },
  },
  {
    id: 4,
    question: "Фанаты недовольны последним трейдом. Комментарий?",
    optionA: { text: "Доверьтесь процессу", morale: 0, budget: 0, chemistry: 3 },
    optionB: { text: "Решение было взвешенным", morale: -5, budget: 3, chemistry: -3 },
  },
  {
    id: 5,
    question: "Молодой игрок просит больше минут. Поддержите публично?",
    optionA: { text: "Да, он заслуживает", morale: 8, budget: -2, chemistry: 5 },
    optionB: { text: "Решает тренер", morale: -5, budget: 2, chemistry: -5 },
  },
  {
    id: 6,
    question: "Критика за недостаток защиты. Что скажете?",
    optionA: { text: "Работаем над этим", morale: 3, budget: -5, chemistry: 5 },
    optionB: { text: "Атака — наш стиль", morale: -3, budget: 3, chemistry: -3 },
  },
  {
    id: 7,
    question: "Сезон завершён. Оцените свою работу?",
    optionA: { text: "Горжусь командой", morale: 10, budget: -5, chemistry: 10 },
    optionB: { text: "Есть над чем работать", morale: 0, budget: 5, chemistry: 0 },
  },
];

export const LIFE_EVENTS = [
  { type: "bar_injury" as const, label: "Травма в баре", description: "Выбыл на 3-6 недель, зарплата -40%" },
  { type: "illness" as const, label: "Болезнь", description: "Недоступен для трейда 60 сек" },
  { type: "social_scandal" as const, label: "Скандал в соцсетях", description: "Стоимость -30%" },
  { type: "child_birth" as const, label: "Рождение ребёнка", description: "Недоступен 90 сек, мораль +10%" },
  { type: "coach_conflict" as const, label: "Конфликт с тренером", description: "Стоимость -20% каждые 30 сек" },
  { type: "breakout_game" as const, label: "Прорывной матч", description: "Зарплата +25%" },
  { type: "legal_issues" as const, label: "Проблемы с законом", description: "Стоимость -90%" },
  { type: "personal_problems" as const, label: "Личные проблемы", description: "Мораль -30%" },
];
