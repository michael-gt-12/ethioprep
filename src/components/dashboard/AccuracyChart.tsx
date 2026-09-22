"use client";

import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  CartesianGrid,
} from "recharts";
import { SubjectStat } from "@/lib/services/progress.service";

export interface AccuracyChartProps {
  data: SubjectStat[];
}

export function AccuracyChart({ data }: AccuracyChartProps) {
  if (!data || data.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-xs text-slate-500">
        No practice data recorded yet.
      </div>
    );
  }

  const chartData = data.map((item) => ({
    name: item.subjectName,
    accuracy: item.accuracyPct,
    attempts: item.totalAttempts,
  }));

  const getBarColor = (accuracy: number) => {
    if (accuracy >= 70) return "#10b981"; // emerald-500
    if (accuracy >= 50) return "#f59e0b"; // amber-500
    return "#ef4444"; // red-500
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const val = payload[0].value;
      return (
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-700 shadow-xl text-xs space-y-1">
          <div className="font-bold text-white">{label}</div>
          <div className="flex items-center gap-2">
            <span className="text-slate-400">Accuracy:</span>
            <span
              className="font-bold"
              style={{ color: getBarColor(val) }}
            >
              {val}%
            </span>
          </div>
          <div className="text-[10px] text-slate-500">
            Total attempts: {payload[0].payload.attempts}
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full h-72">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          layout="vertical"
          data={chartData}
          margin={{ top: 10, right: 30, left: 40, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
          <XAxis
            type="number"
            domain={[0, 100]}
            unit="%"
            stroke="#94a3b8"
            fontSize={12}
          />
          <YAxis
            type="category"
            dataKey="name"
            stroke="#cbd5e1"
            fontSize={12}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar
            dataKey="accuracy"
            radius={[0, 8, 8, 0]}
            barSize={24}
            animationDuration={800}
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={getBarColor(entry.accuracy)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
