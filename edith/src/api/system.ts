import api from "./axios";

export async function openVSCode() {
  const { data } = await api.post("/system/vscode");
  return data;
}

export async function openExplorer() {
  const { data } = await api.post("/system/explorer");
  return data;
}

export async function openCMD() {
  const { data } = await api.post("/system/cmd");
  return data;
}

export async function openPowerShell() {
  const { data } = await api.post("/system/powershell");
  return data;
}
