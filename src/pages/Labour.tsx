import { AppShell } from "@/components/AppShell";
import { Panel, StatCard, Badge, ProgressBar } from "@/components/ui-kit";
import { LABOUR_HOURLY } from "@/lib/mockData";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Line, ComposedChart, Legend } from "recharts";
import { Users, Clock, PoundSterling, TrendingDown } from "lucide-react";

const axis = { stroke: "hsl(var(--muted-foreground))", fontSize: 10, fontFamily: "JetBrains Mono" };

const shifts = [
  { name: "Sarah C.", role: "FOH Lead", start: "08:00", end: "16:00", productivity: 94, status: "on" },
  { name: "James W.", role: "Barista", start: "07:00", end: "15:00", productivity: 88, status: "on" },
  { name: "Marco B.", role: "Kitchen", start: "10:00", end: "22:00", productivity: 91, status: "on" },
  { name: "Aisha K.", role: "FOH", start: "12:00", end: "20:00", productivity: 78, status: "break" },
  { name: "Tom L.", role: "Kitchen", start: "16:00", end: "23:00", productivity: 0, status: "scheduled" },
  { name: "Priya N.", role: "FOH", start: "17:00", end: "23:00", productivity: 0, status: "scheduled" },
];

export default function Labour() {
  return (
    <AppShell title="Labour Optimization" subtitle="Live staffing · NIC-aware shift recommendations">
      <div className="space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <StatCard label="Labour vs Revenue" value="32.1%" delta="+2.1% over plan" trend="down" accent="warning" icon={<PoundSterling className="w-4 h-4" />} />
          <StatCard label="Active Headcount" value="14 / 16" delta="2 on break" accent="primary" icon={<Users className="w-4 h-4" />} />
          <StatCard label="Forecast Coverage" value="98%" delta="+6h adjusted" trend="up" accent="primary" icon={<Clock className="w-4 h-4" />} />
          <StatCard label="NIC Cost (April-25)" value="£412" delta="today" accent="warning" icon={<TrendingDown className="w-4 h-4" />} />
        </div>

        <Panel title="Demand-Aware Staffing · 16-Hour View" action={<Badge variant="primary">Live</Badge>}>
          <div className="h-72">
            <ResponsiveContainer>
              <ComposedChart data={LABOUR_HOURLY}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="hour" {...axis} />
                <YAxis {...axis} />
                <Tooltip contentStyle={{ background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 12 }} />
                <Bar dataKey="scheduled" fill="hsl(var(--accent) / 0.6)" radius={[2, 2, 0, 0]} name="Scheduled" />
                <Bar dataKey="demand" fill="hsl(var(--primary))" radius={[2, 2, 0, 0]} name="Demand" />
                <Line type="monotone" dataKey="optimal" stroke="hsl(var(--warning))" strokeDasharray="4 4" strokeWidth={2} name="AI Optimal" />
                <Legend wrapperStyle={{ fontSize: 11, fontFamily: "JetBrains Mono" }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Panel title="Shift Roster · Today">
            <div className="space-y-2">
              {shifts.map((s) => (
                <div key={s.name} className="p-2.5 rounded border border-border bg-secondary/30 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-[11px] font-semibold text-primary-foreground">
                    {s.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm">{s.name} <span className="text-xs text-muted-foreground">· {s.role}</span></div>
                    <div className="text-[10px] font-mono text-muted-foreground">{s.start} → {s.end}</div>
                  </div>
                  <div className="text-right">
                    {s.status === "scheduled" ? (
                      <Badge>Scheduled</Badge>
                    ) : s.status === "break" ? (
                      <Badge variant="warning">On break</Badge>
                    ) : (
                      <>
                        <div className="text-xs font-mono text-primary">{s.productivity}%</div>
                        <div className="text-[10px] text-muted-foreground">prod.</div>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="Optimization Recommendations" action={<Badge variant="warning">3 pending</Badge>}>
            <div className="space-y-3">
              {[
                { title: "Reduce Friday PM kitchen by 1 (16:00–19:00)", saving: 184, conf: 92 },
                { title: "Add 1 FOH Saturday 18:00 (forecast +14%)", saving: -64, conf: 87 },
                { title: "Shift Aisha break to 14:30 (peak protection)", saving: 38, conf: 81 },
              ].map((r, i) => (
                <div key={i} className="p-3 rounded border border-border bg-secondary/30">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="text-sm flex-1">{r.title}</div>
                    <div className={`text-sm font-mono shrink-0 ${r.saving > 0 ? "text-primary" : "text-warning"}`}>
                      {r.saving > 0 ? `+£${r.saving}` : `−£${Math.abs(r.saving)}`}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1"><ProgressBar value={r.conf} variant="primary" /></div>
                    <span className="text-[10px] font-mono text-muted-foreground">{r.conf}%</span>
                    <button className="px-2.5 py-1 rounded bg-primary/15 hover:bg-primary/30 text-primary text-[11px]">Apply</button>
                  </div>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      </div>
    </AppShell>
  );
}
