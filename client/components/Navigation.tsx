import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, ArrowRight, Sparkles, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const navItems = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Blogs", href: "/blogs" },
    { label: "AI Help", href: "/ai-help" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/10 backdrop-blur-xl border-b border-white/20 shadow-lg shadow-orange-500/5">
      <div className="container mx-auto px-3 sm:px-4 lg:px-6 xl:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16 md:h-18 lg:h-20">
          {/* Logo */}
          <button
            onClick={() => navigate("/")}
            className="flex items-center space-x-2 sm:space-x-4 group"
          >
            <div className="relative">
              {/* Rotating glow ring */}
              <div className="absolute inset-0 w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-orange-400 via-red-500 to-orange-400 rounded-full blur-lg opacity-30 animate-spin-slow"></div>

              {/* Pulsing outer glow */}
              <div className="absolute inset-0 w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-orange-400 to-red-500 rounded-full blur-md opacity-40 animate-pulse"></div>

              {/* Circular logo container with enhanced animations */}
              <div className="relative w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-md rounded-full border border-white/30 shadow-xl overflow-hidden group-hover:scale-110 transition-all duration-500">
                {/* Inner gradient with rotation */}
                <div className="absolute inset-1 bg-gradient-to-br from-orange-100/50 via-yellow-100/30 to-red-100/30 rounded-full animate-spin-reverse"></div>

                {/* Logo image with wiggle animation */}
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2Fc6ae08b9a99c481b9453a29745a0b6b7%2F5a4e88d2b8a740d7987f96abfcf9ac10?format=webp&width=800"
                  alt="The Wise Parrot"
                  className="relative z-10 w-full h-full object-cover scale-90 group-hover:scale-95 transition-transform duration-300"
                />

                {/* Multiple animated sparkles */}
                <div className="absolute top-1 right-1 animate-pulse">
                  <Sparkles className="w-2 h-2 sm:w-3 sm:h-3 text-yellow-400 animate-spin" />
                </div>
                <div className="absolute bottom-1 left-1 animate-bounce delay-300">
                  <Sparkles className="w-1.5 h-1.5 sm:w-2 sm:h-2 text-orange-300 animate-pulse" />
                </div>
                <div className="absolute top-1.5 left-1.5 sm:top-2 sm:left-2 animate-ping delay-500">
                  <div className="w-0.5 h-0.5 sm:w-1 sm:h-1 bg-yellow-400 rounded-full"></div>
                </div>
              </div>
            </div>

            <div className="hidden xs:block">
              <span className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent drop-shadow-sm">
                The Wise Parrot
              </span>
              <div className="text-xs text-neutral-600/80 font-medium tracking-wide hidden sm:block">
                AI-Powered Intelligence
              </div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => navigate(item.href)}
                className="relative text-neutral-700 hover:text-orange-600 transition-colors duration-300 font-medium py-2 px-4 rounded-full hover:bg-white/10 backdrop-blur-sm group"
              >
                <span className="relative z-10">{item.label}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500/0 to-red-500/0 group-hover:from-orange-500/10 group-hover:to-red-500/10 rounded-full transition-all duration-300"></div>
              </button>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center space-x-2 lg:space-x-4">
            <Button
              variant="ghost"
              className="text-neutral-600 hover:text-orange-600 bg-white/5 hover:bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-sm lg:text-base px-3 lg:px-4"
              onClick={() => navigate("/sign-in")}
            >
              Sign In
            </Button>
            <Button
              className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-lg hover:shadow-xl backdrop-blur-sm border border-white/20 rounded-full group text-sm lg:text-base px-3 lg:px-4"
              onClick={() =>
                window.open(
                  "https://pages.razorpay.com/pl_Qu551vpvmVgqUI/view",
                  "_blank",
                )
              }
            >
              <span className="flex items-center">
                Book Demo
                <ArrowRight className="ml-1 lg:ml-2 h-3 w-3 lg:h-4 lg:w-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Button>
          </div>

          {/* Mobile Menu Button - Enhanced */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden relative p-3 rounded-2xl bg-gradient-to-r from-orange-500/10 to-red-500/10 backdrop-blur-md border border-white/30 hover:from-orange-500/20 hover:to-red-500/20 transition-all duration-300 shadow-lg group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-red-400 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
            {isMenuOpen ? (
              <X className="h-6 w-6 text-neutral-700 relative z-10 transform transition-transform duration-300" />
            ) : (
              <Menu className="h-5 w-5 sm:h-6 sm:w-6 text-neutral-700" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu - Enhanced */}
      {isMenuOpen && (
        <div className="md:hidden bg-gradient-to-b from-white/15 to-white/5 backdrop-blur-2xl border-t border-white/30 shadow-2xl shadow-orange-500/10 animate-in slide-in-from-top duration-300">
          <div className="container mx-auto px-4 py-6">
            {/* All Pages Section */}
            <div className="mb-6">
              <h3 className="text-sm font-bold text-neutral-700 mb-4 px-2 flex items-center">
                <div className="w-6 h-6 bg-gradient-to-r from-orange-400 to-red-400 rounded-lg mr-2 flex items-center justify-center">
                  <Sparkles className="h-3 w-3 text-white" />
                </div>
                Explore Pages
              </h3>
              <div className="grid grid-cols-1 gap-3">
                {navItems.map((item, index) => (
                  <button
                    key={item.href}
                    onClick={() => {
                      navigate(item.href);
                      setIsMenuOpen(false);
                    }}
                    className="group flex items-center justify-between py-4 px-4 text-neutral-700 hover:text-white transition-all duration-300 font-medium rounded-2xl hover:bg-gradient-to-r hover:from-orange-500 hover:to-red-500 backdrop-blur-sm border border-white/20 hover:border-white/40 shadow-lg hover:shadow-xl transform hover:scale-[1.02] animate-in slide-in-from-left duration-300"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <span className="text-base font-semibold">
                      {item.label}
                    </span>
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300 opacity-0 group-hover:opacity-100" />
                  </button>
                ))}
              </div>
            </div>

            {/* Account Actions */}
            <div className="pt-4 border-t border-white/30">
              <h3 className="text-sm font-bold text-neutral-700 mb-4 px-2 flex items-center">
                <div className="w-6 h-6 bg-gradient-to-r from-blue-400 to-purple-400 rounded-lg mr-2 flex items-center justify-center">
                  <Heart className="h-3 w-3 text-white" />
                </div>
                Get Started
              </h3>
              <div className="space-y-3">
                <Button
                  variant="ghost"
                  className="w-full justify-center text-neutral-700 bg-gradient-to-r from-white/10 to-white/5 hover:from-white/20 hover:to-white/15 backdrop-blur-sm border border-white/30 rounded-2xl py-4 text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] animate-in slide-in-from-bottom duration-300"
                  onClick={() => {
                    navigate("/sign-in");
                    setIsMenuOpen(false);
                  }}
                >
                  Sign In
                </Button>
                <Button
                  className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-xl hover:shadow-2xl backdrop-blur-sm border border-white/30 rounded-2xl py-4 text-base font-bold animate-in slide-in-from-bottom duration-300 transform hover:scale-[1.02] transition-all duration-300 relative overflow-hidden group"
                  onClick={() => {
                    window.open(
                      "https://pages.razorpay.com/pl_Qu551vpvmVgqUI/view",
                      "_blank",
                    );
                    setIsMenuOpen(false);
                  }}
                  style={{ animationDelay: "100ms" }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                  <span className="relative z-10 flex items-center justify-center">
                    Book Demo
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
