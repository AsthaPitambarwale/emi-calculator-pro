"use client";

import React, { useState, useEffect } from "react";
import Header from "@/components/Header";
import InputField from "@/components/InputField";
import ResultCard from "@/components/ResultCard";
import DonutChart from "@/components/DonutChart";
import AmortizationSchedule from "@/components/AmortizationSchedule";
import Footer from "@/components/Footer";
import { Banknote, TrendingUp, Landmark, Copy, Check } from "lucide-react";

export default function Home() {
  // Inputs state
  const [loanAmount, setLoanAmount] = useState<number | "">(100000);
  const [interestRate, setInterestRate] = useState<number | "">(8.5);
  const [tenureYears, setTenureYears] = useState<number | "">(15);

  // Errors state
  const [errors, setErrors] = useState({
    loanAmount: "",
    interestRate: "",
    tenureYears: "",
  });

  // Outputs state
  const [monthlyEmi, setMonthlyEmi] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);

  // Clipboard copy state
  const [copied, setCopied] = useState(false);

  // Perform validation and calculations
  useEffect(() => {
    let hasError = false;
    const newErrors = { loanAmount: "", interestRate: "", tenureYears: "" };

    // 1. Validation Checks
    if (loanAmount === "") {
      newErrors.loanAmount = "Loan Amount is required";
      hasError = true;
    } else if (loanAmount < 0) {
      newErrors.loanAmount = "Loan Amount cannot be negative";
      hasError = true;
    }

    if (interestRate === "") {
      newErrors.interestRate = "Interest Rate is required";
      hasError = true;
    } else if (interestRate < 0) {
      newErrors.interestRate = "Interest Rate cannot be negative";
      hasError = true;
    }

    if (tenureYears === "") {
      newErrors.tenureYears = "Tenure is required";
      hasError = true;
    } else if (tenureYears < 0) {
      newErrors.tenureYears = "Tenure cannot be negative";
      hasError = true;
    } else if (tenureYears === 0) {
      newErrors.tenureYears = "Tenure must be greater than 0 years";
      hasError = true;
    }

    setErrors(newErrors);

    // 2. Calculations
    if (hasError) {
      setMonthlyEmi(0);
      setTotalInterest(0);
      setTotalAmount(0);
      return;
    }

    const P = Number(loanAmount);
    const R = Number(interestRate);
    const N = Number(tenureYears) * 12; // convert years to months

    if (P === 0 || N === 0) {
      setMonthlyEmi(0);
      setTotalInterest(0);
      setTotalAmount(0);
      return;
    }

    // Special case: Interest rate is 0
    if (R === 0) {
      const emi = P / N;
      setMonthlyEmi(emi);
      setTotalInterest(0);
      setTotalAmount(P);
      return;
    }

    // Standard EMI formula
    const r = R / 12 / 100; // monthly rate fraction
    const emi = (P * r * Math.pow(1 + r, N)) / (Math.pow(1 + r, N) - 1);
    const totalPayable = emi * N;
    const interestPayable = totalPayable - P;

    setMonthlyEmi(emi);
    setTotalInterest(interestPayable);
    setTotalAmount(totalPayable);
  }, [loanAmount, interestRate, tenureYears]);

  // Copy results summary to clipboard
  const handleCopyResults = async () => {
    if (errors.loanAmount || errors.interestRate || errors.tenureYears) return;

    const summaryText = `--- SmartEMI Calculator Summary ---
Loan Amount: $${Number(loanAmount).toLocaleString(undefined, { minimumFractionDigits: 2 })}
Annual Interest Rate: ${interestRate}%
Loan Tenure: ${tenureYears} Years

Monthly EMI: $${monthlyEmi.toLocaleString(undefined, { minimumFractionDigits: 2 })}
Total Interest Payable: $${totalInterest.toLocaleString(undefined, { minimumFractionDigits: 2 })}
Total Amount Payable: $${totalAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
------------------------------------
Built for Digital Heroes: https://digitalheroesco.com`;

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      {/* Header */}
      <Header />

      {/* Main Content Container */}
      <main className="flex-grow max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 md:py-12 space-y-8 md:space-y-12">
        
        {/* Title Section */}
        <div className="text-center md:text-left space-y-2">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 dark:text-white tracking-tight">
            Calculate Your Loan EMI
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm md:text-base font-medium max-w-2xl">
            Input your loan details below to receive a breakdown of your monthly installments, total interest, and an interactive payment visualizer.
          </p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          
          {/* Left Column: Calculator Inputs */}
          <div className="bg-white dark:bg-slate-800 p-6 md:p-8 border border-slate-200/60 dark:border-slate-700/60 rounded-3xl shadow-sm flex flex-col space-y-6">
            <h3 className="text-lg font-bold text-slate-800 dark:text-white tracking-tight border-b border-slate-100 dark:border-slate-700/60 pb-3">
              Loan Inputs
            </h3>

            {/* Input 1: Loan Amount */}
            <InputField
              label="Loan Amount"
              value={loanAmount}
              onChange={setLoanAmount}
              min={10000}
              max={10000000}
              step={5000}
              unit="$"
              placeholder="e.g. 100,000"
              error={errors.loanAmount}
              infoText="Principal Amount"
            />

            {/* Input 2: Interest Rate */}
            <InputField
              label="Interest Rate (p.a.)"
              value={interestRate}
              onChange={setInterestRate}
              min={1}
              max={30}
              step={0.1}
              unit="%"
              placeholder="e.g. 8.5"
              error={errors.interestRate}
              infoText="Annual Rate"
            />

            {/* Input 3: Tenure Years */}
            <InputField
              label="Loan Tenure"
              value={tenureYears}
              onChange={setTenureYears}
              min={1}
              max={40}
              step={1}
              unit="Yrs"
              placeholder="e.g. 15"
              error={errors.tenureYears}
              infoText="Duration"
            />
          </div>

          {/* Right Column: Calculator Outputs & Visuals */}
          <div className="flex flex-col space-y-6">
            
            {/* Action Bar (Copy Button) */}
            <div className="flex justify-between items-center bg-white dark:bg-slate-800 px-6 py-4 border border-slate-200/60 dark:border-slate-700/60 rounded-3xl shadow-sm">
              <span className="text-sm font-bold text-slate-800 dark:text-white">
                Calculation Results
              </span>
              <button
                onClick={handleCopyResults}
                disabled={!!(errors.loanAmount || errors.interestRate || errors.tenureYears)}
                className={`flex items-center space-x-2 text-xs font-bold px-4 py-2.5 rounded-xl border transition-all duration-300 active:scale-95 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                  copied
                    ? "bg-emerald-500 border-emerald-500 text-white shadow-md shadow-emerald-500/20"
                    : "bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 border-slate-200/60 dark:border-slate-600 text-slate-700 dark:text-slate-200 shadow-sm"
                }`}
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Copy Results</span>
                  </>
                )}
              </button>
            </div>

            {/* Results Cards List */}
            <div className="flex flex-col space-y-4">
              <ResultCard
                label="Monthly EMI"
                value={monthlyEmi}
                icon={Banknote}
                description="Equated Monthly Installment"
                colorScheme="indigo"
              />
              <ResultCard
                label="Total Interest Payable"
                value={totalInterest}
                icon={TrendingUp}
                description="Total interest accumulated over tenure"
                colorScheme="emerald"
              />
              <ResultCard
                label="Total Amount Payable"
                value={totalAmount}
                icon={Landmark}
                description="Principal + Interest payments"
                colorScheme="violet"
              />
            </div>

            {/* Chart Section */}
            <DonutChart principal={Number(loanAmount) || 0} interest={totalInterest} />

          </div>
        </div>

        {/* Amortization Schedule */}
        <AmortizationSchedule
          loanAmount={Number(loanAmount) || 0}
          interestRate={Number(interestRate) || 0}
          tenureYears={Number(tenureYears) || 0}
          monthlyEmi={monthlyEmi}
        />

      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
