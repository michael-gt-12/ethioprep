import React, { HTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "success" | "warning" | "danger" | "info" | "outline";
}

export function Badge({
  className,
  variant = "default",
  children,
  ...props
}: BadgeProps) {
  const variantStyles = {
    default: "bg-slate-800 text-slate-300 border border-slate-700",
    success: "bg-emerald-950/60 text-emerald-400 border border-emerald-800/60",
    warning: "bg-amber-950/60 text-amber-400 border border-amber-800/60",
    danger: "bg-red-950/60 text-red-400 border border-red-800/60",
    info: "bg-blue-950/60 text-blue-400 border border-blue-800/60",
    outline: "bg-transparent text-slate-400 border border-slate-700",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium tracking-wide",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
