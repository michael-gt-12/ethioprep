import React from "react";
import Link from "next/link";
import { BrainCircuit, Sparkles, ArrowRight, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { RecommendationResult } from "@/lib/services/recommendation.service";

export interface RecommendCardProps {
  recommendation: RecommendationResult;
}

export function RecommendCard({ recommendation }: RecommendCardProps) {
  return (
    <div className="glass-card rounded-2xl p-6 border border-emerald-500/30 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/30 relative overflow-hidden">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-3 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Smart Adaptive Recommendation</span>
          </div>

          <h3 className="text-xl font-bold font-display text-white">
            Focus Next on: <span className="text-emerald-400">{recommendation.subjectName}</span> — {recommendation.topicName}
          </h3>

          <p className="text-sm text-slate-300 leading-relaxed">
            {recommendation.reason}
          </p>
        </div>

        <div className="flex-shrink-0">
          <Link href={`/quiz/new?topicId=${recommendation.topicId}&count=10`}>
            <Button size="lg" className="w-full sm:w-auto gap-2 shadow-glass-glow">
              <PlayCircle className="w-5 h-5" />
              <span>Start 10-Question Focus Quiz</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
