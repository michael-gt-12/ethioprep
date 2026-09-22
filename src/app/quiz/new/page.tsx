"use client";

import React, { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2, AlertCircle, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

function QuizLauncherContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function startQuiz() {
      try {
        const subjectId = searchParams.get("subjectId") || "";
        const topicId = searchParams.get("topicId") || "";
        const count = searchParams.get("count") || "10";
        const difficulty = searchParams.get("difficulty") || "";

        const query = new URLSearchParams();
        if (subjectId) query.set("subjectId", subjectId);
        if (topicId) query.set("topicId", topicId);
        if (count) query.set("count", count);
        if (difficulty) query.set("difficulty", difficulty);

        const res = await fetch(`/api/v1/quiz/generate?${query.toString()}`);
        const result = await res.json();

        if (!res.ok || !result.success) {
          throw new Error(result.message || "Failed to generate quiz");
        }

        const { sessionId, questions } = result.data;

        // Store active session in localStorage for crash recovery as per PRD §16.2
        localStorage.setItem(
          `ethioprep_quiz_${sessionId}`,
          JSON.stringify({
            sessionId,
            questions,
            currentIndex: 0,
            answers: {},
            startedAt: Date.now(),
          })
        );

        router.replace(`/quiz/${sessionId}`);
      } catch (err: any) {
        setError(err.message || "Unable to start quiz session");
      }
    }

    startQuiz();
  }, [searchParams, router]);

  if (error) {
    return (
      <div className="max-w-md mx-auto my-20 p-6 rounded-2xl glass-card border border-red-800/40 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-red-950/60 text-red-400 flex items-center justify-center mx-auto">
          <AlertCircle className="w-6 h-6" />
        </div>
        <h2 className="text-lg font-bold text-white">Quiz Generation Error</h2>
        <p className="text-xs text-slate-300">{error}</p>
        <div className="pt-2">
          <Link href="/subjects">
            <Button variant="secondary" size="sm" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Subjects</span>
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4">
      <Loader2 className="w-10 h-10 text-emerald-400 animate-spin" />
      <div className="text-center">
        <h3 className="text-lg font-bold text-white">Generating Your Exam Session</h3>
        <p className="text-xs text-slate-400 mt-1">
          Sampling questions and preparing timer...
        </p>
      </div>
    </div>
  );
}

export default function QuizLauncherPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center">
          <Loader2 className="w-8 h-8 text-emerald-400 animate-spin" />
        </div>
      }
    >
      <QuizLauncherContent />
    </Suspense>
  );
}
