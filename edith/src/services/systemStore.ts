import { create } from "zustand";

interface SystemState {
  online: boolean;

  model: string;

  planner: string;

  executor: string;

  memory: string;

  vision: string;

  voice: string;

  automation: string;

  setStatus: (status: Partial<SystemState>) => void;
}

export const useSystemStore = create<SystemState>((set) => ({
  online: false,

  model: "",

  planner: "",

  executor: "",

  memory: "",

  vision: "",

  voice: "",

  automation: "",

  setStatus: (status) => set(status),
}));
