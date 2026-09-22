import React from "react";
import { CheckCircle2, XCircle, Lightbulb, BookOpen } from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";

export interface ExplanationCardProps {
  isCorrect: boolean;
  correctOption: string;
  explanation: string;
  topicName?: string;
}

export function ExplanationCard({
  isCorrect,
  correctOption,
  explanation,
  topicName,
}: ExplanationCardProps) {
  return (
    <Card
      className={`border animate-fade-in ${
        isCorrect
          ? "border-emerald-500/40 bg-emerald-950/20"
          : "border-amber-500/40 bg-amber-950/20"
      }`}
    >
      <CardContent className="space-y-3 pt-6">
        <div className="flex items-center gap-2">
          {isCorrect ? (
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
              <CheckCircle2 className="w-5 h-5" />
              <span>Correct Answer! Well done.</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
              <XCircle className="w-5 h-5" />
              <span>
                Incorrect. Correct option is ({correctOption.toUpperCase()})
              </span>
            </div>
          )}
        </div>

        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800/80 space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
            <span>Step-by-Step Solution & Concept</span>
          </div>

          <p className="text-sm text-slate-200 leading-relaxed font-sans">
            {explanation}
          </p>

          {topicName && (
            <div className="pt-2 text-xs text-slate-400 flex items-center gap-1.5 border-t border-slate-800/60 mt-2">
              <BookOpen className="w-3.5 h-3.5 text-slate-500" />
              <span>Syllabus Topic: {topicName}</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
