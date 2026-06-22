import type { Player } from "@/types";

function p(
  partial: Omit<
    Player,
    | "nationality"
    | "blackListTeams"
    | "isVeteran"
    | "morale"
    | "potentialGrowth"
    | "seasonsPlayed"
    | "training"
    | "formerTeams"
    | "compatibility"
  > &
    Partial<
      Pick<
        Player,
        | "nationality"
        | "blackListTeams"
        | "morale"
        | "potentialGrowth"
        | "training"
        | "formerTeams"
        | "compatibility"
      >
    >
): Player {
  const isVeteran = partial.age > 35;
  const potentialGrowth = partial.age <= 25 ? 2 : partial.age <= 34 ? 0 : -1;
  return {
    nationality: "США",
    blackListTeams: [],
    isVeteran,
    morale: partial.morale ?? 75,
    potentialGrowth: partial.potentialGrowth ?? potentialGrowth,
    seasonsPlayed: 0,
    training: partial.training ?? {
      attack: 50,
      defense: 50,
      threePoints: 40,
      speed: 50,
    },
    formerTeams: partial.formerTeams ?? [],
    compatibility: partial.compatibility ?? { friends: [], enemies: [] },
    ...partial,
  };
}

export const PLAYERS: Player[] = [
  // Звёзды (1-20)
  p({ id: 1, firstName: "Джаннис", lastName: "Адетокумбо", team: "Милуоки Олени", salary: 54_000_000, age: 30, isStar: true, isLeader: true, potential: 85, nationality: "Греция", blackListTeams: ["Юта Гармония", "Оклахома-Сити Гром"], compatibility: { friends: [7, 8, 21], enemies: [10, 11] } }),
  p({ id: 2, firstName: "Лейброн", lastName: "Джеймсон", team: "Лос-Анджелес Озера", salary: 50_000_000, age: 40, isStar: true, isLeader: true, potential: 70 }),
  p({ id: 3, firstName: "Стефан", lastName: "Карри", team: "Голден Стэйт Воины", salary: 48_000_000, age: 37, isStar: true, isLeader: true, potential: 72 }),
  p({ id: 4, firstName: "Кейвон", lastName: "Дюрант", team: "Финикс Солнце", salary: 51_000_000, age: 37, isStar: true, isLeader: false, potential: 70 }),
  p({ id: 5, firstName: "Джейлен", lastName: "Браунсон", team: "Бостон Кельты", salary: 60_000_000, age: 28, isStar: true, isLeader: false, potential: 82 }),
  p({ id: 6, firstName: "Джейсон", lastName: "Тейтум", team: "Бостон Кельты", salary: 35_000_000, age: 27, isStar: true, isLeader: true, potential: 85 }),
  p({ id: 7, firstName: "Лука", lastName: "Дончич", team: "Даллас Ковбои", salary: 43_000_000, age: 26, isStar: true, isLeader: true, potential: 90, nationality: "Словения" }),
  p({ id: 8, firstName: "Никола", lastName: "Йокич", team: "Денвер Самородки", salary: 54_000_000, age: 30, isStar: true, isLeader: true, potential: 88, nationality: "Сербия" }),
  p({ id: 9, firstName: "Шей", lastName: "Гилджес-Александер", team: "Оклахома-Сити Гром", salary: 37_000_000, age: 27, isStar: true, isLeader: true, potential: 86, nationality: "Канада" }),
  p({ id: 10, firstName: "Джоэл", lastName: "Эмбид", team: "Филадельфия Колонисты", salary: 51_000_000, age: 31, isStar: true, isLeader: true, potential: 80, nationality: "Кamerун" }),
  p({ id: 11, firstName: "Энтони", lastName: "Дэвис", team: "Даллас Ковбои", salary: 43_000_000, age: 32, isStar: true, isLeader: false, potential: 78 }),
  p({ id: 12, firstName: "Донован", lastName: "Митчелл", team: "Кливленд Рыцари", salary: 36_000_000, age: 28, isStar: true, isLeader: true, potential: 82 }),
  p({ id: 13, firstName: "Джейлен", lastName: "Бraун", team: "Бостон Кельты", salary: 60_000_000, age: 28, isStar: true, isLeader: false, potential: 84 }),
  p({ id: 14, firstName: "Бэм", lastName: "Адеbayo", team: "Майами Жара", salary: 35_000_000, age: 28, isStar: true, isLeader: false, potential: 80 }),
  p({ id: 15, firstName: "Тайрис", lastName: "Халибертон", team: "Индиана Спурт", salary: 26_000_000, age: 25, isStar: true, isLeader: true, potential: 88 }),
  p({ id: 16, firstName: "Дэvin", lastName: "Букер", team: "Финикс Солнце", salary: 36_000_000, age: 28, isStar: true, isLeader: true, potential: 82 }),
  p({ id: 17, firstName: "Энтони", lastName: "Эдвардс", team: "Миннесота Волки", salary: 42_000_000, age: 24, isStar: true, isLeader: true, potential: 92 }),
  p({ id: 18, firstName: "Паolo", lastName: "Банкero", team: "Орландо Чародеи", salary: 22_000_000, age: 22, isStar: true, isLeader: true, potential: 78 }),
  p({ id: 19, firstName: "Карim", lastName: "Тaунs", team: "Нью-Йорк Рыцари", salary: 50_000_000, age: 29, isStar: true, isLeader: false, potential: 80 }),
  p({ id: 20, firstName: "Джейlen", lastName: "Брансон", team: "Нью-Йорк Рыцари", salary: 26_000_000, age: 28, isStar: true, isLeader: true, potential: 82 }),
  // Второй эшелон (21-40)
  p({ id: 21, firstName: "Джимmi", lastName: "Батлер", team: "Майами Жара", salary: 48_000_000, age: 35, isStar: true, isLeader: true, potential: 72 }),
  p({ id: 22, firstName: "Крис", lastName: "Миддлтон", team: "Милуоки Олени", salary: 31_000_000, age: 33, isStar: false, isLeader: false, potential: 70 }),
  p({ id: 23, firstName: "Брук", lastName: "Лопес", team: "Милуоки Олени", salary: 24_000_000, age: 36, isStar: false, isLeader: false, potential: 65 }),
  p({ id: 24, firstName: "Джеймs", lastName: "Харден", team: "Лос-Анджелес Волны", salary: 35_000_000, age: 35, isStar: true, isLeader: false, potential: 68 }),
  p({ id: 25, firstName: "Кавай", lastName: "Леонард", team: "Лос-Анджелес Волны", salary: 49_000_000, age: 33, isStar: true, isLeader: true, potential: 75 }),
  p({ id: 26, firstName: "Пол", lastName: "Джордж", team: "Филадельфия Колонисты", salary: 49_000_000, age: 34, isStar: true, isLeader: false, potential: 72 }),
  p({ id: 27, firstName: "Зайon", lastName: "Уильямсон", team: "Нью-Орлеан Пеликаны", salary: 37_000_000, age: 24, isStar: true, isLeader: false, potential: 70 }),
  p({ id: 28, firstName: "Брэндon", lastName: "Ингрэм", team: "Нью-Орлеан Пеликаны", salary: 34_000_000, age: 27, isStar: false, isLeader: false, potential: 72 }),
  p({ id: 29, firstName: "Трэй", lastName: "Янг", team: "Атланта Ястребы", salary: 40_000_000, age: 26, isStar: true, isLeader: true, potential: 78 }),
  p({ id: 30, firstName: "Дe'Аарon", lastName: "Фокс", team: "Сакраменто Короли", salary: 34_000_000, age: 27, isStar: true, isLeader: true, potential: 76 }),
  p({ id: 31, firstName: "Домантas", lastName: "Сабонис", team: "Сакраменто Короли", salary: 30_000_000, age: 28, isStar: true, isLeader: false, potential: 74, nationality: "Литва" }),
  p({ id: 32, firstName: "Скотти", lastName: "Барнс", team: "Торонто Хищники", salary: 22_000_000, age: 23, isStar: true, isLeader: true, potential: 80, nationality: "Канада" }),
  p({ id: 33, firstName: "Фред", lastName: "Ванvлит", team: "Хьюстон Ракеты", salary: 43_000_000, age: 31, isStar: false, isLeader: true, potential: 70 }),
  p({ id: 34, firstName: "Эл", lastName: "Хорфорд", team: "Бостон Кельты", salary: 15_000_000, age: 38, isStar: false, isLeader: true, potential: 60, nationality: "Доминикана" }),
  p({ id: 35, firstName: "Джru", lastName: "Холидей", team: "Бостон Кельты", salary: 37_000_000, age: 34, isStar: false, isLeader: false, potential: 68 }),
  p({ id: 36, firstName: "Микal", lastName: "Бриджes", team: "Нью-Йорк Рыцари", salary: 23_000_000, age: 28, isStar: false, isLeader: false, potential: 72 }),
  p({ id: 37, firstName: "Ди Эй", lastName: "Расселл", team: "Лос-Анджелес Озера", salary: 18_000_000, age: 29, isStar: false, isLeader: false, potential: 68 }),
  p({ id: 38, firstName: "Рui", lastName: "Хатimura", team: "Лос-Анджелес Озера", salary: 17_000_000, age: 27, isStar: false, isLeader: false, potential: 66, nationality: "Япония" }),
  p({ id: 39, firstName: "Аарon", lastName: "Гордon", team: "Денвер Самородки", salary: 23_000_000, age: 29, isStar: false, isLeader: false, potential: 70 }),
  p({ id: 40, firstName: "Джamal", lastName: "Мюррей", team: "Денвер Самородки", salary: 36_000_000, age: 28, isStar: false, isLeader: false, potential: 72, nationality: "Канада" }),
  // Молодые таланты (41-60)
  p({ id: 41, firstName: "Джейlen", lastName: "Уильямс", team: "Оклахома-Сити Гром", salary: 18_000_000, age: 24, isStar: false, isLeader: false, potential: 78 }),
  p({ id: 42, firstName: "Чet", lastName: "Холмgрен", team: "Оклахома-Сити Гром", salary: 19_000_000, age: 23, isStar: false, isLeader: false, potential: 75 }),
  p({ id: 43, firstName: "Дариus", lastName: "Гарленд", team: "Кливленд Рыцари", salary: 34_000_000, age: 25, isStar: false, isLeader: false, potential: 76 }),
  p({ id: 44, firstName: "Эvan", lastName: "Мобли", team: "Кливленд Рыцари", salary: 22_000_000, age: 23, isStar: false, isLeader: false, potential: 72 }),
  p({ id: 45, firstName: "Джarrett", lastName: "Алlen", team: "Кливленд Рыцари", salary: 20_000_000, age: 27, isStar: false, isLeader: false, potential: 68 }),
  p({ id: 46, firstName: "Никolас", lastName: "Клакс", team: "Бруклин Сети", salary: 12_000_000, age: 25, isStar: false, isLeader: false, potential: 74 }),
  p({ id: 47, firstName: "Кobi", lastName: "Сандфорд", team: "Атlanта Ястребы", salary: 8_000_000, age: 21, isStar: false, isLeader: false, potential: 80 }),
  p({ id: 48, firstName: "Джalen", lastName: "Дурan", team: "Мемфис Медведи", salary: 9_000_000, age: 22, isStar: false, isLeader: false, potential: 82 }),
  p({ id: 49, firstName: "Бenedict", lastName: "Матурin", team: "Индиана Спурт", salary: 7_000_000, age: 22, isStar: false, isLeader: false, potential: 79 }),
  p({ id: 50, firstName: "Джabari", lastName: "Смит", team: "Хьюстон Ракеты", salary: 10_000_000, age: 22, isStar: false, isLeader: false, potential: 77 }),
  p({ id: 51, firstName: "Скut", lastName: "Хендерson", team: "Портленд Первопроходцы", salary: 9_000_000, age: 21, isStar: false, isLeader: false, potential: 81 }),
  p({ id: 52, firstName: "Бrandon", lastName: "Миллер", team: "Шарлотт Шершни", salary: 10_000_000, age: 22, isStar: false, isLeader: false, potential: 83 }),
  p({ id: 53, firstName: "Аmen", lastName: "Тompson", team: "Хьюстон Ракеты", salary: 9_500_000, age: 22, isStar: false, isLeader: false, potential: 78 }),
  p({ id: 54, firstName: "Оsten", lastName: "Тompson", team: "Хьюстон Ракеты", salary: 9_500_000, age: 22, isStar: false, isLeader: false, potential: 76 }),
  p({ id: 55, firstName: "Кai", lastName: "Джones", team: "Сан-Антонио Шпоры", salary: 7_500_000, age: 20, isStar: false, isLeader: false, potential: 84 }),
  p({ id: 56, firstName: "Пaolo", lastName: "Бanchero", team: "Орландо Чародеи", salary: 11_000_000, age: 22, isStar: false, isLeader: false, potential: 85 }),
  p({ id: 57, firstName: "Фranz", lastName: "Вagner", team: "Орландо Чародеи", salary: 8_000_000, age: 23, isStar: false, isLeader: false, potential: 80, nationality: "Германия" }),
  p({ id: 58, firstName: "Джalen", lastName: "Грин", team: "Хьюстон Ракеты", salary: 13_000_000, age: 23, isStar: false, isLeader: false, potential: 79 }),
  p({ id: 59, firstName: "Аlvin", lastName: "Шarpe", team: "Портленд Первопроходцы", salary: 6_000_000, age: 21, isStar: false, isLeader: false, potential: 75 }),
  p({ id: 60, firstName: "Джordan", lastName: "Пoole", team: "Вашington Волшебники", salary: 14_000_000, age: 25, isStar: false, isLeader: false, potential: 73 }),
];

export function getPlayerById(id: number): Player | undefined {
  return PLAYERS.find((pl) => pl.id === id);
}

export function getPlayersByTeam(team: string): Player[] {
  return PLAYERS.filter((pl) => pl.team === team);
}

export function formatSalary(salary: number): string {
  if (salary >= 1_000_000) return `$${(salary / 1_000_000).toFixed(1)}M`;
  return `$${salary.toLocaleString("ru-RU")}`;
}

export function getPlayerName(player: Player): string {
  return `${player.firstName} ${player.lastName}`;
}
