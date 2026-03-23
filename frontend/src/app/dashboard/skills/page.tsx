"use client";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function SkillsPage() {
  const [projectUrl, setProjectUrl] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [detectedSkills, setDetectedSkills] = useState<any[]>([]);

  // 1. Fetch skills on load (Simulating a 'Recall' from Hindsight)
  useEffect(() => {
    // For now, we show the skills extracted in the current session.
    // In a full build, you'd fetch these from a 'skills' table in Supabase.
  }, []);

  const handleAnalyze = async () => {
    if (!projectUrl) return;
    setIsAnalyzing(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("User session not found");

      const response = await fetch("http://127.0.0.1:8000/analyze-project", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: projectUrl,
          user_id: user.id,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // Map the strings from FastAPI into the UI objects
        const newSkills = data.detected_skills.map((s: string) => ({
          name: s,
          level: "Verified",
          source: projectUrl.split('/').pop() // Gets repo name from URL
        }));
        
        setDetectedSkills((prev) => [...newSkills, ...prev]);
        setProjectUrl("");
      }
    } catch (error: any) {
      console.error(error);
      alert("Analysis failed. Is the backend running?");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-5xl space-y-12 animate-in fade-in duration-500">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight italic uppercase">Knowledge Vault</h1>
        <p className="text-accent text-sm tracking-tight">Sync your repositories to update your professional memory.</p>
      </header>

      {/* Project Sync Section */}
      <section className="bg-secondary/40 border border-tertiary rounded-3xl p-8 space-y-6 backdrop-blur-sm">
        <div className="space-y-2">
          <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent">Link New Project</h3>
          <div className="flex gap-4">
            <input
              type="text"
              placeholder="https://github.com/username/project"
              className="flex-1 bg-background border border-tertiary rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-foreground transition-all"
              value={projectUrl}
              onChange={(e) => setProjectUrl(e.target.value)}
            />
            <button 
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className="bg-foreground text-background px-8 py-3 rounded-xl text-sm font-semibold hover:opacity-90 transition-all disabled:opacity-50"
            >
              {isAnalyzing ? "Analyzing..." : "Analyze & Retain"}
            </button>
          </div>
        </div>
      </section>

      {/* Skills Grid */}
      <section className="space-y-6">
        <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent">Identified Proficiencies</h3>
        {detectedSkills.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {detectedSkills.map((skill, index) => (
              <div key={index} className="p-5 border border-tertiary rounded-2xl bg-secondary/20 hover:border-accent transition-all group">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="font-bold text-lg tracking-tight">{skill.name}</h4>
                  <span className="text-[9px] bg-foreground text-background px-2 py-1 rounded-md uppercase font-bold tracking-tighter">
                    {skill.level}
                  </span>
                </div>
                <p className="text-[10px] text-accent uppercase tracking-widest">Extracted from {skill.source}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-20 text-center border border-dashed border-tertiary rounded-3xl">
            <p className="text-accent text-xs italic">No skills analyzed yet. Link a repository to begin.</p>
          </div>
        )}
      </section>
    </div>
  );
}