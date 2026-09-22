import React from "react";
import Link from "next/link";
import { AlertTriangle, ArrowRight, CheckCircle2, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { TopicStat } from "@/lib/services/progress.service";

export interface WeakAreasListProps {
  weakAreas: TopicStat[];
}

export function WeakAreasList({ weakAreas }: WeakAreasListProps) {
  if (!weakAreas || weakAreas.length === 0) {
    return (
      <div className="p-6 rounded-2xl bg-emerald-950/20 border border-emerald-800/40 text-center space-y-2">
        <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
        <div className="text-sm font-bold text-white">No Critical Weak Areas!</div>
        <p className="text-xs text-slate-400">
          All your practiced topics currently have accuracy above 50%. Keep practicing to reach 80%+!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {weakAreas.map((topic) => (
        <div
          key={topic.topicId}
          className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-emerald-400">
                {topic.subjectName}
              </span>
              <span className="text-slate-600">•</span>
              <span className="text-sm font-bold text-white">{topic.topicName}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span>{topic.totalAttempts} questions attempted</span>
              <span>•</span>
              <span className="text-red-400 font-semibold">
                {topic.accuracyPct}% accuracy
              </span>
            </div>
          </div>

          <Link href={`/quiz/new?topicId=${topic.topicId}&count=10`}>
            <Button variant="danger" size="sm" className="w-full sm:w-auto gap-1.5 text-xs">
              <PlayCircle className="w-3.5 h-3.5" />
              <span>Practice Now</span>
            </Button>
          </Link>
        </div>
      ))}
    </div>
  );
}
