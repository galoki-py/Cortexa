"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function JobsPage() {
  const [apps, setApps] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getJobs() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data } = await supabase
          .from('applications')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false });
        if (data) setApps(data);
      }
      setLoading(false);
    }
    getJobs();
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold tracking-tighter italic">ACTIVE APPLICATIONS</h2>
          <p className="text-[10px] text-accent uppercase tracking-widest">Tracking your path to Google & Microsoft</p>
        </div>
        <button className="bg-foreground text-background px-5 py-2 rounded-full text-[10px] font-bold uppercase tracking-tighter hover:opacity-80 transition-all">
          + New Application
        </button>
      </div>

      <div className="bg-secondary/50 border border-tertiary rounded-2xl overflow-hidden backdrop-blur-md">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-tertiary/50 bg-tertiary/10">
              <th className="p-5 text-[10px] uppercase tracking-widest text-accent font-bold">Company</th>
              <th className="p-5 text-[10px] uppercase tracking-widest text-accent font-bold">Role</th>
              <th className="p-5 text-[10px] uppercase tracking-widest text-accent font-bold">Status</th>
              <th className="p-5 text-[10px] uppercase tracking-widest text-accent font-bold text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-tertiary/30">
            {loading ? (
              <tr><td colSpan={4} className="p-10 text-center text-xs animate-pulse">Loading intelligence...</td></tr>
            ) : apps.length > 0 ? (
              apps.map((app) => (
                <tr key={app.id} className="hover:bg-tertiary/10 transition-colors group">
                  <td className="p-5 text-sm font-medium tracking-tight">{app.company_name}</td>
                  <td className="p-5 text-sm text-accent">{app.role_title}</td>
                  <td className="p-5">
                    <span className="px-3 py-1 bg-background border border-tertiary rounded-full text-[10px] font-bold uppercase">
                      {app.status}
                    </span>
                  </td>
                  <td className="p-5 text-right">
                    <button className="opacity-0 group-hover:opacity-100 text-[10px] font-bold uppercase tracking-tighter text-accent hover:text-foreground transition-all">
                      Details →
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="p-16 text-center text-accent text-xs italic tracking-wide">
                  Your journey starts here. No applications logged yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}