import React from "react";
import Link from "next/link";
import { db } from "@/lib/db";
import { QuestionService } from "@/lib/services/question.service";
import {
  PlusCircle,
  Search,
  Filter,
  Trash2,
  Edit,
  AlertCircle,
  BookOpen,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent } from "@/components/ui/Card";
import AdminQuestionRow from "./AdminQuestionRow";

export default async function AdminQuestionsListPage({
  searchParams,
}: {
  searchParams: {
    subjectId?: string;
    topicId?: string;
    difficulty?: string;
    search?: string;
    page?: string;
  };
}) {
  const page = parseInt(searchParams.page || "1", 10);
  const subjectId = searchParams.subjectId;
  const topicId = searchParams.topicId;
  const difficulty = searchParams.difficulty;
  const search = searchParams.search;

  const [data, subjects] = await Promise.all([
    QuestionService.getAdminQuestions({
      subjectId,
      topicId,
      difficulty,
      search,
      page,
      limit: 15,
    }),
    db.subject.findMany({
      include: { topics: true },
      orderBy: { name: "asc" },
    }),
  ]);

  return (
    <div className="space-y-6">
      {/* Top Controls Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold font-display text-white">
            Questions Repository
          </h2>
          <p className="text-xs text-slate-400">
            {data.pagination.total} total active questions found
          </p>
        </div>

        <Link href="/admin/questions/new">
          <Button variant="primary" size="sm" className="gap-1.5 text-xs shadow-glass-glow">
            <PlusCircle className="w-4 h-4" />
            <span>Create New Question</span>
          </Button>
        </Link>
      </div>

      {/* Filter Strip */}
      <Card className="border-slate-800 bg-slate-900/60 p-4">
        <form method="GET" className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <div>
            <label className="block text-[11px] font-semibold text-slate-400 uppercase mb-1">
              Subject
            </label>
            <select
              name="subjectId"
              defaultValue={subjectId || ""}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
            >
              <option value="">All Subjects</option>
              {subjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-400 uppercase mb-1">
              Difficulty
            </label>
            <select
              name="difficulty"
              defaultValue={difficulty || ""}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
            >
              <option value="">All Difficulties</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-400 uppercase mb-1">
              Search Text
            </label>
            <input
              type="text"
              name="search"
              defaultValue={search || ""}
              placeholder="Search in question stem..."
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="flex items-end">
            <Button type="submit" variant="secondary" size="sm" className="w-full text-xs">
              Apply Filters
            </Button>
          </div>
        </form>
      </Card>

      {/* Questions Table */}
      <Card className="border-slate-800 bg-slate-900/60 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-[11px] uppercase tracking-wider text-slate-400 bg-slate-950/60">
                <th className="py-3 px-4">Stem / Question Text</th>
                <th className="py-3 px-4">Subject & Topic</th>
                <th className="py-3 px-4">Year</th>
                <th className="py-3 px-4">Difficulty</th>
                <th className="py-3 px-4">Attempts</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-xs">
              {data.questions.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-10 text-slate-500">
                    No questions match the selected filters.
                  </td>
                </tr>
              ) : (
                data.questions.map((q: any) => (
                  <AdminQuestionRow key={q.id} question={q} />
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Bar */}
        {data.pagination.totalPages > 1 && (
          <div className="p-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span>
              Page {data.pagination.page} of {data.pagination.totalPages}
            </span>
            <div className="flex items-center gap-2">
              {data.pagination.page > 1 && (
                <Link href={`/admin/questions?page=${data.pagination.page - 1}`}>
                  <Button variant="outline" size="sm" className="text-xs">
                    Previous
                  </Button>
                </Link>
              )}
              {data.pagination.page < data.pagination.totalPages && (
                <Link href={`/admin/questions?page=${data.pagination.page + 1}`}>
                  <Button variant="outline" size="sm" className="text-xs">
                    Next
                  </Button>
                </Link>
              )}
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
