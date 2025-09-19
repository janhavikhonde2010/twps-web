import Navigation from "@/components/Navigation";
import EnhancedFooter from "@/components/EnhancedFooter";
import { Heart, Users, MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export default function About() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

            {/* Hero Section */}
      <section className="pt-24 sm:pt-28 lg:pt-32 pb-20 sm:pb-24 lg:pb-28 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, #ef631d 1px, transparent 0)`,
              backgroundSize: "32px 32px",
            }}
          ></div>
        </div>

        <div className="container mx-auto px-3 sm:px-4 lg:px-6 relative z-10">
          <div className="max-w-6xl mx-auto text-center">
            {/* Animated Logo */}
            <div className="flex justify-center mb-8 sm:mb-10 lg:mb-12">
              <div className="relative">
                {/* Outer glow ring */}
                <div className="absolute inset-0 w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 border-2 border-[#ef631d]/20 rounded-full animate-pulse"></div>

                {/* Main logo container */}
                <div className="relative w-20 h-20 sm:w-28 sm:h-28 md:w-36 md:h-36 bg-white rounded-2xl sm:rounded-3xl shadow-xl sm:shadow-2xl flex items-center justify-center border border-gray-100 animate-float">
                  <img
                    src="https://cdn.builder.io/api/v1/image/assets%2Fc6ae08b9a99c481b9453a29745a0b6b7%2F5a4e88d2b8a740d7987f96abfcf9ac10?format=webp&width=800"
                    alt="The Wise Parrot"
                    className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 object-cover rounded-xl sm:rounded-2xl"
                  />
                </div>

                {/* Corner accents */}
                <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 w-3 h-3 sm:w-4 sm:h-4 bg-[#ef631d] rounded-full animate-ping"></div>
                <div
                  className="absolute -bottom-1 -left-1 sm:-bottom-2 sm:-left-2 w-2.5 h-2.5 sm:w-3 sm:h-3 bg-[#ef631d] rounded-full animate-pulse"
                  style={{ animationDelay: "1s" }}
                ></div>
              </div>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-gray-900 mb-8 leading-tight">
              About <span className="text-[#ef631d]">Us</span>
            </h1>

            {/* Mission Statement */}
            <div className="max-w-4xl mx-auto mb-16">
              <p className="text-2xl md:text-3xl text-gray-700 font-medium leading-relaxed">
                We are a team of{" "}
                <span className="text-[#ef631d] font-bold">creatives</span>,{" "}
                <span className="text-[#ef631d] font-bold">coders</span> and{" "}
                <span className="text-[#ef631d] font-bold">converters</span> on
                a mission to simplify growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 bg-gradient-to-r from-gray-50 to-orange-50/30">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Left Column */}
              <div className="space-y-8">
                <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-500 hover:border-[#ef631d]/20 group">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-[#ef631d]/10 rounded-2xl flex items-center justify-center group-hover:bg-[#ef631d]/20 transition-all duration-300">
                      <Heart className="h-6 w-6 text-[#ef631d]" />
                    </div>
                    <div className="ml-4 h-8 w-1 bg-[#ef631d] rounded-full"></div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    We don't build bots.
                  </h3>
                  <p className="text-3xl font-black text-[#ef631d]">
                    We build trust.
                  </p>
                </div>

                <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-500 hover:border-[#ef631d]/20 group">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-[#ef631d]/10 rounded-2xl flex items-center justify-center group-hover:bg-[#ef631d]/20 transition-all duration-300">
                      <Users className="h-6 w-6 text-[#ef631d]" />
                    </div>
                    <div className="ml-4 h-8 w-1 bg-[#ef631d] rounded-full"></div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    We don't sell tech.
                  </h3>
                  <p className="text-3xl font-black text-[#ef631d]">
                    We create peace of mind.
                  </p>
                </div>
              </div>

              {/* Right Column - Origin Story */}
              <div className="bg-gradient-to-br from-[#ef631d] to-[#d55419] rounded-3xl p-10 text-white shadow-2xl relative overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute top-4 right-4 w-16 h-16 border-2 border-white/20 rounded-full"></div>
                <div className="absolute bottom-4 left-4 w-8 h-8 bg-white/10 rounded-full"></div>

                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-6">
                    The Wise Parrot was born out of one powerful question:
                  </h3>

                  <blockquote className="text-2xl md:text-3xl font-black italic leading-tight border-l-4 border-white pl-6 mb-8">
                    "What if your business could talk like you, sell like you
                    and follow up better than you?"
                  </blockquote>

                  <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
                    <div className="flex items-center mb-4">
                      <MapPin className="h-6 w-6 mr-3" />
                      <span className="text-lg font-semibold">
                        Our Foundation
                      </span>
                    </div>
                    <p className="text-xl leading-relaxed">
                      We're based in <span className="font-bold">India</span>,
                      backed by <span className="font-bold">results</span> and
                      trusted by{" "}
                      <span className="font-bold">
                        businesses across industries
                      </span>
                      .
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="max-w-4xl mx-auto text-center">
            {/* Decorative elements */}
            <div className="flex justify-center mb-8">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-1 bg-[#ef631d] rounded-full"></div>
                <div className="w-4 h-4 bg-[#ef631d] rounded-full animate-pulse"></div>
                <div className="w-16 h-1 bg-[#ef631d] rounded-full"></div>
              </div>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Ready to Experience the{" "}
              <span className="text-[#ef631d]">Difference</span>?
            </h2>

            <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
              Join hundreds of businesses who have transformed their growth with
              The Wise Parrot's intelligent automation.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Button
                size="lg"
                onClick={() => window.open("https://pages.razorpay.com/pl_Qu551vpvmVgqUI/view", "_blank")}
                className="group bg-[#ef631d] hover:bg-[#d55419] text-white px-10 py-6 text-xl font-bold shadow-2xl hover:shadow-3xl transition-all duration-500 rounded-2xl min-w-[280px] transform hover:scale-105"
              >
                                Book Demo
                <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform duration-300" />
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={() => navigate("/contact")}
                className="group border-2 border-[#ef631d] text-[#ef631d] hover:bg-[#ef631d] hover:text-white px-10 py-6 text-xl font-bold rounded-2xl min-w-[280px] shadow-lg hover:shadow-xl transition-all duration-500 bg-white transform hover:scale-105"
              >
                Get in Touch
              </Button>
            </div>

            {/* Social proof */}
            <div className="mt-16 pt-8 border-t border-gray-200">
              <p className="text-gray-500 font-medium">
                Trusted by businesses across India and beyond
              </p>
            </div>
          </div>
        </div>
      </section>

      <EnhancedFooter />
    </div>
  );
}
