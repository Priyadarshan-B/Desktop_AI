// src/hooks/useSystem.ts

import { useEffect, useState } from "react";
import api from "../api/axios";

export interface CpuInfo {
  usage: number;
  cores: number;
  frequency: number;
}

export interface RamInfo {
  total: number;
  used: number;
  available: number;
  percent: number;
}

export interface DiskInfo {
  total: number;
  used: number;
  free: number;
  percent: number;
}

export interface BatteryInfo {
  percent: number;
  charging: boolean;
}

export interface SystemInfo {
  platform: string;
  hostname: string;
  release: string;
  architecture: string;
}

export interface EdithModules {
  planner: string;
  memory: string;
  voice: string;
  vision: string;
  browser: string;
  model: string;
}

export interface SystemStatus {
  cpu: CpuInfo;
  ram: RamInfo;
  disk: DiskInfo;
  battery?: BatteryInfo | null;
  system: SystemInfo;
  modules?: EdithModules;
}

export default function useSystem() {
  const [status, setStatus] = useState<SystemStatus | null>(null);

  useEffect(() => {
    let mounted = true;

    async function load() {
      try {
        const { data } = await api.get("/system/status");

        if (mounted) {
          setStatus(data);
        }
      } catch (err) {
        console.error("System Status Error:", err);
      }
    }

    load();

    const timer = setInterval(load, 10000000);

    return () => {
      mounted = false;
      clearInterval(timer);
    };
  }, []);

  return status;
}
