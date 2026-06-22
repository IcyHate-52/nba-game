import type { Coach } from "@/types";
import { TEAMS } from "./teams";

const COACH_DATA: Omit<Coach, "id" | "team">[] = [
  { role: "head_coach", name: "Эрик Шпoэльстра", level: 5, bonus: 20, cost: 35_000_000, description: "Мастер тактической гибкости и адаптации", specialty: "defense" },
  { role: "head_coach", name: "Джо Мазулла", level: 4, bonus: 15, cost: 25_000_000, description: "Молодой талант с агрессивной защитой", specialty: "defense" },
  { role: "head_coach", name: "Жacques Вaughn", level: 3, bonus: 10, cost: 18_000_000, description: "Специалист по развитию молодых игроков", specialty: "development" },
  { role: "head_coach", name: "Стив Клиfford", level: 3, bonus: 10, cost: 16_000_000, description: "Защитный гуру с упором на дисциплину", specialty: "defense" },
  { role: "head_coach", name: "Билл Донован", level: 4, bonus: 14, cost: 22_000_000, description: "Офensive mind с глубоким playbook", specialty: "offense" },
  { role: "head_coach", name: "Кen Atkinson", level: 4, bonus: 13, cost: 20_000_000, description: "Развивает атакующий потенциал команды", specialty: "offense" },
  { role: "head_coach", name: "Джейсон Кidd", level: 4, bonus: 14, cost: 24_000_000, description: "Легенда с пониманием игры", specialty: "offense" },
  { role: "head_coach", name: "Мichael Мalone", level: 5, bonus: 18, cost: 32_000_000, description: "Чемпионский опыт и тактическое мастерство", specialty: "offense" },
  { role: "head_coach", name: "Мonty Williams", level: 3, bonus: 11, cost: 17_000_000, description: "Мотиватор с фокусом на культуру", specialty: "development" },
  { role: "head_coach", name: "Стив Кerr", level: 5, bonus: 20, cost: 34_000_000, description: "Системный тренер с чемпионским ДНК", specialty: "offense" },
  { role: "head_coach", name: "Иme Udoka", level: 4, bonus: 15, cost: 23_000_000, description: "Жёсткая защита и физический баскетбол", specialty: "defense" },
  { role: "head_coach", name: "Рick Carlisle", level: 5, bonus: 17, cost: 28_000_000, description: "Ветеран с глубоким тактическим багажом", specialty: "offense" },
  { role: "head_coach", name: "Тyronn Lue", level: 4, bonus: 16, cost: 26_000_000, description: "Playoff-специалист и тактик", specialty: "offense" },
  { role: "head_coach", name: "Darvin Ham", level: 3, bonus: 10, cost: 15_000_000, description: "Энергичный лидер раздевалки", specialty: "development" },
  { role: "head_coach", name: "Taylor Jenkins", level: 3, bonus: 11, cost: 16_000_000, description: "Аналитик с современным подходом", specialty: "development" },
  { role: "head_coach", name: "Эrik Spoelstra", level: 5, bonus: 20, cost: 35_000_000, description: "Мастер адаптации и развития", specialty: "defense" },
  { role: "head_coach", name: "Дoc Rivers", level: 4, bonus: 14, cost: 22_000_000, description: "Опытный наставник ветеранов", specialty: "defense" },
  { role: "head_coach", name: "Chris Finch", level: 4, bonus: 13, cost: 19_000_000, description: "Современная атака через pick-and-roll", specialty: "offense" },
  { role: "head_coach", name: "Willie Green", level: 3, bonus: 9, cost: 14_000_000, description: "Развивает молодое ядро", specialty: "development" },
  { role: "head_coach", name: "Tom Thibodeau", level: 4, bonus: 15, cost: 21_000_000, description: "Железная защита и дисциплина", specialty: "defense" },
  { role: "head_coach", name: "Mark Daigneault", level: 4, bonus: 14, cost: 18_000_000, description: "Гений развития молодых звёзд", specialty: "development" },
  { role: "head_coach", name: "Jamahl Mosley", level: 3, bonus: 10, cost: 15_000_000, description: "Позитивная энергия и рост", specialty: "development" },
  { role: "head_coach", name: "Nick Nurse", level: 4, bonus: 15, cost: 23_000_000, description: "Экспериментатор с чемпионским опытом", specialty: "defense" },
  { role: "head_coach", name: "Frank Vogel", level: 4, bonus: 13, cost: 20_000_000, description: "Защитная система и структура", specialty: "defense" },
  { role: "head_coach", name: "Chauncey Billups", level: 3, bonus: 11, cost: 16_000_000, description: "Лидерство и понимание клича", specialty: "offense" },
  { role: "head_coach", name: "Mike Brown", level: 4, bonus: 14, cost: 21_000_000, description: "Coach of the Year материал", specialty: "defense" },
  { role: "head_coach", name: "Gregg Popovich", level: 5, bonus: 19, cost: 30_000_000, description: "Легенда баскетбола и наставник", specialty: "development" },
  { role: "head_coach", name: "Darko Rajakovic", level: 3, bonus: 10, cost: 14_000_000, description: "Европейская школа и развитие", specialty: "development" },
  { role: "head_coach", name: "Will Hardy", level: 3, bonus: 9, cost: 13_000_000, description: "Молодой тренер с аналитическим умом", specialty: "development" },
  { role: "head_coach", name: "Wes Unseld Jr.", level: 2, bonus: 7, cost: 10_000_000, description: "Начинающий специалист", specialty: "development" },
];

export const COACHES: Coach[] = COACH_DATA.map((coach, i) => ({
  ...coach,
  id: i + 1,
  team: TEAMS[i],
}));

export function getCoachById(id: number): Coach | undefined {
  return COACHES.find((c) => c.id === id);
}
