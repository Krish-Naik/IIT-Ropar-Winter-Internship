import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { createNotificationsSlice } from './slices/notificationSlice';
import type { NotificationsSlice } from './slices/notificationSlice';

type DesignHubStore = NotificationsSlice;

export const useDesignHubStore = create<DesignHubStore>()(
  devtools(
    persist(
      (set, get, api) => ({
        ...createNotificationsSlice(set, get, api),
      }),
      { name: 'designhub-store' }
    )
  )
);

