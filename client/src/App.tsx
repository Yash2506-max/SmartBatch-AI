import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

// Pages
import Landing from "./pages/landing";
import AuthPage from "./pages/auth";
import DashboardOverview from "./pages/dashboard/overview";
import AnalysisPage from "./pages/dashboard/analysis";
import RecommendationsPage from "./pages/dashboard/recommendations";
import SimulationPage from "./pages/dashboard/simulation";
import ForecastPage from "./pages/dashboard/forecast";
import CopilotPage from "./pages/dashboard/copilot";
import UploadPage from "./pages/dashboard/upload";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/auth" component={AuthPage} />
      
      {/* Protected Dashboard Routes */}
      <Route path="/dashboard" component={DashboardOverview} />
      <Route path="/dashboard/analysis" component={AnalysisPage} />
      <Route path="/dashboard/recommendations" component={RecommendationsPage} />
      <Route path="/dashboard/simulation" component={SimulationPage} />
      <Route path="/dashboard/forecast" component={ForecastPage} />
      <Route path="/dashboard/copilot" component={CopilotPage} />
      <Route path="/dashboard/upload" component={UploadPage} />

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
