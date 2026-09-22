"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Trophy,
  CheckCircle2,
  XCircle,
  Clock,
  ArrowRight,
  RotateCcw,
  LayoutDashboard,
  BrainCircuit,
  Sparkles,
  Layers,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { formatSeconds, formatPercentage } from "@/lib/utils/format";

interface SubmissionData {
  sessionId: string;
  score: number;
  total: number;
  accuracyPct: number;
  totalTimeSeconds: number;
  results: Array<{
    questionId: string;
    stem: string;
    options: { a: string; b: string; c: string; d: string };
    selectedOption: string;
    correctOption: string;
    isCorrect: boolean;
    explanation: string;
    timeSpentSeconds: number;
    topicName: string;
    subjectName: string;
  }>;
}

export default function QuizResultsPage({
  params,
}: {
  params: { sessionId: string };
}) {
  const sessionId = params.sessionId;
  const [data, setData] = useState<SubmissionData | null>(null);

  useEffect(() => {
    const raw = localStorage.getItem(`ethioprep_results_${sessionId}`);
    if (raw) {
      try {
        setData(JSON.parse(raw));
      } catch (e) {
        console.error("Failed to parse stored results", e);
      }
    }
  }, [sessionId]);

  if (!data) {
    return (
      <div className="max-w-md mx-auto my-20 p-8 rounded-2xl glass-card text-center space-y-4">
        <h2 className="text-xl font-bold text-white">No Results Found</h2>
        <p className="text-xs text-slate-400">
          This quiz session has either been completed or was not recorded.
        </p>
        <Link href="/subjects">
          <Button variant="primary" size="sm" className="gap-2">
            <RotateCcw className="w-4 h-4" />
            <span>Practice Another Subject</span>
          </Button>
        </Link>
      </div>
    );
  }

  const { score, total, accuracyPct, totalTimeSeconds, results } = data;

  const getAccuracyBadgeVariant = (pct: number) => {
    if (pct >= 70) return "success";
    if (pct >= 50) return "warning";
    return "danger";
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Top Results Hero Card */}
      <div className="glass-card rounded-3xl p-8 md:p-10 border border-slate-800 text-center relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-900 to-emerald-950/20">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-500 to-amber-500 p-0.5 mx-auto mb-4 flex items-center justify-center shadow-lg shadow-emerald-950/60">
          <div className="w-full h-full bg-slate-900 rounded-[14px] flex items-center justify-center">
            <Trophy className="w-8 h-8 text-amber-400" />
          </div>
        </div>

        <Badge variant={getAccuracyBadgeVariant(accuracyPct)} className="mb-3 text-xs">
          {accuracyPct >= 70
            ? "Excellent Mastery!"
            : accuracyPct >= 50
            ? "Good Progress — Keep Pushing!"
            : "Review Recommended"}
        </Badge>

        <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-white">
          Quiz Completed!
        </h1>

        <p className="text-slate-400 text-sm max-w-md mx-auto mt-2">
          Here is how you performed against real past Ethiopian National Entrance Exam standards.
        </p>

        {/* Score & Time KPI Bar */}
        <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto mt-8">
          <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 text-center">
            <div className="text-2xl sm:text-3xl font-extrabold text-white font-display">
              {score} <span className="text-sm font-normal text-slate-400">/ {total}</span>
            </div>
            <div className="text-[10px] uppercase tracking-wider text-slate-400 mt-1 font-semibold">
              Score
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 text-center">
            <div
              className={`text-2xl sm:text-3xl font-extrabold font-display ${
                accuracyPct >= 70
                  ? "text-emerald-400"
                  : accuracyPct >= 50
                  ? "text-amber-400"
                  : "text-red-400"
              }`}
            >
              {accuracyPct}%
            </div>
            <div className="text-[10px] uppercase tracking-wider text-slate-400 mt-1 font-semibold">
              Accuracy
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 text-center">
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-200 font-display">
              {formatSeconds(totalTimeSeconds)}
            </div>
            <div className="text-[10px] uppercase tracking-wider text-slate-400 mt-1 font-semibold">
              Total Time
            </div>
          </div>
        </div>

        {/* Navigation CTAs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/dashboard">
            <Button size="md" className="gap-2 shadow-glass-glow">
              <LayoutDashboard className="w-4 h-4" />
              <span>View Analytics Dashboard</span>
            </Button>
          </Link>
          <Link href="/subjects">
            <Button variant="secondary" size="md" className="gap-2">
              <RotateCcw className="w-4 h-4" />
              <span>Practice Another Quiz</span>
            </Button>
          </Link>
        </div>
      </div>

      {/* Adaptive Recommendation Card */}
      <div className="glass-card rounded-2xl p-6 border border-emerald-500/30 bg-emerald-950/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0 mt-0.5">
            <BrainCircuit className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Recommended Next Practice</span>
            </div>
            <p className="text-sm text-slate-200 mt-1 leading-relaxed">
              Based on your quiz accuracy, you will gain the highest score increase by reinforcing
              kinematics and foundational algebra concepts.
            </p>
          </div>
        </div>

        <Link href="/subjects" className="flex-shrink-0 w-full sm:w-auto">
          <Button variant="outline" size="sm" className="w-full gap-2 text-xs">
            <span>Continue Practice</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        </Link>
      </div>

      {/* Detailed Question Review Breakdown */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold font-display text-white">
            Question Review & Solutions ({results.length})
          </h2>
          <span className="text-xs text-slate-400">
            Click any question to review full steps
          </span>
        </div>

        <div className="space-y-4">
          {results.map((item, idx) => (
            <Card
              key={item.questionId || idx}
              className={`border ${
                item.isCorrect
                  ? "border-emerald-900/40 bg-slate-900/40"
                  : "border-red-900/40 bg-slate-900/40"
              }`}
            >
              <CardContent className="space-y-4 pt-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-400">Q{idx + 1}.</span>
                    <span className="text-xs font-medium text-emerald-400">
                      {item.subjectName} • {item.topicName}
                    </span>
                  </div>

                  <Badge variant={item.isCorrect ? "success" : "danger"} className="text-[10px]">
                    {item.isCorrect ? (
                      <span className="flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Correct
                      </span>
                    ) : (
                      <span className="flex items-center gap-1">
                        <XCircle className="w-3 h-3" /> Incorrect
                      </span>
                    )}
                  </Badge>
                </div>

                <div className="text-sm sm:text-base font-medium text-white leading-relaxed">
                  {item.stem}
                </div>

                {/* Selected vs Correct Choice */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div
                    className={`p-3 rounded-xl border ${
                      item.isCorrect
                        ? "bg-emerald-950/30 border-emerald-800/40 text-emerald-300"
                        : "bg-red-950/30 border-red-800/40 text-red-300"
                    }`}
                  >
                    <span className="font-bold">Your Choice: </span>
                    ({item.selectedOption?.toUpperCase()}){" "}
                    {item.options[item.selectedOption as "a" | "b" | "c" | "d"]}
                  </div>

                  {!item.isCorrect && (
                    <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-800/40 text-emerald-300">
                      <span className="font-bold">Correct Answer: </span>
                      ({item.correctOption?.toUpperCase()}){" "}
                      {item.options[item.correctOption as "a" | "b" | "c" | "d"]}
                    </div>
                  )}
                </div>

                {/* Explanation Box */}
                <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 text-xs text-slate-300 space-y-1">
                  <span className="font-semibold text-emerald-400 block">Explanation:</span>
                  <p className="leading-relaxed text-slate-300">{item.explanation}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
