import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Play, CheckCircle, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSlider = ({
  setShowVideo,
}: {
  setShowVideo: (show: boolean) => void;
}) => {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleBookDemo = () => {
    window.open("https://pages.razorpay.com/pl_Qu551vpvmVgqUI/view", "_blank");
  };

  const handleWatchExplainer = () => {
    setShowVideo(true);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50/30 via-white to-red-50/30 overflow-hidden pt-16 sm:pt-20 md:pt-24 pb-20">
      {/* Enhanced background pattern for mobile */}
      <div className="absolute inset-0 opacity-[0.04] sm:opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #ef631d 1px, transparent 0)`,
            backgroundSize: "24px 24px",
          }}
        ></div>
      </div>

      {/* Mobile-specific floating elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-4 w-8 h-8 bg-gradient-to-r from-orange-400/20 to-red-400/20 rounded-full animate-float"></div>
        <div
          className="absolute top-40 right-6 w-6 h-6 bg-gradient-to-r from-orange-400/15 to-red-400/15 rounded-full animate-float"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute bottom-40 left-8 w-4 h-4 bg-gradient-to-r from-orange-400/25 to-red-400/25 rounded-full animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div
            className={`text-center transition-all duration-1000 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            {/* Logo with Enhanced Mobile Animations */}
            <div className="flex justify-center mb-8 sm:mb-12">
              <div className="relative transform hover:scale-105 transition-transform duration-500">
                {/* Outer rotating ring - responsive sizing */}
                <div
                  className="absolute inset-0 w-20 h-20 sm:w-28 sm:h-28 md:w-36 md:h-36 border-2 border-gradient-to-r from-orange-400/30 to-red-400/30 rounded-full animate-spin shadow-lg"
                  style={{ animationDuration: "8s" }}
                ></div>

                {/* Inner pulsing ring with gradient */}
                <div className="absolute inset-1 sm:inset-2 w-18 h-18 sm:w-24 sm:h-24 md:w-32 md:h-32 bg-gradient-to-br from-orange-100/50 to-red-100/50 border border-[#ef631d]/30 rounded-2xl animate-pulse backdrop-blur-sm"></div>

                {/* Enhanced floating particles */}
                <div
                  className="absolute -top-1 left-4 sm:left-6 w-2 h-2 bg-gradient-to-r from-orange-500 to-red-500 rounded-full animate-ping shadow-lg"
                  style={{ animationDelay: "0s" }}
                ></div>
                <div
                  className="absolute top-4 sm:top-6 -right-1 w-1.5 h-1.5 bg-gradient-to-r from-orange-500 to-red-500 rounded-full animate-ping shadow-lg"
                  style={{ animationDelay: "1s" }}
                ></div>
                <div
                  className="absolute -bottom-1 right-4 sm:right-6 w-2 h-2 bg-gradient-to-r from-orange-500 to-red-500 rounded-full animate-ping shadow-lg"
                  style={{ animationDelay: "2s" }}
                ></div>
                <div
                  className="absolute bottom-4 sm:bottom-6 -left-1 w-1.5 h-1.5 bg-gradient-to-r from-orange-500 to-red-500 rounded-full animate-ping shadow-lg"
                  style={{ animationDelay: "3s" }}
                ></div>

                {/* Main logo container with multiple animations */}
                <div className="relative w-24 h-24 md:w-32 md:h-32 bg-white rounded-2xl shadow-lg flex items-center justify-center border border-gray-100 animate-float">
                  {/* Inner glow effect */}
                  <div
                    className="absolute inset-1 bg-gradient-to-br from-[#ef631d]/5 to-transparent rounded-xl animate-pulse"
                    style={{ animationDelay: "0.5s" }}
                  ></div>

                  {/* Logo image with gentle scaling */}
                  <img
                    src="https://cdn.builder.io/api/v1/image/assets%2Fc6ae08b9a99c481b9453a29745a0b6b7%2F5a4e88d2b8a740d7987f96abfcf9ac10?format=webp&width=800"
                    alt="The Wise Parrot"
                    className="w-16 h-16 md:w-20 md:h-20 object-cover rounded-xl animate-heartbeat"
                  />

                  {/* Corner accent dots */}
                  <div
                    className="absolute top-2 right-2 w-1 h-1 bg-[#ef631d] rounded-full animate-pulse"
                    style={{ animationDelay: "0.3s" }}
                  ></div>
                  <div
                    className="absolute bottom-2 left-2 w-1 h-1 bg-[#ef631d] rounded-full animate-pulse"
                    style={{ animationDelay: "0.7s" }}
                  ></div>
                </div>

                {/* Orbiting elements */}
                <div
                  className="absolute inset-0 w-28 h-28 md:w-36 md:h-36 animate-spin"
                  style={{
                    animationDuration: "12s",
                    animationDirection: "reverse",
                  }}
                >
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-[#ef631d]/40 rounded-full"></div>
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-[#ef631d]/40 rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="space-y-8 mb-12">
              {/* Main Headline */}
              <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight tracking-tight px-2 sm:px-4 break-words">
                <span className="block">Your Digital Growth Assistant</span>
                <span className="block text-[#ef631d]">Is Here</span>
              </h1>

              {/* Subheadline */}
              <h2 className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl font-semibold text-gray-700 leading-relaxed px-2 sm:px-4 break-words">
                We call it your <span className="text-primary-600 font-bold">Business Buddy</span> with love !!
              </h2>

              {/* Description */}
              <p className="text-xs sm:text-sm md:text-base lg:text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed px-3 sm:px-4 md:px-6">
                Whether you're a real estate agent, doctor, clinic owner or local business,that deals with customers -
              </p>
            </div>

            {/* Emotional Hook Card */}
            <div className="max-w-5xl mx-auto mb-8 sm:mb-12 px-4">
              <div className="bg-white border border-gray-200 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 lg:p-12 shadow-xl hover:shadow-2xl transition-all duration-500 hover:border-[#ef631d]">
                <p className="text-lg md:text-xl text-gray-700 leading-relaxed font-medium">
                  The Wise Parrot helps and empowers you to scale your business, Act as your loyal, most intelligent 24*7 Marketing and sales Agent who loves chatting your business on whatsapp and social media- Promoting your business always, help customers with details, their enquiries, meeting bookings, site visits, Recommending your product / services, Nurturing your leads, Auto labelling them, sending them sequence messeges and what not!! But smartly and automated !! It is your that "alladin ka chirag" that leverage Ai and automation and digital channels like whastapp and Meta to grow your business.
                </p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 md:gap-4 justify-center items-center mb-6 sm:mb-8 md:mb-12 px-2 sm:px-3 md:px-4">
              <Button
                size="lg"
                onClick={handleBookDemo}
                className="group bg-[#ef631d] hover:bg-[#d55419] text-white px-4 sm:px-6 md:px-8 py-2 sm:py-3 md:py-4 text-sm sm:text-base md:text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 rounded-xl sm:rounded-2xl w-full sm:w-auto sm:min-w-[200px] md:min-w-[240px] border-0"
              >
                Book Your demo for 1 ₹
                <ArrowRight className="ml-2 h-4 sm:h-5 w-4 sm:w-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={() => window.open('https://wa.me/919156373983?text=please%20send%20quick%20demo%20videos','_blank')}
                className="group border-2 border-[#ef631d] text-[#ef631d] hover:bg-[#ef631d] hover:text-white px-4 sm:px-6 md:px-8 py-2 sm:py-3 md:py-4 text-sm sm:text-base md:text-lg font-semibold rounded-xl sm:rounded-2xl w-full sm:w-auto sm:min-w-[200px] md:min-w-[240px] shadow-lg hover:shadow-xl transition-all duration-300 bg-white"
              >
                <Play className="mr-2 h-4 sm:h-5 w-4 sm:w-5 group-hover:scale-110 transition-transform duration-300" />
                <span className="hidden sm:inline">Watch Free Quick Demo Videos first</span>
                <span className="sm:hidden">Quick Demo Videos</span>
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={() => window.open('https://wa.me/919156373983?text=hi','_blank')}
                className="group border-2 border-green-500 text-green-600 hover:bg-green-600 hover:text-white px-4 sm:px-6 md:px-8 py-2 sm:py-3 md:py-4 text-sm sm:text-base md:text-lg font-semibold rounded-xl sm:rounded-2xl w-full sm:w-auto sm:min-w-[200px] md:min-w-[240px] shadow-lg hover:shadow-xl transition-all duration-300 bg-white"
              >
                <MessageCircle className="mr-2 h-4 sm:h-5 w-4 sm:w-5 group-hover:scale-110 transition-transform duration-300" />
                <span className="hidden sm:inline">Know more on WhatsApp</span>
                <span className="sm:hidden">WhatsApp Chat</span>
              </Button>

            </div>

            {/* Trust Indicators */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-gray-600">
              {/* 30-day free trial removed as requested */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSlider;
