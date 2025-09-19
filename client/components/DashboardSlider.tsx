import { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Monitor,
  Smartphone,
  BarChart3,
  MessageSquare,
  Globe,
} from "lucide-react";

interface DashboardImage {
  id: number;
  url: string;
  title: string;
  description: string;
  category: string;
  icon: any;
}

const DashboardSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const dashboardImages: DashboardImage[] = [
    {
      id: 1,
      url: "https://cdn.builder.io/api/v1/image/assets%2Fc6ae08b9a99c481b9453a29745a0b6b7%2F887bb7c6ca08461588ec555bcf1271be?format=webp&width=800",
      title: "Analytics Dashboard",
      description:
        "Comprehensive analytics and performance tracking with real-time insights",
      category: "Analytics",
      icon: BarChart3,
    },
    {
      id: 2,
      url: "https://cdn.builder.io/api/v1/image/assets%2Fc6ae08b9a99c481b9453a29745a0b6b7%2Faca950f08d5c4afbbcee7932f7421795?format=webp&width=800",
      title: "Dashboard Overview",
      description:
        "Main dashboard with subscriber growth and engagement metrics",
      category: "Overview",
      icon: Monitor,
    },
    {
      id: 3,
      url: "https://cdn.builder.io/api/v1/image/assets%2Fc6ae08b9a99c481b9453a29745a0b6b7%2F8f86d560a6d2470094b4a6e093cb66f4?format=webp&width=800",
      title: "Bot Manager",
      description:
        "WhatsApp Bot Manager with advanced automation and The Wise Parrot assistant features",
      category: "Automation",
      icon: MessageSquare,
    },
    {
      id: 4,
      url: "https://cdn.builder.io/api/v1/image/assets%2Fc6ae08b9a99c481b9453a29745a0b6b7%2Ff63845f43d554fca888d16319eb767f9?format=webp&width=800",
      title: "Social Media Hub",
      description:
        "Integrated social media management with scheduling and multi-platform support",
      category: "Social Media",
      icon: Globe,
    },
    {
      id: 5,
      url: "https://cdn.builder.io/api/v1/image/assets%2Fc6ae08b9a99c481b9453a29745a0b6b7%2Fec331f0acc474c07a89c5293c9ff0c8d?format=webp&width=800",
      title: "The Wise Parrot Mascot",
      description:
        "Meet our AI-powered mascot with social media integrations and smart features",
      category: "Brand",
      icon: Smartphone,
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % dashboardImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + dashboardImages.length) % dashboardImages.length,
    );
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

  const currentImage = dashboardImages[currentSlide];

  return (
    <div className="py-20 bg-gradient-to-br from-slate-50 via-white to-orange-50">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-orange-100 to-red-100 text-orange-700 rounded-full text-sm font-medium mb-6 border border-orange-200">
            <Monitor className="w-4 h-4 mr-2" />
            Platform Showcase
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold text-neutral-900 mb-4">
            Experience The Wise Parrot
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600">
              Platform in Action
            </span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Explore our intuitive dashboard, powerful automation tools and
            comprehensive analytics that drive real results for your business.
          </p>
        </div>

        {/* Main Image Display */}
        <div
          className="relative max-w-6xl mx-auto"
          onMouseEnter={() => setIsAutoPlay(false)}
          onMouseLeave={() => setIsAutoPlay(true)}
        >
          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 w-14 h-14 bg-white/90 backdrop-blur-sm border border-orange-200 rounded-full flex items-center justify-center shadow-xl hover:bg-white hover:shadow-2xl transition-all duration-300 group"
          >
            <ChevronLeft className="h-7 w-7 text-orange-600 group-hover:text-orange-700" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 w-14 h-14 bg-white/90 backdrop-blur-sm border border-orange-200 rounded-full flex items-center justify-center shadow-xl hover:bg-white hover:shadow-2xl transition-all duration-300 group"
          >
            <ChevronRight className="h-7 w-7 text-orange-600 group-hover:text-orange-700" />
          </button>

          {/* Auto-play Control */}
          <button
            onClick={() => setIsAutoPlay(!isAutoPlay)}
            className="absolute top-4 right-4 z-20 w-12 h-12 bg-white/90 backdrop-blur-sm border border-orange-200 rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all duration-300"
          >
            {isAutoPlay ? (
              <Pause className="h-5 w-5 text-orange-600" />
            ) : (
              <Play className="h-5 w-5 text-orange-600" />
            )}
          </button>

          {/* Main Image Container */}
          <div className="relative bg-white rounded-3xl p-4 shadow-2xl border border-orange-100">
            {/* Header Info */}
            <div className="flex items-center justify-between mb-4 px-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
                  <currentImage.icon className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-neutral-900 text-lg">
                    {currentImage.title}
                  </h3>
                  <p className="text-sm text-neutral-600">
                    {currentImage.category}
                  </p>
                </div>
              </div>
              <div className="text-sm text-neutral-500">
                {currentSlide + 1} / {dashboardImages.length}
              </div>
            </div>

            {/* Image */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-orange-50 to-red-50 border border-orange-100">
              <img
                src={currentImage.url}
                alt={currentImage.title}
                className="w-full h-auto max-h-[600px] object-contain transition-all duration-700 hover:scale-105"
                onClick={() => setIsFullscreen(true)}
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 cursor-pointer flex items-end">
                <div className="p-6 text-white">
                  <h4 className="font-bold text-lg mb-2">
                    {currentImage.title}
                  </h4>
                  <p className="text-sm opacity-90">
                    {currentImage.description}
                  </p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mt-4 px-4 pb-2">
              <p className="text-neutral-700 text-center leading-relaxed">
                {currentImage.description}
              </p>
            </div>
          </div>

          {/* Thumbnail Navigation */}
          <div className="flex justify-center mt-8 space-x-3 overflow-x-auto pb-4">
            {dashboardImages.map((image, index) => (
              <button
                key={image.id}
                onClick={() => goToSlide(index)}
                className={`flex-shrink-0 relative group ${
                  index === currentSlide ? "scale-110" : "hover:scale-105"
                } transition-transform duration-300`}
              >
                <div
                  className={`w-20 h-16 rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                    index === currentSlide
                      ? "border-orange-400 shadow-lg"
                      : "border-neutral-200 hover:border-orange-300"
                  }`}
                >
                  <img
                    src={image.url}
                    alt={image.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                {index === currentSlide && (
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-orange-500 rounded-full border-2 border-white"></div>
                )}
              </button>
            ))}
          </div>

          {/* Dots Navigation */}
          <div className="flex justify-center mt-6 space-x-2">
            {dashboardImages.map((_, index) => (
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

          {/* Progress Bar */}
          <div className="mt-6 max-w-xs mx-auto">
            <div className="bg-orange-200 rounded-full h-2 overflow-hidden">
              <div
                className="bg-gradient-to-r from-orange-500 to-red-500 h-full transition-all duration-300 rounded-full relative"
                style={{
                  width: `${((currentSlide + 1) / dashboardImages.length) * 100}%`,
                }}
              >
                <div className="absolute right-0 top-0 w-2 h-2 bg-white rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>

          {/* Category Tags */}
          <div className="flex justify-center mt-8 flex-wrap gap-2">
            {Array.from(
              new Set(dashboardImages.map((img) => img.category)),
            ).map((category) => (
              <span
                key={category}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-300 ${
                  currentImage.category === category
                    ? "bg-gradient-to-r from-orange-500 to-red-500 text-white"
                    : "bg-orange-100 text-orange-700 hover:bg-orange-200"
                }`}
              >
                {category}
              </span>
            ))}
          </div>
        </div>

        {/* Fullscreen Modal */}
        {isFullscreen && (
          <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
            <button
              onClick={() => setIsFullscreen(false)}
              className="absolute top-4 right-4 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300"
            >
              ×
            </button>
            <img
              src={currentImage.url}
              alt={currentImage.title}
              className="max-w-full max-h-full object-contain rounded-lg"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardSlider;
