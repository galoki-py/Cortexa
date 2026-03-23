"use client";
import { useState } from "react";

export default function OpportunityHub() {
  const [applications, setApplications] = useState([
    { id: 1, company: "Google", role: "STEP Intern", status: "Applied", date: "2025-12-17" },
    { id: 2, company: "Microsoft", role: "Explore Intern", status: "Interviewing", date: "2025-12-17" },
  ]);

  return (
    <div className="max-w-5xl space-y-12">
      <header className="flex justify-between items-end">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Opportunity Hub</h1>
          <p className="text-accent text-sm">Monitor your active applications and market standing.</p>
        </div>
        <button className="bg-foreground text-background px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-all">
          Add Application
        </button>
      </header>

      <section className="overflow-hidden border border-tertiary rounded-3xl">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-secondary/50 border-b border-tertiary">
              <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-accent">Company</th>
              <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-accent">Role</th>
              <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-accent">Status</th>
              <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-accent">Applied On</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-tertiary">
            {applications.map((app) => (
              <tr key={app.id} className="hover:bg-secondary/30 transition-colors group">
                <td className="p-6 font-semibold">{app.company}</td>
                <td className="p-6 text-sm text-accent">{app.role}</td>
                <td className="p-6">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter ${
                    app.status === "Interviewing" ? "bg-foreground text-background" : "bg-tertiary text-foreground"
                  }`}>
                    {app.status}
                  </span>
                </td>
                <td className="p-6 text-xs text-accent font-mono">{app.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}