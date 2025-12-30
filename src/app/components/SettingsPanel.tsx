import React, { useState } from "react";
import type { SystemCore } from "../types";

/**
 * SettingsPanel displays editable controls for key SystemCore parameters.
 * It allows users to update the daily target and the exp required per level.
 * When the user saves, the panel calls onUpdate with the changes and
 * closes itself via onClose. Cancel just closes the panel.
 */
interface SettingsPanelProps {
  /** Current system state used to prefill the inputs */
  systemCore: SystemCore;
  /** Called with partial updates to SystemCore when the user saves */
  onUpdate: (updates: Partial<SystemCore>) => void;
  /** Called when the panel should close without saving */
  onClose: () => void;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({ systemCore, onUpdate, onClose }) => {
  const [dailyTarget, setDailyTarget] = useState(systemCore.dailyTarget.toString());
  const [expPerLevel, setExpPerLevel] = useState(systemCore.expPerLevel.toString());

  const handleSave = () => {
    const updates: Partial<SystemCore> = {};
    const parsedTarget = parseInt(dailyTarget, 10);
    const parsedExp = parseInt(expPerLevel, 10);
    if (!isNaN(parsedTarget) && parsedTarget > 0 && parsedTarget !== systemCore.dailyTarget) {
      updates.dailyTarget = parsedTarget;
    }
    if (!isNaN(parsedExp) && parsedExp > 0 && parsedExp !== systemCore.expPerLevel) {
      updates.expPerLevel = parsedExp;
    }
    if (Object.keys(updates).length > 0) {
      onUpdate(updates);
    }
    onClose();
  };

  return (
    <div className="space-y-4">
      <div className="text-xs text-cyan-400/70 tracking-[0.15em] mb-2">
        <p>EDIT SYSTEM PARAMETERS</p>
      </div>
      <div className="space-y-4">
        <div>
          <label className="block mb-1 tracking-[0.15em] text-xs text-cyan-400/70">
            DAILY TARGET (MISSIONS)
          </label>
          <input
            type="number"
            min={1}
            value={dailyTarget}
            onChange={(e) => setDailyTarget(e.target.value)}
            className="w-full px-3 py-2 rounded bg-white text-black border border-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />
        </div>
        <div>
          <label className="block mb-1 tracking-[0.15em] text-xs text-cyan-400/70">
            EXP PER LEVEL
          </label>
          <input
            type="number"
            min={1}
            value={expPerLevel}
            onChange={(e) => setExpPerLevel(e.target.value)}
            className="w-full px-3 py-2 rounded bg-white text-black border border-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />
        </div>
      </div>
      <div className="flex gap-2 justify-end pt-2">
        <button
          onClick={onClose}
          className="px-4 py-2 border border-gray-500 bg-gray-700 hover:bg-gray-600 transition-colors tracking-[0.15em] text-xs text-cyan-100"
        >
          CANCEL
        </button>
        <button
          onClick={handleSave}
          className="px-4 py-2 border border-cyan-500 bg-cyan-500/20 hover:bg-cyan-500/30 transition-colors tracking-[0.15em] text-xs text-cyan-100"
        >
          SAVE
        </button>
      </div>
    </div>
  );
};

export default SettingsPanel;