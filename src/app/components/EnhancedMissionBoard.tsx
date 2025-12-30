import { Mission } from "../types";
import { toISODate } from "../lib/date";

interface EnhancedMissionBoardProps {
  missions: Mission[];
  /** Called when an available mission is accepted */
  onAccept: (id: string) => void;
  /** Called when an active mission is claimed for EXP */
  onClaim: (id: string) => void;
  /** Optional callback for deleting a mission. When provided, small delete buttons will appear. */
  onDelete?: (id: string) => void;
  /** Optional callback for editing a mission. When provided, small edit buttons will appear. */
  onEdit?: (mission: Mission) => void;
}

export function EnhancedMissionBoard({
  missions,
  onAccept,
  onClaim,
  onDelete,
  onEdit,
}: EnhancedMissionBoardProps) {
  const availableMissions = missions.filter((m) => m.state === "AVAILABLE");
  const activeMissions = missions.filter((m) => m.state === "ACTIVE");
  const todayISO = toISODate(new Date());
  const clearedToday = missions.filter(
    (m) => m.state === "CLEARED" && m.clearedOn && toISODate(m.clearedOn) === todayISO
  );

  return (
    <div className="space-y-6">
      {/* Mission Board Header */}
      <div className="border border-cyan-500/40 bg-slate-900/50 backdrop-blur-sm p-6">
        <h3 className="tracking-[0.25em] mb-4 text-cyan-400">MISSION BOARD</h3>
        <div className="text-xs text-cyan-400/60 tracking-[0.15em] space-y-1">
          <p>AVAILABLE → ACCEPT</p>
          <p>ACTIVE → CLEAR → CLAIM EXP</p>
        </div>
      </div>

      {/* Available Missions */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="tracking-[0.25em] text-cyan-300">AVAILABLE</h4>
          <span className="text-xs text-cyan-400/50 tracking-wider">
            {availableMissions.length} MISSIONS
          </span>
        </div>
        <div className="space-y-2">
          {availableMissions.map((mission) => (
            <div
              key={mission.id}
              className="border border-cyan-500/30 bg-slate-900/40 hover:border-cyan-500/50 transition-all"
            >
              <div className="p-4 flex items-start gap-4">
                <div className="flex-1 min-w-0">
                  <p className="tracking-[0.15em] text-sm mb-2 break-words">
                    {mission.title}
                  </p>
                  <p className="text-xs text-cyan-400/60 tracking-wider">
                    REWARD: <span className="text-cyan-400">+{mission.reward} EXP</span>
                  </p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  {/* Accept button */}
                  <button
                    onClick={() => onAccept(mission.id)}
                    className="px-4 py-1 border border-cyan-500/50 hover:bg-cyan-500/20 hover:border-cyan-400 transition-all tracking-[0.2em] text-xs whitespace-nowrap"
                  >
                    ACCEPT
                  </button>
                  {/* Optional edit/delete controls */}
                  {(onEdit || onDelete) && (
                    <div className="flex gap-1 text-xs">
                      {onEdit && (
                        <button
                          onClick={() => onEdit(mission)}
                          className="px-2 py-1 border border-yellow-500/40 hover:bg-yellow-500/20 transition-all"
                          title="Edit mission"
                        >
                          EDIT
                        </button>
                      )}
                      {onDelete && (
                        <button
                          onClick={() => onDelete(mission.id)}
                          className="px-2 py-1 border border-red-500/40 hover:bg-red-500/20 transition-all"
                          title="Delete mission"
                        >
                          DEL
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
          {availableMissions.length === 0 && (
            <div className="border border-cyan-500/20 bg-slate-900/20 p-6 text-center">
              <p className="text-cyan-400/40 text-sm tracking-[0.15em]">
                NO MISSIONS AVAILABLE.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Active Missions */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="tracking-[0.25em] text-cyan-300">ACTIVE</h4>
          <span className="text-xs text-cyan-400/50 tracking-wider">
            {activeMissions.length} MISSIONS
          </span>
        </div>
        <div className="text-xs text-cyan-400/50 tracking-[0.15em] border-l-2 border-cyan-500/30 pl-3 py-1">
          <p>ACCEPTED MISSIONS ARE ENFORCED UNTIL CLEARED.</p>
        </div>
        <div className="space-y-2">
          {activeMissions.map((mission) => (
            <div
              key={mission.id}
              className="border border-cyan-400/50 bg-slate-900/60 shadow-[0_0_15px_rgba(6,182,212,0.15)]"
            >
              <div className="p-4 flex items-center justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <p className="tracking-[0.15em] text-sm mb-2 text-cyan-200">
                    {mission.title}
                  </p>
                  <p className="text-xs text-cyan-400/60 tracking-wider">
                    REWARD: <span className="text-cyan-400">+{mission.reward} EXP</span>
                  </p>
                </div>
                <button
                  onClick={() => onClaim(mission.id)}
                  className="px-6 py-2 border border-cyan-400 bg-cyan-500/10 hover:bg-cyan-500/25 hover:border-cyan-300 transition-all tracking-[0.2em] text-sm whitespace-nowrap shadow-[0_0_10px_rgba(6,182,212,0.2)]"
                >
                  CLAIM EXP
                </button>
              </div>
            </div>
          ))}
          {activeMissions.length === 0 && (
            <div className="border border-cyan-500/20 bg-slate-900/20 p-6 text-center">
              <p className="text-cyan-400/40 text-sm tracking-[0.15em]">
                NO ACTIVE MISSIONS.
              </p>
            </div>
          )}
        </div>
        <div className="text-xs text-cyan-400/50 tracking-[0.15em] border-l-2 border-cyan-500/30 pl-3 py-1">
          <p>CLEAR CONFIRMED → REWARD GRANTED.</p>
        </div>
      </div>

      {/* Cleared Today (Reward feedback, minimal) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="tracking-[0.25em] text-cyan-300">CLEARED TODAY</h4>
          <span className="text-xs text-cyan-400/50 tracking-wider">
            {clearedToday.length} CLEARED
          </span>
        </div>
        <div className="border-l-2 border-cyan-500/30 pl-4 py-3 bg-slate-900/25">
          {clearedToday.length === 0 ? (
            <p className="text-xs text-cyan-400/50 tracking-[0.15em]">
              NO CLEARS RECORDED TODAY.
            </p>
          ) : (
            <div className="space-y-2">
              {clearedToday.map((m) => (
                <div key={m.id} className="flex items-center justify-between gap-4">
                  <p className="text-xs tracking-[0.15em] text-cyan-200/80 truncate">
                    {m.title}
                  </p>
                  <p className="text-xs tracking-wider text-cyan-400/70 whitespace-nowrap">
                    +{m.reward} EXP
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
