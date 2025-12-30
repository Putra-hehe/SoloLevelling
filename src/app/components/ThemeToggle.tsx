import React from "react";

/**
 * ThemeToggle displays a simple switch for toggling dark and light modes.
 * When clicked it calls the provided callback, leaving state management
 * to the parent. It shows different labels depending on the current mode.
 */
interface ThemeToggleProps {
  dark: boolean;
  onToggle: () => void;
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ dark, onToggle }) => {
  return (
    <button
      onClick={onToggle}
      className="px-4 py-2 border border-cyan-500/50 bg-cyan-500/10 hover:bg-cyan-500/20 transition-colors tracking-[0.15em] text-xs text-cyan-100"
    >
      {dark ? "LIGHT MODE" : "DARK MODE"}
    </button>
  );
};

export default ThemeToggle;