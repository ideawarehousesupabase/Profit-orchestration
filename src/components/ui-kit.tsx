import { ReactNode } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

export function StatCard({
  label, value, delta, trend, icon, accent, sub,
}: {
  label: string; value: string; delta?: string; trend?: "up" | "down" | "flat";
  icon?: ReactNode; accent?: "primary" | "warning" | "destructive" | "default"; sub?: string;
}) {
  const accentClass = {
    primary: "text-primary",
    warning: "text-warning",
    destructive: "text-destructive",
    default: "text-foreground",
  }[accent || "default"];
  return (
    <div className="panel p-4 relative overflow-hidden group hover:border-primary/40 transition">
      <div className="flex items-start justify-between mb-3">
        <span className="stat-label">{label}</span>
        {icon && <div className={`${accentClass} opacity-70`}>{icon}</div>}
      </div>
      <div className="flex items-baseline gap-2">
        <div className={`text-2xl font-semibold font-mono ${accentClass}`}>{value}</div>
        {delta && (
          <span className={`text-xs flex items-center gap-0.5 ${
            trend === "up" ? "text-primary" : trend === "down" ? "text-destructive" : "text-muted-foreground"
          }`}>
            {trend === "up" && <ArrowUpRight className="w-3 h-3" />}
            {trend === "down" && <ArrowDownRight className="w-3 h-3" />}
            {delta}
          </span>
        )}
      </div>
      {sub && <div className="text-[11px] text-muted-foreground mt-1">{sub}</div>}
    </div>
  );
}

export function Badge({ children, variant = "default" }: { children: ReactNode; variant?: "default" | "primary" | "warning" | "destructive" | "info" }) {
  const cls = {
    default: "bg-secondary/60 text-muted-foreground border-border",
    primary: "bg-primary/15 text-primary border-primary/30",
    warning: "bg-warning/15 text-warning border-warning/30",
    destructive: "bg-destructive/15 text-destructive border-destructive/30",
    info: "bg-accent/15 text-accent border-accent/30",
  }[variant];
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider border ${cls}`}>
      {children}
    </span>
  );
}

export function Panel({ title, action, children, className = "" }: { title?: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={`panel ${className}`}>
      {(title || action) && (
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          {title && <h3 className="text-sm font-medium">{title}</h3>}
          {action}
        </div>
      )}
      <div className="p-4">{children}</div>
    </div>
  );
}

export function ProgressBar({ value, max = 100, variant = "primary" }: { value: number; max?: number; variant?: "primary" | "warning" | "destructive" }) {
  const pct = Math.min(100, (value / max) * 100);
  const color = { primary: "bg-primary", warning: "bg-warning", destructive: "bg-destructive" }[variant];
  return (
    <div className="w-full h-1.5 bg-secondary/60 rounded-full overflow-hidden">
      <div className={`h-full ${color} transition-all`} style={{ width: `${pct}%`, boxShadow: `0 0 8px hsl(var(--${variant}) / 0.6)` }} />
    </div>
  );
}
