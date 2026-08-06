import api from "./axios";

export interface EdithStatus {
  online: boolean;
  model: string;
  planner: string;
  executor: string;
  memory: string;
  vision: string;
  voice: string;
  automation: string;
}

export async function getStatus(): Promise<EdithStatus> {
  const { data } = await api.get("/status");
  return data;
}
