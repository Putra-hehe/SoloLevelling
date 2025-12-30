interface StatusWindowProps {
  level: number;
  rank: string;
  expCurrent: number;
  expPerLevel: number;
  streak: number;
  todayCleared: number;
  dailyTarget: number;
  risk: "SAFE" | "AT RISK" | "RESET REQUIRED";
}

// Import the animated experience bar component
import { ExpBar } from "./ExpBar";

export function StatusWindow({
  level,
  rank,
  expCurrent,
  expPerLevel,
  streak,
  todayCleared,
  dailyTarget,
  risk,
}: StatusWindowProps) {
  const riskColor = 
    risk === "RESET REQUIRED" ? "text-red-500" :
    risk === "AT RISK" ? "text-yellow-500" :
    "text-cyan-400";

  return (
    <div className="border border-cyan-500/40 bg-slate-900/50 backdrop-blur-sm shadow-[0_0_20px_rgba(6,182,212,0.2)] font-mono">
      <div className="border-b border-cyan-500/40 px-6 py-3 bg-slate-900/30">
        <span className="tracking-[0.25em]">STATUS WINDOW</span>
      </div>
      <div className="px-6 py-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="tracking-[0.2em]">
            LVL: <span className="text-cyan-400">{level.toString().padStart(2, "0")}</span>
          </div>
          <div className="tracking-[0.2em] text-right">
            RANK: <span className="text-cyan-400">{rank}</span>
          </div>
        </div>

        <div className="space-y-2">
          <div className="tracking-[0.2em] mb-1">EXP:</div>
          <ExpBar current={expCurrent} total={expPerLevel} />
          <div className="text-right text-sm text-cyan-400/70 tracking-wider">
            {expCurrent} / {expPerLevel}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-2">
          <div className="tracking-[0.2em]">
            STREAK: <span className="text-cyan-400">{streak.toString().padStart(2, "0")}</span>
          </div>
          <div className="tracking-[0.2em] text-right">
            TODAY: <span className="text-cyan-400">
              {todayCleared.toString().padStart(2, "0")} / {dailyTarget.toString().padStart(2, "0")}
            </span>
          </div>
        </div>

        <div className="pt-2 border-t border-cyan-500/20">
          <div className="tracking-[0.2em]">
            RISK: <span className={riskColor}>{risk}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
