import React from "react";
import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export interface OptionButtonProps {
  label: "a" | "b" | "c" | "d";
  text: string;
  isSelected: boolean;
  isRevealed?: boolean;
  isCorrect?: boolean;
  onClick: () => void;
  disabled?: boolean;
}

export function OptionButton({
  label,
  text,
  isSelected,
  isRevealed = false,
  isCorrect = false,
  onClick,
  disabled = false,
}: OptionButtonProps) {
  // Compute style based on state
  let stateStyles =
    "border-slate-800 bg-slate-900/60 hover:bg-slate-800/80 hover:border-slate-700 text-slate-200";
  let badgeStyles = "bg-slate-800 text-slate-400 border-slate-700";

  if (isSelected && !isRevealed) {
    stateStyles = "border-emerald-500 bg-emerald-950/40 text-white shadow-sm ring-1 ring-emerald-500/50";
    badgeStyles = "bg-emerald-600 text-white border-emerald-500";
  } else if (isRevealed) {
    if (isCorrect) {
      stateStyles = "border-emerald-500 bg-emerald-950/60 text-emerald-100 ring-1 ring-emerald-500";
      badgeStyles = "bg-emerald-600 text-white border-emerald-500";
    } else if (isSelected && !isCorrect) {
      stateStyles = "border-red-500 bg-red-950/60 text-red-100 ring-1 ring-red-500";
      badgeStyles = "bg-red-600 text-white border-red-500";
    } else {
      stateStyles = "opacity-50 border-slate-800 bg-slate-950 text-slate-500";
      badgeStyles = "bg-slate-800 text-slate-600 border-slate-800";
    }
  }

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "w-full p-4 rounded-2xl border text-left transition-all duration-200 flex items-start gap-3.5 select-none focus:outline-none",
        stateStyles
      )}
    >
      <div
        className={cn(
          "w-7 h-7 rounded-xl border flex items-center justify-center font-bold text-xs uppercase flex-shrink-0 transition-colors",
          badgeStyles
        )}
      >
        {isRevealed && isCorrect ? (
          <Check className="w-4 h-4 text-white stroke-[3]" />
        ) : isRevealed && isSelected && !isCorrect ? (
          <X className="w-4 h-4 text-white stroke-[3]" />
        ) : (
          label
        )}
      </div>

      <div className="flex-1 text-sm sm:text-base font-normal leading-relaxed pt-0.5">
        {text}
      </div>
    </button>
  );
}
