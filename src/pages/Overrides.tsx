import { AppShell } from "@/components/AppShell";
import { Panel, Badge, StatCard, ProgressBar } from "@/components/ui-kit";
import { RECOMMENDATIONS } from "@/lib/mockData";
import { useState } from "react";
import { Repeat, Brain, MessageSquare, Check, X, Filter, TrendingUp } from "lucide-react";
import { toast } from "sonner";
import {
  BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid, LineChart, Line, Legend
} from "recharts";

const chartAxis = { stroke: "hsl(var(--muted-foreground))", fontSize: 10, fontFamily: "JetBrains Mono" };

type FB = {
  id: string;
  title: string;
  site: string;
  module: string;
  action: "accepted" | "overridden" | "modified";
  reason?: string;
  user: string;
  time: string;
  learned: string;
};

const FEEDBACK: FB[] = [
  {
    id: "f1", title: "Reduce Sunday brunch staffing -2 FOH", site: "Leeds Trinity", module: "Labour",
    action: "overridden", reason: "Local marathon event — keeping current staffing", user: "S. Chen",
    time: "1h ago", learned: "Event signal weight ↑ for Leeds region (+12%)",
  },
  {
    id: "f2", title: "Cut beef shin prep -6kg", site: "Shoreditch", module: "Prep",
    action: "modified", reason: "Reduced by 4kg instead — chef intuition on weekend uplift", user: "M. Bianchi",
    time: "2h ago", learned: "Chef-modifier captured · prep model bias adjusted -3%",
  },
  {
    id: "f3", title: "Reroute salmon Edinburgh → Soho", site: "Edinburgh", module: "Waste",
    action: "accepted", user: "P. Kapoor", time: "3h ago",
    learned: "Inter-site transfer pattern reinforced (+0.8 confidence)",
  },
  {
    id: "f4", title: "Open second till at 12:30", site: "Canary Wharf", module: "Live Ops",
    action: "accepted", user: "S. Chen", time: "4h ago",
    learned: "Queue-time threshold validated · model retains 4-min trigger",
  },
  {
    id: "f5", title: "Reduce dough prep by 12 portions", site: "Birmingham", module: "Prep",
    action: "overridden", reason: "Pre-booked party of 20 — not in system",
    user: "J. Whitfield", time: "5h ago",
    learned: "Booking-system blind spot flagged · integration ticket created",
  },
  {
    id: "f6", title: "Friday PM kitchen -1 FTE", site: "Soho Flagship", module: "Labour",
    action: "accepted", user: "S. Chen", time: "6h ago",
    learned: "Weather-driven labour cut validated · reinforcement +0.5",
  },
];

const ACCEPTANCE_TREND = Array.from({ length: 14 }, (_, i) => ({
  day: `D${i + 1}`,
  accept: 60 + i * 1.2 + Math.random() * 4,
  override: 30 - i * 0.8 + Math.random() * 3,
  modify: 10 + Math.random() * 3,
}));

const OVERRIDE_REASONS = [
  { reason: "Local event not in system", count: 18 },
  { reason: "Pre-bookings missed", count: 14 },
  { reason: "Chef intuition", count: 11 },
  { reason: "Supplier delay", count: 8 },
  { reason: "Staff availability", count: 7 },
  { reason: "Weather mis-call", count: 4 },
];

const actionVariant = (a: FB["action"]) =>
  a === "accepted" ? "primary" : a === "overridden" ? "warning" : "info";

export default function Overrides() {
  const [filter, setFilter] = useState<"all" | "accepted" | "overridden" | "modified">("all");
  const [draft, setDraft] = useState("");
  const [selected, setSelected] = useState(RECOMMENDATIONS[0].id);

  const filtered = filter === "all" ? FEEDBACK : FEEDBACK.filter((f) => f.action === filter);

  const submit = () => {
    if (!draft.trim()) {
      toast.error("Please describe the override reason");
      return;
    }
    toast.success("Override captured", {
      description: "Intent-Aware Learning will weight this context in future cycles",
    });
    setDraft("");
  };

  return (
    <AppShell title="Overrides & Feedback" subtitle="Intent-Aware Override Learning · human-in-the-loop">
      <div className="space-y-6">
        {/* KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <StatCard label="Acceptance Rate (7d)" value="78.4%" delta="+6.2%" trend="up" sub="vs prior week" icon={<Check className="w-4 h-4" />} accent="primary" />
          <StatCard label="Override Rate" value="14.1%" delta="-3.8%" trend="down" sub="model learning quickly" icon={<X className="w-4 h-4" />} accent="warning" />
          <StatCard label="Modified Rate" value="7.5%" sub="chef-tuned outputs" icon={<Repeat className="w-4 h-4" />} />
          <StatCard label="Model Reinforcements" value="248" sub="this week · auto-applied" icon={<Brain className="w-4 h-4" />} accent="primary" />
        </div>

        {/* Trend + reasons */}
        <div className="grid lg:grid-cols-3 gap-6">
          <Panel title="Acceptance vs Override · 14-day trend" className="lg:col-span-2" action={<Badge variant="primary"><TrendingUp className="w-3 h-3 mr-1" /> Learning curve</Badge>}>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={ACCEPTANCE_TREND}>
                <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="2 4" />
                <XAxis dataKey="day" {...chartAxis} />
                <YAxis {...chartAxis} />
                <Tooltip contentStyle={{ background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", fontSize: 11 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Line type="monotone" dataKey="accept" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} name="Accepted %" />
                <Line type="monotone" dataKey="override" stroke="hsl(var(--warning))" strokeWidth={2} dot={false} name="Overridden %" />
                <Line type="monotone" dataKey="modify" stroke="hsl(var(--accent))" strokeWidth={2} dot={false} name="Modified %" />
              </LineChart>
            </ResponsiveContainer>
          </Panel>

          <Panel title="Top Override Reasons">
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={OVERRIDE_REASONS} layout="vertical" margin={{ left: 10 }}>
                <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="2 4" horizontal={false} />
                <XAxis type="number" {...chartAxis} />
                <YAxis type="category" dataKey="reason" {...chartAxis} width={130} />
                <Tooltip contentStyle={{ background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", fontSize: 11 }} />
                <Bar dataKey="count" fill="hsl(var(--warning))" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Panel>
        </div>

        {/* Submit override / quick feedback */}
        <Panel title="Submit Override · Intent-Aware Capture" action={<Badge variant="info"><MessageSquare className="w-3 h-3 mr-1" /> Closes the loop</Badge>}>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <div className="stat-label mb-1.5">Recommendation</div>
              <select
                value={selected}
                onChange={(e) => setSelected(e.target.value)}
                className="w-full px-3 py-2 bg-secondary/60 border border-border rounded text-xs focus:outline-none focus:border-primary/60"
              >
                {RECOMMENDATIONS.map((r) => (
                  <option key={r.id} value={r.id}>{r.title} — {r.site}</option>
                ))}
              </select>
              <div className="stat-label mt-3 mb-1.5">Override reason</div>
              <textarea
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                rows={4}
                placeholder="e.g. Local marathon event affecting footfall — model didn't see this signal…"
                className="w-full px-3 py-2 bg-secondary/60 border border-border rounded text-xs resize-none focus:outline-none focus:border-primary/60"
              />
              <div className="flex gap-2 mt-3">
                <button onClick={submit} className="px-3 py-1.5 rounded bg-warning/15 hover:bg-warning/30 text-warning text-xs flex items-center gap-1.5 transition">
                  <X className="w-3.5 h-3.5" /> Submit Override
                </button>
                <button
                  onClick={() => toast.success("Accepted · reinforcement logged")}
                  className="px-3 py-1.5 rounded bg-primary/15 hover:bg-primary/30 text-primary text-xs flex items-center gap-1.5 transition"
                >
                  <Check className="w-3.5 h-3.5" /> Accept Instead
                </button>
              </div>
            </div>
            <div className="rounded border border-border bg-secondary/20 p-4">
              <div className="stat-label mb-2 flex items-center gap-1"><Brain className="w-3 h-3" /> What happens next</div>
              <ul className="space-y-2 text-xs text-foreground/85">
                <li className="flex gap-2"><span className="text-primary">1.</span> Reason text is parsed by the intent classifier (event / supplier / chef / weather / booking)</li>
                <li className="flex gap-2"><span className="text-primary">2.</span> Context features are added to the site's local model state</li>
                <li className="flex gap-2"><span className="text-primary">3.</span> Future recommendations weight similar signals automatically</li>
                <li className="flex gap-2"><span className="text-primary">4.</span> Pattern surfaces in the global "Override reasons" panel after 5+ occurrences</li>
              </ul>
              <div className="mt-3 pt-3 border-t border-border text-[10px] text-muted-foreground font-mono">
                ↳ Average time-to-learn: 3.2 cycles · 96% reasons converted to model features
              </div>
            </div>
          </div>
        </Panel>

        {/* Feedback log */}
        <Panel
          title="Feedback Log · last 24h"
          action={
            <div className="flex items-center gap-1">
              <Filter className="w-3 h-3 text-muted-foreground" />
              {(["all", "accepted", "overridden", "modified"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider rounded transition ${
                    filter === f ? "bg-primary/20 text-primary" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          }
        >
          <div className="space-y-2">
            {filtered.map((f) => (
              <div key={f.id} className="p-3 rounded border border-border bg-secondary/30">
                <div className="flex items-start gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <Badge variant={actionVariant(f.action) as any}>{f.action}</Badge>
                      <Badge>{f.module}</Badge>
                      <span className="text-[10px] font-mono text-muted-foreground">{f.site}</span>
                    </div>
                    <div className="text-sm">{f.title}</div>
                    {f.reason && (
                      <div className="text-xs italic text-foreground/70 mt-1 pl-2 border-l-2 border-warning/40">
                        "{f.reason}"
                      </div>
                    )}
                    <div className="mt-2 flex items-center gap-2 text-[10px] font-mono text-primary">
                      <Brain className="w-3 h-3" /> Learned: <span className="text-foreground/80">{f.learned}</span>
                    </div>
                  </div>
                  <div className="text-right shrink-0 text-[10px] font-mono text-muted-foreground">
                    <div>{f.user}</div>
                    <div>{f.time}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </AppShell>
  );
}
