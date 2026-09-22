import React from "react";
import Link from "next/link";
import { db } from "@/lib/db";
import { BookOpen, Sparkles, Layers, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent } from "@/components/ui/Card";

export const revalidate = 3600; // ISR revalidation 1 hour as specified in PRD §5.4

export default async function SubjectsPage({
  searchParams,
}: {
  searchParams: { stream?: string };
}) {
  const streamFilter = searchParams.stream;
  const where: any = { isActive: true };
  if (streamFilter && streamFilter !== "all") {
    where.OR = [{ stream: "both" }, { stream: streamFilter }];
  }

  const subjects = await db.subject.findMany({
    where,
    include: {
      topics: {
        include: {
          _count: { select: { questions: { where: { isActive: true } } } },
        },
      },
    },
    orderBy: { name: "asc" },
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 border-b border-slate-800 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-2">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Curriculum Explorer</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
            EUEE Examination Subjects
          </h1>
          <p className="text-sm sm:text-base text-slate-400 mt-2 max-w-xl">
            Choose a subject to practice specific topics or start a mixed diagnostic quiz with real
            past national questions.
          </p>
        </div>

        {/* Stream Filter Pills */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-900/90 rounded-xl border border-slate-800">
          <Link href="/subjects">
            <button
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                !streamFilter || streamFilter === "all"
                  ? "bg-emerald-600 text-white shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              All Subjects
            </button>
          </Link>
          <Link href="/subjects?stream=science">
            <button
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                streamFilter === "science"
                  ? "bg-emerald-600 text-white shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Natural Science
            </button>
          </Link>
          <Link href="/subjects?stream=social">
            <button
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                streamFilter === "social"
                  ? "bg-amber-600 text-white shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Social Science
            </button>
          </Link>
        </div>
      </div>

      {/* Subjects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mt-10">
        {subjects.map((subject) => {
          const totalQuestions = subject.topics.reduce(
            (acc, t) => acc + t._count.questions,
            0
          );

          return (
            <Card
              key={subject.id}
              hoverable
              className="border-slate-800/80 bg-slate-900/50 flex flex-col justify-between"
            >
              <CardContent className="space-y-6 pt-6">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-2xl font-bold font-display text-white">
                        {subject.name}
                      </h2>
                      {subject.nameAm && (
                        <span className="text-base text-slate-400 font-normal">
                          ({subject.nameAm})
                        </span>
                      )}
                    </div>
                    <Badge
                      variant={
                        subject.stream === "science"
                          ? "success"
                          : subject.stream === "social"
                          ? "warning"
                          : "info"
                      }
                      className="mt-2 text-[10px]"
                    >
                      {subject.stream === "both" ? "Compulsory Stream" : `${subject.stream} Stream`}
                    </Badge>
                  </div>

                  <div className="text-right">
                    <div className="text-2xl font-extrabold text-emerald-400 font-display">
                      {totalQuestions}
                    </div>
                    <div className="text-[10px] uppercase tracking-wider text-slate-500">
                      Questions
                    </div>
                  </div>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {subject.description || "Master core EUEE concepts and past exam questions."}
                </p>

                {/* Topics List Preview */}
                <div className="space-y-2">
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5" />
                    <span>Included Syllabus Topics ({subject.topics.length})</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {subject.topics.map((t) => (
                      <div
                        key={t.id}
                        className="px-3 py-2 rounded-xl bg-slate-800/60 border border-slate-700/50 text-xs text-slate-300 flex items-center justify-between"
                      >
                        <span className="truncate">{t.name}</span>
                        <span className="text-slate-500 text-[10px] ml-1">
                          {t._count.questions}q
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>

              <div className="p-6 pt-0 flex items-center gap-3">
                <Link href={`/subjects/${subject.id}`} className="flex-1">
                  <Button variant="primary" className="w-full gap-2">
                    <span>Explore Topics</span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
