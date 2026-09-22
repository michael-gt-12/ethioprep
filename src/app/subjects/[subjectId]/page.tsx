import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { ArrowLeft, BookOpen, Layers, PlayCircle, Sparkles, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent } from "@/components/ui/Card";

export default async function SubjectDetailPage({
  params,
}: {
  params: { subjectId: string };
}) {
  const subject = await db.subject.findUnique({
    where: { id: params.subjectId },
    include: {
      topics: {
        include: {
          _count: { select: { questions: { where: { isActive: true } } } },
        },
        orderBy: { name: "asc" },
      },
    },
  });

  if (!subject) {
    notFound();
  }

  const totalQuestions = subject.topics.reduce(
    (acc, t) => acc + t._count.questions,
    0
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Back button */}
      <Link
        href="/subjects"
        className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-emerald-400 transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to All Subjects</span>
      </Link>

      {/* Subject Hero Card */}
      <div className="glass-card rounded-3xl p-8 border border-slate-800 relative overflow-hidden mb-12 bg-gradient-to-r from-slate-900 via-slate-900 to-emerald-950/30">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2.5">
              <Badge variant="success" className="text-xs">
                {subject.stream === "both" ? "Compulsory Subject" : `${subject.stream} Stream`}
              </Badge>
              <span className="text-xs text-slate-400">•</span>
              <span className="text-xs text-slate-400">{subject.topics.length} Syllabus Topics</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
              {subject.name} {subject.nameAm && <span className="text-emerald-400">({subject.nameAm})</span>}
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {subject.description}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <Link href={`/quiz/new?subjectId=${subject.id}&count=10`}>
              <Button size="lg" className="w-full gap-2 shadow-glass-glow">
                <PlayCircle className="w-5 h-5" />
                <span>Start Mixed Quiz (10 Qs)</span>
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Topics Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-emerald-400" />
            <h2 className="text-xl font-bold font-display text-white">
              Practice by Topic
            </h2>
          </div>
          <span className="text-xs text-slate-400">
            Select any topic below to practice focused questions
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subject.topics.map((topic) => (
            <Card
              key={topic.id}
              hoverable
              className="border-slate-800/80 bg-slate-900/60 flex flex-col justify-between"
            >
              <CardContent className="space-y-4 pt-6">
                <div className="flex items-start justify-between">
                  <h3 className="text-lg font-bold text-white leading-snug">
                    {topic.name}
                  </h3>
                  <Badge variant="outline" className="text-[10px] ml-2 flex-shrink-0">
                    {topic._count.questions} Qs
                  </Badge>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                  {topic.description || "Core syllabus topics and typical EUEE problem formats."}
                </p>
              </CardContent>

              <div className="p-6 pt-0">
                <Link href={`/quiz/new?topicId=${topic.id}&count=10`}>
                  <Button variant="secondary" className="w-full gap-2 text-xs">
                    <PlayCircle className="w-4 h-4 text-emerald-400" />
                    <span>Practice Topic</span>
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
