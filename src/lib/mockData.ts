// Mock data for Profit Orchestration prototype
export type Role = "Manager" | "Kitchen" | "Regional" | "Admin";

export type Site = {
  id: string;
  name: string;
  region: string;
  marginRisk: number; // 0-100
  revenue: number;
  labourPct: number;
  wastePct: number;
  forecast: number;
  status: "healthy" | "watch" | "critical";
};

export const SITES: Site[] = [
  { id: "s1", name: "Soho Flagship", region: "London Central", marginRisk: 72, revenue: 18420, labourPct: 32.1, wastePct: 4.8, forecast: 19200, status: "critical" },
  { id: "s2", name: "Shoreditch", region: "London East", marginRisk: 58, revenue: 14980, labourPct: 29.4, wastePct: 3.2, forecast: 15500, status: "watch" },
  { id: "s3", name: "Canary Wharf", region: "London East", marginRisk: 24, revenue: 22400, labourPct: 26.8, wastePct: 2.1, forecast: 23100, status: "healthy" },
  { id: "s4", name: "Manchester Spinningfields", region: "North", marginRisk: 41, revenue: 12250, labourPct: 28.9, wastePct: 3.6, forecast: 12800, status: "watch" },
  { id: "s5", name: "Birmingham Bullring", region: "Midlands", marginRisk: 18, revenue: 11100, labourPct: 27.2, wastePct: 2.4, forecast: 11400, status: "healthy" },
  { id: "s6", name: "Edinburgh George St", region: "Scotland", marginRisk: 64, revenue: 9870, labourPct: 33.5, wastePct: 5.1, forecast: 10100, status: "critical" },
  { id: "s7", name: "Bristol Harbourside", region: "South West", marginRisk: 36, revenue: 10420, labourPct: 28.1, wastePct: 2.9, forecast: 10800, status: "healthy" },
  { id: "s8", name: "Leeds Trinity", region: "North", marginRisk: 49, revenue: 9650, labourPct: 30.2, wastePct: 3.8, forecast: 9900, status: "watch" },
];

export type Recommendation = {
  id: string;
  title: string;
  module: "Margin" | "Labour" | "Prep" | "Forecast" | "Waste";
  site: string;
  impact: number; // £
  confidence: number; // 0-100
  priority: "P1" | "P2" | "P3";
  rationale: string[];
  drivers: { label: string; weight: number }[];
  status: "pending" | "accepted" | "overridden";
  override?: string;
  createdAt: string;
};

export const RECOMMENDATIONS: Recommendation[] = [
  {
    id: "r1",
    title: "Reduce Friday PM kitchen headcount by 1 (16:00–19:00)",
    module: "Labour",
    site: "Soho Flagship",
    impact: 184,
    confidence: 92,
    priority: "P1",
    rationale: [
      "Forecast covers 18% below 4-week trailing average for Fri 16:00–19:00",
      "Footfall sensor predicts -22% vs prior Friday",
      "Current schedule overstaffs by 1.4 FTE vs demand model",
    ],
    drivers: [
      { label: "Demand forecast", weight: 42 },
      { label: "Historical pattern", weight: 28 },
      { label: "Weather (rain forecast)", weight: 18 },
      { label: "Local event index", weight: 12 },
    ],
    status: "pending",
    createdAt: "2m ago",
  },
  {
    id: "r2",
    title: "Cut beef shin prep by 6kg for tomorrow service",
    module: "Prep",
    site: "Shoreditch",
    impact: 96,
    confidence: 87,
    priority: "P2",
    rationale: [
      "Item velocity down 14% over trailing 7 days",
      "Competing daily special (lamb) projected to absorb 30% of orders",
      "Current par level exceeds projected covers by 22%",
    ],
    drivers: [
      { label: "Item velocity", weight: 48 },
      { label: "Menu mix shift", weight: 30 },
      { label: "Forecast covers", weight: 22 },
    ],
    status: "pending",
    createdAt: "8m ago",
  },
  {
    id: "r3",
    title: "Open second till — queue time projected >4 min at 12:30",
    module: "Margin",
    site: "Canary Wharf",
    impact: 420,
    confidence: 95,
    priority: "P1",
    rationale: [
      "Footfall pacing 11% ahead of forecast since 11:00",
      "Lunchtime conversion drops 18% when wait > 4 min (historical)",
      "Spare colleague available on prep with low-priority task",
    ],
    drivers: [
      { label: "Live footfall pacing", weight: 55 },
      { label: "Conversion sensitivity", weight: 30 },
      { label: "Labour availability", weight: 15 },
    ],
    status: "pending",
    createdAt: "1m ago",
  },
  {
    id: "r4",
    title: "Reroute salmon stock from Edinburgh → Soho (2-day cover)",
    module: "Waste",
    site: "Edinburgh George St",
    impact: 312,
    confidence: 81,
    priority: "P2",
    rationale: [
      "Edinburgh on-hand exceeds 4-day cover at current velocity",
      "Soho projected to stockout T+2 days",
      "Inter-site transfer cost £18 vs spoilage risk £312",
    ],
    drivers: [
      { label: "Inventory cover", weight: 45 },
      { label: "Cross-site demand", weight: 35 },
      { label: "Spoilage curve", weight: 20 },
    ],
    status: "accepted",
    createdAt: "22m ago",
  },
  {
    id: "r5",
    title: "Adjust Sunday brunch staffing -2 FOH",
    module: "Labour",
    site: "Leeds Trinity",
    impact: 148,
    confidence: 76,
    priority: "P3",
    rationale: [
      "Sunday covers tracking -12% over last 3 weeks",
      "NIC April-25 uplift makes overstaffing margin-critical",
    ],
    drivers: [
      { label: "Trend analysis", weight: 60 },
      { label: "Cost sensitivity", weight: 40 },
    ],
    status: "overridden",
    override: "Local marathon event — keeping current staffing",
    createdAt: "1h ago",
  },
  {
    id: "r6",
    title: "Reduce dough prep by 12 portions",
    module: "Prep",
    site: "Birmingham Bullring",
    impact: 64,
    confidence: 89,
    priority: "P3",
    rationale: ["Pizza velocity -9%", "Weather: clear, garden seating opens — menu mix shifts to salads"],
    drivers: [
      { label: "Velocity", weight: 50 },
      { label: "Weather", weight: 50 },
    ],
    status: "pending",
    createdAt: "14m ago",
  },
];

export type Alert = {
  id: string;
  severity: "critical" | "warning" | "info";
  title: string;
  site: string;
  time: string;
  module: string;
};

export const ALERTS: Alert[] = [
  { id: "a1", severity: "critical", title: "Margin-at-risk breach: 72% (threshold 65%)", site: "Soho Flagship", time: "just now", module: "Margin" },
  { id: "a2", severity: "critical", title: "Queue time exceeding SLA — conversion at risk", site: "Canary Wharf", time: "1m ago", module: "Live Ops" },
  { id: "a3", severity: "warning", title: "Labour cost trending +3.2% vs revenue forecast", site: "Edinburgh George St", time: "6m ago", module: "Labour" },
  { id: "a4", severity: "warning", title: "Forecast accuracy below 88% — model recalibrating", site: "Manchester", time: "12m ago", module: "Forecast" },
  { id: "a5", severity: "info", title: "Inter-site transfer recommendation accepted", site: "Edinburgh → Soho", time: "22m ago", module: "Waste" },
  { id: "a6", severity: "warning", title: "Prep over-par: salmon +18%", site: "Shoreditch", time: "34m ago", module: "Prep" },
  { id: "a7", severity: "info", title: "POS sync complete — 4,212 transactions", site: "All sites", time: "1h ago", module: "Integrations" },
];

// 24-hour live data series
export const HOURLY_REVENUE = Array.from({ length: 24 }, (_, h) => {
  const base = h < 7 ? 200 : h < 11 ? 800 : h < 15 ? 2400 : h < 18 ? 1500 : h < 22 ? 2900 : 600;
  const noise = Math.sin(h * 0.7) * 200 + (Math.random() * 200 - 100);
  return {
    hour: `${String(h).padStart(2, "0")}:00`,
    actual: Math.max(0, Math.round(base + noise)),
    forecast: Math.round(base + Math.sin(h * 0.5) * 150),
  };
});

export const FORECAST_7D = [
  { day: "Mon", forecast: 14800, actual: 14620, lower: 14100, upper: 15500 },
  { day: "Tue", forecast: 13900, actual: 14110, lower: 13200, upper: 14600 },
  { day: "Wed", forecast: 15200, actual: 15080, lower: 14500, upper: 15900 },
  { day: "Thu", forecast: 16400, actual: 16500, lower: 15700, upper: 17100 },
  { day: "Fri", forecast: 19200, actual: 18420, lower: 18400, upper: 20000 },
  { day: "Sat", forecast: 21800, lower: 20900, upper: 22700 },
  { day: "Sun", forecast: 17400, lower: 16700, upper: 18100 },
];

export const ITEM_VELOCITY = [
  { item: "Burger Classic", velocity: 142, trend: 8, par: 160, recommended: 150 },
  { item: "Truffle Fries", velocity: 98, trend: 12, par: 100, recommended: 110 },
  { item: "Beef Shin Stew", velocity: 34, trend: -14, par: 50, recommended: 36 },
  { item: "Salmon Plate", velocity: 56, trend: -6, par: 65, recommended: 58 },
  { item: "Caesar Salad", velocity: 78, trend: 4, par: 80, recommended: 82 },
  { item: "Margherita", velocity: 112, trend: -9, par: 130, recommended: 118 },
  { item: "Tiramisu", velocity: 41, trend: 2, par: 45, recommended: 44 },
];

export const LABOUR_HOURLY = Array.from({ length: 16 }, (_, i) => {
  const h = i + 8;
  const demand = h < 11 ? 2 : h < 14 ? 8 : h < 17 ? 4 : h < 21 ? 9 : 5;
  const scheduled = demand + (h === 17 ? 2 : h === 22 ? 1 : Math.random() > 0.5 ? 1 : 0);
  return { hour: `${h}:00`, demand, scheduled, optimal: demand + 1 };
});

export const INTEGRATIONS = [
  { name: "Toast POS", category: "POS", status: "connected", lastSync: "30s ago", records: "4,212 today" },
  { name: "Lightspeed K", category: "POS", status: "connected", lastSync: "1m ago", records: "1,840 today" },
  { name: "Square", category: "POS", status: "syncing", lastSync: "now", records: "—" },
  { name: "Deputy", category: "WFM", status: "connected", lastSync: "2m ago", records: "186 shifts" },
  { name: "Planday", category: "WFM", status: "connected", lastSync: "4m ago", records: "92 shifts" },
  { name: "Fourth", category: "Inventory", status: "connected", lastSync: "8m ago", records: "1,204 SKUs" },
  { name: "MarketMan", category: "Inventory", status: "error", lastSync: "2h ago", records: "auth expired" },
  { name: "Xero", category: "Finance", status: "connected", lastSync: "1h ago", records: "EOD push" },
  { name: "OpenWeather", category: "Signal", status: "connected", lastSync: "5m ago", records: "all sites" },
  { name: "Footfall.ai", category: "Signal", status: "connected", lastSync: "30s ago", records: "live stream" },
];

export const DECISION_LADDER = [
  { rank: 1, action: "Open second till at Canary Wharf", impact: 420, urgency: "Now", module: "Live Ops", confidence: 95 },
  { rank: 2, action: "Reduce Soho Friday PM kitchen by 1", impact: 184, urgency: "Today 16:00", module: "Labour", confidence: 92 },
  { rank: 3, action: "Reroute Edinburgh salmon → Soho", impact: 312, urgency: "Tonight", module: "Waste", confidence: 81 },
  { rank: 4, action: "Cut Shoreditch beef shin prep -6kg", impact: 96, urgency: "Tomorrow AM", module: "Prep", confidence: 87 },
  { rank: 5, action: "Recalibrate Manchester forecast model", impact: 60, urgency: "This week", module: "Forecast", confidence: 70 },
];

export const TICKER_EVENTS = [
  "POS sync • Soho • £142.40 • Table 12",
  "Forecast updated • Canary Wharf • +3.2%",
  "Labour clock-in • Shoreditch • J. Patel",
  "Recommendation accepted • Edinburgh",
  "Margin alert cleared • Birmingham",
  "Footfall +18% • Soho",
  "Stock movement • Salmon -2.4kg • Edinburgh",
  "POS sync • Manchester • £88.90 • Table 4",
  "Override logged • Leeds Sunday brunch",
  "Weather signal • Rain • Soho",
];
