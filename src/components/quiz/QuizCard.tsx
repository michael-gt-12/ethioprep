import React, { useState, useEffect } from "react";
import { Clock, HelpCircle, ArrowRight, Check, Image as ImageIcon } from "lucide-react";
import { OptionButton } from "./OptionButton";
import { ExplanationCard } from "./ExplanationCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { formatSeconds } from "@/lib/utils/format";

export interface QuizQuestionItem {
  id: string;
  topicId: string;
  topicName: string;
  subjectId: string;
  subjectName: string;
  year: number;
  stem: string;
  options: {
    a: string;
    b: string;
    c: string;
    d: string;
  };
  imageUrl?: string | null;
  difficulty: "easy" | "medium" | "hard";
  // Post-submission feedback fields
  correctOption?: string;
  explanation?: string;
  isCorrect?: boolean;
}

export interface QuizCardProps {
  question: QuizQuestionItem;
  currentIndex: number;
  totalQuestions: number;
  selectedOption: "a" | "b" | "c" | "d" | null;
  isAnswered: boolean;
  onSelectOption: (option: "a" | "b" | "c" | "d") => void;
  onSubmitCurrent: () => void;
  onNext: () => void;
  isLastQuestion: boolean;
  timeSpentSeconds: number;
}

export function QuizCard({
  question,
  currentIndex,
  totalQuestions,
  selectedOption,
  isAnswered,
  onSelectOption,
  onSubmitCurrent,
  onNext,
  isLastQuestion,
  timeSpentSeconds,
}: QuizCardProps) {
  return (
    <Card className="border-slate-800 bg-slate-900/70 shadow-glass">
      <CardContent className="space-y-6 pt-6">
        {/* Top Info Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-emerald-400">
              {question.subjectName}
            </span>
            <span className="text-slate-600">•</span>
            <span className="text-xs text-slate-400">{question.topicName}</span>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-[10px]">
              EUEE {question.year}
            </Badge>

            <Badge
              variant={
                question.difficulty === "easy"
                  ? "success"
                  : question.difficulty === "medium"
                  ? "warning"
                  : "danger"
              }
              className="text-[10px] capitalize"
            >
              {question.difficulty}
            </Badge>

            <div className="flex items-center gap-1 text-xs text-slate-400 bg-slate-800/80 px-2.5 py-1 rounded-lg">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>{formatSeconds(timeSpentSeconds)}</span>
            </div>
          </div>
        </div>

        {/* Question Counter */}
        <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Question {currentIndex + 1} of {totalQuestions}
        </div>

        {/* Stem / Question Text */}
        <div className="text-base sm:text-lg font-medium text-white leading-relaxed">
          {question.stem}
        </div>

        {/* Diagram Image if present */}
        {question.imageUrl && (
          <div className="my-4 p-2 rounded-xl bg-slate-950 border border-slate-800 inline-block max-w-full">
            <img
              src={question.imageUrl}
              alt="Question Diagram"
              className="max-h-64 rounded-lg object-contain"
            />
          </div>
        )}

        {/* Options List */}
        <div className="space-y-3 pt-2">
          {(["a", "b", "c", "d"] as const).map((key) => (
            <OptionButton
              key={key}
              label={key}
              text={question.options[key]}
              isSelected={selectedOption === key}
              isRevealed={isAnswered}
              isCorrect={question.correctOption?.toLowerCase() === key}
              onClick={() => !isAnswered && onSelectOption(key)}
              disabled={isAnswered}
            />
          ))}
        </div>

        {/* Feedback Explanation Card if answered */}
        {isAnswered && question.explanation && (
          <ExplanationCard
            isCorrect={!!question.isCorrect}
            correctOption={question.correctOption || ""}
            explanation={question.explanation}
            topicName={question.topicName}
          />
        )}

        {/* Action Bottom Bar */}
        <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
          <div className="text-xs text-slate-400">
            {!selectedOption
              ? "Select an option to proceed"
              : !isAnswered
              ? "Click 'Check Answer' to reveal explanation"
              : "Review the solution and click next"}
          </div>

          <div>
            {!isAnswered ? (
              <Button
                variant="primary"
                disabled={!selectedOption}
                onClick={onSubmitCurrent}
                className="gap-2"
              >
                <span>Check Answer</span>
                <Check className="w-4 h-4" />
              </Button>
            ) : (
              <Button variant="primary" onClick={onNext} className="gap-2">
                <span>{isLastQuestion ? "Finish & See Results" : "Next Question"}</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
