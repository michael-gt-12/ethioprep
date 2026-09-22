"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Edit, Trash2, Loader2, Check } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export default function AdminQuestionRow({ question }: { question: any }) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleted, setDeleted] = useState(false);

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to deactivate (soft-delete) this question?")) {
      return;
    }

    setIsDeleting(true);
    try {
      const res = await fetch(`/api/v1/admin/questions/${question.id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setDeleted(true);
        router.refresh();
      } else {
        alert("Failed to delete question");
        setIsDeleting(false);
      }
    } catch (e) {
      alert("Error deleting question");
      setIsDeleting(false);
    }
  };

  if (deleted) {
    return (
      <tr className="bg-red-950/20 text-slate-500">
        <td colSpan={6} className="py-3 px-4 text-center italic text-xs">
          Question deactivated successfully.
        </td>
      </tr>
    );
  }

  return (
    <tr className="hover:bg-slate-800/40 transition-colors">
      <td className="py-3.5 px-4 max-w-xs">
        <div className="font-medium text-slate-200 line-clamp-2 leading-relaxed">
          {question.stem}
        </div>
      </td>
      <td className="py-3.5 px-4 whitespace-nowrap">
        <div className="font-semibold text-white">
          {question.topic?.subject?.name || "General"}
        </div>
        <div className="text-[10px] text-slate-400">
          {question.topic?.name}
        </div>
      </td>
      <td className="py-3.5 px-4 whitespace-nowrap text-slate-300">
        {question.year}
      </td>
      <td className="py-3.5 px-4 whitespace-nowrap">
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
      </td>
      <td className="py-3.5 px-4 whitespace-nowrap text-slate-400">
        {question._count?.attempts || 0}
      </td>
      <td className="py-3.5 px-4 whitespace-nowrap text-right space-x-1.5">
        <Link href={`/admin/questions/${question.id}/edit`}>
          <button
            title="Edit Question"
            className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-slate-800 transition-colors"
          >
            <Edit className="w-4 h-4" />
          </button>
        </Link>
        <button
          title="Delete Question"
          disabled={isDeleting}
          onClick={handleDelete}
          className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-slate-800 transition-colors disabled:opacity-50"
        >
          {isDeleting ? (
            <Loader2 className="w-4 h-4 animate-spin text-red-400" />
          ) : (
            <Trash2 className="w-4 h-4" />
          )}
        </button>
      </td>
    </tr>
  );
}
