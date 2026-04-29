import { AppShell } from "@/components/AppShell";
import { Panel, Badge, ProgressBar } from "@/components/ui-kit";
import { DECISION_LADDER, RECOMMENDATIONS } from "@/lib/mockData";
import { useState } from "react";
import { Sparkles, Check, X, ChevronDown, ChevronUp, Brain, MessageSquare } from "lucide-react";
import { toast } from "sonner";

export default function DecisionLadder() {
  const [expanded, setExpanded] = useState<string | null>("r1");
  const [statuses, setStatuses] = useState<Record<string, "pending" | "accepted" | "overridden">>(
    Object.fromEntries(RECOMMENDATIONS.map((r) => [r.id, r.status]))
  );
  const [overrideText, setOverrideText] = useState("");

  const accept = (id: string) => {
    setStatuses({ ...statuses, [id]: "accepted" });
    toast.success("Recommendation accepted", { description: "Logged to feedback loop · model will reinforce." });
  };
  const override = (id: string) => {
    if (!overrideText.trim()) {
      toast.error("Please provide override reason");
      return;
    }
    setStatuses({ ...statuses, [id]: "overridden" });
    toast.success("Override captured", { description: "Reason logged. Intent-aware learning updated." });
    setOverrideText("");
  };

  return (
    <AppShell title="Decision Ladder" subtitle="Prioritised intervention sequencing · Explainable AI">
      <div className="space-y-6">
        <Panel title="Top 5 Interventions · Ranked by Impact × Urgency × Confidence">
          <div className="space-y-2">
            {DECISION_LADDER.map((d) => (
              <div key={d.rank} className="p-3 rounded border border-border bg-secondary/30 flex items-center gap-4">
                <div className="w-10 h-10 rounded bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center font-mono font-bold text-primary-foreground shrink-0">
                  {d.rank}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm">{d.action}</div>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="info">{d.module}</Badge>
                    <span className="text-[10px] font-mono text-muted-foreground">⏱ {d.urgency}</span>
                    <span className="text-[10px] font-mono text-muted-foreground">{d.confidence}% confidence</span>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-base font-mono text-primary">+£{d.impact}</div>
                  <div className="text-[10px] text-muted-foreground">expected impact</div>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Panel title="Explainable AI · Causality & Override Loop" action={<Badge variant="primary"><Brain className="w-3 h-3 mr-1" /> XAI v2.1</Badge>}>
          <div className="space-y-3">
            {RECOMMENDATIONS.map((r) => {
              const isOpen = expanded === r.id;
              const status = statuses[r.id];
              return (
                <div key={r.id} className="rounded-md border border-border bg-secondary/30 overflow-hidden">
                  <button
                    onClick={() => setExpanded(isOpen ? null : r.id)}
                    className="w-full p-3 flex items-center gap-3 hover:bg-secondary/50 transition text-left"
                  >
                    <Sparkles className="w-4 h-4 text-primary shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm">{r.title}</div>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant={r.priority === "P1" ? "destructive" : r.priority === "P2" ? "warning" : "default"}>{r.priority}</Badge>
                        <Badge>{r.module}</Badge>
                        <span className="text-[10px] font-mono text-muted-foreground">{r.site}</span>
                        {status === "accepted" && <Badge variant="primary">✓ Accepted</Badge>}
                        {status === "overridden" && <Badge variant="warning">⤳ Overridden</Badge>}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-sm font-mono text-primary">+£{r.impact}</div>
                      <div className="text-[10px] text-muted-foreground">{r.confidence}% conf.</div>
                    </div>
                    {isOpen ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
                  </button>

                  {isOpen && (
                    <div className="p-4 border-t border-border bg-background/40 space-y-4">
                      <div>
                        <div className="stat-label mb-2 flex items-center gap-1"><Brain className="w-3 h-3" /> Why this recommendation</div>
                        <ul className="space-y-1.5">
                          {r.rationale.map((rs, i) => (
                            <li key={i} className="text-xs flex gap-2">
                              <span className="text-primary mt-0.5">▸</span>
                              <span className="text-foreground/90">{rs}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <div className="stat-label mb-2">Causal Drivers (feature attribution)</div>
                        <div className="space-y-2">
                          {r.drivers.map((d) => (
                            <div key={d.label}>
                              <div className="flex justify-between text-xs mb-0.5">
                                <span>{d.label}</span>
                                <span className="font-mono text-muted-foreground">{d.weight}%</span>
                              </div>
                              <ProgressBar value={d.weight} variant="primary" />
                            </div>
                          ))}
                        </div>
                      </div>

                      {status === "pending" && (
                        <div>
                          <div className="stat-label mb-2 flex items-center gap-1"><MessageSquare className="w-3 h-3" /> Override reason (optional)</div>
                          <textarea
                            value={overrideText}
                            onChange={(e) => setOverrideText(e.target.value)}
                            placeholder="e.g. Local marathon event affecting footfall…"
                            className="w-full px-3 py-2 bg-background border border-border rounded text-xs resize-none focus:outline-none focus:border-primary/60"
                            rows={2}
                          />
                          <div className="flex gap-2 mt-3">
                            <button onClick={() => accept(r.id)} className="px-3 py-1.5 rounded bg-primary/15 hover:bg-primary/30 text-primary text-xs flex items-center gap-1.5 transition">
                              <Check className="w-3.5 h-3.5" /> Accept & Apply
                            </button>
                            <button onClick={() => override(r.id)} className="px-3 py-1.5 rounded bg-warning/15 hover:bg-warning/30 text-warning text-xs flex items-center gap-1.5 transition">
                              <X className="w-3.5 h-3.5" /> Override with reason
                            </button>
                          </div>
                        </div>
                      )}

                      {status === "overridden" && r.override && (
                        <div className="p-2.5 rounded bg-warning/10 border border-warning/30">
                          <div className="stat-label mb-1">Override logged</div>
                          <div className="text-xs italic text-foreground/80">"{r.override}"</div>
                          <div className="text-[10px] text-muted-foreground mt-1 font-mono">→ Intent-Aware Learning will weight this context in future cycles</div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Panel>
      </div>
    </AppShell>
  );
}
