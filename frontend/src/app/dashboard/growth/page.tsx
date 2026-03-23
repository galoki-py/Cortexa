"use client";
import { useEffect, useState } from "react";

export default function GrowthLab() {
  const [score, setScore] = useState(0);

  useEffect(() => {
    // Start a counter animation for the demo
    const interval = setInterval(() => {
      setScore((prev) => (prev < 84 ? prev + 1 : 84));
    }, 20);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-5xl space-y-12 animate-in fade-in duration-1000">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight italic uppercase">Growth Lab</h1>
        <p className="text-accent text-sm">AI-driven pathing for IIM & Harvard MBA readiness.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Score Gauge */}
        <div className="lg:col-span-2 bg-secondary/30 border border-tertiary rounded-3xl p-10 flex flex-col items-center justify-center space-y-6">
          <div className="relative w-48 h-48 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-tertiary" />
              <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="12" fill="transparent" 
                strokeDasharray={553} 
                strokeDashoffset={553 - (553 * score) / 100} 
                className="text-foreground transition-all duration-1000 ease-out" 
              />
            </svg>
            <span className="absolute text-5xl font-bold tracking-tighter">{score}%</span>
          </div>
          <div className="text-center">
            <h3 className="text-lg font-bold">MBA Readiness Score</h3>
            <p className="text-accent text-xs uppercase tracking-widest mt-1">Based on extracted proficiencies</p>
          </div>
        </div>

        {/* Milestone Tracker */}
        <div className="bg-secondary/30 border border-tertiary rounded-3xl p-8 space-y-6">
          <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent">Strategic Milestones</h3>
          <div className="space-y-4">
            {[
              { label: "Technical Core", status: "Verified", val: 100 },
              { label: "Leadership (Mental Health Org)", status: "Active", val: 65 },
              { label: "Quantitative (GATE Prep)", status: "Pending", val: 20 },
            ].map((m) => (
              <div key={m.label} className="space-y-2">
                <div className="flex justify-between text-[10px] uppercase font-bold">
                  <span>{m.label}</span>
                  <span className="text-accent">{m.status}</span>
                </div>
                <div className="h-1 bg-tertiary rounded-full overflow-hidden">
                  <div className="h-full bg-foreground transition-all duration-1000" style={{ width: `${m.val}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Hindsight Recommendation */}
      <section className="p-8 bg-foreground text-background rounded-3xl">
        <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-70 mb-4">Cortexa Insight</h3>
        <p className="text-xl font-medium tracking-tight">
          "Your work with the Mental Health Community and FinVista shows strong 'Social Impact'—a key metric for Harvard. Focus next on quantifying your backend contributions to TRAVIT to boost 'Technical Leadership'."
        </p>
      </section>
    </div>
  );
}