import { AppShell } from "@/components/AppShell";
import { Panel, Badge, ProgressBar, StatCard } from "@/components/ui-kit";
import { SITES, RECOMMENDATIONS } from "@/lib/mockData";
import { ResponsiveContainer, RadialBarChart, RadialBar, PolarAngleAxis, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Cell } from "recharts";
import { AlertTriangle, TrendingDown, Zap } from "lucide-react";

const axis = { stroke: "hsl(var(--muted-foreground))", fontSize: 10, fontFamily: "JetBrains Mono" };

const leakageBreakdown = [
  { category: "Overstaffing", value: 820, pct: 38 },
  { category: "Food Waste", value: 540, pct: 25 },
  { category: "Prep Over-par", value: 380, pct: 18 },
  { category: "Stockouts", value: 220, pct: 10 },
  { category: "Discounting", value: 180, pct: 9 },
];

const COLORS = ["hsl(var(--destructive))", "hsl(var(--warning))", "hsl(var(--accent))", "hsl(var(--chart-4))", "hsl(var(--primary))"];

export default function MarginRisk() {
  const score = 58;
  return (
    <AppShell title="Margin-at-Risk Orchestration Engine" subtitle="Profit leakage detection · risk scoring · interventions">
      <div className="space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <StatCard label="Composite Risk Score" value={`${score}`} delta="+6" trend="down" accent="warning" sub="Threshold 65 (CRIT)" />
          <StatCard label="Margin-at-Risk (£)" value="£2,140" delta="+£312 / 24h" trend="down" accent="destructive" icon={<AlertTriangle className="w-4 h-4" />} />
          <StatCard label="Leakage Velocity" value="£89/hr" delta="↑ 18%" trend="down" accent="warning" icon={<TrendingDown className="w-4 h-4" />} />
          <StatCard label="Auto-Mitigations" value="4" delta="active" trend="up" accent="primary" icon={<Zap className="w-4 h-4" />} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <Panel title="Composite Risk Score" className="lg:col-span-1">
            <div className="h-56">
              <ResponsiveContainer>
                <RadialBarChart innerRadius="65%" outerRadius="100%" data={[{ name: "risk", value: score, fill: "hsl(var(--warning))" }]} startAngle={90} endAngle={-270}>
                  <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                  <RadialBar background={{ fill: "hsl(var(--secondary))" }} dataKey="value" cornerRadius={8} />
                </RadialBarChart>
              </ResponsiveContainer>
            </div>
            <div className="text-center -mt-32 mb-12">
              <div className="text-3xl font-mono font-bold text-warning">{score}</div>
              <div className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest">Risk Index</div>
            </div>
            <div className="space-y-1.5 text-xs">
              {[
                ["Labour deviation", 72],
                ["Forecast error", 48],
                ["Waste velocity", 64],
                ["Prep variance", 36],
              ].map(([k, v]) => (
                <div key={k as string}>
                  <div className="flex justify-between mb-0.5"><span className="text-muted-foreground">{k}</span><span className="font-mono">{v}</span></div>
                  <ProgressBar value={v as number} variant={(v as number) > 60 ? "destructive" : (v as number) > 40 ? "warning" : "primary"} />
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="Profit Leakage Breakdown · Last 24h" className="lg:col-span-2">
            <div className="h-56">
              <ResponsiveContainer>
                <BarChart data={leakageBreakdown} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis type="number" {...axis} />
                  <YAxis dataKey="category" type="category" {...axis} width={100} />
                  <Tooltip contentStyle={{ background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 12 }} formatter={(v: number) => `£${v}`} />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                    {leakageBreakdown.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-5 gap-2 mt-2">
              {leakageBreakdown.map((l, i) => (
                <div key={l.category} className="text-center p-2 rounded bg-secondary/30">
                  <div className="text-[10px] text-muted-foreground truncate">{l.category}</div>
                  <div className="text-sm font-mono mt-0.5" style={{ color: COLORS[i] }}>£{l.value}</div>
                </div>
              ))}
            </div>
          </Panel>
        </div>

        <Panel title="Site Risk Matrix">
          <table className="w-full text-sm">
            <thead className="text-[10px] uppercase tracking-wider text-muted-foreground font-mono">
              <tr className="border-b border-border">
                <th className="text-left py-2 px-2">Site</th>
                <th className="text-left py-2 px-2">Region</th>
                <th className="text-left py-2 px-2">Risk Score</th>
                <th className="text-right py-2 px-2">MaR (£)</th>
                <th className="text-right py-2 px-2">Labour %</th>
                <th className="text-right py-2 px-2">Waste %</th>
                <th className="text-left py-2 px-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {SITES.map((s) => {
                const mar = Math.round(s.revenue * (s.marginRisk / 100) * 0.05);
                return (
                  <tr key={s.id} className="border-b border-border/50 hover:bg-secondary/30 transition">
                    <td className="py-2.5 px-2">{s.name}</td>
                    <td className="py-2.5 px-2 text-muted-foreground text-xs">{s.region}</td>
                    <td className="py-2.5 px-2">
                      <div className="flex items-center gap-2">
                        <div className="w-24"><ProgressBar value={s.marginRisk} variant={s.marginRisk > 60 ? "destructive" : s.marginRisk > 40 ? "warning" : "primary"} /></div>
                        <span className="font-mono text-xs">{s.marginRisk}</span>
                      </div>
                    </td>
                    <td className="py-2.5 px-2 text-right font-mono">£{mar}</td>
                    <td className="py-2.5 px-2 text-right font-mono">{s.labourPct}%</td>
                    <td className="py-2.5 px-2 text-right font-mono">{s.wastePct}%</td>
                    <td className="py-2.5 px-2"><Badge variant={s.status === "critical" ? "destructive" : s.status === "watch" ? "warning" : "primary"}>{s.status}</Badge></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Panel>

        <Panel title="Active Mitigations · Margin Module">
          <div className="space-y-2">
            {RECOMMENDATIONS.filter((r) => r.module === "Margin" || r.priority === "P1").slice(0, 3).map((r) => (
              <div key={r.id} className="p-3 rounded border border-border bg-secondary/30 flex items-center justify-between">
                <div>
                  <div className="text-sm">{r.title}</div>
                  <div className="text-[10px] text-muted-foreground font-mono mt-0.5">{r.site} · {r.confidence}% confidence</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-mono text-primary">+£{r.impact}</div>
                  <Badge variant={r.priority === "P1" ? "destructive" : "warning"}>{r.priority}</Badge>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </AppShell>
  );
}
