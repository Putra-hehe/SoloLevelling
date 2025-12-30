interface DailyReportEnhancedProps {
  missionsCleared: number;
  dailyTarget: number;
  expAcquired: number;
  state: "PENDING" | "ACTIVE" | "LOCKED";
  resetRequired: boolean;
  onCloseDayActive: () => void;
  onCloseDayEmpty: () => void;
  onExecuteReset: () => void;
  error?: string | null;
}

export function DailyReportEnhanced({
  missionsCleared,
  dailyTarget,
  expAcquired,
  state,
  resetRequired,
  onCloseDayActive,
  onCloseDayEmpty,
  onExecuteReset,
  error,
}: DailyReportEnhancedProps) {
  return (
    <div className="space-y-4">
      <div className="border border-cyan-500/40 bg-slate-900/50 backdrop-blur-sm shadow-[0_0_20px_rgba(6,182,212,0.2)] font-mono">
        <div className="border-b border-cyan-500/40 px-6 py-3 bg-slate-900/30">
          <span className="tracking-[0.25em]">SYSTEM REPORT — DAILY</span>
        </div>
        <div className="px-6 py-6 space-y-3">
          <div className="grid grid-cols-2 gap-4">
            <span className="tracking-[0.2em]">MISSIONS CLEARED:</span>
            <span className="text-cyan-400 text-right tracking-wider">
              {missionsCleared.toString().padStart(2, "0")} /{" "}
              {dailyTarget.toString().padStart(2, "0")}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <span className="tracking-[0.2em]">EXP ACQUIRED:</span>
            <span className="text-cyan-400 text-right tracking-wider">
              +{expAcquired}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <span className="tracking-[0.2em]">STATE:</span>
            <span className="text-cyan-400 text-right tracking-wider">{state}</span>
          </div>
        </div>
      </div>

      {/* Day Closing Buttons */}
      <div className="border border-cyan-500/30 bg-slate-900/40 p-4">
        <div className="text-xs text-cyan-400/60 tracking-[0.15em] mb-4">
          <p className="mb-2">DAY CLOSING PROTOCOL:</p>
          <p className="text-cyan-400/50">
            • USE "CLOSE DAY — ACTIVE" IF MISSIONS CLEARED TODAY
          </p>
          <p className="text-cyan-400/50">
            • USE "CLOSE DAY — EMPTY" IF ZERO MISSIONS TODAY
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={onCloseDayActive}
            className="px-4 py-3 border border-cyan-500/50 hover:bg-cyan-500/20 hover:border-cyan-400 transition-all tracking-[0.2em] text-sm"
          >
            CLOSE DAY — ACTIVE
          </button>
          <button
            onClick={onCloseDayEmpty}
            className="px-4 py-3 border border-yellow-500/50 hover:bg-yellow-500/20 hover:border-yellow-400 transition-all tracking-[0.2em] text-sm"
          >
            CLOSE DAY — EMPTY
          </button>
        </div>
        {error && (
          <div className="mt-4 border border-red-500/40 bg-red-950/20 px-4 py-3 text-xs text-red-300/90 tracking-[0.15em]">
            {error}
          </div>
        )}
      </div>

      {/* Reset Warning */}
      {resetRequired && (
        <div className="border border-red-500/50 bg-red-950/30 p-4 animate-in fade-in duration-300">
          <div className="text-xs text-red-400/80 tracking-[0.15em] mb-4">
            <p className="mb-2 text-red-400">[ ! ] RESET REQUIRED = TRUE</p>
            <p className="text-red-400/70">
              TWO CONSECUTIVE EMPTY DAYS DETECTED. EXECUTE RESET TO CONTINUE.
            </p>
          </div>
          <button
            onClick={onExecuteReset}
            className="w-full px-4 py-3 border border-red-500/70 bg-red-500/10 hover:bg-red-500/25 hover:border-red-400 transition-all tracking-[0.2em] text-sm text-red-400"
          >
            EXECUTE RESET
          </button>
        </div>
      )}
    </div>
  );
}
