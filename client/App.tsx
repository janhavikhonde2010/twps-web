import "./global.css";

import { useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SplashScreen from "./components/SplashScreen";
import ErrorBoundary from "./components/ErrorBoundary";
import Index from "./pages/Index";
import About from "./pages/About";
import Blogs from "./pages/Blogs";
import DynamicBlogs from "./pages/DynamicBlogs";
import BlogPost from "./pages/BlogPost";
import Contact from "./pages/Contact";
import AIHelp from "./pages/AIHelp";
import SignIn from "./pages/SignIn";
import GetStarted from "./pages/GetStarted";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Refund from "./pages/Refund";
import NotFound from "./pages/NotFound";
import StickyWedge from "./components/StickyWedge";
import FloatingWhatsApp from "./components/FloatingWhatsApp";

const queryClient = new QueryClient();

const App = () => {
  const [showSplash, setShowSplash] = useState(() => {
    // Show splash screen if URL has ?splash=true parameter or if it hasn't been shown in this session AND we're on the home page
    const urlParams = new URLSearchParams(window.location.search);
    const forceSplash = urlParams.get("splash") === "true";
    const hasSeenSplash = sessionStorage.getItem("hasSeenSplash");
    const isHomePage = window.location.pathname === "/";
    return forceSplash || (!hasSeenSplash && isHomePage);
  });

  const handleSplashComplete = () => {
    setShowSplash(false);
    sessionStorage.setItem("hasSeenSplash", "true");
  };

  // Clear session storage if needed (for development)
  if (window.location.search.includes("reset")) {
    sessionStorage.removeItem("hasSeenSplash");
    window.history.replaceState({}, "", window.location.pathname);
  }

  if (showSplash) {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <StickyWedge />
          <FloatingWhatsApp />
          <ErrorBoundary>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/about" element={<About />} />
              <Route path="/blogs" element={<Blogs />} />
              <Route path="/blogs-advanced" element={<DynamicBlogs />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/services" element={<Blogs />} />
              <Route path="/ai-help" element={<AIHelp />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/sign-in" element={<SignIn />} />
              <Route path="/get-started" element={<GetStarted />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/refund" element={<Refund />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </ErrorBoundary>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

createRoot(document.getElementById("root")!).render(<App />);
