"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function KnowledgeVault() {
  const [repoUrl, setRepoUrl] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [skills, setSkills] = useState<string[]>([]);

  const handleAnalyze = async () => {
    if (!repoUrl) return;
    setIsAnalyzing(true);

    try {
      // 1. Get current user from Supabase Auth
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Please log in first.");

      // 2. Call your FastAPI Backend (running on port 8000)
      const response = await fetch("http://127.0.0.1:8000/analyze-project", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: repoUrl,
          user_id: user.id,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setSkills(data.detected_skills);
      } else {
        throw new Error(data.detail || "Analysis failed");
      }
    } catch (error: any) {
      alert(error.message);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-8 space-y-12 min-h-screen">
      <header className="space-y-2">
        <h1 className="text-4xl font-bold tracking-tighter italic text-foreground">KNOWLEDGE VAULT</h1>
        <p className="text-accent text-[10px] uppercase tracking-[0.3em]">Hindsight Skill Acquisition</p>
      </header>

      <section className="bg-secondary border border-tertiary p-8 rounded-2xl space-y-6">
        <div className="space-y-2">
          <label className="text-[10px] font-semibold uppercase tracking-widest text-accent ml-1">
            Project Repository URL
          </label>
          <div className="flex gap-4">
            <input 
              type="text"
              placeholder="https://github.com/username/project"
              className="flex-1 p-4 bg-background border border-tertiary rounded-xl text-sm focus:border-foreground outline-none transition-all"
              value={repoUrl}
              onChange={(e) => setRepoUrl(e.target.value)}
            />
            <button 
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className="bg-foreground text-background px-8 py-4 rounded-xl font-medium hover:opacity-90 disabled:opacity-50 transition-all"
            >
              {isAnalyzing ? "Processing..." : "Analyze & Retain"}
            </button>
          </div>
        </div>

        {skills.length > 0 && (
          <div className="pt-6 border-t border-tertiary animate-in fade-in slide-in-from-bottom-2">
            <h3 className="text-[10px] font-semibold uppercase tracking-widest text-accent mb-4">Extracted Intelligence</h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, i) => (
                <span key={i} className="px-4 py-2 bg-background border border-tertiary rounded-full text-xs font-medium">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}