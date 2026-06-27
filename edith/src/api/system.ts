const API = "http://127.0.0.1:8000";

export async function openVSCode() {

    return await fetch(`${API}/system/vscode`);

}

export async function openExplorer() {

    return await fetch(`${API}/system/explorer`);

}

export async function openCMD() {

    return await fetch(`${API}/system/cmd`);

}

export async function openPowerShell() {

    return await fetch(`${API}/system/powershell`);

}