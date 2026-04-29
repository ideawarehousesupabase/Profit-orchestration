import { AppShell } from "@/components/AppShell";
import { Panel, Badge, StatCard, ProgressBar } from "@/components/ui-kit";
import { ITEM_VELOCITY } from "@/lib/mockData";
import { ChefHat, Droplet, Clock, AlertCircle } from "lucide-react";

export default function Prep() {
  const recipes = [
    { name: "Beef Shin Stew", batch: "12kg → 6kg", confidence: 87, reason: "Velocity -14%, lamb special competing", saving: 96 },
    { name: "Margherita Dough", batch: "130 → 118", confidence: 89, reason: "Weather clear → salad mix shift", saving: 64 },
    { name: "Caesar Dressing", batch: "4L → 4.5L", confidence: 93, reason: "+4% trend, payday week", saving: -12 },
    { name: "Truffle Fries Mix", batch: "100 → 110", confidence: 91, reason: "+12% trend, weekend boost", saving: -18 },
    { name: "Salmon Portions", batch: "65 → 58", confidence: 84, reason: "Velocity -6%", saving: 42 },
  ];

  return (
    <AppShell title="Dynamic Prep Confidence" subtitle="Prep guidance · Waste prevention · Par optimisation">
      <div className="space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <StatCard label="Prep Confidence Index" value="89%" delta="+2%" trend="up" accent="primary" icon={<ChefHat className="w-4 h-4" />} />
          <StatCard label="Projected Waste Saved" value="22.4kg" delta="today" accent="primary" icon={<Droplet className="w-4 h-4" />} />
          <StatCard label="Cost Avoidance" value="£186" delta="next 24h" trend="up" accent="primary" />
          <StatCard label="Stockout Risk" value="2 items" delta="within 2 days" accent="warning" icon={<AlertCircle className="w-4 h-4" />} />
        </div>

        <Panel title="Recommended Prep Adjustments · Tomorrow Service" action={<Badge variant="primary">Auto-applied at 22:00</Badge>}>
          <div className="space-y-3">
            {recipes.map((r) => (
              <div key={r.name} className="p-4 rounded-md border border-border bg-secondary/30">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium">{r.name}</span>
                      <span className="font-mono text-xs text-muted-foreground">{r.batch}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{r.reason}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <div className={`text-base font-mono ${r.saving > 0 ? "text-primary" : "text-warning"}`}>
                      {r.saving > 0 ? `Save £${r.saving}` : `+£${Math.abs(r.saving)} prep`}
                    </div>
                    <div className="text-[10px] text-muted-foreground mt-0.5">{r.confidence}% conf.</div>
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-3">
                  <div className="flex-1"><ProgressBar value={r.confidence} variant="primary" /></div>
                  <button className="px-3 py-1 rounded bg-primary/15 hover:bg-primary/30 text-primary text-[11px] transition">Accept</button>
                  <button className="px-3 py-1 rounded bg-secondary hover:bg-secondary/70 text-muted-foreground text-[11px] transition">Override</button>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Panel title="Live Inventory · Cover Days">
            <div className="space-y-2.5">
              {[
                { sku: "Beef Shin (kg)", cover: 5.4, max: 7, status: "watch" },
                { sku: "Salmon Fillet (kg)", cover: 1.8, max: 7, status: "critical" },
                { sku: "Potatoes (kg)", cover: 4.2, max: 7, status: "ok" },
                { sku: "Truffle Oil (L)", cover: 6.8, max: 7, status: "ok" },
                { sku: "Mozzarella (kg)", cover: 0.9, max: 7, status: "critical" },
                { sku: "Lemons (units)", cover: 3.1, max: 7, status: "ok" },
              ].map((i) => (
                <div key={i.sku}>
                  <div className="flex justify-between text-xs mb-1">
                    <span>{i.sku}</span>
                    <span className={`font-mono ${i.status === "critical" ? "text-destructive" : i.status === "watch" ? "text-warning" : "text-primary"}`}>
                      {i.cover.toFixed(1)} days
                    </span>
                  </div>
                  <ProgressBar value={i.cover} max={i.max} variant={i.status === "critical" ? "destructive" : i.status === "watch" ? "warning" : "primary"} />
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="Item Velocity Heatmap">
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: 7 * 8 }).map((_, i) => {
                const intensity = Math.random();
                return (
                  <div
                    key={i}
                    className="aspect-square rounded"
                    style={{
                      background: `hsl(var(--primary) / ${intensity * 0.9 + 0.05})`,
                      border: "1px solid hsl(var(--border))",
                    }}
                    title={`Slot ${i}`}
                  />
                );
              })}
            </div>
            <div className="flex items-center justify-between mt-3 text-[10px] font-mono text-muted-foreground">
              <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
            </div>
            <div className="flex items-center gap-2 mt-3 text-[10px] font-mono text-muted-foreground">
              <Clock className="w-3 h-3" /> By hour band · darker = higher velocity
            </div>
          </Panel>
        </div>
      </div>
    </AppShell>
  );
}
