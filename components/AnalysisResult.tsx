"use client";

import { CheckCircle, AlertCircle, TrendingUp, Lightbulb, HelpCircle } from "lucide-react";
import { twMerge } from "tailwind-merge";

interface AnalysisResultProps {
  result: {
    matchPercentage: number;
    missingSkills: string[];
    strengths: string[];
    recommendations: string[];
    interviewQuestions?: string[];
  };
}

export function AnalysisResult({ result }: AnalysisResultProps) {
  const { matchPercentage, missingSkills, strengths, recommendations } = result;

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-black border-green-500 bg-green-100";
    if (score >= 60) return "text-black border-yellow-400 bg-yellow-100";
    return "text-black border-red-500 bg-red-100";
  };

  return (
    <div className="w-full space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Score Card */}
      <div className="paper-card p-8 flex flex-col items-center justify-center relative overflow-hidden bg-white">
        <div className="absolute top-0 left-0 w-full h-2 bg-black"></div>
        <h2 className="text-3xl font-black text-black mb-8 uppercase tracking-widest">Match Score</h2>
        
        <div className={twMerge(
          "relative w-48 h-48 rounded-full border-4 border-black flex items-center justify-center shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-transform hover:scale-105",
          getScoreColor(matchPercentage)
        )}>
          <div className="text-center">
            <span className="text-6xl font-black font-mono">{matchPercentage}%</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Strengths */}
        <div className="paper-card p-6 border-l-8 border-l-green-500">
          <div className="flex items-center gap-3 mb-6 border-b-2 border-black pb-4">
            <div className="p-2 bg-green-500 text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <CheckCircle className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-black uppercase">Strengths</h3>
          </div>
          <ul className="space-y-4">
            {strengths.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-black font-medium">
                <span className="mt-1.5 w-2 h-2 bg-green-500 border border-black shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Missing Skills */}
        <div className="paper-card p-6 border-l-8 border-l-red-500">
          <div className="flex items-center gap-3 mb-6 border-b-2 border-black pb-4">
            <div className="p-2 bg-red-500 text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <AlertCircle className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-black uppercase">Missing Skills</h3>
          </div>
          <ul className="space-y-4">
            {missingSkills.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-black font-medium">
                <span className="mt-1.5 w-2 h-2 bg-red-500 border border-black shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Recommendations */}
      <div className="paper-card p-8 border-t-8 border-t-blue-500">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-blue-500 text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <Lightbulb className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-black uppercase">Recommendations</h3>
        </div>
        <div className="space-y-4">
          {recommendations.map((item, i) => (
            <div key={i} className="flex items-start gap-4 bg-blue-50 p-4 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,0)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all">
              <TrendingUp className="w-5 h-5 text-blue-600 mt-1 shrink-0" />
              <p className="text-black font-medium leading-relaxed">{item}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Interview Questions */}
      {result.interviewQuestions && (
        <div className="paper-card p-8 border-t-8 border-t-yellow-400">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-yellow-400 text-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <HelpCircle className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-black uppercase">Interview Prep</h3>
          </div>
          <div className="space-y-4">
            {result.interviewQuestions.map((item, i) => (
              <div key={i} className="flex items-start gap-4 bg-yellow-50 p-4 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,0)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-black text-white text-xs font-bold shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <p className="text-black font-medium leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
