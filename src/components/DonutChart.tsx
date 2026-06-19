"use client";

import React, { useEffect, useState } from "react";

interface DonutChartProps {
  principal: number;
  interest: number;
}

export default function DonutChart({ principal, interest }: DonutChartProps) {
  const [animatedPrincipal, setAnimatedPrincipal] = useState(0);
  const [animatedInterest, setAnimatedInterest] = useState(0);

  // Animate values when props change
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedPrincipal(principal);
      setAnimatedInterest(interest);
    }, 100);
    return () => clearTimeout(timer);
  }, [principal, interest]);

  const total = animatedPrincipal + animatedInterest;
  const principalPercentage = total > 0 ? (animatedPrincipal / total) * 100 : 50;
  const interestPercentage = total > 0 ? (animatedInterest / total) * 100 : 50;

  // SVG parameters
  const radius = 35;
  const circumference = 2 * Math.PI * radius; // ~219.91
  
  // Calculate dash offset for slices
  const principalDash = (principalPercentage / 100) * circumference;
  const interestDash = (interestPercentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-white dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/60 rounded-3xl shadow-sm h-full w-full">
      <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-6 uppercase tracking-wider text-center">
        Breakdown of Payments
      </h3>

      <div className="relative flex items-center justify-center w-48 h-48">
        <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
          {/* Background circle */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="transparent"
            stroke="var(--color-bg-base)"
            className="stroke-slate-100 dark:stroke-slate-800"
            strokeWidth="10"
          />

          {/* Principal Slice */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="transparent"
            stroke="#6366f1" // Indigo-500
            strokeWidth="10"
            strokeDasharray={`${principalDash} ${circumference}`}
            strokeDashoffset="0"
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />

          {/* Interest Slice */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="transparent"
            stroke="#10b981" // Emerald-500
            strokeWidth="10"
            strokeDasharray={`${interestDash} ${circumference}`}
            strokeDashoffset={`-${principalDash}`}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
        </svg>

        {/* Center Text (Donut Hole) */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
            Total Payable
          </span>
          <span className="text-lg font-black text-slate-800 dark:text-white tracking-tight">
            ${(principal + interest).toLocaleString(undefined, { maximumFractionDigits: 0 })}
          </span>
        </div>
      </div>

      {/* Custom Legend */}
      <div className="grid grid-cols-2 gap-4 mt-6 w-full max-w-xs">
        {/* Principal Legend */}
        <div className="flex items-center space-x-2.5 p-2 rounded-xl bg-slate-50/50 dark:bg-slate-900/30 border border-slate-100 dark:border-slate-800/40">
          <div className="h-3 w-3 rounded-full bg-indigo-500 shrink-0" />
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              Principal
            </span>
            <span className="text-sm font-extrabold text-slate-800 dark:text-slate-200">
              {principalPercentage.toFixed(1)}%
            </span>
          </div>
        </div>

        {/* Interest Legend */}
        <div className="flex items-center space-x-2.5 p-2 rounded-xl bg-slate-50/50 dark:bg-slate-900/30 border border-slate-100 dark:border-slate-800/40">
          <div className="h-3 w-3 rounded-full bg-emerald-500 shrink-0" />
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              Interest
            </span>
            <span className="text-sm font-extrabold text-slate-800 dark:text-slate-200">
              {interestPercentage.toFixed(1)}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
