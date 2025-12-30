import React, { useState, useEffect } from "react";

/**
 * MissionCreator is a reusable form for creating or editing missions.
 * It accepts optional initial values to prefill the form when editing.
 * When the form is submitted, it calls `onSubmit` with a generated ID
 * (or the existing mission ID if editing), the title and the reward.
 */
interface MissionCreatorProps {
  /**
   * Called when the form is submitted. Receives id, title and reward.
   */
  onSubmit: (id: string, title: string, reward: number) => void;
  /**
   * Called when the user cancels editing. Should close the form.
   */
  onCancel: () => void;
  /**
   * Optional existing mission to edit. When provided, the form will
   * prefill its fields and reuse the mission id when saving.
   */
  initial?: {
    id: string;
    title: string;
    reward: number;
  } | null;
}

const MissionCreator: React.FC<MissionCreatorProps> = ({ onSubmit, onCancel, initial }) => {
  // Controlled form inputs for title and reward. Use strings so the
  // inputs remain controlled even if the initial reward is undefined.
  const [title, setTitle] = useState(initial?.title ?? "");
  const [reward, setReward] = useState(initial?.reward?.toString() ?? "");

  // When the initial prop changes (e.g. switching from editing one mission
  // to another), update the local state accordingly. Without this effect
  // the form would keep stale values from the previous edit.
  useEffect(() => {
    setTitle(initial?.title ?? "");
    setReward(initial?.reward?.toString() ?? "");
  }, [initial]);

  // Handler for form submission. Prevents the default submit event and
  // validates the form values before calling onSubmit. If the reward is
  // not a positive integer or the title is empty, the handler does
  // nothing. Otherwise it uses the existing id or generates a new one
  // from the current timestamp.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedReward = parseInt(reward, 10);
    if (!title.trim() || isNaN(parsedReward) || parsedReward <= 0) {
      return;
    }
    const id = initial?.id ?? Date.now().toString();
    onSubmit(id, title.trim(), parsedReward);
    // Clear form fields after submission to prepare for the next create.
    setTitle("");
    setReward("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block mb-1 tracking-[0.15em] text-xs text-cyan-400/70">
          MISSION TITLE
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-3 py-2 rounded bg-white text-black border border-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          placeholder="e.g. EXECUTE DEEP WORK — 45M"
        />
      </div>
      <div>
        <label className="block mb-1 tracking-[0.15em] text-xs text-cyan-400/70">
          REWARD (EXP)
        </label>
        <input
          type="number"
          min={1}
          value={reward}
          onChange={(e) => setReward(e.target.value)}
          className="w-full px-3 py-2 rounded bg-white text-black border border-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-400"
        />
      </div>
      <div className="flex gap-2 justify-end">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 border border-gray-500 bg-gray-700 hover:bg-gray-600 transition-colors tracking-[0.15em] text-xs text-cyan-100"
        >
          CANCEL
        </button>
        <button
          type="submit"
          className="px-4 py-2 border border-cyan-500 bg-cyan-500/20 hover:bg-cyan-500/30 transition-colors tracking-[0.15em] text-xs text-cyan-100"
        >
          SAVE
        </button>
      </div>
    </form>
  );
};

export default MissionCreator;