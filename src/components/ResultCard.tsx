"use client";

import React from "react";
import { LucideIcon } from "lucide-react";

interface ResultCardProps {
  label: string;
  value: number;
  icon: LucideIcon;
  description: string;
  colorScheme: "indigo" | "emerald" | "violet";
}

export default function ResultCard({
  label,
  value,
  icon: Icon,
  description,
  colorScheme,
}: ResultCardProps) {
  
  const colors = {
    indigo: {
      bg: "bg-indigo-50/50 dark:bg-indigo-950/20",
      border: "border-indigo-100 dark:border-indigo-900/50",
      iconBg: "bg-indigo-100 dark:bg-indigo-900/60 text-indigo-600 dark:text-indigo-400",
      text: "text-indigo-600 dark:text-indigo-400",
      glow: "shadow-indigo-500/5",
    },
    emerald: {
      bg: "bg-emerald-50/50 dark:bg-emerald-950/20",
      border: "border-emerald-100 dark:border-emerald-900/50",
      iconBg: "bg-emerald-100 dark:bg-emerald-900/60 text-emerald-600 dark:text-emerald-400",
      text: "text-emerald-600 dark:text-emerald-400",
      glow: "shadow-emerald-500/5",
    },
    violet: {
      bg: "bg-violet-50/50 dark:bg-violet-950/20",
      border: "border-violet-100 dark:border-violet-900/50",
      iconBg: "bg-violet-100 dark:bg-violet-900/60 text-violet-600 dark:text-violet-400",
      text: "text-violet-600 dark:text-violet-400",
      glow: "shadow-violet-500/5",
    },
  };

  const currentColors = colors[colorScheme];

  return (
    <div
      className={`flex items-start space-x-4 p-5 rounded-2xl border ${currentColors.bg} ${currentColors.border} shadow-lg ${currentColors.glow} hover:translate-y-[-2px] transition-all duration-300 group`}
    >
      {/* Icon Container */}
      <div className={`p-3 rounded-xl ${currentColors.iconBg} transition-all duration-300 group-hover:scale-110`}>
        <Icon className="h-6 w-6" />
      </div>

      {/* Text Metrics */}
      <div className="flex-grow space-y-1">
        <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
          {label}
        </span>
        <div className={`text-2xl font-black ${currentColors.text} tracking-tight`}>
          ${value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
          {description}
        </p>
      </div>
    </div>
  );
}
