"use client";

import React from "react";
import { Mail, User, ArrowUpRight } from "lucide-react";

export default function Footer() {
  const handleButtonClick = () => {
    window.open("https://digitalheroesco.com", "_blank", "noopener,noreferrer");
  };

  return (
    <footer className="w-full bg-slate-900 text-slate-400 py-8 px-6 mt-16 border-t border-slate-800 transition-colors">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Contact / Developer Info */}
        <div className="flex flex-col space-y-2 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start space-x-2 text-sm text-slate-200 font-semibold">
            <User className="h-4 w-4 text-indigo-400" />
            <span>Full Name: Astha Pitambarwale</span>
          </div>
          <a
            href="mailto:asthapitambarwale@gmail.com"
            className="flex items-center justify-center md:justify-start space-x-2 text-xs text-slate-400 hover:text-white transition-colors"
          >
            <Mail className="h-4 w-4 text-indigo-400" />
            <span>Email: asthapitambarwale@gmail.com</span>
          </a>
        </div>

        {/* Action Button */}
        <div>
          <button
            onClick={handleButtonClick}
            className="group flex items-center space-x-2 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-extrabold text-xs tracking-wider uppercase px-5 py-3 rounded-xl shadow-lg shadow-indigo-600/30 hover:shadow-indigo-500/40 hover:-translate-y-0.5 active:translate-y-0 active:shadow-md transition-all duration-300"
          >
            <span>Built for Digital Heroes</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

      </div>

      <div className="max-w-5xl mx-auto mt-8 pt-6 border-t border-slate-800/60 text-center text-[10px] text-slate-600 dark:text-slate-500 font-medium tracking-wider uppercase">
        © {new Date().getFullYear()} SmartEMI Dashboard. All rights reserved.
      </div>
    </footer>
  );
}
