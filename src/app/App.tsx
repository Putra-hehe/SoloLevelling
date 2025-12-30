import { useEffect, useMemo, useState } from "react";
import { NotificationModal } from "./components/NotificationModal";
import { StatusWindow } from "./components/StatusWindow";
import { EnhancedMissionBoard } from "./components/EnhancedMissionBoard";
import { DailyReportEnhanced } from "./components/DailyReportEnhanced";
import { WeeklyReport } from "./components/WeeklyReport";
import { MissionLogViewer } from "./components/MissionLogViewer";
import MissionCreator from "./components/MissionCreator";
import SettingsPanel from "./components/SettingsPanel";
import ThemeToggle from "./components/ThemeToggle";
import { ChevronDown, ChevronRight, Settings } from "lucide-react";
import { Mission, MissionLog, SystemCore } from "./types";
import { clearState, loadState, saveState } from "./lib/storage";
import { addDaysISO, daysBetweenISO, toISODate } from "./lib/date";

// Additional components for animations and AI suggestions
import { LevelUpOverlay } from "./components/LevelUpOverlay";
import { SuggestedMissionCard } from "./components/SuggestedMissionCard";

export default function App() {
  // The dark mode class is controlled exclusively by the effect below. The
  // initial theme is determined by the darkMode state, which defaults to true.

  // Theme handling effect will be defined after the darkMode state declaration

  const todayISO = useMemo(() => toISODate(new Date()), []);

  const [showNotification, setShowNotification] = useState(true);
  const [notificationVariant, setNotificationVariant] = useState<
    "normal" | "urgent" | "weekly"
  >("normal");

  // Toggles
  const [showWeeklyReport, setShowWeeklyReport] = useState(false);
  const [showMissionLog, setShowMissionLog] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [dailyError, setDailyError] = useState<string | null>(null);

  // Additional toggles for enhanced functionality
  // Whether the settings panel is in editable mode
  const [editSettings, setEditSettings] = useState(false);
  // Controls whether the mission creation/editing form is visible
  const [showMissionCreator, setShowMissionCreator] = useState(false);
  // Holds the mission currently being edited. Null when creating a new mission
  const [editingMission, setEditingMission] = useState<Mission | null>(null);
  // Dark mode state. Starts true to match the original behaviour that forces dark mode on mount
  const [darkMode, setDarkMode] = useState(true);

  // Toggle handler for dark/light mode. This function flips the darkMode
  // boolean state and is passed down to the ThemeToggle component.
  const handleToggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  // Apply the dark or light theme whenever darkMode changes. This effect
  // runs after darkMode is declared, ensuring the variable is defined.
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  // Level up overlay message. When non-null, a LevelUpOverlay will be
  // displayed with this message. It automatically resets after a timeout.
  const [levelUpMsg, setLevelUpMsg] = useState<string | null>(null);

  // AI suggestion for a mission. Stores an object with title and reward
  // generated based on available suggestions. Null means no suggestion.
  const [suggestion, setSuggestion] = useState<{ title: string; reward: number } | null>(null);

  // Hydrate from localStorage (sellable: keeps progress)
  const persisted = useMemo(() => {
    if (typeof window === "undefined") return null;
    return loadState();
  }, []);

  // System Core State
  const [systemCore, setSystemCore] = useState<SystemCore>(
    persisted?.systemCore ?? {
      state: "PENDING",
      risk: "SAFE",
      riskDate: null,
      lastOpenedDate: todayISO,
      lastActiveDate: todayISO,
      streak: 4,
      dailyTarget: 7,
      expPerLevel: 500,
      totalExp: 3340,
      level: 7,
      rank: "E",
      expCurrent: 340,
      clearedToday: 0,
      expToday: 0,
      emptyDay: true,
    }
  );

  // Missions state
  const [missions, setMissions] = useState<Mission[]>(
    persisted?.missions ?? [
    {
      id: "1",
      title: "MISSION: EXECUTE DEEP WORK — 45M",
      reward: 50,
      state: "AVAILABLE",
    },
    {
      id: "2",
      title: "MISSION: TRAIN BODY — 20M",
      reward: 30,
      state: "AVAILABLE",
    },
    {
      id: "3",
      title: "MISSION: STUDY — 30M",
      reward: 40,
      state: "ACTIVE",
      acceptedOn: new Date(),
    },
    {
      id: "4",
      title: "MISSION: READ — 10 PAGES",
      reward: 25,
      state: "AVAILABLE",
    },
    {
      id: "5",
      title: "MISSION: CLEAN SECTOR — 10M",
      reward: 20,
      state: "AVAILABLE",
    },
    {
      id: "6",
      title: "MISSION: PLAN TOMORROW — 5M",
      reward: 15,
      state: "ACTIVE",
      acceptedOn: new Date(),
    },
    {
      id: "7",
      title: "MISSION: WALK — 5K STEPS",
      reward: 35,
      state: "AVAILABLE",
    },
    {
      id: "8",
      title: "MISSION: MEDITATE — 10M",
      reward: 20,
      state: "AVAILABLE",
    },
    {
      id: "9",
      title: "MISSION: CODE REVIEW — 30M",
      reward: 45,
      state: "AVAILABLE",
    },
    {
      id: "10",
      title: "MISSION: LEARNING SESSION — 60M",
      reward: 60,
      state: "AVAILABLE",
    },
    ]
  );

  // Mission log
  const [missionLogs, setMissionLogs] = useState<MissionLog[]>(
    persisted?.missionLogs ?? [
    {
      id: "1",
      log: "2025-12-29 • MISSION CLEARED • +20 EXP",
      date: new Date("2025-12-29"),
      exp: 20,
      missionId: "demo1",
      isToday: true,
    },
    {
      id: "2",
      log: "2025-12-29 • PROTOCOL ACCEPTED • DAY ACTIVE",
      date: new Date("2025-12-29"),
      exp: 0,
      missionId: "system",
      isToday: true,
    },
    {
      id: "3",
      log: "2025-12-29 • STREAK UPDATED • 04",
      date: new Date("2025-12-29"),
      exp: 0,
      missionId: "system",
      isToday: true,
    },
    {
      id: "4",
      log: "2025-12-28 • MISSION CLEARED • +40 EXP",
      date: new Date("2025-12-28"),
      exp: 40,
      missionId: "demo2",
      isToday: false,
    },
    {
      id: "5",
      log: "2025-12-28 • LEVEL UP • LVL 07",
      date: new Date("2025-12-28"),
      exp: 0,
      missionId: "system",
      isToday: false,
    },
    ]
  );

  // Persist state (sellable: survives refresh)
  useEffect(() => {
    saveState(systemCore, missions, missionLogs);
  }, [systemCore, missions, missionLogs]);

  // Daily rollover (SMART): runs when the app is opened on a new day
  useEffect(() => {
    const currentISO = toISODate(new Date());
    if (systemCore.lastOpenedDate === currentISO) return;

    const yesterdayISO = addDaysISO(currentISO, -1);
    const dayBeforeYesterdayISO = addDaysISO(currentISO, -2);

    // Reset CLEARED missions from previous days back to AVAILABLE
    setMissions((prev) =>
      prev.map((m) => {
        if (m.state !== "CLEARED") return m;
        if (!m.clearedOn) return { ...m, state: "AVAILABLE" };
        return toISODate(m.clearedOn) === currentISO
          ? m
          : { ...m, state: "AVAILABLE", clearedOn: undefined };
      })
    );

    // SMART streak grace logic
    const wasActiveYesterday = systemCore.lastActiveDate === yesterdayISO;

    // If no activity yesterday: first miss => AT RISK, second miss => RESET REQUIRED
    let nextRisk: SystemCore["risk"] = systemCore.risk;
    let nextRiskDate: Date | null = systemCore.riskDate;

    if (!wasActiveYesterday) {
      const riskISO = nextRiskDate ? toISODate(nextRiskDate) : null;
      const isSecondMiss =
        nextRisk === "AT RISK" &&
        riskISO !== null &&
        (riskISO === dayBeforeYesterdayISO ||
          daysBetweenISO(riskISO, currentISO) >= 2);

      if (isSecondMiss) {
        nextRisk = "RESET REQUIRED";
      } else {
        nextRisk = "AT RISK";
        nextRiskDate = new Date(yesterdayISO + "T00:00:00");
      }
    } else {
      // Activity yesterday keeps system SAFE and clears risk
      nextRisk = "SAFE";
      nextRiskDate = null;
    }

    setSystemCore((prev) => ({
      ...prev,
      lastOpenedDate: currentISO,
      state: "PENDING",
      risk: nextRisk,
      riskDate: nextRiskDate,
    }));

    // Show daily notification automatically
    setShowNotification(true);
    setNotificationVariant(nextRisk === "SAFE" ? "normal" : "urgent");

    // Log rollover (makes system feel alive)
    setMissionLogs((prev) => {
      const newLog: MissionLog = {
        id: `rollover-${Date.now()}`,
        log: `${currentISO} • SYSTEM • DAILY PROTOCOL GENERATED`,
        date: new Date(),
        exp: 0,
        missionId: "system",
        isToday: true,
      };
      return [newLog, ...prev.map((l) => ({ ...l, isToday: toISODate(l.date) === currentISO }))];
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto-calculate system core values
  useEffect(() => {
    const today = new Date().toDateString();
    const todayLogs = missionLogs.filter(
      (log) => log.date.toDateString() === today
    );
    const expToday = todayLogs.reduce((sum, log) => sum + log.exp, 0);
    const clearedToday = todayLogs.filter((log) => log.exp > 0).length;
    const emptyDay = clearedToday === 0;

    const level = Math.floor(systemCore.totalExp / systemCore.expPerLevel) + 1;
    const expCurrent = systemCore.totalExp % systemCore.expPerLevel;

    // Calculate rank
    let rank = "E";
    if (level >= 50) rank = "S";
    else if (level >= 40) rank = "A";
    else if (level >= 30) rank = "B";
    else if (level >= 20) rank = "C";
    else if (level >= 10) rank = "D";

    setSystemCore((prev) => ({
      ...prev,
      level,
      expCurrent,
      rank,
      clearedToday,
      expToday,
      emptyDay,
    }));
  }, [missionLogs, systemCore.totalExp, systemCore.expPerLevel]);

  // Update notification variant based on risk
  useEffect(() => {
    if (systemCore.risk === "AT RISK" && systemCore.state === "PENDING") {
      setNotificationVariant("urgent");
    }
  }, [systemCore.risk, systemCore.state]);

  // Clear the level up message after a few seconds. When a level up occurs
  // the message becomes non-null; this effect schedules a timeout to
  // remove it so the overlay disappears. The cleanup ensures no stale
  // timers persist.
  useEffect(() => {
    if (levelUpMsg) {
      const timeout = setTimeout(() => setLevelUpMsg(null), 3000);
      return () => clearTimeout(timeout);
    }
  }, [levelUpMsg]);

  // A list of possible AI-suggested missions. These should be varied and
  // not conflict with existing mission titles. You can expand this list
  // with more creative suggestions.
  const AI_SUGGESTIONS: Array<{ title: string; reward: number }> = [
    { title: "MISSION: STRETCH — 10M", reward: 15 },
    { title: "MISSION: DRINK WATER — 8 GLASSES", reward: 10 },
    { title: "MISSION: JOURNAL — 15M", reward: 20 },
    { title: "MISSION: BREATHING EXERCISES — 5M", reward: 10 },
    { title: "MISSION: REVIEW GOALS — 20M", reward: 25 },
    { title: "MISSION: CLEAN WORKSTATION — 15M", reward: 15 },
    { title: "MISSION: LEARN A WORD — 5M", reward: 10 },
    { title: "MISSION: ORGANIZE FILES — 20M", reward: 20 },
  ];

  // Recompute the AI suggestion whenever the mission list changes. The
  // generator picks the first suggestion whose title does not already
  // appear among the active missions. If all suggestions are present, it
  // returns null, hiding the suggestion card.
  useEffect(() => {
    const generate = () => {
      for (const s of AI_SUGGESTIONS) {
        if (!missions.some((m) => m.title === s.title)) {
          return s;
        }
      }
      return null;
    };
    setSuggestion(generate());
  }, [missions]);

  const addLog = (eventType: string, result: string, exp: number = 0) => {
    const today = new Date();
    const dateStr = today.toISOString().split("T")[0];
    const newLog: MissionLog = {
      id: Date.now().toString(),
      log: `${dateStr} • ${eventType} • ${result}`,
      date: today,
      exp,
      missionId: "system",
      isToday: true,
    };
    setMissionLogs((prev) => [newLog, ...prev]);
  };

  const handleAcceptProtocol = () => {
    setShowNotification(false);
    setDailyError(null);
    setSystemCore((prev) => ({
      ...prev,
      state: "ACTIVE",
      risk: "SAFE",
      riskDate: null,
    }));
    addLog("PROTOCOL ACCEPTED", "DAY ACTIVE");
  };

  const handleDeclineProtocol = () => {
    setShowNotification(false);
    setDailyError(null);
    setSystemCore((prev) => ({
      ...prev,
      state: "LOCKED",
      risk: "AT RISK",
      riskDate: new Date(),
    }));
    addLog("PROTOCOL REFUSED", "PENALTY APPLIED");
  };

  const handleAcceptMission = (id: string) => {
    const mission = missions.find((m) => m.id === id);
    if (!mission) return;

    setMissions((prev) =>
      prev.map((m) =>
        m.id === id ? { ...m, state: "ACTIVE", acceptedOn: new Date() } : m
      )
    );
    setSystemCore((prev) => ({ ...prev, state: "ACTIVE" }));
    setDailyError(null);
    addLog("MISSION ACCEPTED", mission.title);
  };

  const handleClaimMission = (id: string) => {
    const mission = missions.find((m) => m.id === id);
    if (!mission) return;

    const now = new Date();
    setDailyError(null);
    const nowISO = toISODate(now);
    const yesterdayISO = addDaysISO(nowISO, -1);

    // Update mission state (keep in list for tomorrow reset)
    setMissions((prev) =>
      prev.map((m) =>
        m.id === id ? { ...m, state: "CLEARED", clearedOn: now } : m
      )
    );

    // Calculate new totals
    const newTotalExp = systemCore.totalExp + mission.reward;
    const oldLevel = systemCore.level;
    const newLevel = Math.floor(newTotalExp / systemCore.expPerLevel) + 1;

    setSystemCore((prev) => {
      // SMART streak: first activity of the day updates streak
      const isFirstActionToday = prev.lastActiveDate !== nowISO;
      let nextStreak = prev.streak;

      if (isFirstActionToday) {
        const continuesNormally = prev.lastActiveDate === yesterdayISO;
        const savedFromRisk =
          prev.risk === "AT RISK" &&
          prev.riskDate &&
          toISODate(prev.riskDate) === yesterdayISO;

        if (continuesNormally || savedFromRisk) nextStreak = prev.streak + 1;
        else nextStreak = 1;
      }

      return {
        ...prev,
        totalExp: newTotalExp,
        state: "ACTIVE",
        risk: "SAFE",
        riskDate: null,
        lastActiveDate: nowISO,
        streak: nextStreak,
      };
    });

    // Add mission log
    const dateStr = nowISO;
    const missionLog: MissionLog = {
      id: Date.now().toString(),
      log: `${dateStr} • MISSION CLEARED • +${mission.reward} EXP`,
      date: now,
      exp: mission.reward,
      missionId: id,
      isToday: true,
    };
    setMissionLogs((prev) => [missionLog, ...prev]);

    // Check for level up. When the new level exceeds the previous level, record
    // a log entry and trigger the level up overlay by setting levelUpMsg.
    if (newLevel > oldLevel) {
      const lvlStr = `LVL ${newLevel.toString().padStart(2, "0")}`;
      addLog("LEVEL UP", lvlStr);
      setLevelUpMsg(lvlStr);
    }

    // No removal: daily reset will recycle missions (sellable behavior)
  };

  /**
   * Create or update a mission. If a mission with the given id exists, its
   * title and reward are updated. Otherwise a new mission with state
   * AVAILABLE is appended. After saving the log is recorded, the form
   * closes and any editing state is cleared.
   */
  const handleAddMission = (id: string, title: string, reward: number) => {
    setMissions((prev) => {
      const existingIndex = prev.findIndex((m) => m.id === id);
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = { ...updated[existingIndex], title, reward };
        return updated;
      }
      return [...prev, { id, title, reward, state: "AVAILABLE" }];
    });
    addLog(editingMission ? "MISSION UPDATED" : "MISSION CREATED", title);
    setEditingMission(null);
    setShowMissionCreator(false);
  };

  /**
   * Remove a mission completely. This affects all mission lists (available,
   * active or cleared). A deletion is logged with the mission id.
   */
  const handleDeleteMission = (id: string) => {
    setMissions((prev) => prev.filter((m) => m.id !== id));
    addLog("MISSION DELETED", id);
  };

  /**
   * Enter editing mode for the given mission. The MissionCreator form will
   * prefill with this mission's data and the editingMission state is set.
   */
  const handleEditMission = (mission: Mission) => {
    setEditingMission(mission);
    setShowMissionCreator(true);
  };

  /**
   * Update SystemCore values, such as dailyTarget or expPerLevel, based on
   * partial updates from the SettingsPanel. Only provided keys will be
   * updated. This keeps other state fields unchanged.
   */
  const handleUpdateSettings = (updates: Partial<SystemCore>) => {
    setSystemCore((prev) => ({ ...prev, ...updates }));
  };

  /**
   * Accept an AI-generated mission suggestion. Creates a new mission with a
   * generated id, using the provided title and reward, by delegating to
   * handleAddMission. This helper is passed down to the SuggestedMissionCard.
   */
  const handleAddSuggestedMission = (title: string, reward: number) => {
    const id = Date.now().toString();
    handleAddMission(id, title, reward);
  };

  const handleCloseDayActive = () => {
    if (systemCore.clearedToday === 0) {
      setDailyError("INVALID ACTION: NO MISSIONS CLEARED TODAY.");
      return;
    }

    // In SMART mode streak already updated on first mission claim.
    setSystemCore((prev) => ({
      ...prev,
      risk: "SAFE",
      state: "PENDING",
      riskDate: null,
    }));
    setDailyError(null);
    addLog("DAY CLOSED", `ACTIVE • STREAK ${systemCore.streak.toString().padStart(2, "0")}`);
  };

  const handleCloseDayEmpty = () => {
    const isFirstEmpty = !systemCore.riskDate;

    if (isFirstEmpty) {
      setSystemCore((prev) => ({
        ...prev,
        risk: "AT RISK",
        riskDate: new Date(),
        state: "PENDING",
      }));
      addLog("DAY CLOSED", "EMPTY • RISK STATUS: AT RISK");
      setDailyError(null);
    } else {
      setSystemCore((prev) => ({
        ...prev,
        risk: "RESET REQUIRED",
        state: "PENDING",
      }));
      addLog("DAY CLOSED", "EMPTY • RESET REQUIRED");
      setDailyError(null);
    }
  };

  const handleExecuteReset = () => {
    setSystemCore((prev) => ({
      ...prev,
      streak: 0,
      risk: "SAFE",
      state: "PENDING",
      riskDate: null,
    }));
    addLog("SYSTEM RESET", "STREAK RESET TO 00");
    setDailyError(null);
  };

  // In SMART mode we explicitly set RESET REQUIRED on the second consecutive empty day.
  const resetRequired = systemCore.risk === "RESET REQUIRED";

  const showDevControls = typeof import.meta !== "undefined" && import.meta.env?.DEV;

  const handleFactoryReset = () => {
    clearState();
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-cyan-100 p-6 md:p-12">
      {/* Notification Modal */}
      <NotificationModal
        variant={notificationVariant}
        onAccept={handleAcceptProtocol}
        onDecline={handleDeclineProtocol}
        show={showNotification}
      />
      {/* Level Up Overlay */}
      <LevelUpOverlay message={levelUpMsg} />

      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-2 pb-6 border-b border-cyan-500/20">
          <h1 className="tracking-[0.3em] text-cyan-400">SYSTEM</h1>
          <p className="text-xs tracking-[0.25em] text-cyan-400/50">
            HIDDEN UI / DAILY PROTOCOL
          </p>
        </div>

        {/* Notification Switcher (Dev Only) */}
        {showDevControls && (
        <div className="flex gap-2 justify-center flex-wrap">
          <button
            onClick={() => {
              setShowNotification(true);
              setNotificationVariant("normal");
            }}
            className="px-4 py-2 text-xs border border-cyan-500/30 hover:bg-cyan-500/10 transition-colors tracking-[0.2em]"
          >
            SHOW NORMAL
          </button>
          <button
            onClick={() => {
              setShowNotification(true);
              setNotificationVariant("urgent");
            }}
            className="px-4 py-2 text-xs border border-cyan-500/30 hover:bg-cyan-500/10 transition-colors tracking-[0.2em]"
          >
            SHOW URGENT
          </button>
          <button
            onClick={() => {
              setShowNotification(true);
              setNotificationVariant("weekly");
            }}
            className="px-4 py-2 text-xs border border-cyan-500/30 hover:bg-cyan-500/10 transition-colors tracking-[0.2em]"
          >
            SHOW WEEKLY
          </button>
        </div>
        )}

        {/* Status Window */}
        <StatusWindow
          level={systemCore.level}
          rank={systemCore.rank}
          expCurrent={systemCore.expCurrent}
          expPerLevel={systemCore.expPerLevel}
          streak={systemCore.streak}
          todayCleared={systemCore.clearedToday}
          dailyTarget={systemCore.dailyTarget}
          risk={resetRequired ? "RESET REQUIRED" : systemCore.risk}
        />

        {/* AI Suggested Mission */}
        <div>
          <SuggestedMissionCard
            suggestion={suggestion}
            onAdd={handleAddSuggestedMission}
          />
        </div>

        {/* Mission Creator Section */}
        <div className="border border-cyan-500/30 bg-slate-900/30">
          {showMissionCreator ? (
            <div className="p-6 border-t border-cyan-500/30">
              <MissionCreator
                initial={editingMission}
                onSubmit={handleAddMission}
                onCancel={() => {
                  setShowMissionCreator(false);
                  setEditingMission(null);
                }}
              />
            </div>
          ) : (
            <button
              onClick={() => {
                setEditingMission(null);
                setShowMissionCreator(true);
              }}
              className="w-full px-6 py-4 flex items-center justify-center hover:bg-cyan-500/5 transition-colors tracking-[0.25em] text-cyan-100"
            >
              ADD MISSION
            </button>
          )}
        </div>

        {/* Mission Board */}
        <EnhancedMissionBoard
          missions={missions}
          onAccept={handleAcceptMission}
          onClaim={handleClaimMission}
          onDelete={handleDeleteMission}
          onEdit={handleEditMission}
        />

        {/* Daily Report */}
        <DailyReportEnhanced
          missionsCleared={systemCore.clearedToday}
          dailyTarget={systemCore.dailyTarget}
          expAcquired={systemCore.expToday}
          state={systemCore.state}
          resetRequired={Boolean(resetRequired)}
          onCloseDayActive={handleCloseDayActive}
          onCloseDayEmpty={handleCloseDayEmpty}
          onExecuteReset={handleExecuteReset}
          error={dailyError}
        />

        {/* Weekly Report Toggle */}
        <div className="border border-cyan-500/30 bg-slate-900/30">
          <button
            onClick={() => setShowWeeklyReport(!showWeeklyReport)}
            className="w-full px-6 py-4 flex items-center justify-between hover:bg-cyan-500/5 transition-colors"
          >
            <span className="tracking-[0.25em]">WEEKLY REPORT</span>
            {showWeeklyReport ? (
              <ChevronDown className="w-5 h-5" />
            ) : (
              <ChevronRight className="w-5 h-5" />
            )}
          </button>
          {showWeeklyReport && (
            <div className="p-6 border-t border-cyan-500/30">
              <WeeklyReport
                daysActive={5}
                missionsCleared={26}
                expAcquired={840}
                rankChange="E → D"
              />
            </div>
          )}
        </div>

        {/* Mission Log Toggle */}
        <div className="border border-cyan-500/30 bg-slate-900/30">
          <button
            onClick={() => setShowMissionLog(!showMissionLog)}
            className="w-full px-6 py-4 flex items-center justify-between hover:bg-cyan-500/5 transition-colors"
          >
            <span className="tracking-[0.25em]">SYSTEM LOG (ARCHIVE)</span>
            {showMissionLog ? (
              <ChevronDown className="w-5 h-5" />
            ) : (
              <ChevronRight className="w-5 h-5" />
            )}
          </button>
          {showMissionLog && (
            <div className="border-t border-cyan-500/30">
              <MissionLogViewer logs={missionLogs} />
            </div>
          )}
        </div>

        {/* Settings Toggle */}
        <div className="border border-cyan-500/30 bg-slate-900/30">
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="w-full px-6 py-4 flex items-center justify-between hover:bg-cyan-500/5 transition-colors"
          >
            <div className="flex items-center gap-3">
              <Settings className="w-5 h-5" />
              <span className="tracking-[0.25em]">SETTINGS</span>
            </div>
            {showSettings ? (
              <ChevronDown className="w-5 h-5" />
            ) : (
              <ChevronRight className="w-5 h-5" />
            )}
          </button>
          {showSettings && (
            <div className="p-6 border-t border-cyan-500/30 space-y-4">
              {/* Editable or read-only settings content */}
              {editSettings ? (
                <SettingsPanel
                  systemCore={systemCore}
                  onUpdate={handleUpdateSettings}
                  onClose={() => setEditSettings(false)}
                />
              ) : (
                <>
                  <div className="text-xs tracking-[0.15em] space-y-3">
                    <p className="text-cyan-400/70">SYSTEM CONFIGURATION</p>
                    <div className="space-y-1 text-cyan-400/50">
                      <p>• DAILY TARGET: {systemCore.dailyTarget} MISSIONS</p>
                      <p>• EXP PER LEVEL: {systemCore.expPerLevel}</p>
                      <p>• CURRENT STREAK: {systemCore.streak}</p>
                      <p>• TOTAL EXP: {systemCore.totalExp}</p>
                      <p>• RANK THRESHOLDS: E(1-9) D(10-19) C(20-29) B(30-39) A(40-49) S(50+)</p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-3">
                    <button
                      onClick={() => setEditSettings(true)}
                      className="px-4 py-2 border border-cyan-500/50 hover:bg-cyan-500/15 transition-colors tracking-[0.2em] text-xs text-cyan-100"
                    >
                      EDIT SETTINGS
                    </button>
                    {/* Theme toggle placed here for easy access */}
                    <ThemeToggle dark={darkMode} onToggle={handleToggleTheme} />
                  </div>
                </>
              )}
              <div className="pt-4 border-t border-cyan-500/20 space-y-2">
                <p className="text-cyan-400/70 tracking-[0.15em] text-xs">
                  MAINTENANCE
                </p>
                <button
                  onClick={handleFactoryReset}
                  className="w-full px-4 py-3 border border-red-500/50 bg-red-500/5 hover:bg-red-500/15 transition-all tracking-[0.2em] text-xs text-red-300"
                >
                  FACTORY RESET
                </button>
                <p className="mt-1 text-xs text-cyan-400/50 tracking-[0.15em]">
                  CLEARS LOCAL DATA ON THIS DEVICE.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}