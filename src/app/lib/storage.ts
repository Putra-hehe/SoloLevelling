import { Mission, MissionLog, SystemCore } from "../types";

const STORAGE_KEY = "system_ui_v1";

type Persisted = {
  version: 1;
  systemCore: Omit<SystemCore, "riskDate"> & { riskDate: string | null };
  missions: Array<Omit<Mission, "acceptedOn" | "clearedOn"> & {
    acceptedOn?: string;
    clearedOn?: string;
  }>;
  missionLogs: Array<Omit<MissionLog, "date"> & { date: string }>;
};

export function loadState(): {
  systemCore: SystemCore;
  missions: Mission[];
  missionLogs: MissionLog[];
} | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: Persisted = JSON.parse(raw);
    if (!parsed || parsed.version !== 1) return null;

    const systemCore: SystemCore = {
      ...parsed.systemCore,
      riskDate: parsed.systemCore.riskDate
        ? new Date(parsed.systemCore.riskDate)
        : null,
    };
    const missions: Mission[] = parsed.missions.map((m) => ({
      ...m,
      acceptedOn: m.acceptedOn ? new Date(m.acceptedOn) : undefined,
      clearedOn: m.clearedOn ? new Date(m.clearedOn) : undefined,
    }));
    const missionLogs: MissionLog[] = parsed.missionLogs.map((l) => ({
      ...l,
      date: new Date(l.date),
    }));
    return { systemCore, missions, missionLogs };
  } catch {
    return null;
  }
}

export function saveState(
  systemCore: SystemCore,
  missions: Mission[],
  missionLogs: MissionLog[]
) {
  try {
    const payload: Persisted = {
      version: 1,
      systemCore: {
        ...systemCore,
        riskDate: systemCore.riskDate ? systemCore.riskDate.toISOString() : null,
      },
      missions: missions.map((m) => ({
        ...m,
        acceptedOn: m.acceptedOn ? m.acceptedOn.toISOString() : undefined,
        clearedOn: m.clearedOn ? m.clearedOn.toISOString() : undefined,
      })),
      missionLogs: missionLogs.map((l) => ({
        ...l,
        date: l.date.toISOString(),
      })),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // ignore quota errors
  }
}

export function clearState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}
