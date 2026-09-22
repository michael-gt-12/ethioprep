import React from "react";
import { Clock, AlertCircle } from "lucide-react";
import { formatSeconds } from "@/lib/utils/format";
import { cn } from "@/lib/utils/cn";

export interface QuizTimerProps {
  seconds: number;
  className?: string;
}

export function QuizTimer({ seconds, className }: QuizTimerProps) {
  // In EUEE, students have ~1.5 - 2 minutes per question. Alert if > 120s.
  const isPacingWarning = seconds > 120;

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-semibold transition-all duration-300",
        isPacingWarning
          ? "bg-amber-950/60 border border-amber-500/60 text-amber-300 animate-pulse"
          : "bg-slate-800/80 border border-slate-700/60 text-slate-300",
        className
      )}
    >
      {isPacingWarning ? (
        <AlertCircle className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
      ) : (
        <Clock className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
      )}
      <span>{formatSeconds(seconds)}</span>
      {isPacingWarning && (
        <span className="text-[10px] text-amber-400/80 hidden sm:inline">
          (Pacing Alert)
        </span>
      )}
    </div>
  );
}
