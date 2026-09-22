import React from "react";
import Link from "next/link";
import { GraduationCap, ArrowLeft, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center space-y-6">
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-600 to-amber-500 p-0.5 flex items-center justify-center shadow-lg shadow-emerald-950/50">
        <div className="w-full h-full bg-slate-900 rounded-[14px] flex items-center justify-center">
          <GraduationCap className="w-8 h-8 text-emerald-400" />
        </div>
      </div>

      <div className="space-y-2">
        <h1 className="text-4xl sm:text-5xl font-extrabold font-display text-white">
          404 — Page Not Found
        </h1>
        <p className="text-sm text-slate-400 max-w-md mx-auto leading-relaxed">
          The exam page or practice resource you are searching for does not exist or has been relocated.
        </p>
      </div>

      <div className="flex items-center justify-center gap-3">
        <Link href="/">
          <Button variant="secondary" size="md" className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            <span>Return Home</span>
          </Button>
        </Link>
        <Link href="/subjects">
          <Button variant="primary" size="md" className="gap-2">
            <BookOpen className="w-4 h-4" />
            <span>Browse Subjects</span>
          </Button>
        </Link>
      </div>
    </div>
  );
}
