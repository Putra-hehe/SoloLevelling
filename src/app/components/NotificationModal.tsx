import { CircleAlert } from "lucide-react";

interface NotificationModalProps {
  variant: "normal" | "urgent" | "weekly";
  onAccept: () => void;
  onDecline: () => void;
  timeRemaining?: string;
  show: boolean;
}

export function NotificationModal({
  variant,
  onAccept,
  onDecline,
  timeRemaining = "00:02:00",
  show,
}: NotificationModalProps) {
  if (!show) return null;

  const renderContent = () => {
    switch (variant) {
      case "normal":
        return (
          <>
            <div className="space-y-6 mb-8 text-center">
              <p className="tracking-[0.2em]">DAILY PROTOCOL HAS BEEN ISSUED.</p>
              <p className="tracking-[0.2em]">REFUSAL WILL TRIGGER RISK.</p>
              <p className="tracking-[0.2em] mt-8">ACCEPT?</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={onAccept}
                className="px-8 py-3 border border-cyan-500/50 hover:bg-cyan-500/20 hover:border-cyan-400 transition-all tracking-[0.25em]"
              >
                YES — ACCEPT
              </button>
              <button
                onClick={onDecline}
                className="px-8 py-3 border border-cyan-500/50 hover:bg-cyan-500/20 hover:border-cyan-400 transition-all tracking-[0.25em]"
              >
                NO — REFUSE
              </button>
            </div>
          </>
        );

      case "urgent":
        return (
          <>
            <div className="space-y-6 mb-8 text-center">
              <p className="tracking-[0.2em]">STREAK STATUS: <span className="text-red-500">AT RISK</span></p>
              <p className="tracking-[0.2em]">RESET IF TOMORROW IS EMPTY.</p>
              <p className="tracking-[0.2em] mt-8">ACCEPT PROTOCOL NOW?</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={onAccept}
                className="px-8 py-3 border border-cyan-500/50 hover:bg-cyan-500/20 hover:border-cyan-400 transition-all tracking-[0.25em]"
              >
                ACCEPT — NOW
              </button>
              <button
                onClick={onDecline}
                className="px-8 py-3 border border-cyan-500/50 hover:bg-cyan-500/20 hover:border-cyan-400 transition-all tracking-[0.25em]"
              >
                REFUSE
              </button>
            </div>
          </>
        );

      case "weekly":
        return (
          <>
            <div className="space-y-6 mb-8 text-center">
              <p className="tracking-[0.2em]">WEEKLY REPORT GENERATED.</p>
              <p className="tracking-[0.2em]">SYSTEM READY.</p>
              <p className="tracking-[0.2em] mt-8">OPEN REPORT?</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={onAccept}
                className="px-8 py-3 border border-cyan-500/50 hover:bg-cyan-500/20 hover:border-cyan-400 transition-all tracking-[0.25em]"
              >
                OPEN
              </button>
              <button
                onClick={onDecline}
                className="px-8 py-3 border border-cyan-500/50 hover:bg-cyan-500/20 hover:border-cyan-400 transition-all tracking-[0.25em]"
              >
                DISMISS
              </button>
            </div>
          </>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="w-full max-w-2xl">
        <div className="border border-cyan-500/40 bg-slate-900/95 backdrop-blur-md shadow-[0_0_30px_rgba(6,182,212,0.3)]">
          <div className="border-b border-cyan-500/40 px-6 py-4 flex items-center gap-3 bg-slate-900/50">
            <CircleAlert className="w-5 h-5 text-cyan-400" />
            <span className="tracking-[0.25em]">NOTIFICATION</span>
          </div>
          <div className="px-8 py-10">{renderContent()}</div>
        </div>
      </div>
    </div>
  );
}
