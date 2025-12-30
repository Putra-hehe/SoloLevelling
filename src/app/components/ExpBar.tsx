import React from "react";

/**
 * ExpBar renders a horizontal progress bar representing experience
 * accumulation toward the next level. The bar smoothly animates its
 * width as the current experience changes. It takes the current
 * experience and the total required experience and computes the
 * percentage filled.
 */
interface ExpBarProps {
  /** Current amount of experience points */
  current: number;
  /** Experience points required to reach the next level */
  total: number;
}

export const ExpBar: React.FC<ExpBarProps> = ({ current, total }) => {
  // Guard against division by zero and clamp between 0 and 100
  const percent = total > 0 ? Math.min(100, Math.max(0, (current / total) * 100)) : 0;
  return (
    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
      <div
        className="h-full bg-cyan-500 transition-all duration-700 ease-out"
        style={{ width: `${percent}%` }}
      />
    </div>
  );
};