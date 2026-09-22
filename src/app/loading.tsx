import React from "react";
import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-4">
      <div className="relative">
        <div className="w-12 h-12 rounded-full border-2 border-emerald-500/20 border-t-emerald-500 animate-spin" />
      </div>
      <div className="text-xs text-slate-400 font-medium tracking-wide">
        Loading EthioPrep...
      </div>
    </div>
  );
}
