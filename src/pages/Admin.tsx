import { AppShell } from "@/components/AppShell";
import { Panel, Badge, StatCard } from "@/components/ui-kit";
import { SITES } from "@/lib/mockData";
import { Shield, Users, Smartphone, Cog } from "lucide-react";

const USERS = [
  { name: "Sarah Chen", email: "sarah@po.network", role: "Manager", site: "Soho Flagship", lastActive: "now" },
  { name: "Marco Bianchi", email: "marco@po.network", role: "Kitchen", site: "Shoreditch", lastActive: "12m ago" },
  { name: "James Whitfield", email: "james@po.network", role: "Regional", site: "London", lastActive: "2h ago" },
  { name: "Priya Kapoor", email: "priya@po.network", role: "Admin", site: "All Sites", lastActive: "now" },
  { name: "Tom Larsen", email: "tom@po.network", role: "Manager", site: "Manchester", lastActive: "1d ago" },
  { name: "Aisha Khan", email: "aisha@po.network", role: "Kitchen", site: "Canary Wharf", lastActive: "8m ago" },
];

export default function Admin() {
  return (
    <AppShell title="Admin / Multi-Site Control Panel" subtitle="Tenancy · Roles · Mobile-edge · Platform settings">
      <div className="space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <StatCard label="Active Sites" value={`${SITES.length}`} accent="primary" icon={<Shield className="w-4 h-4" />} />
          <StatCard label="Active Users" value={`${USERS.length}`} delta="across 4 roles" accent="primary" icon={<Users className="w-4 h-4" />} />
          <StatCard label="Mobile-Edge Devices" value="38" delta="22 online" accent="primary" icon={<Smartphone className="w-4 h-4" />} />
          <StatCard label="Platform Uptime" value="99.97%" delta="30d" trend="up" accent="primary" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <Panel title="Mobile-Edge Interface · Live" className="lg:col-span-1">
            {/* Mobile mock */}
            <div className="mx-auto w-full max-w-[240px] rounded-[28px] border-4 border-border bg-background overflow-hidden shadow-elevated">
              <div className="bg-secondary/60 h-6 flex items-center justify-center text-[9px] font-mono text-muted-foreground">9:41</div>
              <div className="p-3 space-y-2">
                <div className="text-[10px] font-mono text-primary">⬢ ON-SHIFT · OFFLINE-CAPABLE</div>
                <div className="text-sm font-semibold">Soho Flagship</div>
                <div className="rounded-md bg-destructive/15 border border-destructive/30 p-2">
                  <div className="text-[10px] font-mono text-destructive uppercase">P1 · Margin Alert</div>
                  <div className="text-xs mt-0.5">Open 2nd till at 12:30</div>
                </div>
                <div className="rounded-md bg-secondary/60 p-2">
                  <div className="text-[10px] font-mono text-muted-foreground">Next prep adjust</div>
                  <div className="text-xs">Beef shin −6kg · 87% conf.</div>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <button className="py-1.5 rounded bg-primary/15 text-primary text-[10px]">Accept</button>
                  <button className="py-1.5 rounded bg-secondary text-muted-foreground text-[10px]">Override</button>
                </div>
                <div className="flex items-center justify-between text-[9px] font-mono text-muted-foreground pt-1 border-t border-border">
                  <span>● 4 cached actions</span>
                  <span>Sync when online</span>
                </div>
              </div>
            </div>
            <div className="text-[10px] text-muted-foreground font-mono text-center mt-3">
              Manager-edge app · iOS / Android · Offline queue: 4 actions
            </div>
          </Panel>

          <Panel title="User & Role Management" className="lg:col-span-2">
            <table className="w-full text-sm">
              <thead className="text-[10px] uppercase tracking-wider text-muted-foreground font-mono">
                <tr className="border-b border-border">
                  <th className="text-left py-2 px-2">User</th>
                  <th className="text-left py-2 px-2">Role</th>
                  <th className="text-left py-2 px-2">Site Scope</th>
                  <th className="text-left py-2 px-2">Last Active</th>
                  <th className="text-right py-2 px-2"></th>
                </tr>
              </thead>
              <tbody>
                {USERS.map((u) => (
                  <tr key={u.email} className="border-b border-border/50 hover:bg-secondary/30">
                    <td className="py-2.5 px-2">
                      <div>{u.name}</div>
                      <div className="text-[10px] text-muted-foreground font-mono">{u.email}</div>
                    </td>
                    <td className="py-2.5 px-2">
                      <Badge variant={u.role === "Admin" ? "destructive" : u.role === "Regional" ? "info" : "primary"}>{u.role}</Badge>
                    </td>
                    <td className="py-2.5 px-2 text-xs text-muted-foreground">{u.site}</td>
                    <td className="py-2.5 px-2 text-xs font-mono text-muted-foreground">{u.lastActive}</td>
                    <td className="py-2.5 px-2 text-right"><button className="text-xs text-primary hover:underline">Edit</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Panel>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Panel title="Platform Settings" action={<Cog className="w-4 h-4 text-muted-foreground" />}>
            <div className="space-y-2 text-sm">
              {[
                ["Auto-apply P3 recommendations", true],
                ["NIC April-25 cost model", true],
                ["Federated learning across sites", true],
                ["Anonymise data in benchmarks", true],
                ["Mobile offline queue", true],
                ["Override learning loop", true],
                ["Auto-recalibrate forecast", false],
              ].map(([k, v]) => (
                <div key={k as string} className="flex items-center justify-between p-2 rounded border border-border bg-secondary/30">
                  <span>{k}</span>
                  <div className={`relative w-9 h-5 rounded-full transition ${v ? "bg-primary" : "bg-secondary border border-border"}`}>
                    <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-background transition ${v ? "left-4" : "left-0.5"}`} />
                  </div>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="Site Roster">
            <div className="space-y-2">
              {SITES.map((s) => (
                <div key={s.id} className="flex items-center justify-between p-2 rounded border border-border bg-secondary/30">
                  <div>
                    <div className="text-sm">{s.name}</div>
                    <div className="text-[10px] text-muted-foreground font-mono">{s.region}</div>
                  </div>
                  <Badge variant={s.status === "critical" ? "destructive" : s.status === "watch" ? "warning" : "primary"}>{s.status}</Badge>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      </div>
    </AppShell>
  );
}
