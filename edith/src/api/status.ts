import api from "./axios";

export interface SystemStatus {
  cpu: {
    usage: number;
    cores: number;
    frequency: number;
  };

  ram: {
    percent: number;
    used: number;
    total: number;
  };

  disk: {
    percent: number;
    used: number;
    total: number;
  };

  battery: {
    percent: number;
    charging: boolean;
  } | null;

  system: {
    platform: string;
    hostname: string;
    release: string;
    version: string;
  };
}

export async function getStatus(): Promise<SystemStatus> {
  const { data } = await api.get("/status");
  return data;
}
