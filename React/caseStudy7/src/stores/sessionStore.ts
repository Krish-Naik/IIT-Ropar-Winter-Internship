import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';

export type SessionState = {
  userId: string;
  token: string;
  expiresAt: number;
  role: 'admin' | 'user';
};

export const useSessionStore = create<SessionState>()(
  devtools(
    persist(
      immer<SessionState>(() => ({
        userId: '',
        token: '',
        expiresAt: 0,
        role: 'user', 
      })),
      {
        name: 'session',
        version: 2,

        partialize: (state) => ({
          userId: state.userId,
          token: state.token,
        }),

        migrate: (persistedState) =>
          persistedState as { userId: string; token: string },
      }
    )
  )
);
