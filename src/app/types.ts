export interface Mission {
  id: string;
  title: string;
  reward: number;
  state: "AVAILABLE" | "ACTIVE" | "CLEARED";
  acceptedOn?: Date;
  clearedOn?: Date;
}

export interface MissionLog {
  id: string;
  log: string;
  date: Date;
  exp: number;
  missionId: string;
  isToday: boolean;
}

export interface SystemCore {
  state: "PENDING" | "ACTIVE" | "LOCKED";
  risk: "SAFE" | "AT RISK" | "RESET REQUIRED";
  /** Date when the system entered AT RISK (used for SMART streak grace) */
  riskDate: Date | null;
  /** Last date the app was opened (YYYY-MM-DD). Used for daily rollover. */
  lastOpenedDate: string;
  /** Last date when at least 1 mission was cleared (YYYY-MM-DD). */
  lastActiveDate: string;
  streak: number;
  dailyTarget: number;
  expPerLevel: number;
  totalExp: number;
  level: number;
  rank: string;
  expCurrent: number;
  clearedToday: number;
  expToday: number;
  emptyDay: boolean;
}
