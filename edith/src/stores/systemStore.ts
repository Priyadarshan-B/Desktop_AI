import { create } from "zustand";
import { SystemStatus } from "../api/status";

interface SystemStore {
  status: SystemStatus | null;

  loading: boolean;

  setStatus: (status: SystemStatus) => void;

  setLoading: (loading: boolean) => void;
}

export const useSystemStore = create<SystemStore>((set) => ({
  status: null,

  loading: false,

  setStatus: (status) =>
    set({
      status,
    }),

  setLoading: (loading) =>
    set({
      loading,
    }),
}));
