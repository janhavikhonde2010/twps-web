import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import EnhancedFooter from "@/components/EnhancedFooter";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <div className="pt-32 pb-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-6xl font-black text-[#ef631d] mb-4">404</h1>
          <p className="text-2xl text-gray-600 mb-8">Oops! Page not found</p>
          <a
            href="/"
            className="bg-[#ef631d] hover:bg-[#d55419] text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl inline-block"
          >
            Return to Home
          </a>
        </div>
      </div>
      <EnhancedFooter />
    </div>
  );
};

export default NotFound;
