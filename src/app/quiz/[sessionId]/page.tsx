"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, Loader2, ArrowLeft, RotateCcw } from "lucide-react";
import Link from "next/link";
import { QuizCard, QuizQuestionItem } from "@/components/quiz/QuizCard";
import { Button } from "@/components/ui/Button";

interface SessionState {
  sessionId: string;
  questions: QuizQuestionItem[];
  currentIndex: number;
  answers: Record<string, { selectedOption: "a" | "b" | "c" | "d"; timeSpentSeconds: number }>;
  revealedExplanations: Record<string, { isCorrect: boolean; correctOption: string; explanation: string }>;
}

export default function QuizSessionPage({
  params,
}: {
  params: { sessionId: string };
}) {
  const router = useRouter();
  const sessionId = params.sessionId;

  const [sessionData, setSessionData] = useState<SessionState | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<"a" | "b" | "c" | "d" | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [questionTimer, setQuestionTimer] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load session from localStorage on mount
  useEffect(() => {
    const raw = localStorage.getItem(`ethioprep_quiz_${sessionId}`);
    if (!raw) {
      setError("Quiz session not found or has expired. Please start a new quiz.");
      return;
    }

    try {
      const parsed = JSON.parse(raw);
      setSessionData({
        sessionId: parsed.sessionId,
        questions: parsed.questions || [],
        currentIndex: parsed.currentIndex || 0,
        answers: parsed.answers || {},
        revealedExplanations: parsed.revealedExplanations || {},
      });
      setCurrentIndex(parsed.currentIndex || 0);
    } catch (e) {
      setError("Corrupted session data. Please restart quiz.");
    }
  }, [sessionId]);

  // Per-question timer
  useEffect(() => {
    if (isAnswered) return;
    const interval = setInterval(() => {
      setQuestionTimer((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isAnswered, currentIndex]);

  // When currentIndex changes, restore state or reset
  useEffect(() => {
    if (!sessionData) return;
    const currentQ = sessionData.questions[currentIndex];
    if (!currentQ) return;

    if (sessionData.answers[currentQ.id]) {
      setSelectedOption(sessionData.answers[currentQ.id].selectedOption);
      setIsAnswered(true);
    } else {
      setSelectedOption(null);
      setIsAnswered(false);
      setQuestionTimer(0);
    }
  }, [currentIndex, sessionData]);

  if (error) {
    return (
      <div className="max-w-md mx-auto my-20 p-6 rounded-2xl glass-card border border-red-800/40 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-red-950/60 text-red-400 flex items-center justify-center mx-auto">
          <AlertCircle className="w-6 h-6" />
        </div>
        <h2 className="text-lg font-bold text-white">Quiz Session Expired</h2>
        <p className="text-xs text-slate-300">{error}</p>
        <div className="pt-2">
          <Link href="/subjects">
            <Button variant="primary" size="sm" className="gap-2">
              <RotateCcw className="w-4 h-4" />
              <span>Choose New Subject</span>
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  if (!sessionData || sessionData.questions.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-emerald-400 animate-spin" />
      </div>
    );
  }

  const currentQuestion = sessionData.questions[currentIndex];
  const totalQuestions = sessionData.questions.length;
  const progressPercent = Math.round(((currentIndex + (isAnswered ? 1 : 0)) / totalQuestions) * 100);

  // Check Answer click
  const handleCheckAnswer = async () => {
    if (!selectedOption) return;

    // Send single question check or verify against backend
    try {
      const res = await fetch("/api/v1/quiz/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId,
          answers: [
            {
              questionId: currentQuestion.id,
              selectedOption,
              timeSpentSeconds: questionTimer,
            },
          ],
        }),
      });

      const data = await res.json();
      if (data.success && data.data.results?.[0]) {
        const itemResult = data.data.results[0];

        // Update local session
        const updatedAnswers = {
          ...sessionData.answers,
          [currentQuestion.id]: {
            selectedOption,
            timeSpentSeconds: questionTimer,
          },
        };

        const updatedExplanations = {
          ...sessionData.revealedExplanations,
          [currentQuestion.id]: {
            isCorrect: itemResult.isCorrect,
            correctOption: itemResult.correctOption,
            explanation: itemResult.explanation,
          },
        };

        // Attach revealed fields to current question object
        currentQuestion.correctOption = itemResult.correctOption;
        currentQuestion.explanation = itemResult.explanation;
        currentQuestion.isCorrect = itemResult.isCorrect;

        const newSessionState: SessionState = {
          ...sessionData,
          answers: updatedAnswers,
          revealedExplanations: updatedExplanations,
        };

        setSessionData(newSessionState);
        setIsAnswered(true);

        // Persist to localStorage
        localStorage.setItem(
          `ethioprep_quiz_${sessionId}`,
          JSON.stringify({
            ...newSessionState,
            currentIndex,
          })
        );
      }
    } catch (err) {
      console.error("Failed to check answer:", err);
      // Fallback reveal
      setIsAnswered(true);
    }
  };

  // Next Question or Finish
  const handleNext = async () => {
    if (currentIndex < totalQuestions - 1) {
      const nextIdx = currentIndex + 1;
      setCurrentIndex(nextIdx);
      // Update saved index
      if (sessionData) {
        localStorage.setItem(
          `ethioprep_quiz_${sessionId}`,
          JSON.stringify({
            ...sessionData,
            currentIndex: nextIdx,
          })
        );
      }
    } else {
      // Last question reached - compile all answers and finalize session
      setIsSubmitting(true);
      try {
        const allAnswers = Object.entries(sessionData.answers).map(([qId, ans]) => ({
          questionId: qId,
          selectedOption: ans.selectedOption,
          timeSpentSeconds: ans.timeSpentSeconds,
        }));

        const res = await fetch("/api/v1/quiz/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            sessionId,
            answers: allAnswers,
          }),
        });

        const data = await res.json();
        if (data.success) {
          // Store complete results in localStorage for the results page
          localStorage.setItem(
            `ethioprep_results_${sessionId}`,
            JSON.stringify(data.data)
          );

          // Clear active session
          localStorage.removeItem(`ethioprep_quiz_${sessionId}`);

          router.push(`/quiz/${sessionId}/results`);
        } else {
          throw new Error(data.message || "Failed to finalize quiz results");
        }
      } catch (err: any) {
        setError(err.message || "Error submitting quiz session");
        setIsSubmitting(false);
      }
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      {/* Top Header & Progress */}
      <div className="mb-6 space-y-3">
        <div className="flex items-center justify-between">
          <Link
            href="/subjects"
            className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Exit Quiz</span>
          </Link>

          <span className="text-xs font-semibold text-emerald-400">
            {progressPercent}% Completed
          </span>
        </div>

        {/* Animated Progress Bar */}
        <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-300 rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Main Question Card */}
      <QuizCard
        question={currentQuestion}
        currentIndex={currentIndex}
        totalQuestions={totalQuestions}
        selectedOption={selectedOption}
        isAnswered={isAnswered}
        onSelectOption={(opt) => setSelectedOption(opt)}
        onSubmitCurrent={handleCheckAnswer}
        onNext={handleNext}
        isLastQuestion={currentIndex === totalQuestions - 1}
        timeSpentSeconds={questionTimer}
      />
    </div>
  );
}
