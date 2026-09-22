"use client";

import React, { useEffect } from "react";
import { AlertTriangle, RotateCcw, Home } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("App boundary error caught:", error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center space-y-6">
      <div className="w-16 h-16 rounded-2xl bg-red-950/40 border border-red-800/60 p-0.5 flex items-center justify-center text-red-400">
        <AlertTriangle className="w-8 h-8" />
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-extrabold font-display text-white">
          Something went wrong
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto leading-relaxed">
          An unexpected error occurred while loading this page. You can try refreshing the section
          or returning to the main dashboard.
        </p>
      </div>

      <div className="flex items-center justify-center gap-3">
        <Button onClick={() => reset()} variant="primary" size="md" className="gap-2">
          <RotateCcw className="w-4 h-4" />
          <span>Try Again</span>
        </Button>
        <Link href="/">
          <Button variant="secondary" size="md" className="gap-2">
            <Home className="w-4 h-4" />
            <span>Go Home</span>
          </Button>
        </Link>
      </div>
    </div>
  );
}
