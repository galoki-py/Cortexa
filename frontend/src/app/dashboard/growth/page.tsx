export default function GrowthLab() {
  return (
    <div className="max-w-5xl space-y-12">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Growth Lab</h1>
        <p className="text-accent text-sm">Hindsight-driven strategy for your next career move.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Recommendation Card */}
        <div className="p-10 bg-secondary border border-tertiary rounded-[40px] space-y-6">
          <div className="w-12 h-12 rounded-full bg-foreground flex items-center justify-center text-background text-xl">
            ⌬
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold tracking-tight">Priority Learning Path</h3>
            <p className="text-sm text-accent leading-relaxed">
              Based on your rejection at Google, Cortexa identifies a pattern in 
              <strong> Linked List </strong> logic. We recommend prioritizing 
              Data Structures & Algorithms (DSA) modules.
            </p>
          </div>
          <button className="text-xs font-bold uppercase tracking-widest border-b border-foreground pb-1">
            Start Module →
          </button>
        </div>

        {/* Skill Gap Card */}
        <div className="p-10 border border-tertiary rounded-[40px] space-y-6">
          <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent">Market Gap Analysis</h3>
          <ul className="space-y-4">
            <li className="flex justify-between items-center pb-4 border-b border-tertiary">
              <span className="text-sm font-medium">System Design</span>
              <span className="text-[10px] text-accent uppercase font-bold tracking-widest">High Demand</span>
            </li>
            <li className="flex justify-between items-center pb-4 border-b border-tertiary">
              <span className="text-sm font-medium">FastAPI / Python</span>
              <span className="text-[10px] text-accent uppercase font-bold tracking-widest">Required for Internships</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}