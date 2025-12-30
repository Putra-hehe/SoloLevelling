import React from "react";

/**
 * LevelUpOverlay displays a full-screen overlay when the user gains a
 * new level. The overlay is semi-transparent and contains a centered
 * message. It automatically relies on parent state to determine
 * visibility; when the `message` prop is null the overlay renders
 * nothing. Tailwind animations are used to create a bounce effect.
 */
interface LevelUpOverlayProps {
  /** The message to display, e.g. "LVL 08". If null the overlay is hidden. */
  message: string | null;
}

export const LevelUpOverlay: React.FC<LevelUpOverlayProps> = ({ message }) => {
  if (!message) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
      {/* content */}
      <div className="relative z-10 p-8 rounded-lg border border-cyan-500 shadow-2xl bg-slate-900/90 animate-bounce">
        <h2 className="text-3xl md:text-4xl font-bold tracking-widest text-cyan-400 mb-2 text-center">
          LEVEL UP!
        </h2>
        <p className="text-xl md:text-2xl tracking-wider text-cyan-300 text-center">
          {message}
        </p>
      </div>
    </div>
  );
};