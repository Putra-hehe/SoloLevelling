interface WeeklyReportProps {
  daysActive: number;
  missionsCleared: number;
  expAcquired: number;
  rankChange: string;
}

export function WeeklyReport({
  daysActive,
  missionsCleared,
  expAcquired,
  rankChange,
}: WeeklyReportProps) {
  return (
    <div className="border border-cyan-500/30 bg-slate-900/50 backdrop-blur-sm shadow-[0_0_20px_rgba(6,182,212,0.2)] font-mono">
      <div className="border-b border-cyan-500/30 px-6 py-3">
        <span className="tracking-wider">WEEKLY REPORT</span>
      </div>
      <div className="px-6 py-6 space-y-3">
        <div className="flex justify-between">
          <span className="tracking-wider">DAYS ACTIVE:</span>
          <span className="text-cyan-400">{daysActive} / 7</span>
        </div>
        <div className="flex justify-between">
          <span className="tracking-wider">MISSIONS CLEARED:</span>
          <span className="text-cyan-400">{missionsCleared}</span>
        </div>
        <div className="flex justify-between">
          <span className="tracking-wider">EXP ACQUIRED:</span>
          <span className="text-cyan-400">+{expAcquired}</span>
        </div>
        <div className="flex justify-between">
          <span className="tracking-wider">RANK CHANGE:</span>
          <span className="text-cyan-400">{rankChange}</span>
        </div>
      </div>
    </div>
  );
}
