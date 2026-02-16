import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/lib/themeProvider";
import { AuthProvider } from "@/contexts/AuthContext";
import Index from "./pages/Index";
import VehicleListings from "./pages/VehicleListings";
import VehicleDetail from "./pages/VehicleDetail";
import Agencies from "./pages/Agencies";
import AgencyProfile from "./pages/AgencyProfile";
import ManageCar from "./pages/ManageCar";
import Dashboard from "./pages/Dashboard";
import About from "./pages/About";
import News from "./pages/News";
import Contact from "./pages/Contact";
import Auth from "./pages/Auth";
import AdminDashboard from "@/pages/AdminDashboard";
import AgencyOnboarding from "@/pages/AgencyOnboarding";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <ThemeProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/vehicles" element={<VehicleListings />} />
              <Route path="/vehicles/new" element={<ManageCar />} />
              <Route path="/vehicles/:id" element={<VehicleDetail />} />
              <Route path="/vehicles/:id/edit" element={<ManageCar />} />
              <Route path="/agencies" element={<Agencies />} />
              <Route path="/agencies/onboarding" element={<AgencyOnboarding />} />
              <Route path="/agencies/:id" element={<AgencyProfile />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/about" element={<About />} />
              <Route path="/news" element={<News />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </ThemeProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
