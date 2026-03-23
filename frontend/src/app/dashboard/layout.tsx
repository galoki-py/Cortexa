"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const navItems = [
    { name: "Console", path: "/dashboard", icon: "⊙" },
    { name: "Knowledge Vault", path: "/dashboard/skills", icon: "◈" },
    { name: "Opportunity Hub", path: "/dashboard/jobs", icon: "◬" },
    { name: "Growth Lab", path: "/dashboard/growth", icon: "⌬" },
  ];

  return (
    <div className="flex min-h-screen bg-background text-foreground font-sans">
      {/* Sidebar */}
      <aside className="w-64 border-r border-tertiary flex flex-col p-6 space-y-8 bg-secondary/30">
        <div className="py-4">
          <h2 className="text-xl font-bold tracking-tighter italic uppercase">Cortexa</h2>
        </div>
        
        <nav className="flex-1 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={item.name}
                href={item.path}
                className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-sm transition-all ${
                  isActive 
                    ? "bg-foreground text-background font-medium" 
                    : "text-accent hover:bg-tertiary hover:text-foreground"
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="pt-6 border-t border-tertiary">
          <div className="flex items-center space-x-3 px-4 py-2">
            <div className="w-8 h-8 rounded-full bg-tertiary flex items-center justify-center text-[10px] font-bold">
              U
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-[11px] font-semibold truncate uppercase tracking-tighter">User Profile</p>
              <p className="text-[9px] text-accent uppercase tracking-widest">Hindsight Active</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-10 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}