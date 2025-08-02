import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "./lib/auth";
import Login from "@/pages/auth/login";
import MainLayout from "@/components/layout/main-layout";
import Dashboard from "@/pages/dashboard";
import PayrollCalculation from "@/pages/payroll-calculation";
import Configuration from "@/pages/configuration";
import TimeEntries from "@/pages/time-entries";
import Employees from "@/pages/employees";
import Reports from "@/pages/reports";
import NotFound from "@/pages/not-found";
import DemoPage from "@/pages/demo";

function Router() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Login />;
  }

  return (
    <MainLayout>
      <Switch>
        <Route path="/" component={DemoPage} />
        <Route path="/dashboard" component={Dashboard} />
        <Route path="/payroll-calculation" component={PayrollCalculation} />
        <Route path="/configuration" component={Configuration} />
        <Route path="/time-entries" component={TimeEntries} />
        <Route path="/employees" component={Employees} />
        <Route path="/reports" component={Reports} />
        <Route component={NotFound} />
      </Switch>
    </MainLayout>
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
