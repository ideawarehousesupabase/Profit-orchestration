import { AppShell } from "@/components/AppShell";
import { Panel, Badge, ProgressBar, StatCard } from "@/components/ui-kit";
import { RECOMMENDATIONS } from "@/lib/mockData";
import { useState } from "react";
import {
  Brain, Sparkles, GitBranch, Layers, Activity, ShieldCheck, Eye,
  Cloud, CalendarDays, TrendingUp, Users, Database
} from "lucide-react";
import {
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid,
  LineChart, Line, Legend
} from "recharts";

const chartAxis = { stroke: "hsl(var(--muted-foreground))", fontSize: 10, fontFamily: "JetBrains Mono" };

const SIGNAL_INFLUENCE = [
  { signal: "Demand Forecast", weight: 38, icon: TrendingUp },
  { signal: "Historical Pattern", weight: 24, icon: Database },
  { signal: "Weather", weight: 14, icon: Cloud },
  { signal: "Local Events", weight: 11, icon: CalendarDays },
  { signal: "Footfall Live", weight: 8, icon: Users },
  { signal: "Menu Mix Shift", weight: 5, icon: Layers },
];

const MODEL_ACCURACY_30D = Array.from({ length: 30 }, (_, i) => ({
  day: `D${i + 1}`,
  accuracy: 88 + Math.sin(i * 0.4) * 4 + Math.random() * 2,
  baseline: 82,
}));

const RADAR_DATA = [
  { axis: "Transparency", value: 94 },
  { axis: "Accuracy", value: 91 },
  { axis: "Stability", value: 87 },
  { axis: "Coverage", value: 89 },
  { axis: "Bias Audit", value: 96 },
  { axis: "Latency", value: 93 },
];

const CAUSAL_CHAIN = [
  { step: "Signal", label: "Rain forecast 16:00–19:00", detail: "OpenWeather · 87% probability" },
  { step: "Inference", label: "Footfall projected -22%", detail: "Demand model v4.2 · 95% conf." },
  { step: "Cross-check", label: "Historical match: 14 similar Fridays", detail: "Mean delta -19.4%" },
  { step: "Constraint", label: "Min staffing rule satisfied (2 FOH, 2 BOH)", detail: "Policy guard active" },
  { step: "Recommendation", label: "Reduce kitchen headcount by 1", detail: "Expected impact +£184" },
];

export default function XAI() {
  const [selected, setSelected] = useState(RECOMMENDATIONS[0]);

  return (
    <AppShell title="Explainable AI" subtitle="Causal transparency · feature attribution · model audit">
      <div className="space-y-6">
        {/* Top KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <StatCard label="Model Transparency" value="94%" sub="Every decision traceable" icon={<Eye className="w-4 h-4" />} accent="primary" />
          <StatCard label="Forecast Accuracy (30d)" value="91.2%" delta="+2.4%" trend="up" sub="vs baseline 82%" icon={<TrendingUp className="w-4 h-4" />} accent="primary" />
          <StatCard label="Bias Audit Score" value="96/100" sub="Last audit: 3h ago" icon={<ShieldCheck className="w-4 h-4" />} accent="primary" />
          <StatCard label="Decisions Explained" value="14,820" sub="Last 30 days" icon={<Brain className="w-4 h-4" />} />
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Signal influence */}
          <Panel title="Global Signal Influence" className="lg:col-span-2" action={<Badge variant="primary">Live · all sites</Badge>}>
            <div className="space-y-3">
              {SIGNAL_INFLUENCE.map((s) => (
                <div key={s.signal}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="flex items-center gap-2">
                      <s.icon className="w-3.5 h-3.5 text-primary/70" />
                      {s.signal}
                    </span>
                    <span className="font-mono text-muted-foreground">{s.weight}%</span>
                  </div>
                  <ProgressBar value={s.weight} variant="primary" />
                </div>
              ))}
              <div className="text-[11px] text-muted-foreground pt-2 border-t border-border font-mono">
                ↳ Aggregated SHAP values across 14,820 decisions · refreshed every 15 min
              </div>
            </div>
          </Panel>

          {/* Model health radar */}
          <Panel title="Model Health · Audit Radar">
            <ResponsiveContainer width="100%" height={240}>
              <RadarChart data={RADAR_DATA}>
                <PolarGrid stroke="hsl(var(--border))" />
                <PolarAngleAxis dataKey="axis" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }} />
                <PolarRadiusAxis stroke="hsl(var(--border))" tick={false} />
                <Radar dataKey="value" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.3} />
              </RadarChart>
            </ResponsiveContainer>
          </Panel>
        </div>

        {/* Causal chain visualisation */}
        <Panel title="Causal Reasoning Chain · sample decision" action={<Badge variant="info"><GitBranch className="w-3 h-3 mr-1" /> Trace</Badge>}>
          <div className="grid md:grid-cols-5 gap-2">
            {CAUSAL_CHAIN.map((c, i) => (
              <div key={i} className="relative">
                <div className="p-3 rounded border border-border bg-secondary/30 h-full">
                  <div className="text-[10px] font-mono text-primary tracking-wider uppercase mb-1.5">
                    {String(i + 1).padStart(2, "0")} · {c.step}
                  </div>
                  <div className="text-xs font-medium leading-tight mb-1">{c.label}</div>
                  <div className="text-[10px] text-muted-foreground font-mono">{c.detail}</div>
                </div>
                {i < CAUSAL_CHAIN.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-2 w-3 h-px bg-primary/40" />
                )}
              </div>
            ))}
          </div>
        </Panel>

        {/* Decision-level inspector */}
        <div className="grid lg:grid-cols-3 gap-6">
          <Panel title="Decisions to inspect" className="lg:col-span-1">
            <div className="space-y-1.5 max-h-[320px] overflow-y-auto pr-1">
              {RECOMMENDATIONS.map((r) => (
                <button
                  key={r.id}
                  onClick={() => setSelected(r)}
                  className={`w-full text-left p-2.5 rounded border transition ${
                    selected.id === r.id
                      ? "border-primary bg-primary/10"
                      : "border-border bg-secondary/30 hover:border-border/80"
                  }`}
                >
                  <div className="text-xs font-medium leading-tight">{r.title}</div>
                  <div className="flex items-center gap-2 mt-1.5">
                    <Badge variant={r.priority === "P1" ? "destructive" : r.priority === "P2" ? "warning" : "default"}>{r.priority}</Badge>
                    <span className="text-[10px] font-mono text-muted-foreground">{r.confidence}%</span>
                  </div>
                </button>
              ))}
            </div>
          </Panel>

          <Panel title="Feature Attribution" className="lg:col-span-2" action={<Badge variant="primary"><Sparkles className="w-3 h-3 mr-1" /> SHAP</Badge>}>
            <div className="mb-3 text-xs text-muted-foreground">
              <span className="text-foreground font-medium">{selected.title}</span> · {selected.site}
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={selected.drivers} layout="vertical" margin={{ left: 10 }}>
                <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="2 4" horizontal={false} />
                <XAxis type="number" {...chartAxis} domain={[0, 100]} />
                <YAxis type="category" dataKey="label" {...chartAxis} width={140} />
                <Tooltip
                  contentStyle={{ background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", fontSize: 11 }}
                  formatter={(v) => [`${v}%`, "Influence"]}
                />
                <Bar dataKey="weight" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <div className="mt-3 pt-3 border-t border-border">
              <div className="stat-label mb-2">Plain-language rationale</div>
              <ul className="space-y-1.5">
                {selected.rationale.map((r, i) => (
                  <li key={i} className="text-xs flex gap-2">
                    <span className="text-primary mt-0.5">▸</span>
                    <span className="text-foreground/90">{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Panel>
        </div>

        {/* Accuracy trend */}
        <Panel title="Model Accuracy · 30-day trend" action={<Badge variant="info"><Activity className="w-3 h-3 mr-1" /> Continuous audit</Badge>}>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={MODEL_ACCURACY_30D}>
              <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="2 4" />
              <XAxis dataKey="day" {...chartAxis} interval={4} />
              <YAxis {...chartAxis} domain={[75, 100]} />
              <Tooltip contentStyle={{ background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", fontSize: 11 }} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Line type="monotone" dataKey="accuracy" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} name="Model accuracy %" />
              <Line type="monotone" dataKey="baseline" stroke="hsl(var(--muted-foreground))" strokeDasharray="4 4" dot={false} name="Pre-AI baseline" />
            </LineChart>
          </ResponsiveContainer>
        </Panel>
      </div>
    </AppShell>
  );
}
