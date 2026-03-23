export default function DashboardPage() {
  return (
    <div className="max-w-5xl space-y-10">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Career Console</h1>
        <p className="text-accent text-sm mt-1">Real-time synthesis of your professional progress.</p>
      </header>

      {/* Grid for Hindsight Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-secondary border border-tertiary rounded-2xl space-y-4">
          <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent">Memory Sync</h3>
          <p className="text-2xl font-semibold tracking-tight">84%</p>
          <div className="w-full bg-tertiary h-1 rounded-full overflow-hidden">
            <div className="bg-foreground w-[84%] h-full" />
          </div>
        </div>

        <div className="p-6 bg-secondary border border-tertiary rounded-2xl space-y-4">
          <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent">Detected Skills</h3>
          <p className="text-2xl font-semibold tracking-tight">12</p>
          <p className="text-[11px] text-accent">3 new from your last project</p>
        </div>

        <div className="p-6 bg-secondary border border-tertiary rounded-2xl space-y-4">
          <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent">Growth Focus</h3>
          <p className="text-2xl font-semibold tracking-tight">FastAPI</p>
          <p className="text-[11px] text-accent">Identified as a gap for SDE roles</p>
        </div>
      </div>

      <section className="space-y-4 pt-4">
        <h2 className="text-lg font-semibold tracking-tight uppercase text-[12px] text-accent">Recent Insights</h2>
        <div className="bg-background border border-tertiary rounded-2xl p-8 flex items-center justify-center text-accent italic text-sm">
          Awaiting input. Link a project to start learning.
        </div>
      </section>
    </div>
  );
}