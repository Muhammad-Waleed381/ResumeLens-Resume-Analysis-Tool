"use client";

import { useState } from "react";
import { FileUpload } from "@/components/FileUpload";
import { AnalysisResult } from "@/components/AnalysisResult";
import { ArrowRight, Loader2, Sparkles, Star, Zap } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleAnalyze = async () => {
    if (!file || !jobDescription) return;

    setIsAnalyzing(true);
    setResult(null);

    const formData = new FormData();
    formData.append("resume", file);
    formData.append("jobDescription", jobDescription);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Analysis failed");

      const data = await res.json();
      setResult(data);
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <main className="min-h-screen p-6 md:p-12 max-w-7xl mx-auto space-y-16">
      {/* Hero Section */}
      <section className="relative pt-12 pb-8 text-center space-y-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-300 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] font-bold text-sm transform -rotate-2 hover:rotate-0 transition-transform cursor-default"
        >
          <Sparkles className="w-4 h-4" />
          <span>AI-POWERED ANALYSIS</span>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-6xl md:text-8xl font-black tracking-tighter"
        >
          RESUME<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600" style={{ WebkitTextStroke: '2px black' }}>LENS</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xl md:text-2xl max-w-2xl mx-auto font-medium text-gray-700"
        >
          Don't let your resume get lost in the stack. <br/>
          <span className="bg-green-200 px-1 border-b-2 border-black">Optimize it</span> for the job you want.
        </motion.p>
      </section>

      {/* Main Content */}
      <div className="grid lg:grid-cols-2 gap-12 items-start">
        {/* Left Column: Inputs */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="space-y-8"
        >
          {/* Step 1: Upload */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 bg-black text-white font-bold text-xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,0.5)]">
                1
              </div>
              <h2 className="text-3xl font-bold">Upload Resume</h2>
            </div>
            <div className="paper-card p-2">
              <FileUpload onFileSelect={setFile} />
            </div>
          </div>

          {/* Step 2: Job Description */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 bg-black text-white font-bold text-xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,0.5)]">
                2
              </div>
              <h2 className="text-3xl font-bold">Job Description</h2>
            </div>
            <div className="relative">
              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste the job description here..."
                className="paper-input h-64 resize-none font-mono text-sm leading-relaxed"
              />
              <div className="absolute top-4 right-4 pointer-events-none">
                <Zap className="w-6 h-6 text-yellow-500 fill-yellow-500 animate-pulse" />
              </div>
            </div>
          </div>

          {/* Action Button */}
          <button
            onClick={handleAnalyze}
            disabled={!file || !jobDescription || isAnalyzing}
            className={`w-full paper-button text-xl uppercase tracking-wider flex items-center justify-center gap-3 ${
              !file || !jobDescription ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                Analyze Now
                <ArrowRight className="w-6 h-6" />
              </>
            )}
          </button>
        </motion.div>

        {/* Right Column: Results */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="min-h-[600px]"
        >
          {result ? (
            <AnalysisResult result={result} />
          ) : (
            <div className="h-full paper-card p-12 flex flex-col items-center justify-center text-center space-y-6 bg-pattern">
              <div className="w-24 h-24 bg-blue-100 rounded-full border-2 border-black flex items-center justify-center animate-bounce">
                <Star className="w-12 h-12 text-blue-600 fill-blue-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Ready to Analyze</h3>
                <p className="text-gray-600 max-w-xs mx-auto">
                  Upload your resume and paste a job description to see how well you match.
                </p>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </main>
  );
}
