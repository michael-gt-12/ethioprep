import React from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { ProgressService } from "@/lib/services/progress.service";
import { RecommendationService } from "@/lib/services/recommendation.service";
import {
  Flame,
  CheckCircle2,
  BarChart3,
  BrainCircuit,
  History,
  Clock,
  PlayCircle,
  Sparkles,
  School,
  GraduationCap,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { AccuracyChart } from "@/components/dashboard/AccuracyChart";
import { WeakAreasList } from "@/components/dashboard/WeakAreasList";
import { RecommendCard } from "@/components/dashboard/RecommendCard";
import { formatDate } from "@/lib/utils/format";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/auth/sign-in");
  }

  const userId = (session.user as any).id;
  const userStream = (session.user as any).stream || "science";
  const userSchool = (session.user as any).school || "Grade 12 Candidate";

  const [summary, recommendation] = await Promise.all([
    ProgressService.getStudentSummary(userId),
    RecommendationService.compute(userId),
  ]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Student Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-slate-800 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              Student Performance Portal
            </span>
            <span className="text-slate-600">•</span>
            <Badge variant="outline" className="text-[10px] capitalize">
              {userStream} Stream
            </Badge>
          </div>
          <h1 className="text-3xl font-bold font-display text-white">
            Selam, {session.user.name || "Student"}!
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 flex items-center gap-1.5">
            <School className="w-3.5 h-3.5 text-slate-500" />
            <span>{userSchool} — Preparing for the National Exam</span>
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/subjects">
            <Button size="md" className="gap-2 shadow-glass-glow">
              <PlayCircle className="w-4 h-4" />
              <span>Take New Quiz</span>
            </Button>
          </Link>
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="border-slate-800/80 bg-slate-900/60">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 uppercase font-semibold">
                Questions Answered
              </span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-3xl font-extrabold text-white font-display mt-2">
              {summary.totalQuestionsAnswered}
            </div>
            <div className="text-[11px] text-slate-500 mt-1">
              National exam practice items
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-800/80 bg-slate-900/60">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 uppercase font-semibold">
                Overall Accuracy
              </span>
              <BarChart3 className="w-4 h-4 text-amber-400" />
            </div>
            <div
              className={`text-3xl font-extrabold font-display mt-2 ${
                summary.overallAccuracy >= 70
                  ? "text-emerald-400"
                  : summary.overallAccuracy >= 50
                  ? "text-amber-400"
                  : "text-red-400"
              }`}
            >
              {summary.overallAccuracy}%
            </div>
            <div className="text-[11px] text-slate-500 mt-1">
              Across all attempted subjects
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-800/80 bg-slate-900/60">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 uppercase font-semibold">
                Practice Streak
              </span>
              <Flame className="w-4 h-4 text-orange-400" />
            </div>
            <div className="text-3xl font-extrabold text-orange-400 font-display mt-2 flex items-center gap-1">
              {summary.streak}{" "}
              <span className="text-sm font-normal text-slate-400">days</span>
            </div>
            <div className="text-[11px] text-slate-500 mt-1">
              {summary.streak > 0 ? "Great momentum! Keep it up." : "Practice today to start streak"}
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-800/80 bg-slate-900/60">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 uppercase font-semibold">
                Weak Topics
              </span>
              <BrainCircuit className="w-4 h-4 text-purple-400" />
            </div>
            <div className="text-3xl font-extrabold text-purple-400 font-display mt-2">
              {summary.weakAreas.length}
            </div>
            <div className="text-[11px] text-slate-500 mt-1">
              Topics needing review (&lt;50%)
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Adaptive Recommendation Card */}
      <RecommendCard recommendation={recommendation} />

      {/* Main Analytics Grid: Chart + Weak Areas */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recharts Accuracy Chart */}
        <div className="lg:col-span-2">
          <Card className="border-slate-800/80 bg-slate-900/60">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">Subject Accuracy Breakdown</CardTitle>
                  <CardDescription>
                    Performance across EUEE subjects (Target: 70%+ for top university placement)
                  </CardDescription>
                </div>
                <div className="flex items-center gap-3 text-[10px] text-slate-400">
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" /> &gt;70% High
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-amber-500" /> 50-70% Medium
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-red-500" /> &lt;50% Review
                  </span>
                </div>
              </div>
            </CardHeader>

            <CardContent>
              <AccuracyChart data={summary.subjectStats} />
            </CardContent>
          </Card>
        </div>

        {/* Weak Areas List Panel */}
        <div>
          <Card className="border-slate-800/80 bg-slate-900/60 h-full flex flex-col justify-between">
            <div>
              <CardHeader>
                <CardTitle className="text-lg flex items-center justify-between">
                  <span>Weak Areas Focus</span>
                  {summary.weakAreas.length > 0 && (
                    <Badge variant="danger" className="text-[10px]">
                      {summary.weakAreas.length} Alert
                    </Badge>
                  )}
                </CardTitle>
                <CardDescription>
                  Topics where accuracy is below 50%. Practice these to boost total marks.
                </CardDescription>
              </CardHeader>

              <CardContent>
                <WeakAreasList weakAreas={summary.weakAreas} />
              </CardContent>
            </div>
          </Card>
        </div>
      </div>

      {/* Recent Quiz Sessions Activity Feed */}
      <Card className="border-slate-800/80 bg-slate-900/60">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <History className="w-5 h-5 text-emerald-400" />
            <span>Recent Practice Activity</span>
          </CardTitle>
          <CardDescription>
            Your latest completed EUEE practice sessions
          </CardDescription>
        </CardHeader>

        <CardContent>
          {summary.recentSessions.length === 0 ? (
            <div className="text-center py-8 text-xs text-slate-400">
              No recent activity found. Take your first quiz to see history here!
            </div>
          ) : (
            <div className="divide-y divide-slate-800">
              {summary.recentSessions.map((sess: any) => (
                <div
                  key={sess.sessionId}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div className="space-y-0.5">
                    <div className="text-sm font-semibold text-white">
                      {sess.subjectName} — {sess.topicName}
                    </div>
                    <div className="text-xs text-slate-400">
                      Completed {formatDate(sess.attemptedAt)}
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="text-sm font-bold text-white">
                        {sess.correct} / {sess.total} ({sess.accuracyPct}%)
                      </div>
                      <span className="text-[10px] text-slate-400 uppercase">
                        Score
                      </span>
                    </div>

                    <Link href={`/quiz/${sess.sessionId}/results`}>
                      <Button variant="outline" size="sm" className="text-xs">
                        Review
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
