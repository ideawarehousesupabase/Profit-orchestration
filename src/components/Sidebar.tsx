import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard, AlertTriangle, TrendingUp, ChefHat, Users, ListOrdered,
  Building2, Bell, Plug, Shield, LogOut, Activity, WifiOff, Wifi, Brain, Repeat
} from "lucide-react";
import { useAuth } from "@/lib/auth";

type NavItem = { to: string; label: string; icon: any; children?: NavItem[] };

const NAV: NavItem[] = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/margin-risk", label: "Margin Risk", icon: AlertTriangle },
  { to: "/forecasting", label: "Forecasting", icon: TrendingUp },
  { to: "/prep", label: "Prep", icon: ChefHat },
  { to: "/labour", label: "Labour", icon: Users },
  {
    to: "/decision-ladder", label: "Decision Ladder", icon: ListOrdered,
    children: [
      { to: "/xai", label: "Explainable AI", icon: Brain },
      { to: "/overrides", label: "Overrides & Feedback", icon: Repeat },
    ],
  },
  { to: "/multi-site", label: "Multi-Site", icon: Building2 },
  { to: "/alerts", label: "Alerts", icon: Bell },
  { to: "/integrations", label: "Integrations", icon: Plug },
  { to: "/admin", label: "Admin", icon: Shield },
];

export function Sidebar() {
  const { user, logout, online, toggleOnline } = useAuth();
  const loc = useLocation();

  return (
    <aside className="w-60 shrink-0 border-r border-border bg-sidebar/95 backdrop-blur-md flex flex-col">
      <div className="px-5 py-5 border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center">
            <Activity className="w-4 h-4 text-primary-foreground" />
          </div>
          <div>
            <div className="font-mono text-[11px] text-primary tracking-wider">PROFIT</div>
            <div className="font-mono text-[10px] text-muted-foreground tracking-[0.2em]">ORCHESTRATION</div>
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-3">
        {NAV.map((item) => {
          const active = item.to === "/" ? loc.pathname === "/" : loc.pathname === item.to;
          return (
            <div key={item.to}>
              <NavLink
                to={item.to}
                className={`mx-2 my-0.5 flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-all ${
                  active
                    ? "bg-sidebar-accent text-sidebar-accent-foreground border-l-2 border-primary shadow-[0_0_20px_hsl(var(--primary)/0.15)]"
                    : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground border-l-2 border-transparent"
                }`}
              >
                <item.icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </NavLink>
              {item.children?.map((c) => {
                const childActive = loc.pathname === c.to;
                return (
                  <NavLink
                    key={c.to}
                    to={c.to}
                    className={`mx-2 my-0.5 ml-6 flex items-center gap-2 px-3 py-1.5 rounded-md text-xs transition-all ${
                      childActive
                        ? "bg-sidebar-accent/70 text-sidebar-accent-foreground border-l-2 border-primary/70"
                        : "text-muted-foreground hover:bg-sidebar-accent/40 hover:text-sidebar-accent-foreground border-l-2 border-transparent"
                    }`}
                  >
                    <c.icon className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{c.label}</span>
                  </NavLink>
                );
              })}
            </div>
          );
        })}
      </nav>

      <div className="border-t border-sidebar-border p-3 space-y-2">
        <button
          onClick={toggleOnline}
          className="w-full flex items-center justify-between px-2 py-1.5 rounded text-xs hover:bg-sidebar-accent/40 transition"
        >
          <span className="flex items-center gap-2 text-muted-foreground">
            {online ? <Wifi className="w-3 h-3 text-primary" /> : <WifiOff className="w-3 h-3 text-warning" />}
            {online ? "Live · synced" : "Offline · cached"}
          </span>
          <span className={`font-mono text-[10px] ${online ? "text-primary" : "text-warning"}`}>
            {online ? "ON" : "EDGE"}
          </span>
        </button>
        {user && (
          <div className="flex items-center gap-2 px-2 py-2 rounded bg-sidebar-accent/30">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-[11px] font-semibold text-primary-foreground uppercase">
              {user.email.slice(0, 2)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs truncate text-sidebar-accent-foreground" title={user.email}>{user.email}</div>
              <div className="text-[10px] text-muted-foreground font-mono">Signed in</div>
            </div>
            <button onClick={logout} aria-label="Log out" className="text-muted-foreground hover:text-destructive transition">
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}
