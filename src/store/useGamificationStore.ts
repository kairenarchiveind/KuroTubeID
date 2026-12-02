import { create } from 'zustand';
import {
  AchievementDoc,
  CoinExpLedgerDoc,
  GamificationProfileDoc,
  KuroMascotEvent,
  MissionDefinitionDoc,
  SeasonalEventDoc,
  ShopItemDoc,
  UserAchievementDoc,
  UserInventoryDoc,
  UserMissionProgressDoc,
} from '../types';
import { fetchGamificationState } from '../services/gamificationService';
import { ECONOMY_RULES } from '../services/gamificationCatalog';
import { generateId } from '../services/local/crypto';

export type HydratedMission = MissionDefinitionDoc & { progress: UserMissionProgressDoc };

interface GamificationStoreState {
  loading: boolean;
  profile: GamificationProfileDoc | null;
  missions: HydratedMission[];
  achievements: AchievementDoc[];
  unlockedAchievements: UserAchievementDoc[];
  shopItems: ShopItemDoc[];
  inventory: UserInventoryDoc[];
  seasonalEvents: SeasonalEventDoc[];
  ledger: CoinExpLedgerDoc[];

  // Mascot & celebration UI overlays
  mascotEvents: KuroMascotEvent[];
  activeCelebration: KuroMascotEvent | null;
  continuousWatchMinutes: number;
  breakReminderShownForSession: boolean;

  refresh: () => Promise<void>;
  setProfileImmediate: (profile: GamificationProfileDoc) => void;
  clearUserState: () => void;
  pushMascotEvents: (events?: KuroMascotEvent[]) => void;
  dismissCelebration: () => void;
  incrementContinuousWatchMinute: (customIntervalMin?: number, breakEnabled?: boolean) => void;
  resetContinuousWatchSession: () => void;
}

export const useGamificationStore = create<GamificationStoreState>((set, get) => ({
  loading: false,
  profile: null,
  missions: [],
  achievements: [],
  unlockedAchievements: [],
  shopItems: [],
  inventory: [],
  seasonalEvents: [],
  ledger: [],
  mascotEvents: [],
  activeCelebration: null,
  continuousWatchMinutes: 0,
  breakReminderShownForSession: false,

  refresh: async () => {
    set({ loading: true });
    try {
      const state = await fetchGamificationState();
      if (!state) {
        set({
          loading: false,
          profile: null,
          missions: [],
          unlockedAchievements: [],
          inventory: [],
          ledger: [],
        });
        return;
      }
      set({
        loading: false,
        profile: state.profile,
        missions: state.missions,
        achievements: state.achievements,
        unlockedAchievements: state.unlockedAchievements,
        shopItems: state.shopItems,
        inventory: state.inventory,
        seasonalEvents: state.seasonalEvents,
        ledger: state.ledger,
      });
    } catch {
      set({ loading: false });
    }
  },

  setProfileImmediate: (profile) => {
    if (!profile) return;
    set({ profile });
  },

  clearUserState: () =>
    set({
      profile: null,
      missions: [],
      unlockedAchievements: [],
      inventory: [],
      ledger: [],
      activeCelebration: null,
    }),

  pushMascotEvents: (events) => {
    if (!events || events.length === 0) return;
    set((state) => {
      const merged = [...events, ...state.mascotEvents].slice(0, 12);
      const priority =
        events.find((e) => e.kind === 'level_up') ||
        events.find((e) => e.kind === 'achievement') ||
        events[0];
      return {
        mascotEvents: merged,
        activeCelebration: priority || state.activeCelebration,
      };
    });
  },

  dismissCelebration: () => set({ activeCelebration: null }),

  incrementContinuousWatchMinute: (customIntervalMin?: number, breakEnabled: boolean = true) => {
    const nextMins = get().continuousWatchMinutes + 1;
    const alreadyShown = get().breakReminderShownForSession;
    const thresholdMin =
      typeof customIntervalMin === 'number' && Number.isFinite(customIntervalMin)
        ? Math.max(5, Math.min(240, Math.round(customIntervalMin)))
        : ECONOMY_RULES.BREAK_REMINDER_MINUTES;

    if (breakEnabled && nextMins >= thresholdMin && !alreadyShown) {
      const breakEvt: KuroMascotEvent = {
        id: generateId('kme'),
        kind: 'break_reminder',
        title: 'Waktunya Istirahat Mata!',
        message: `Kamu sudah menonton ${nextMins} menit berturut-turut! Kuro menyarankan minum air dan istirahat sejenak.`,
        mood: 'sleeping',
        timestamp: Date.now(),
      };
      set((state) => ({
        continuousWatchMinutes: nextMins,
        breakReminderShownForSession: true,
        mascotEvents: [breakEvt, ...state.mascotEvents].slice(0, 12),
      }));
    } else {
      set({ continuousWatchMinutes: nextMins });
    }
  },

  resetContinuousWatchSession: () =>
    set({ continuousWatchMinutes: 0, breakReminderShownForSession: false }),
}));
