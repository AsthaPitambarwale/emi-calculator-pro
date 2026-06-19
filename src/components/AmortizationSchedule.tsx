"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp, CalendarRange } from "lucide-react";

interface ScheduleYear {
  year: number;
  principalPaid: number;
  interestPaid: number;
  totalPaid: number;
  remainingBalance: number;
}

interface AmortizationScheduleProps {
  loanAmount: number;
  interestRate: number;
  tenureYears: number;
  monthlyEmi: number;
}

export default function AmortizationSchedule({
  loanAmount,
  interestRate,
  tenureYears,
  monthlyEmi,
}: AmortizationScheduleProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Generate schedule data
  const generateSchedule = (): ScheduleYear[] => {
    if (!loanAmount || !interestRate || !tenureYears || !monthlyEmi) return [];

    const schedule: ScheduleYear[] = [];
    const monthlyRate = interestRate / 12 / 100;
    const totalMonths = tenureYears * 12;

    let balance = loanAmount;
    let accumulatedPrincipal = 0;
    let accumulatedInterest = 0;
    let accumulatedTotal = 0;

    for (let month = 1; month <= totalMonths; month++) {
      const interestForMonth = balance * monthlyRate;
      const principalForMonth = Math.min(monthlyEmi - interestForMonth, balance);
      
      balance -= principalForMonth;
      accumulatedPrincipal += principalForMonth;
      accumulatedInterest += interestForMonth;
      accumulatedTotal += (principalForMonth + interestForMonth);

      // At the end of each year (or the final month), push the accumulated data
      if (month % 12 === 0 || month === totalMonths) {
        const yearNumber = Math.ceil(month / 12);
        schedule.push({
          year: yearNumber,
          principalPaid: accumulatedPrincipal,
          interestPaid: accumulatedInterest,
          totalPaid: accumulatedTotal,
          remainingBalance: Math.max(0, balance),
        });

        // Reset yearly accumulators
        accumulatedPrincipal = 0;
        accumulatedInterest = 0;
        accumulatedTotal = 0;
      }
    }

    return schedule;
  };

  const scheduleData = generateSchedule();

  if (scheduleData.length === 0) return null;

  return (
    <div className="w-full bg-white dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 rounded-3xl shadow-sm overflow-hidden transition-all duration-300">
      {/* Trigger Header */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-5 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors text-left focus:outline-none"
      >
        <div className="flex items-center space-x-3 text-slate-800 dark:text-white">
          <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400">
            <CalendarRange className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-bold text-sm tracking-tight uppercase">
              Amortization Schedule
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              View your yearly repayment breakdown
            </p>
          </div>
        </div>
        <div className="text-slate-500 dark:text-slate-400">
          {isOpen ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
        </div>
      </button>

      {/* Expandable Table Container */}
      {isOpen && (
        <div className="border-t border-slate-100 dark:border-slate-700 overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-900 text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider border-b border-slate-100 dark:border-slate-700">
                <th className="py-3.5 px-6">Year</th>
                <th className="py-3.5 px-4 text-right">Principal Paid</th>
                <th className="py-3.5 px-4 text-right">Interest Paid</th>
                <th className="py-3.5 px-4 text-right">Total Payment</th>
                <th className="py-3.5 px-6 text-right">Outstanding Balance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60 text-slate-700 dark:text-slate-300 font-semibold">
              {scheduleData.map((row) => (
                <tr
                  key={row.year}
                  className="hover:bg-slate-50/50 dark:hover:bg-slate-700/20 transition-colors"
                >
                  <td className="py-3 px-6 text-slate-900 dark:text-white font-black">
                    Year {row.year}
                  </td>
                  <td className="py-3 px-4 text-right">
                    ${row.principalPaid.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>
                  <td className="py-3 px-4 text-right text-emerald-600 dark:text-emerald-400">
                    ${row.interestPaid.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>
                  <td className="py-3 px-4 text-right text-indigo-600 dark:text-indigo-400">
                    ${row.totalPaid.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>
                  <td className="py-3 px-6 text-right font-medium">
                    ${row.remainingBalance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
