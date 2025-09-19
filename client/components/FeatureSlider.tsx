import { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Brain,
  Rocket,
  Shield,
  Users,
  Zap,
  Target,
  BarChart3,
  Globe,
  Award,
  Clock,
} from "lucide-react";

interface Feature {
  id: number;
  icon: any;
  title: string;
  description: string;
  stats: string;
  gradient: string;
  bgColor: string;
}

const FeatureSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  const features: Feature[] = [
    {
      id: 1,
      icon: Brain,
      title: "AI-Powered Intelligence",
      description:
        "Our advanced machine learning algorithms learn from your patterns and continuously optimize your workflows for maximum efficiency.",
      stats: "300% productivity increase",
      gradient: "from-blue-500 to-purple-600",
      bgColor: "from-blue-50 to-purple-50",
    },
    {
      id: 2,
      icon: Rocket,
      title: "Lightning Fast Performance",
      description:
        "Experience blazing-fast performance with response times under 100ms and 99.9% uptime guaranteed across all features.",
      stats: "<100ms response time",
      gradient: "from-orange-500 to-red-600",
      bgColor: "from-orange-50 to-red-50",
    },
    {
      id: 3,
      icon: Shield,
      title: "Enterprise Security",
      description:
        "Bank-grade encryption, SOC 2 compliance and advanced security measures protect your data with military-level security.",
      stats: "Bank-grade encryption",
      gradient: "from-green-500 to-emerald-600",
      bgColor: "from-green-50 to-emerald-50",
    },
    {
      id: 4,
      icon: Users,
      title: "Team Collaboration",
      description:
        "Seamless real-time collaboration tools that bring distributed teams together for unprecedented productivity and communication.",
      stats: "10,000+ teams",
      gradient: "from-purple-500 to-pink-600",
      bgColor: "from-purple-50 to-pink-50",
    },
    {
      id: 5,
      icon: Zap,
      title: "Automation Excellence",
      description:
        "Intelligent automation that handles repetitive tasks, allowing your team to focus on high-value work and creative problem-solving.",
      stats: "40+ hours saved/week",
      gradient: "from-yellow-500 to-orange-600",
      bgColor: "from-yellow-50 to-orange-50",
    },
    {
      id: 6,
      icon: Globe,
      title: "Global Scale",
      description:
        "Built to scale globally with multi-region deployment, supporting teams from startups to Fortune 500 companies worldwide.",
      stats: "50+ countries",
      gradient: "from-teal-500 to-cyan-600",
      bgColor: "from-teal-50 to-cyan-50",
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % features.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + features.length) % features.length);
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

  const currentFeature = features[currentSlide];

  return (
    <div className="py-20 bg-white">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-orange-100 to-red-100 text-orange-700 rounded-full text-sm font-medium mb-6 border border-orange-200">
            <Award className="w-4 h-4 mr-2" />
            Why Choose The Wise Parrot
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold text-neutral-900 mb-4">
            Powerful Features
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600">
              Built for Success
            </span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Discover the comprehensive features that make The Wise Parrot the
            preferred choice for teams worldwide.
          </p>
        </div>

        {/* Main Feature Display */}
        <div
          className="relative max-w-5xl mx-auto"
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

          {/* Feature Card */}
          <div className="px-16">
            <div
              className={`bg-gradient-to-br ${currentFeature.bgColor} border border-orange-200/50 rounded-3xl p-12 shadow-2xl transition-all duration-700 transform hover:scale-[1.02]`}
            >
              <div className="text-center">
                {/* Icon */}
                <div className="relative mb-8">
                  <div
                    className={`w-24 h-24 bg-gradient-to-r ${currentFeature.gradient} rounded-3xl flex items-center justify-center mx-auto shadow-2xl`}
                  >
                    <currentFeature.icon className="h-12 w-12 text-white" />
                  </div>
                  {/* Glow effect */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${currentFeature.gradient} rounded-3xl blur-2xl opacity-30 animate-pulse`}
                  ></div>
                </div>

                {/* Content */}
                <h3 className="text-3xl font-bold text-neutral-900 mb-4">
                  {currentFeature.title}
                </h3>

                <p className="text-xl text-neutral-600 mb-6 max-w-2xl mx-auto leading-relaxed">
                  {currentFeature.description}
                </p>

                {/* Stats */}
                <div
                  className={`inline-flex items-center px-6 py-3 bg-gradient-to-r ${currentFeature.gradient} text-white rounded-full font-bold text-lg shadow-lg`}
                >
                  <BarChart3 className="w-5 h-5 mr-2" />
                  {currentFeature.stats}
                </div>
              </div>
            </div>
          </div>

          {/* Feature Thumbnails */}
          <div className="flex justify-center mt-12 space-x-4 overflow-x-auto pb-4">
            {features.map((feature, index) => (
              <button
                key={feature.id}
                onClick={() => goToSlide(index)}
                className={`flex-shrink-0 p-4 rounded-2xl border transition-all duration-300 ${
                  index === currentSlide
                    ? "bg-white shadow-lg border-orange-300 scale-110"
                    : "bg-white/50 border-neutral-200 hover:bg-white/80 hover:border-orange-200"
                }`}
              >
                <div
                  className={`w-12 h-12 bg-gradient-to-r ${feature.gradient} rounded-xl flex items-center justify-center mx-auto mb-2`}
                >
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <div className="text-xs font-medium text-neutral-700 text-center max-w-20">
                  {feature.title}
                </div>
              </button>
            ))}
          </div>

          {/* Dots Navigation */}
          <div className="flex justify-center mt-8 space-x-2">
            {features.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? "bg-gradient-to-r from-orange-500 to-red-500 scale-125"
                    : "bg-orange-200 hover:bg-orange-300"
                }`}
              />
            ))}
          </div>

          {/* Progress Counter */}
          <div className="text-center mt-4">
            <span className="text-sm text-neutral-500">
              {currentSlide + 1} of {features.length} features
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeatureSlider;
