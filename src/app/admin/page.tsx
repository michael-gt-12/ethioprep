import React from "react";
import Link from "next/link";
import { db } from "@/lib/db";
import {
  FileText,
  Users,
  CheckCircle2,
  BarChart3,
  PlusCircle,
  ArrowRight,
  Sparkles,
  BookOpen,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export default async function AdminOverviewPage() {
  const [totalQuestions, totalUsers, totalAttempts, correctAttempts, subjects] =
    await Promise.all([
      db.question.count({ where: { isActive: true } }),
      db.user.count(),
      db.attempt.count(),
      db.attempt.count({ where: { isCorrect: true } }),
      db.subject.findMany({
        include: {
          topics: {
            include: {
              _count: { select: { questions: { where: { isActive: true } } } },
            },
          },
        },
      }),
    ]);

  const platformAccuracy =
    totalAttempts > 0 ? Math.round((correctAttempts / totalAttempts) * 100) : 0;

  return (
    <div className="space-y-8">
      {/* Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="border-slate-800 bg-slate-900/60">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 uppercase font-semibold">
                Question Bank
              </span>
              <FileText className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-3xl font-extrabold text-white font-display mt-2">
              {totalQuestions}
            </div>
            <div className="text-[11px] text-slate-500 mt-1">
              Active EUEE past questions
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-800 bg-slate-900/60">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 uppercase font-semibold">
                Registered Students
              </span>
              <Users className="w-4 h-4 text-blue-400" />
            </div>
            <div className="text-3xl font-extrabold text-white font-display mt-2">
              {totalUsers}
            </div>
            <div className="text-[11px] text-slate-500 mt-1">
              Grade 12 candidates
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-800 bg-slate-900/60">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 uppercase font-semibold">
                Total Attempts
              </span>
              <CheckCircle2 className="w-4 h-4 text-purple-400" />
            </div>
            <div className="text-3xl font-extrabold text-white font-display mt-2">
              {totalAttempts}
            </div>
            <div className="text-[11px] text-slate-500 mt-1">
              Student quiz responses
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-800 bg-slate-900/60">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 uppercase font-semibold">
                Platform Accuracy
              </span>
              <BarChart3 className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-3xl font-extrabold text-amber-400 font-display mt-2">
              {platformAccuracy}%
            </div>
            <div className="text-[11px] text-slate-500 mt-1">
              Average across all attempts
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Action Banner */}
      <div className="glass-card rounded-2xl p-6 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-slate-900 via-slate-900 to-amber-950/20">
        <div>
          <h3 className="text-lg font-bold text-white">Upload New EUEE Question</h3>
          <p className="text-xs text-slate-400 mt-1">
            Add questions with answer options, detailed explanations, and Cloudinary diagram images.
          </p>
        </div>
        <Link href="/admin/questions/new">
          <Button variant="primary" size="md" className="gap-2 text-xs flex-shrink-0">
            <PlusCircle className="w-4 h-4" />
            <span>Create Question</span>
          </Button>
        </Link>
      </div>

      {/* Subject Breakdown Table */}
      <Card className="border-slate-800 bg-slate-900/60">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-emerald-400" />
            <span>Curriculum Coverage & Statistics</span>
          </CardTitle>
          <CardDescription>
            Question distribution across all active subjects and syllabus topics
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="divide-y divide-slate-800">
            {subjects.map((sub) => {
              const count = sub.topics.reduce(
                (acc, t) => acc + t._count.questions,
                0
              );

              return (
                <div
                  key={sub.id}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white text-base">
                        {sub.name}
                      </span>
                      {sub.nameAm && (
                        <span className="text-xs text-slate-400">
                          ({sub.nameAm})
                        </span>
                      )}
                      <Badge variant="outline" className="text-[10px] capitalize">
                        {sub.stream}
                      </Badge>
                    </div>
                    <div className="text-xs text-slate-400">
                      {sub.topics.length} topics • {count} questions available
                    </div>
                  </div>

                  <Link href={`/admin/questions?subjectId=${sub.id}`}>
                    <Button variant="outline" size="sm" className="text-xs gap-1.5">
                      <span>View Subject Questions</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  </Link>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
