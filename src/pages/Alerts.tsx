import { AppShell } from "@/components/AppShell";
import { Panel, Badge, StatCard } from "@/components/ui-kit";
import { ALERTS } from "@/lib/mockData";
import { useState } from "react";
import { Bell, BellOff, Filter } from "lucide-react";

export default function Alerts() {
  const [filter, setFilter] = useState<"all" | "critical" | "warning" | "info">("all");
  const filtered = ALERTS.filter((a) => filter === "all" || a.severity === filter);

  return (
    <AppShell title="Alerts & Notifications Center" subtitle="Real-time platform signals across all sites">
      <div className="space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <StatCard label="Active Alerts" value={`${ALERTS.length}`} delta="last 24h" accent="warning" icon={<Bell className="w-4 h-4" />} />
          <StatCard label="Critical" value={`${ALERTS.filter(a => a.severity === "critical").length}`} accent="destructive" />
          <StatCard label="Warnings" value={`${ALERTS.filter(a => a.severity === "warning").length}`} accent="warning" />
          <StatCard label="MTTR" value="4.2 min" delta="-22%" trend="up" accent="primary" />
        </div>

        <Panel
          title="Alert Stream"
          action={
            <div className="flex items-center gap-1.5 text-xs">
              <Filter className="w-3 h-3 text-muted-foreground" />
              {(["all", "critical", "warning", "info"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-2.5 py-1 rounded font-mono text-[10px] uppercase tracking-wider transition ${
                    filter === f ? "bg-primary/20 text-primary" : "bg-secondary/40 text-muted-foreground hover:bg-secondary"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          }
        >
          <div className="space-y-2">
            {filtered.map((a) => (
              <div key={a.id} className="p-3 rounded border border-border bg-secondary/30 flex items-start gap-3 hover:bg-secondary/50 transition">
                <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                  a.severity === "critical" ? "bg-destructive shadow-[0_0_8px_hsl(var(--destructive))]" :
                  a.severity === "warning" ? "bg-warning shadow-[0_0_8px_hsl(var(--warning))]" :
                  "bg-accent"
                }`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant={a.severity === "critical" ? "destructive" : a.severity === "warning" ? "warning" : "info"}>{a.severity}</Badge>
                    <Badge>{a.module}</Badge>
                    <span className="text-[10px] text-muted-foreground font-mono">{a.site} · {a.time}</span>
                  </div>
                  <div className="text-sm">{a.title}</div>
                </div>
                <button className="text-xs text-muted-foreground hover:text-foreground"><BellOff className="w-3.5 h-3.5" /></button>
              </div>
            ))}
          </div>
        </Panel>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Panel title="Notification Channels">
            <div className="space-y-2">
              {[
                { ch: "In-App Push", on: true, lat: "<200ms" },
                { ch: "Mobile (Manager App)", on: true, lat: "<2s" },
                { ch: "Email Digest (Regional)", on: true, lat: "Hourly" },
                { ch: "SMS · Critical only", on: true, lat: "<10s" },
                { ch: "Slack · #ops-london", on: false, lat: "—" },
                { ch: "Webhook · POS", on: true, lat: "<500ms" },
              ].map((c) => (
                <div key={c.ch} className="flex items-center justify-between p-2.5 rounded border border-border bg-secondary/30">
                  <div>
                    <div className="text-sm">{c.ch}</div>
                    <div className="text-[10px] text-muted-foreground font-mono">Latency: {c.lat}</div>
                  </div>
                  <div className={`relative w-9 h-5 rounded-full transition ${c.on ? "bg-primary" : "bg-secondary border border-border"}`}>
                    <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-background transition ${c.on ? "left-4" : "left-0.5"}`} />
                  </div>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="Alert Routing Rules">
            <div className="space-y-2 text-xs">
              {[
                ["Margin-at-Risk > 65", "→ Manager + Regional · SMS"],
                ["Forecast accuracy < 88%", "→ Admin · In-app"],
                ["Stockout risk < 1 day cover", "→ Kitchen · Push"],
                ["Labour overspend > 3%", "→ Manager · Push"],
                ["POS sync failure", "→ Admin + Integrations · SMS + Email"],
              ].map(([rule, route]) => (
                <div key={rule} className="p-2.5 rounded border border-border bg-secondary/30 font-mono">
                  <div className="text-foreground">⌬ {rule}</div>
                  <div className="text-muted-foreground text-[10px] mt-0.5">{route}</div>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      </div>
    </AppShell>
  );
}
