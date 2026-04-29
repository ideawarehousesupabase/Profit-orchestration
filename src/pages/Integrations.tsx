import { AppShell } from "@/components/AppShell";
import { Panel, Badge } from "@/components/ui-kit";
import { INTEGRATIONS } from "@/lib/mockData";
import { Plug, RefreshCw, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

const CATS = ["POS", "WFM", "Inventory", "Finance", "Signal"];

export default function Integrations() {
  return (
    <AppShell title="POS / WFM / Inventory Integrations" subtitle="Live operational data fabric · Mock API connections">
      <div className="space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
          {CATS.map((c) => {
            const items = INTEGRATIONS.filter((i) => i.category === c);
            const ok = items.filter((i) => i.status === "connected").length;
            return (
              <div key={c} className="panel p-4">
                <div className="stat-label mb-2">{c}</div>
                <div className="text-2xl font-mono font-semibold text-primary">{ok}<span className="text-sm text-muted-foreground">/{items.length}</span></div>
                <div className="text-[10px] text-muted-foreground mt-1">connected</div>
              </div>
            );
          })}
        </div>

        {CATS.map((cat) => {
          const items = INTEGRATIONS.filter((i) => i.category === cat);
          if (!items.length) return null;
          return (
            <Panel key={cat} title={`${cat} Connections`} action={<Badge variant="primary"><Plug className="w-3 h-3 mr-1" /> Mock API</Badge>}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {items.map((i) => (
                  <div key={i.name} className="p-3 rounded border border-border bg-secondary/30 hover:border-primary/40 transition">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="text-sm font-medium">{i.name}</div>
                        <div className="text-[10px] text-muted-foreground font-mono mt-0.5">{i.category} · last sync {i.lastSync}</div>
                      </div>
                      {i.status === "connected" ? (
                        <CheckCircle2 className="w-4 h-4 text-primary" />
                      ) : i.status === "syncing" ? (
                        <Loader2 className="w-4 h-4 text-accent animate-spin" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-destructive" />
                      )}
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-[11px] font-mono text-muted-foreground">{i.records}</span>
                      <button className="text-[10px] flex items-center gap-1 text-primary hover:underline">
                        <RefreshCw className="w-3 h-3" /> Sync
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </Panel>
          );
        })}

        <Panel title="Live Data Ingestion · Last 60 minutes">
          <div className="grid grid-cols-4 gap-2">
            {Array.from({ length: 60 }).map((_, i) => {
              const intensity = Math.random();
              return (
                <div key={i} className="h-6 rounded-sm" style={{
                  background: intensity > 0.95 ? "hsl(var(--destructive))" : `hsl(var(--primary) / ${Math.max(0.1, intensity)})`,
                  border: "1px solid hsl(var(--border))",
                }} />
              );
            })}
          </div>
          <div className="flex items-center justify-between mt-3 text-[10px] font-mono text-muted-foreground">
            <span>60m ago</span>
            <span>Throughput: 14.2k events/hr · 99.8% success</span>
            <span>now</span>
          </div>
        </Panel>
      </div>
    </AppShell>
  );
}
