import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import {
  LayoutDashboard,
  Activity,
  Lightbulb,
  Cpu,
  TrendingUp,
  MessageSquare,
  UploadCloud,
  LogOut,
  Hexagon
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/analysis", label: "AI Analysis", icon: Activity },
  { href: "/dashboard/recommendations", label: "Recommendations", icon: Lightbulb },
  { href: "/dashboard/simulation", label: "Digital Twin", icon: Cpu },
  { href: "/dashboard/forecast", label: "Forecast", icon: TrendingUp },
  { href: "/dashboard/copilot", label: "AI Copilot", icon: MessageSquare },
  { href: "/dashboard/upload", label: "Upload Data", icon: UploadCloud },
];

export function AppSidebar() {
  const [location] = useLocation();
  const { logout, user } = useAuth();

  return (
    <aside className="w-72 hidden md:flex flex-col h-screen glass-panel border-r-0 border-r-white/5 relative z-10">
      <div className="p-6 flex items-center gap-3">
        <Hexagon className="w-8 h-8 text-primary animate-pulse" />
        <span className="font-display font-bold text-xl tracking-tight text-glow">
          SmartBatch AI
        </span>
      </div>

      <div className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4 px-2">
          Analytics Engine
        </div>
        {NAV_ITEMS.map((item) => {
          const isActive = location === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group relative",
                isActive
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
              )}
            >
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-primary rounded-r-full shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
              )}
              <item.icon className={cn("w-5 h-5", isActive ? "text-primary" : "text-muted-foreground group-hover:text-primary")} />
              {item.label}
            </Link>
          );
        })}
      </div>

      <div className="p-4 mt-auto border-t border-white/5">
        <div className="flex items-center justify-between px-4 py-3 bg-black/20 rounded-xl mb-4">
          <div className="flex flex-col">
            <span className="text-sm font-medium text-foreground">{user?.username || "Operator"}</span>
            <span className="text-xs text-primary">Authorized</span>
          </div>
        </div>
        <button
          onClick={() => logout()}
          className="w-full flex items-center gap-3 px-4 py-3 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-xl transition-colors"
        >
          <LogOut className="w-5 h-5" />
          Disconnect
        </button>
      </div>
    </aside>
  );
}
