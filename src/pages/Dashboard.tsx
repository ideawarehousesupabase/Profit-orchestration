import { AppShell } from "@/components/AppShell";
import { StatCard, Badge, Panel, ProgressBar } from "@/components/ui-kit";
import { useEffect, useState } from "react";
import {
  AreaChart, Area, BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, Line, ComposedChart,
} from "recharts";
import {
  AlertTriangle, TrendingUp, Users, ChefHat, DollarSign, Sparkles, Check, X, ChevronRight
} from "lucide-react";
import {
  HOURLY_REVENUE, RECOMMENDATIONS, ALERTS, SITES, LABOUR_HOURLY,
} from "@/lib/mockData";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/auth";

const chartAxis = { stroke: "hsl(var(--muted-foreground))", fontSize: 10, fontFamily: "JetBrains Mono" };

export default function Dashboard() {
  const { user } = useAuth();
  const nav = useNavigate();
  const [revenue, setRevenue] = useState(74320);
  const [margin, setMargin] = useState(58);

  // Live revenue tick
  useEffect(() => {
    const t = setInterval(() => {
      setRevenue((r) => r + Math.floor(Math.random() * 40 + 5));
      setMargin((m) => Math.max(40, Math.min(75, m + (Math.random() - 0.5) * 0.6)));
    }, 2500);
    return () => clearInterval(t);
  }, []);

  const pending = RECOMMENDATIONS.filter((r) => r.status === "pending");
  const criticalAlerts = ALERTS.filter((a) => a.severity === "critical");

  return (
    <AppShell
      title="Real-Time Manager Dashboard"
      subtitle={`Welcome back, ${user?.email ?? ""}`}
    >
      <div className="space-y-6">
        {/* Top stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          <StatCard label="Revenue (today)" value={`£${revenue.toLocaleString()}`} delta="+4.2%" trend="up" accent="primary" icon={<DollarSign className="w-4 h-4" />} />
          <StatCard label="Margin Health" value={`${margin.toFixed(1)}%`} delta="-1.8%" trend="down" accent={margin < 55 ? "warning" : "primary"} sub="Threshold 55%" />
          <StatCard label="Margin-at-Risk" value="£2,140" delta="+£312" trend="up" accent="destructive" icon={<AlertTriangle className="w-4 h-4" />} sub="Across 3 sites" />
          <StatCard label="Forecast Accuracy" value="94.2%" delta="+0.8%" trend="up" accent="primary" icon={<TrendingUp className="w-4 h-4" />} />
          <StatCard label="Labour vs Plan" value="+2.1%" delta="overspend" trend="down" accent="warning" icon={<Users className="w-4 h-4" />} />
          <StatCard label="Waste Reduction" value="-22%" delta="vs baseline" trend="up" accent="primary" icon={<ChefHat className="w-4 h-4" />} />
        </div>

        {/* Live chart + alerts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <Panel
            className="lg:col-span-2"
            title="Hourly Revenue · Forecast vs Actual"
            action={<Badge variant="primary">● LIVE</Badge>}
          >
            <div className="h-64">
              <ResponsiveContainer>
                <ComposedChart data={HOURLY_REVENUE}>
                  <defs>
                    <linearGradient id="rev" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="hour" {...chartAxis} />
                  <YAxis {...chartAxis} />
                  <Tooltip contentStyle={{ background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 12 }} />
                  <Area type="monotone" dataKey="actual" stroke="hsl(var(--primary))" fill="url(#rev)" strokeWidth={2} />
                  <Line type="monotone" dataKey="forecast" stroke="hsl(var(--accent))" strokeDasharray="4 4" dot={false} strokeWidth={1.5} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </Panel>

          <Panel title="Critical Alerts" action={<Badge variant="destructive">{criticalAlerts.length} ACTIVE</Badge>}>
            <div className="space-y-2">
              {ALERTS.slice(0, 5).map((a) => (
                <div key={a.id} className="p-2.5 rounded border border-border bg-secondary/30 hover:bg-secondary/60 transition cursor-pointer" onClick={() => nav("/alerts")}>
                  <div className="flex items-start gap-2">
                    <span className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${
                      a.severity === "critical" ? "bg-destructive" : a.severity === "warning" ? "bg-warning" : "bg-accent"
                    }`} />
                    <div className="min-w-0 flex-1">
                      <div className="text-xs leading-snug">{a.title}</div>
                      <div className="flex items-center gap-2 mt-1 text-[10px] text-muted-foreground font-mono">
                        <span>{a.site}</span><span>·</span><span>{a.time}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Panel>
        </div>

        {/* Recommendation Feed + Labour */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <Panel
            className="lg:col-span-2"
            title="AI Recommendation Feed"
            action={
              <button onClick={() => nav("/decision-ladder")} className="text-xs text-primary hover:underline flex items-center gap-1">
                Decision Ladder <ChevronRight className="w-3 h-3" />
              </button>
            }
          >
            <div className="space-y-3">
              {pending.slice(0, 4).map((r) => (
                <div key={r.id} className="p-3 rounded-md border border-border bg-secondary/30">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex items-start gap-2 flex-1">
                      <Sparkles className="w-3.5 h-3.5 text-primary mt-0.5 shrink-0" />
                      <div>
                        <div className="text-sm">{r.title}</div>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant={r.priority === "P1" ? "destructive" : r.priority === "P2" ? "warning" : "default"}>{r.priority}</Badge>
                          <Badge>{r.module}</Badge>
                          <span className="text-[10px] text-muted-foreground font-mono">{r.site} · {r.createdAt}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-sm font-mono text-primary">+£{r.impact}</div>
                      <div className="text-[10px] text-muted-foreground">{r.confidence}% conf.</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex-1 mr-3">
                      <ProgressBar value={r.confidence} variant={r.confidence > 85 ? "primary" : "warning"} />
                    </div>
                    <div className="flex gap-1.5">
                      <button className="px-2.5 py-1 rounded bg-primary/15 hover:bg-primary/30 text-primary text-[11px] flex items-center gap-1 transition">
                        <Check className="w-3 h-3" /> Accept
                      </button>
                      <button className="px-2.5 py-1 rounded bg-secondary hover:bg-secondary/70 text-muted-foreground text-[11px] flex items-center gap-1 transition">
                        <X className="w-3 h-3" /> Override
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="Labour vs Demand · Today">
            <div className="h-64">
              <ResponsiveContainer>
                <BarChart data={LABOUR_HOURLY}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="hour" {...chartAxis} />
                  <YAxis {...chartAxis} />
                  <Tooltip contentStyle={{ background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 12 }} />
                  <Bar dataKey="scheduled" fill="hsl(var(--accent) / 0.7)" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="demand" fill="hsl(var(--primary))" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="flex items-center gap-4 mt-2 text-[10px] font-mono text-muted-foreground">
              <span className="flex items-center gap-1"><span className="w-2 h-2 bg-accent rounded-sm" /> Scheduled</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 bg-primary rounded-sm" /> Demand</span>
            </div>
          </Panel>
        </div>

        {/* Site grid */}
        <Panel title="Site Health · Multi-Site Snapshot" action={<button onClick={() => nav("/multi-site")} className="text-xs text-primary hover:underline">View all →</button>}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {SITES.slice(0, 4).map((s) => (
              <div key={s.id} className="p-3 rounded-md border border-border bg-secondary/30">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm truncate">{s.name}</div>
                  <Badge variant={s.status === "critical" ? "destructive" : s.status === "watch" ? "warning" : "primary"}>
                    {s.status}
                  </Badge>
                </div>
                <div className="space-y-2 text-[11px] font-mono">
                  <div className="flex justify-between text-muted-foreground"><span>Risk</span><span className={s.marginRisk > 60 ? "text-destructive" : s.marginRisk > 40 ? "text-warning" : "text-primary"}>{s.marginRisk}</span></div>
                  <ProgressBar value={s.marginRisk} variant={s.marginRisk > 60 ? "destructive" : s.marginRisk > 40 ? "warning" : "primary"} />
                  <div className="flex justify-between text-muted-foreground pt-1"><span>Revenue</span><span className="text-foreground">£{s.revenue.toLocaleString()}</span></div>
                  <div className="flex justify-between text-muted-foreground"><span>Labour</span><span>{s.labourPct}%</span></div>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </AppShell>
  );
}
