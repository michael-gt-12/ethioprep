"use client";

import React from "react";
import { AlertCircle, RotateCcw, ArrowRight, X } from "lucide-react";
import { Button } from "@/components/ui/Button";

export interface SessionRecoveryModalProps {
  isOpen: boolean;
  onContinue: () => void;
  onDiscard: () => void;
  subjectName?: string;
  questionCount?: number;
}

export function SessionRecoveryModal({
  isOpen,
  onContinue,
  onDiscard,
  subjectName,
  questionCount,
}: SessionRecoveryModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="max-w-md w-full glass-card rounded-2xl p-6 border border-emerald-500/30 space-y-4 shadow-2xl">
        <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
          <RotateCcw className="w-6 h-6" />
        </div>

        <div>
          <h3 className="text-lg font-bold text-white font-display">
            Resume Unfinished Quiz Session?
          </h3>
          <p className="text-xs text-slate-300 mt-1 leading-relaxed">
            We detected an unfinished {subjectName || "exam"} practice quiz ({questionCount || "several"} questions)
            saved on your device. Would you like to pick up where you left off?
          </p>
        </div>

        <div className="pt-2 flex items-center justify-end gap-2.5">
          <Button variant="ghost" size="sm" onClick={onDiscard} className="text-xs text-slate-400">
            Discard Session
          </Button>
          <Button variant="primary" size="sm" onClick={onContinue} className="gap-1.5 text-xs">
            <span>Resume Quiz</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
