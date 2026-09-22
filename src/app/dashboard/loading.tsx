import React from "react";

export default function DashboardLoading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-pulse">
      {/* Header skeleton */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-slate-800 gap-4">
        <div className="space-y-2">
          <div className="h-4 w-32 bg-slate-800 rounded-lg" />
          <div className="h-8 w-56 bg-slate-800 rounded-xl" />
          <div className="h-3 w-48 bg-slate-800/60 rounded" />
        </div>
        <div className="h-10 w-36 bg-slate-800 rounded-xl" />
      </div>

      {/* KPI Cards skeleton */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-28 rounded-2xl bg-slate-900/60 border border-slate-800 p-6 space-y-3">
            <div className="h-3 w-24 bg-slate-800 rounded" />
            <div className="h-7 w-16 bg-slate-800 rounded-lg" />
          </div>
        ))}
      </div>

      {/* Recommendation Skeleton */}
      <div className="h-32 rounded-2xl bg-slate-900/60 border border-slate-800 p-6" />

      {/* Chart Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 h-80 rounded-2xl bg-slate-900/60 border border-slate-800 p-6" />
        <div className="h-80 rounded-2xl bg-slate-900/60 border border-slate-800 p-6" />
      </div>
    </div>
  );
}
