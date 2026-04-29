import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/lib/auth";
import { ReactNode } from "react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import MarginRisk from "./pages/MarginRisk";
import Forecasting from "./pages/Forecasting";
import Prep from "./pages/Prep";
import Labour from "./pages/Labour";
import DecisionLadder from "./pages/DecisionLadder";
import XAI from "./pages/XAI";
import Overrides from "./pages/Overrides";
import MultiSite from "./pages/MultiSite";
import Alerts from "./pages/Alerts";
import Integrations from "./pages/Integrations";
import Admin from "./pages/Admin";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

function Protected({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner theme="dark" />
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<Protected><Dashboard /></Protected>} />
            <Route path="/margin-risk" element={<Protected><MarginRisk /></Protected>} />
            <Route path="/forecasting" element={<Protected><Forecasting /></Protected>} />
            <Route path="/prep" element={<Protected><Prep /></Protected>} />
            <Route path="/labour" element={<Protected><Labour /></Protected>} />
            <Route path="/decision-ladder" element={<Protected><DecisionLadder /></Protected>} />
            <Route path="/xai" element={<Protected><XAI /></Protected>} />
            <Route path="/overrides" element={<Protected><Overrides /></Protected>} />
            <Route path="/multi-site" element={<Protected><MultiSite /></Protected>} />
            <Route path="/alerts" element={<Protected><Alerts /></Protected>} />
            <Route path="/integrations" element={<Protected><Integrations /></Protected>} />
            <Route path="/admin" element={<Protected><Admin /></Protected>} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
