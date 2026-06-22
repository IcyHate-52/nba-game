"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  Club,
  DifficultyMode,
  GameSession,
  Player,
  StaffMember,
  TrainingFocus,
  UserProfile,
} from "@/types";
import { DIFFICULTY_MODES, STAFF_ROLES } from "@/types";
import { PLAYERS, getPlayerById } from "@/data/players";
import { COACHES } from "@/data/coaches";
import { ACHIEVEMENTS } from "@/data/achievements";
import { PRESS_SCENARIOS } from "@/data/press-scenarios";
import { DRAFT_PROSPECTS } from "@/data/draft-prospects";
import {
  calculatePowerScore,
  calculateSessionEarnings,
  getClubPlayers,
  getVerdict,
} from "@/lib/powerScore";
import { validateTrade } from "@/lib/trade";
import {
  applyTraining,
  getTrainingCost,
  getTrainingGain,
} from "@/lib/training";
import { applyEventToPlayer, getRandomEvent } from "@/lib/events";
import { getDailyBonusAvailable } from "@/lib/economy";
import { getCoachById } from "@/data/coaches";

interface GameState {
  user: UserProfile | null;
  players: Player[];
  currentClubId: string | null;
  session: GameSession | null;
  lastResult: { powerScore: number; earnings: number; verdict: string } | null;
  notifications: string[];
  tradeOutgoing: number[];
  tradeIncoming: number[];
  activeEvent: string | null;
  pressScenarioId: number | null;
  draftLotteryPicks: number[];
  draftScreening: number[];
  purchasedItems: string[];

  login: (email: string, password: string, displayName?: string) => void;
  logout: () => void;
  claimDailyBonus: () => void;
  createClub: (name: string) => string;
  deleteClub: (id: string) => void;
  updateClub: (id: string, updates: Partial<Club>) => void;
  setCurrentClub: (id: string | null) => void;
  hireStaff: (clubId: string, roleIndex: number, level: 1 | 2 | 3 | 4 | 5) => void;
  startSession: (clubId: string, mode: DifficultyMode) => void;
  addToTradeOutgoing: (playerId: number) => void;
  addToTradeIncoming: (playerId: number) => void;
  removeFromTrade: (playerId: number, side: "out" | "in") => void;
  executeTrade: () => boolean;
  endSeason: () => void;
  answerPress: (option: "A" | "B") => void;
  trainPlayer: (playerId: number, focus: TrainingFocus) => boolean;
  runDraftLottery: () => void;
  selectDraftProspect: (prospectId: number) => void;
  purchaseStoreItem: (itemId: string, cost: number) => boolean;
  triggerRandomEvent: () => void;
  clearNotification: (index: number) => void;
  getCurrentClub: () => Club | undefined;
  updatePlayer: (playerId: number, updates: Partial<Player>) => void;
}

function createDefaultAchievements() {
  return Object.fromEntries(
    ACHIEVEMENTS.map((a) => [a.id, { unlocked: false, progress: 0 }])
  );
}

function createDefaultClub(name: string): Club {
  const defaultPlayers = PLAYERS.slice(0, 12).map((p) => p.id);
  return {
    id: crypto.randomUUID(),
    name: name.slice(0, 30),
    logoId: 1,
    primaryColor: "#E63946",
    secondaryColor: "#141B2B",
    arenaId: 1,
    lockerRoomId: 1,
    staff: [],
    playerIds: defaultPlayers,
    coachId: 1,
    budget: 150_000_000,
    staffBudget: 50_000_000,
    staffBudgetUsed: 0,
    powerScore: 0,
    tradesThisSeason: 0,
    sessionsPlayed: 0,
    leagueRank: 15,
    draftPicks: [1, 2],
    brandLevel: 1,
    popularity: 1,
    createdAt: Date.now(),
  };
}

function unlockAchievement(
  achievements: UserProfile["achievements"],
  id: number,
  user: UserProfile
): UserProfile {
  const ach = ACHIEVEMENTS.find((a) => a.id === id);
  if (!ach || achievements[id]?.unlocked) return user;
  const newAchievements = {
    ...achievements,
    [id]: { unlocked: true, progress: ach.progress?.max ?? 1 },
  };
  return { ...user, achievements: newAchievements, balance: user.balance + ach.coins };
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      user: null,
      players: PLAYERS,
      currentClubId: null,
      session: null,
      lastResult: null,
      notifications: [],
      tradeOutgoing: [],
      tradeIncoming: [],
      activeEvent: null,
      pressScenarioId: null,
      draftLotteryPicks: [],
      draftScreening: [],
      purchasedItems: [],

      login: (email, _password, displayName) => {
        set({
          user: {
            id: crypto.randomUUID(),
            email,
            displayName: displayName || email.split("@")[0],
            balance: 100,
            clubs: [],
            achievements: createDefaultAchievements(),
            totalSessions: 0,
            totalTrades: 0,
          },
        });
      },

      logout: () =>
        set({
          user: null,
          currentClubId: null,
          session: null,
        }),

      claimDailyBonus: () => {
        const { user } = get();
        if (!user || !getDailyBonusAvailable(user.lastDailyBonus)) return;
        const today = new Date().toISOString().split("T")[0];
        let updated: UserProfile = { ...user, balance: user.balance + 10, lastDailyBonus: today };
        updated = unlockAchievement(updated.achievements, 5, updated);
        set({ user: updated });
      },

      createClub: (name) => {
        const club = createDefaultClub(name);
        const { user } = get();
        if (!user) return club.id;
        const players = getClubPlayers(club);
        club.powerScore = calculatePowerScore(club, players, 1);
        let updated = {
          ...user,
          clubs: [...user.clubs, club],
        };
        updated = unlockAchievement(updated.achievements, 1, updated);
        set({ user: updated, currentClubId: club.id });
        return club.id;
      },

      deleteClub: (id) => {
        const { user, currentClubId } = get();
        if (!user) return;
        set({
          user: { ...user, clubs: user.clubs.filter((c) => c.id !== id) },
          currentClubId: currentClubId === id ? null : currentClubId,
        });
      },

      updateClub: (id, updates) => {
        const { user } = get();
        if (!user) return;
        const clubs = user.clubs.map((c) => {
          if (c.id !== id) return c;
          const updated = { ...c, ...updates };
          const players = getClubPlayers(updated);
          updated.powerScore = calculatePowerScore(
            updated,
            players,
            get().session?.difficultyMultiplier ?? 1
          );
          return updated;
        });
        set({ user: { ...user, clubs } });
      },

      setCurrentClub: (id) => set({ currentClubId: id }),

      hireStaff: (clubId, roleIndex, level) => {
        const { user } = get();
        if (!user) return;
        const cost = level * 5_000_000;
        const bonus = level * 3;
        const role = STAFF_ROLES[roleIndex];
        const member: StaffMember = { role, level, cost, bonus };

        const clubs = user.clubs.map((c) => {
          if (c.id !== clubId) return c;
          if (c.staffBudgetUsed + cost > c.staffBudget) return c;
          const existing = c.staff.findIndex((s) => s.role === role);
          const staff = [...c.staff];
          if (existing >= 0) staff[existing] = member;
          else staff.push(member);
          return {
            ...c,
            staff,
            staffBudgetUsed: c.staffBudgetUsed + cost,
          };
        });
        set({ user: { ...user, clubs } });
      },

      startSession: (clubId, mode) => {
        const club = get().user?.clubs.find((c) => c.id === clubId);
        if (!club) return;
        const stars = getClubPlayers(club).filter((p) => p.isStar);
        const sickStar = stars[Math.floor(Math.random() * stars.length)];
        set({
          session: {
            clubId,
            mode,
            difficultyMultiplier: DIFFICULTY_MODES[mode].multiplier,
            tradesCompleted: 0,
            eventsTriggered: [],
            trainingBonus: 0,
            chemistry: 1,
            compatibility: 1,
            startedAt: Date.now(),
            sickStarId: sickStar?.id,
          },
          tradeOutgoing: [],
          tradeIncoming: [],
          notifications: [],
          currentClubId: clubId,
        });
      },

      addToTradeOutgoing: (playerId) => {
        const { tradeOutgoing, tradeIncoming } = get();
        if (tradeOutgoing.includes(playerId)) return;
        set({
          tradeOutgoing: [...tradeOutgoing, playerId],
          tradeIncoming: tradeIncoming.filter((id) => id !== playerId),
        });
      },

      addToTradeIncoming: (playerId) => {
        const { tradeOutgoing, tradeIncoming } = get();
        if (tradeIncoming.includes(playerId)) return;
        set({
          tradeIncoming: [...tradeIncoming, playerId],
          tradeOutgoing: tradeOutgoing.filter((id) => id !== playerId),
        });
      },

      removeFromTrade: (playerId, side) => {
        if (side === "out") {
          set({ tradeOutgoing: get().tradeOutgoing.filter((id) => id !== playerId) });
        } else {
          set({ tradeIncoming: get().tradeIncoming.filter((id) => id !== playerId) });
        }
      },

      executeTrade: () => {
        const { user, currentClubId, tradeOutgoing, tradeIncoming, players, session } =
          get();
        if (!user || !currentClubId) return false;
        const club = user.clubs.find((c) => c.id === currentClubId);
        if (!club) return false;

        const outgoing = tradeOutgoing
          .map((id) => players.find((p) => p.id === id))
          .filter(Boolean) as Player[];
        const incoming = tradeIncoming
          .map((id) => players.find((p) => p.id === id))
          .filter(Boolean) as Player[];

        const validation = validateTrade(outgoing, incoming, club.name);
        if (!validation.valid) {
          set({
            notifications: [...get().notifications, validation.reason ?? "Ошибка трейда"],
          });
          return false;
        }

        const outIds = new Set(tradeOutgoing);
        const inIds = new Set(tradeIncoming);
        let newPlayerIds = club.playerIds.filter((id) => !outIds.has(id));
        newPlayerIds = [...newPlayerIds, ...tradeIncoming];

        const updatedPlayers = players.map((p) => {
          if (tradeOutgoing.includes(p.id)) {
            return { ...p, team: incoming[0]?.team ?? "Свободный агент" };
          }
          if (tradeIncoming.includes(p.id)) {
            return { ...p, team: club.name };
          }
          return p;
        });

        const updatedClub = {
          ...club,
          playerIds: newPlayerIds,
          tradesThisSeason: club.tradesThisSeason + 1,
        };
        const clubPlayers = getClubPlayers(updatedClub);
        updatedClub.powerScore = calculatePowerScore(
          updatedClub,
          clubPlayers,
          session?.difficultyMultiplier ?? 1
        );

        let updatedUser = {
          ...user,
          clubs: user.clubs.map((c) => (c.id === currentClubId ? updatedClub : c)),
          totalTrades: user.totalTrades + 1,
        };
        if (user.totalTrades === 0) {
          updatedUser = unlockAchievement(updatedUser.achievements, 3, updatedUser);
        }

        set({
          user: updatedUser,
          players: updatedPlayers,
          tradeOutgoing: [],
          tradeIncoming: [],
          session: session
            ? { ...session, tradesCompleted: session.tradesCompleted + 1 }
            : null,
          notifications: [...get().notifications, "Трейд успешно завершён!"],
        });
        return true;
      },

      endSeason: () => {
        const { user, session, currentClubId, players } = get();
        if (!user || !session || !currentClubId) return;
        const club = user.clubs.find((c) => c.id === currentClubId);
        if (!club || club.tradesThisSeason < 1) {
          set({
            notifications: [...get().notifications, "Нужен минимум 1 трейд для завершения сезона"],
          });
          return;
        }

        const clubPlayers = club.playerIds
          .map((id) => players.find((p) => p.id === id))
          .filter(Boolean) as Player[];
        const powerScore = calculatePowerScore(
          club,
          clubPlayers,
          session.difficultyMultiplier,
          session
        );
        const earnings = calculateSessionEarnings(powerScore, session.mode);

        set({
          pressScenarioId: PRESS_SCENARIOS[Math.floor(Math.random() * PRESS_SCENARIOS.length)].id,
          lastResult: {
            powerScore,
            earnings,
            verdict: "",
          },
        });
      },

      answerPress: (option) => {
        const { user, pressScenarioId, lastResult, currentClubId, session } = get();
        if (!user || !pressScenarioId || !lastResult || !currentClubId) return;

        const scenario = PRESS_SCENARIOS.find((s) => s.id === pressScenarioId);
        const choice = option === "A" ? scenario?.optionA : scenario?.optionB;

        const clubs = user.clubs.map((c) => {
          if (c.id !== currentClubId) return c;
          return {
            ...c,
            budget: c.budget + (choice?.budget ?? 0) * 1_000_000,
            sessionsPlayed: c.sessionsPlayed + 1,
            tradesThisSeason: 0,
          };
        });

        const verdict = getVerdict(lastResult.powerScore, session?.mode ?? "deep_strategy");

        set({
          user: {
            ...user,
            clubs,
            balance: user.balance + lastResult.earnings,
            totalSessions: user.totalSessions + 1,
          },
          lastResult: { ...lastResult, verdict },
          pressScenarioId: null,
          session: null,
        });
      },

      trainPlayer: (playerId, focus) => {
        const { user, currentClubId, players } = get();
        if (!user || !currentClubId) return false;
        const club = user.clubs.find((c) => c.id === currentClubId);
        if (!club) return false;

        const player = players.find((p) => p.id === playerId);
        if (!player || player.injured) return false;

        const cost = getTrainingCost(player);
        if (club.budget < cost) return false;

        const coach = getCoachById(club.coachId);
        const hasDevCoach = coach?.specialty === "development";
        const gain = getTrainingGain(player, focus, hasDevCoach);
        const updatedPlayer = applyTraining(player, focus, gain);

        set({
          players: players.map((p) => (p.id === playerId ? updatedPlayer : p)),
          user: {
            ...user,
            clubs: user.clubs.map((c) =>
              c.id === currentClubId ? { ...c, budget: c.budget - cost } : c
            ),
          },
        });
        return true;
      },

      runDraftLottery: () => {
        const picks: number[] = [];
        const available = Array.from({ length: 14 }, (_, i) => i + 1);
        for (let i = 0; i < 4; i++) {
          const idx = Math.floor(Math.random() * available.length);
          picks.push(available.splice(idx, 1)[0]);
        }
        const screening = DRAFT_PROSPECTS.sort(() => Math.random() - 0.5)
          .slice(0, 5)
          .map((p) => p.id);
        set({ draftLotteryPicks: picks, draftScreening: screening });
      },

      selectDraftProspect: (prospectId) => {
        const { user, currentClubId } = get();
        if (!user || !currentClubId) return;
        const prospect = DRAFT_PROSPECTS.find((p) => p.id === prospectId);
        if (!prospect) return;

        const newPlayer: Player = {
          id: 1000 + prospectId,
          firstName: prospect.firstName,
          lastName: prospect.lastName,
          team: user.clubs.find((c) => c.id === currentClubId)?.name ?? "",
          salary: prospect.salary,
          age: prospect.age,
          isStar: prospect.potential >= 85,
          isLeader: false,
          nationality: "США",
          blackListTeams: [],
          isVeteran: false,
          morale: 80,
          potential: prospect.potential,
          potentialGrowth: 2,
          seasonsPlayed: 0,
          training: { attack: 40, defense: 40, threePoints: 40, speed: 40 },
          formerTeams: [],
          compatibility: { friends: [], enemies: [] },
        };

        set({
          players: [...get().players, newPlayer],
          user: {
            ...user,
            clubs: user.clubs.map((c) =>
              c.id === currentClubId
                ? { ...c, playerIds: [...c.playerIds, newPlayer.id] }
                : c
            ),
          },
          draftScreening: [],
        });
      },

      purchaseStoreItem: (itemId, cost) => {
        const { user, purchasedItems } = get();
        if (!user || user.balance < cost) return false;
        set({
          user: { ...user, balance: user.balance - cost },
          purchasedItems: [...purchasedItems, itemId],
        });
        return true;
      },

      triggerRandomEvent: () => {
        const { session, players, currentClubId, user } = get();
        if (!session || session.mode === "training_camp" || !currentClubId) return;
        const club = user?.clubs.find((c) => c.id === currentClubId);
        if (!club) return;

        const clubPlayerIds = new Set(club.playerIds);
        const eligible = players.filter((p) => clubPlayerIds.has(p.id) && !p.injured);
        if (eligible.length === 0) return;

        const target = eligible[Math.floor(Math.random() * eligible.length)];
        const event = getRandomEvent();
        const updated = applyEventToPlayer(target, event.type);

        set({
          players: players.map((p) => (p.id === target.id ? updated : p)),
          activeEvent: `${event.label}: ${target.firstName} ${target.lastName}`,
          session: {
            ...session,
            eventsTriggered: [...session.eventsTriggered, event.type],
          },
          notifications: [
            ...get().notifications,
            `${event.label} — ${target.firstName} ${target.lastName}`,
          ],
        });
      },

      clearNotification: (index) => {
        set({
          notifications: get().notifications.filter((_, i) => i !== index),
        });
      },

      getCurrentClub: () => {
        const { user, currentClubId } = get();
        return user?.clubs.find((c) => c.id === currentClubId);
      },

      updatePlayer: (playerId, updates) => {
        set({
          players: get().players.map((p) =>
            p.id === playerId ? { ...p, ...updates } : p
          ),
        });
      },
    }),
    { name: "nba-secret-manager" }
  )
);
