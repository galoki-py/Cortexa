"use client";
import { useState } from "react";

export default function KnowledgeVault() {
  const [projectUrl, setProjectUrl] = useState("");
  
  // Placeholder data for the demo
  const detectedSkills = [
    { name: "React", level: "Advanced", source: "FinVista" },
    { name: "TypeScript", level: "Intermediate", source: "Cortexa" },
    { name: "Python", level: "Intermediate", source: "Backend Bot" },
  ];

  return (
    <div className="max-w-5xl space-y-12">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Knowledge Vault</h1>
        <p className="text-accent text-sm">Sync your repositories to update your professional memory.</p>
      </header>

      {/* Project Sync Section */}
      <section className="bg-secondary border border-tertiary rounded-3xl p-8 space-y-6">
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
            <button className="bg-foreground text-background px-8 py-3 rounded-xl text-sm font-semibold hover:opacity-90 transition-all">
              Analyze & Retain
            </button>
          </div>
        </div>
      </section>

      {/* Skills Grid */}
      <section className="space-y-6">
        <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent">Identified Proficiencies</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {detectedSkills.map((skill) => (
            <div key={skill.name} className="p-5 border border-tertiary rounded-2xl hover:border-accent transition-all group">
              <div className="flex justify-between items-start mb-4">
                <h4 className="font-bold text-lg tracking-tight">{skill.name}</h4>
                <span className="text-[9px] bg-tertiary px-2 py-1 rounded-md uppercase font-bold tracking-tighter">
                  {skill.level}
                </span>
              </div>
              <p className="text-[10px] text-accent uppercase tracking-widest">Extracted from {skill.source}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}