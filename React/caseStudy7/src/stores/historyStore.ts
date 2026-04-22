import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';

export type HistoryEntry = {
  noteId: string;
  action: string;
  timestamp: number;
};

type HistoryState = {
  history: HistoryEntry[];
  addHistoryEntry: (entry: HistoryEntry) => void;
  clearHistory: () => void;
};

export const useHistoryStore = create<HistoryState>()(
  devtools(
    immer((set) => ({
      history: [],
      addHistoryEntry: (entry) =>
        set((state) => {
          state.history.push(entry);
        }),
      clearHistory: () =>
        set((state) => {
          state.history = [];
        }),
    }))
  )
);
