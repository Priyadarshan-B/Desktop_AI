import { create } from "zustand";

export interface Activity {
  id: number;
  title: string;
  description?: string;
  level?: "info" | "success" | "warning" | "error";
  created_at: string;
}

interface ActivityStore {
  activities: Activity[];

  setActivities: (items: Activity[]) => void;

  addActivity: (item: Activity) => void;

  clearActivities: () => void;
}

export const useActivityStore = create<ActivityStore>((set) => ({
  activities: [],

  // Replace all activities

  setActivities: (items) =>
    set({
      activities: items,
    }),

  // Add live activity (WebSocket)

  addActivity: (item) =>
    set((state) => {
      const exists = state.activities.some(
        (activity) => activity.id === item.id,
      );

      if (exists) {
        return state;
      }

      return {
        activities: [item, ...state.activities].slice(0, 100),
      };
    }),

  // Clear activities

  clearActivities: () =>
    set({
      activities: [],
    }),
}));
