import React from "react";

/**
 * SuggestedMissionCard renders an AI-generated mission suggestion. When
 * present it displays the suggested title and reward along with a button
 * to add the mission to the user's board. If no suggestion is
 * provided the component renders nothing.
 */
interface SuggestedMissionCardProps {
  suggestion: { title: string; reward: number } | null;
  onAdd: (title: string, reward: number) => void;
}

export const SuggestedMissionCard: React.FC<SuggestedMissionCardProps> = ({ suggestion, onAdd }) => {
  if (!suggestion) return null;
  const { title, reward } = suggestion;
  return (
    <div className="border border-cyan-500/30 bg-slate-900/30 p-4 space-y-2">
      <h4 className="text-sm tracking-[0.2em] text-cyan-300">AI SUGGESTION</h4>
      <p className="text-sm tracking-[0.15em] text-cyan-200 break-words">
        {title}
      </p>
      <p className="text-xs text-cyan-400/70 tracking-wider">
        REWARD: <span className="text-cyan-400">+{reward} EXP</span>
      </p>
      <button
        onClick={() => onAdd(title, reward)}
        className="mt-2 px-4 py-2 border border-cyan-500/50 hover:bg-cyan-500/15 transition-colors tracking-[0.2em] text-xs text-cyan-100"
      >
        ADD TO BOARD
      </button>
    </div>
  );
};