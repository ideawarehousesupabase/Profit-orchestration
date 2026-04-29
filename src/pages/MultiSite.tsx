import { AppShell } from "@/components/AppShell";
import { Panel, StatCard, Badge, ProgressBar } from "@/components/ui-kit";
import { SITES } from "@/lib/mockData";
import { ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis, ZAxis, CartesianGrid, Tooltip, Cell } from "recharts";
import { Building2, MapPin, Award } from "lucide-react";

const axis = { stroke: "hsl(var(--muted-foreground))", fontSize: 10, fontFamily: "JetBrains Mono" };

export default function MultiSite() {
  const totalRev = SITES.reduce((a, s) => a + s.revenue, 0);
  const avgRisk = Math.round(SITES.reduce((a, s) => a + s.marginRisk, 0) / SITES.length);
  const critical = SITES.filter((s) => s.status === "critical").length;
  const ranked = [...SITES].sort((a, b) => b.revenue / a.labourPct - a.revenue / b.labourPct);

  return (
    <AppShell title="Multi-Site Intelligence" subtitle="Cross-site analytics · Benchmarks · Federation insights">
      <div className="space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <StatCard label="Estate Revenue (today)" value={`£${(totalRev / 1000).toFixed(1)}k`} delta="+3.4%" trend="up" accent="primary" icon={<Building2 className="w-4 h-4" />} />
          <StatCard label="Sites Online" value={`${SITES.length} / ${SITES.length}`} delta="100%" accent="primary" icon={<MapPin className="w-4 h-4" />} />
          <StatCard label="Avg Risk Score" value={`${avgRisk}`} delta={avgRisk > 50 ? "elevated" : "stable"} accent={avgRisk > 50 ? "warning" : "primary"} />
          <StatCard label="Critical Sites" value={`${critical}`} delta="immediate review" accent="destructive" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <Panel title="Risk × Revenue Map" className="lg:col-span-2">
            <div className="h-72">
              <ResponsiveContainer>
                <ScatterChart>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis type="number" dataKey="revenue" name="Revenue" unit="£" {...axis} />
                  <YAxis type="number" dataKey="marginRisk" name="Risk" unit="" {...axis} />
                  <ZAxis type="number" dataKey="labourPct" range={[60, 400]} />
                  <Tooltip
                    cursor={{ strokeDasharray: "3 3" }}
                    contentStyle={{ background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 12 }}
                    formatter={(v: any, n: string) => [v, n]}
                    labelFormatter={() => ""}
                    content={({ payload }: any) => {
                      if (!payload?.[0]) return null;
                      const p = payload[0].payload;
                      return (
                        <div className="bg-popover border border-border rounded p-2 text-xs">
                          <div className="font-medium">{p.name}</div>
                          <div className="text-muted-foreground font-mono">£{p.revenue.toLocaleString()} · Risk {p.marginRisk}</div>
                        </div>
                      );
                    }}
                  />
                  <Scatter data={SITES}>
                    {SITES.map((s, i) => (
                      <Cell key={i} fill={s.status === "critical" ? "hsl(var(--destructive))" : s.status === "watch" ? "hsl(var(--warning))" : "hsl(var(--primary))"} />
                    ))}
                  </Scatter>
                </ScatterChart>
              </ResponsiveContainer>
            </div>
            <div className="text-[10px] text-muted-foreground font-mono mt-2">Bubble size = labour cost % · Hover for site details</div>
          </Panel>

          <Panel title="Top Performers" action={<Award className="w-4 h-4 text-primary" />}>
            <div className="space-y-2">
              {ranked.slice(0, 5).map((s, i) => (
                <div key={s.id} className="flex items-center gap-3 p-2 rounded bg-secondary/30">
                  <div className="w-6 h-6 rounded font-mono text-xs flex items-center justify-center bg-primary/15 text-primary">{i + 1}</div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs truncate">{s.name}</div>
                    <div className="text-[10px] text-muted-foreground font-mono">£{s.revenue.toLocaleString()} · {s.labourPct}% lab</div>
                  </div>
                  <Badge variant={s.status === "healthy" ? "primary" : s.status === "watch" ? "warning" : "destructive"}>{s.status}</Badge>
                </div>
              ))}
            </div>
          </Panel>
        </div>

        <Panel title="Federated Site Performance">
          <table className="w-full text-sm">
            <thead className="text-[10px] uppercase tracking-wider text-muted-foreground font-mono">
              <tr className="border-b border-border">
                <th className="text-left py-2 px-2">Site</th>
                <th className="text-left py-2 px-2">Region</th>
                <th className="text-right py-2 px-2">Revenue</th>
                <th className="text-right py-2 px-2">Forecast</th>
                <th className="text-right py-2 px-2">Variance</th>
                <th className="text-left py-2 px-2">Risk</th>
                <th className="text-right py-2 px-2">Labour %</th>
                <th className="text-right py-2 px-2">Waste %</th>
                <th className="text-left py-2 px-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {SITES.map((s) => {
                const variance = ((s.revenue - s.forecast) / s.forecast * 100).toFixed(1);
                return (
                  <tr key={s.id} className="border-b border-border/50 hover:bg-secondary/30">
                    <td className="py-2.5 px-2">{s.name}</td>
                    <td className="py-2.5 px-2 text-xs text-muted-foreground">{s.region}</td>
                    <td className="py-2.5 px-2 text-right font-mono">£{s.revenue.toLocaleString()}</td>
                    <td className="py-2.5 px-2 text-right font-mono text-muted-foreground">£{s.forecast.toLocaleString()}</td>
                    <td className={`py-2.5 px-2 text-right font-mono ${Number(variance) >= 0 ? "text-primary" : "text-destructive"}`}>{Number(variance) >= 0 ? "+" : ""}{variance}%</td>
                    <td className="py-2.5 px-2">
                      <div className="flex items-center gap-2">
                        <div className="w-16"><ProgressBar value={s.marginRisk} variant={s.marginRisk > 60 ? "destructive" : s.marginRisk > 40 ? "warning" : "primary"} /></div>
                        <span className="font-mono text-xs">{s.marginRisk}</span>
                      </div>
                    </td>
                    <td className="py-2.5 px-2 text-right font-mono">{s.labourPct}%</td>
                    <td className="py-2.5 px-2 text-right font-mono">{s.wastePct}%</td>
                    <td className="py-2.5 px-2"><Badge variant={s.status === "critical" ? "destructive" : s.status === "watch" ? "warning" : "primary"}>{s.status}</Badge></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Panel>
      </div>
    </AppShell>
  );
}
