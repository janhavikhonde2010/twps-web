import { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Brain,
  Zap,
  Shield,
  Users,
  Target,
  TrendingUp,
  BarChart3,
  Lightbulb,
  Settings,
  Rocket,
} from "lucide-react";

interface Service {
  id: number;
  icon: any;
  title: string;
  description: string;
  features: string[];
  color: string;
  bgGradient: string;
}

const ServicesSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  const services: Service[] = [
    {
      id: 1,
      icon: Brain,
      title: "AI Workflow Analysis",
      description:
        "Advanced AI algorithms analyze your current workflows to identify optimization opportunities and bottlenecks.",
      features: [
        "Pattern Recognition",
        "Bottleneck Detection",
        "Optimization Suggestions",
        "Performance Metrics",
      ],
      color: "from-blue-500 to-purple-600",
      bgGradient: "from-blue-50 to-purple-50",
    },
    {
      id: 2,
      icon: Zap,
      title: "Process Automation",
      description:
        "Automate repetitive tasks and streamline your business processes with intelligent automation that learns and adapts.",
      features: [
        "Task Automation",
        "Workflow Orchestration",
        "Smart Triggers",
        "Custom Integrations",
      ],
      color: "from-orange-500 to-red-600",
      bgGradient: "from-orange-50 to-red-50",
    },
    {
      id: 3,
      icon: Target,
      title: "Goal Optimization",
      description:
        "Set and achieve your objectives with AI-powered insights, real-time tracking and performance optimization.",
      features: [
        "SMART Goals",
        "Progress Tracking",
        "Milestone Management",
        "Achievement Analytics",
      ],
      color: "from-green-500 to-emerald-600",
      bgGradient: "from-green-50 to-emerald-50",
    },
    {
      id: 4,
      icon: Users,
      title: "Team Collaboration",
      description:
        "Enhanced collaboration tools that bring your team together with real-time communication and shared workspaces.",
      features: [
        "Real-time Chat",
        "Shared Workspaces",
        "Task Assignment",
        "Team Analytics",
      ],
      color: "from-purple-500 to-pink-600",
      bgGradient: "from-purple-50 to-pink-50",
    },
    {
      id: 5,
      icon: Shield,
      title: "Enterprise Security",
      description:
        "Bank-grade security and compliance features to protect your sensitive data with advanced encryption and monitoring.",
      features: [
        "Data Encryption",
        "Access Control",
        "Audit Trails",
        "Compliance Ready",
      ],
      color: "from-slate-500 to-slate-700",
      bgGradient: "from-slate-50 to-gray-50",
    },
    {
      id: 6,
      icon: TrendingUp,
      title: "Performance Analytics",
      description:
        "Real-time insights and analytics to measure, track and improve your team's performance with actionable data.",
      features: [
        "Real-time Dashboards",
        "Custom Reports",
        "KPI Tracking",
        "Predictive Insights",
      ],
      color: "from-orange-500 to-red-500",
      bgGradient: "from-orange-50 to-red-50",
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 2) % services.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 2 + services.length) % services.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  // Auto-play functionality
  useEffect(() => {
    if (isAutoPlay) {
      const interval = setInterval(nextSlide, 4000);
      return () => clearInterval(interval);
    }
  }, [isAutoPlay]);

  const getVisibleServices = () => {
    const visible = [];
    for (let i = 0; i < 2; i++) {
      const index = (currentSlide + i) % services.length;
      visible.push(services[index]);
    }
    return visible;
  };

  return (
    <div className="py-20 bg-gradient-to-br from-slate-50 via-white to-orange-50">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-orange-100 to-red-100 text-orange-700 rounded-full text-sm font-medium mb-6 border border-orange-200">
            <Rocket className="w-4 h-4 mr-2" />
            Our Services Portfolio
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold text-neutral-900 mb-4">
            Comprehensive
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600">
              AI Solutions
            </span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Discover our full range of AI-powered services designed to transform
            your business operations and drive unprecedented growth.
          </p>
        </div>

        {/* Slider Container */}
        <div
          className="relative max-w-6xl mx-auto"
          onMouseEnter={() => setIsAutoPlay(false)}
          onMouseLeave={() => setIsAutoPlay(true)}
        >
          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 bg-white/80 backdrop-blur-sm border border-orange-200 rounded-full flex items-center justify-center shadow-lg hover:bg-white hover:shadow-xl transition-all duration-300 group"
          >
            <ChevronLeft className="h-6 w-6 text-orange-600 group-hover:text-orange-700" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 bg-white/80 backdrop-blur-sm border border-orange-200 rounded-full flex items-center justify-center shadow-lg hover:bg-white hover:shadow-xl transition-all duration-300 group"
          >
            <ChevronRight className="h-6 w-6 text-orange-600 group-hover:text-orange-700" />
          </button>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 gap-8 px-16">
            {getVisibleServices().map((service, index) => (
              <div
                key={service.id}
                className={`transform transition-all duration-700 hover:scale-105`}
              >
                <div
                  className={`bg-gradient-to-br ${service.bgGradient} border border-white/40 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 relative overflow-hidden group`}
                >
                  {/* Background Pattern */}
                  <div className="absolute inset-0 bg-white/20 backdrop-blur-sm rounded-3xl"></div>

                  {/* Content */}
                  <div className="relative z-10">
                    {/* Icon */}
                    <div className="relative mb-6">
                      <div
                        className={`w-20 h-20 bg-gradient-to-r ${service.color} rounded-3xl flex items-center justify-center mx-auto shadow-xl group-hover:scale-110 transition-transform duration-300`}
                      >
                        <service.icon className="h-10 w-10 text-white" />
                      </div>
                      {/* Glow effect */}
                      <div
                        className={`absolute inset-0 bg-gradient-to-r ${service.color} rounded-3xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-300`}
                      ></div>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-bold text-neutral-900 mb-4 text-center">
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p className="text-neutral-600 text-center leading-relaxed mb-6">
                      {service.description}
                    </p>

                    {/* Features List */}
                    <div className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <div
                          key={featureIndex}
                          className="flex items-center justify-center"
                        >
                          <div
                            className={`w-2 h-2 bg-gradient-to-r ${service.color} rounded-full mr-3`}
                          ></div>
                          <span className="text-sm text-neutral-700 font-medium">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* CTA Button */}
                    <div className="mt-6 text-center">
                      <button
                        className={`bg-gradient-to-r ${service.color} text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105`}
                      >
                        Learn More
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Dots Navigation */}
          <div className="flex justify-center mt-8 space-x-2">
            {Array.from({ length: Math.ceil(services.length / 2) }).map(
              (_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index * 2)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    Math.floor(currentSlide / 2) === index
                      ? "bg-gradient-to-r from-orange-500 to-red-500 scale-125"
                      : "bg-orange-200 hover:bg-orange-300"
                  }`}
                />
              ),
            )}
          </div>

          {/* Service Counter */}
          <div className="text-center mt-4">
            <span className="text-sm text-neutral-500">
              Showing {currentSlide + 1}-
              {Math.min(currentSlide + 2, services.length)} of {services.length}{" "}
              services
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesSlider;
