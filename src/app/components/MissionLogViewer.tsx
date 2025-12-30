import { MissionLog } from "../types";

interface MissionLogViewerProps {
  logs: MissionLog[];
}

export function MissionLogViewer({ logs }: MissionLogViewerProps) {
  const sortedLogs = [...logs].sort(
    (a, b) => b.date.getTime() - a.date.getTime()
  );
  const recentLogs = sortedLogs.slice(0, 10);

  return (
    <div className="border border-cyan-500/40 bg-slate-900/50 backdrop-blur-sm font-mono">
      <div className="border-b border-cyan-500/40 px-6 py-3 bg-slate-900/30">
        <span className="tracking-[0.25em]">MISSION LOG</span>
      </div>
      <div className="px-6 py-3 text-xs text-cyan-400/60">
        <p className="tracking-[0.15em]">
          LOGS ARE READ-ONLY. SYSTEM STATE IS RECORDED.
        </p>
      </div>
      <div className="px-6 py-4 space-y-2 max-h-96 overflow-y-auto">
        {recentLogs.map((log) => (
          <div
            key={log.id}
            className="border-b border-cyan-500/20 pb-2 last:border-b-0 hover:text-cyan-300 transition-colors"
          >
            <p className="tracking-[0.15em] text-sm text-cyan-400/90">
              {log.log}
            </p>
          </div>
        ))}
        {logs.length === 0 && (
          <p className="text-cyan-400/40 text-sm tracking-[0.15em] text-center py-4">
            NO LOGS RECORDED.
          </p>
        )}
      </div>
      <div className="border-t border-cyan-500/30 px-6 py-3 text-xs text-cyan-400/50">
        <p className="tracking-wide">DISPLAYING LAST {Math.min(10, logs.length)} ENTRIES</p>
      </div>
    </div>
  );
}
