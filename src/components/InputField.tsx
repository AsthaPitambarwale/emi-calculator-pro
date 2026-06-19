"use client";

import React from "react";

interface InputFieldProps {
  label: string;
  value: number | "";
  onChange: (val: number | "") => void;
  min: number;
  max: number;
  step: number;
  unit: string;
  placeholder?: string;
  error?: string;
  infoText?: string;
}

export default function InputField({
  label,
  value,
  onChange,
  min,
  max,
  step,
  unit,
  placeholder = "",
  error,
  infoText,
}: InputFieldProps) {
  
  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const valStr = e.target.value;
    if (valStr === "") {
      onChange("");
      return;
    }
    const parsed = parseFloat(valStr);
    onChange(isNaN(parsed) ? "" : parsed);
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const parsed = parseFloat(e.target.value);
    onChange(isNaN(parsed) ? min : parsed);
  };

  return (
    <div className="flex flex-col space-y-2 w-full">
      {/* Label and Input Value */}
      <div className="flex justify-between items-center">
        <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
          {label}
        </label>
        <div className="relative flex items-center rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 focus-within:border-indigo-500 dark:focus-within:border-indigo-500 bg-white dark:bg-slate-800 transition-all">
          {/* Prefix unit for currency */}
          {unit === "$" && (
            <span className="pl-3 pr-1 text-slate-500 dark:text-slate-400 font-medium text-sm">
              $
            </span>
          )}
          <input
            type="number"
            value={value === "" ? "" : value}
            onChange={handleTextChange}
            min={min}
            max={max}
            step={step}
            placeholder={placeholder}
            className={`w-32 bg-transparent py-1.5 px-3 text-right text-sm font-semibold text-slate-900 dark:text-white focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none`}
          />
          {/* Suffix unit for rate/tenure */}
          {unit !== "$" && (
            <span className="pr-3 pl-1 text-slate-500 dark:text-slate-400 font-medium text-xs">
              {unit}
            </span>
          )}
        </div>
      </div>

      {/* Range Slider */}
      <div className="flex items-center space-x-4">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value === "" ? min : value}
          onChange={handleSliderChange}
          className="flex-grow"
        />
      </div>

      {/* Min / Max Labels or Info Text */}
      <div className="flex justify-between items-center text-[11px] text-slate-400 dark:text-slate-500 px-1 font-medium">
        <span>
          Min: {unit === "$" ? "$" : ""}{min.toLocaleString()}{unit !== "$" ? ` ${unit}` : ""}
        </span>
        {infoText && <span className="text-indigo-500 dark:text-indigo-400 font-normal">{infoText}</span>}
        <span>
          Max: {unit === "$" ? "$" : ""}{max.toLocaleString()}{unit !== "$" ? ` ${unit}` : ""}
        </span>
      </div>

      {/* Validation Error Message */}
      {error && (
        <span className="text-xs font-semibold text-rose-500 dark:text-rose-400 mt-1 pl-1 transition-all animate-bounce">
          {error}
        </span>
      )}
    </div>
  );
}
