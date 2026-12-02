import { create } from 'zustand';
import { VideoItem } from '../types';

export interface MiniplayerSession {
  video: VideoItem;
  currentTime: number;
  playbackRate: number;
  isPlaying: boolean;
  mediaSrc?: string;
  thumbSrc?: string;
}

interface MiniplayerState {
  session: MiniplayerSession | null;
  openMiniplayer: (session: MiniplayerSession) => void;
  updateMiniplayerState: (patch: Partial<Pick<MiniplayerSession, 'currentTime' | 'playbackRate' | 'isPlaying'>>) => void;
  consumeMiniplayerForVideo: (videoId: string) => MiniplayerSession | null;
  clearMiniplayer: () => void;
}

export const useMiniplayerStore = create<MiniplayerState>((set, get) => ({
  session: null,

  openMiniplayer: (session) =>
    set({
      session: {
        ...session,
        currentTime: Math.max(0, Number.isFinite(session.currentTime) ? session.currentTime : 0),
        playbackRate: Math.min(3, Math.max(0.25, session.playbackRate || 1)),
      },
    }),

  updateMiniplayerState: (patch) =>
    set((state) => {
      if (!state.session) return state;
      return {
        session: {
          ...state.session,
          ...patch,
        },
      };
    }),

  consumeMiniplayerForVideo: (videoId) => {
    const current = get().session;
    if (!current || current.video.id !== videoId) return null;
    set({ session: null });
    return current;
  },

  clearMiniplayer: () => set({ session: null }),
}));
