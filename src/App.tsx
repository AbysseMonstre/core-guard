import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HashRouter, Routes, Route } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { Layout } from "@/components/Layout";
import { ROUTE_PATHS } from "@/lib/index";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Services from "@/pages/Services";
import Mission from "@/pages/Mission";
import PCA from "@/pages/PCA";
import PRA from "@/pages/PRA";
import Regulatory from "@/pages/Regulatory";
import Legal from "@/pages/Legal";
import Team from "@/pages/Team";
import Domains from "@/pages/Domains";
import Contact from "@/pages/Contact";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <MotionConfig reducedMotion="user">
        <Toaster />
        <Sonner />
        <HashRouter>
          <Layout>
            <Routes>
              <Route path={ROUTE_PATHS.HOME} element={<Home />} />
              <Route path={ROUTE_PATHS.ABOUT} element={<About />} />
              <Route path={ROUTE_PATHS.SERVICES} element={<Services />} />
              <Route path={ROUTE_PATHS.MISSION} element={<Mission />} />
              <Route path={ROUTE_PATHS.PCA} element={<PCA />} />
              <Route path={ROUTE_PATHS.PRA} element={<PRA />} />
              <Route path={ROUTE_PATHS.REGULATORY} element={<Regulatory />} />
              <Route path={ROUTE_PATHS.LEGAL} element={<Legal />} />
              <Route path={ROUTE_PATHS.TEAM} element={<Team />} />
              <Route path={ROUTE_PATHS.DOMAINS} element={<Domains />} />
              <Route path={ROUTE_PATHS.CONTACT} element={<Contact />} />
            </Routes>
          </Layout>
        </HashRouter>
      </MotionConfig>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;