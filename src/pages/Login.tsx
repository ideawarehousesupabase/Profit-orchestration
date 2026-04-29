import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth";
import { Activity, ArrowRight, Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";

type Mode = "signin" | "signup";

export default function Login() {
  const { signIn, signUp, user } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user) navigate("/", { replace: true });
  }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const result = await (mode === "signup" ? signUp(email, password) : signIn(email, password));
    if (!result.ok) {
      setError(result.error || "Something went wrong.");
      return;
    }
    navigate("/", { replace: true });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative">
      <div className="absolute inset-0 pointer-events-none" style={{ background: "var(--gradient-glow)" }} />
      <div className="relative w-full max-w-5xl grid lg:grid-cols-2 gap-6">
        {/* Left brand panel */}
        <div className="panel-glow p-8 hidden lg:flex flex-col justify-between relative overflow-hidden">
          <div>
            <div className="flex items-center gap-2 mb-12">
              <div className="w-9 h-9 rounded bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center">
                <Activity className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <div className="font-mono text-xs text-primary tracking-wider">PROFIT</div>
                <div className="font-mono text-[11px] text-muted-foreground tracking-[0.2em]">ORCHESTRATION</div>
              </div>
            </div>
            <h2 className="text-3xl font-semibold leading-tight mb-3">
              Margin-at-Risk co-pilot for hospitality.
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Unifying labour, prep, and waste into a single real-time intelligence engine. Hardcoded for the April 2025 NIC landscape.
            </p>
          </div>
          <div className="space-y-3 mt-8">
            {[
              ["Demand Forecasting Accuracy", "95%", "text-primary"],
              ["Real-Time Directive Latency", "<200ms", "text-primary"],
              ["Avoidable Food Waste Reduction", "22%", "text-warning"],
              ["Labour-to-Revenue Savings", "4–6%", "text-warning"],
            ].map(([k, v, c]) => (
              <div key={k} className="flex items-center justify-between text-xs border-b border-border/50 pb-2">
                <span className="text-muted-foreground">{k}</span>
                <span className={`font-mono font-semibold ${c}`}>{v}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Auth form */}
        <div className="panel p-8">
          <div className="flex items-center gap-1 p-1 rounded-md bg-secondary/60 border border-border mb-6 w-fit">
            <button
              onClick={() => { setMode("signin"); setError(null); }}
              className={`px-4 py-1.5 rounded text-xs font-medium transition ${
                mode === "signin" ? "bg-primary/20 text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => { setMode("signup"); setError(null); }}
              className={`px-4 py-1.5 rounded text-xs font-medium transition ${
                mode === "signup" ? "bg-primary/20 text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Sign Up
            </button>
          </div>

          <h3 className="text-xl font-semibold mb-1">
            {mode === "signup" ? "Create your account" : "Welcome back"}
          </h3>
          <p className="text-sm text-muted-foreground mb-6">
            {mode === "signup"
              ? "Sign up with email and password to access the platform."
              : "Sign in with your email and password."}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="stat-label block mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                required
                autoComplete="off"
                className="w-full px-3 py-2.5 bg-secondary/60 border border-border rounded-md text-sm focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/30"
              />
            </div>

            <div>
              <label className="stat-label block mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={mode === "signup" ? "Min. 6 characters" : "Your password"}
                  required
                  autoComplete="new-password"
                  className="w-full px-3 py-2.5 pr-10 bg-secondary/60 border border-border rounded-md text-sm focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/30"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded text-muted-foreground hover:text-foreground transition"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="px-3 py-2 rounded-md border border-destructive/40 bg-destructive/10 text-destructive text-xs">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full mt-2 py-2.5 rounded-md bg-gradient-to-r from-primary to-primary-glow text-primary-foreground font-medium text-sm flex items-center justify-center gap-2 hover:shadow-[0_0_30px_hsl(var(--primary)/0.5)] transition"
            >
              {mode === "signup" ? "Create Account" : "Sign In"} <ArrowRight className="w-4 h-4" />
            </button>

            <p className="text-[10px] text-center text-muted-foreground font-mono pt-2">
              PROTOTYPE · TRL 7 · ALL DATA SIMULATED
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
