import { AppShell } from "@/components/AppShell";
import { Panel, Badge, StatCard, ProgressBar } from "@/components/ui-kit";
import { FORECAST_7D, ITEM_VELOCITY, HOURLY_REVENUE } from "@/lib/mockData";
import {
  ResponsiveContainer, ComposedChart, Area, Line, Bar, BarChart, XAxis, YAxis, Tooltip, CartesianGrid, Legend,
} from "recharts";
import { TrendingUp, TrendingDown, Activity } from "lucide-react";

const axis = { stroke: "hsl(var(--muted-foreground))", fontSize: 10, fontFamily: "JetBrains Mono" };

export default function Forecasting() {
  return (
    <AppShell title="Demand Forecasting" subtitle="Sales · Footfall · Item velocity · Confidence intervals">
      <div className="space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <StatCard label="Forecast Accuracy" value="94.2%" delta="+0.8%" trend="up" accent="primary" icon={<Activity className="w-4 h-4" />} />
          <StatCard label="MAPE (7d)" value="5.8%" delta="-0.4%" trend="up" accent="primary" />
          <StatCard label="Confidence Index" value="92" delta="High" trend="up" accent="primary" icon={<TrendingUp className="w-4 h-4" />} />
          <StatCard label="Model Drift" value="0.12" delta="stable" accent="default" />
        </div>

        <Panel title="7-Day Sales Forecast · Confidence Bands" action={<Badge variant="primary">Model v4.2.1</Badge>}>
          <div className="h-72">
            <ResponsiveContainer>
              <ComposedChart data={FORECAST_7D}>
                <defs>
                  <linearGradient id="band" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="day" {...axis} />
                <YAxis {...axis} />
                <Tooltip contentStyle={{ background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 12 }} />
                <Area type="monotone" dataKey="upper" stroke="none" fill="url(#band)" />
                <Area type="monotone" dataKey="lower" stroke="none" fill="hsl(var(--background))" />
                <Line type="monotone" dataKey="forecast" stroke="hsl(var(--primary))" strokeWidth={2.5} dot={{ r: 4, fill: "hsl(var(--primary))" }} />
                <Line type="monotone" dataKey="actual" stroke="hsl(var(--accent))" strokeWidth={2} dot={{ r: 3 }} />
                <Legend wrapperStyle={{ fontSize: 11, fontFamily: "JetBrains Mono" }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Panel title="Hourly Footfall · Live Pacing">
            <div className="h-60">
              <ResponsiveContainer>
                <BarChart data={HOURLY_REVENUE.slice(8, 22)}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="hour" {...axis} />
                  <YAxis {...axis} />
                  <Tooltip contentStyle={{ background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: 6, fontSize: 12 }} />
                  <Bar dataKey="forecast" fill="hsl(var(--accent) / 0.5)" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="actual" fill="hsl(var(--primary))" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Panel>

          <Panel title="External Signal Influence">
            <div className="space-y-3">
              {[
                { signal: "Weather: Rain forecast", impact: -8, confidence: 88 },
                { signal: "Local event: Concert (8km)", impact: 14, confidence: 72 },
                { signal: "Public transport disruption", impact: -4, confidence: 65 },
                { signal: "Payday week effect", impact: 6, confidence: 91 },
                { signal: "School holiday begin", impact: 11, confidence: 84 },
              ].map((s) => (
                <div key={s.signal} className="p-2.5 rounded border border-border bg-secondary/30">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs">{s.signal}</span>
                    <span className={`text-xs font-mono flex items-center gap-1 ${s.impact > 0 ? "text-primary" : "text-destructive"}`}>
                      {s.impact > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                      {s.impact > 0 ? "+" : ""}{s.impact}%
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1"><ProgressBar value={s.confidence} variant="primary" /></div>
                    <span className="text-[10px] font-mono text-muted-foreground">{s.confidence}%</span>
                  </div>
                </div>
              ))}
            </div>
          </Panel>
        </div>

        <Panel title="Item Velocity Forecast · Next Service">
          <table className="w-full text-sm">
            <thead className="text-[10px] uppercase tracking-wider text-muted-foreground font-mono">
              <tr className="border-b border-border">
                <th className="text-left py-2 px-2">Item</th>
                <th className="text-right py-2 px-2">Velocity (covers)</th>
                <th className="text-right py-2 px-2">7d Trend</th>
                <th className="text-right py-2 px-2">Current Par</th>
                <th className="text-right py-2 px-2">AI Recommended</th>
                <th className="text-left py-2 px-2 pl-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {ITEM_VELOCITY.map((it) => {
                const diff = it.recommended - it.par;
                return (
                  <tr key={it.item} className="border-b border-border/50 hover:bg-secondary/30">
                    <td className="py-2.5 px-2">{it.item}</td>
                    <td className="py-2.5 px-2 text-right font-mono">{it.velocity}</td>
                    <td className={`py-2.5 px-2 text-right font-mono ${it.trend > 0 ? "text-primary" : "text-destructive"}`}>{it.trend > 0 ? "+" : ""}{it.trend}%</td>
                    <td className="py-2.5 px-2 text-right font-mono text-muted-foreground">{it.par}</td>
                    <td className="py-2.5 px-2 text-right font-mono text-primary">{it.recommended}</td>
                    <td className="py-2.5 px-2 pl-4">
                      <Badge variant={Math.abs(diff) > 8 ? "warning" : "primary"}>
                        {diff > 0 ? `+${diff}` : diff} units
                      </Badge>
                    </td>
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
