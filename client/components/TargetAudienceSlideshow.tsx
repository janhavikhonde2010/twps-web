import React, { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  X,
  Play,
  Pause,
  Home,
  Stethoscope,
  BarChart3,
  Scissors,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface Industry {
  icon: any;
  title: string;
  beforeTitle: string;
  before: string;
  afterTitle: string;
  after: string[];
  outcome: string;
}

interface TargetAudienceSlideshowProps {
  industries: Industry[];
  autoPlaySpeed?: number;
}

const TargetAudienceSlideshow = ({
  industries,
  autoPlaySpeed = 1000,
}: TargetAudienceSlideshowProps) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setCurrentSlide((current) => (current + 1) % industries.length);
            return 0;
          }
          return prev + 100 / (autoPlaySpeed / 50);
        });
      }, 50);
    }

    return () => clearInterval(interval);
  }, [isPlaying, industries.length, autoPlaySpeed]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % industries.length);
    setProgress(0);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + industries.length) % industries.length,
    );
    setProgress(0);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setProgress(0);
  };

  const currentIndustry = industries[currentSlide];

  return (
    <div className="relative">
      {/* Header with Controls */}
      <div className="text-center mb-12">
        <h2 className="text-4xl lg:text-6xl font-bold text-neutral-900 mb-8">
          Who is The Wise Parrot Built For?
        </h2>

        {/* Playback Controls */}
        <div className="flex justify-center items-center gap-4 mb-8">
          <Button
            size="sm"
            variant="outline"
            onClick={() => setIsPlaying(!isPlaying)}
            className="border-orange-300 text-orange-700 hover:bg-orange-50"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4" />
            ) : (
              <Play className="h-4 w-4" />
            )}
          </Button>

          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={prevSlide}
              className="border-orange-300 text-orange-700 hover:bg-orange-50"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            <span className="text-sm font-medium text-neutral-600 min-w-[80px]">
              {currentSlide + 1} of {industries.length}
            </span>

            <Button
              size="sm"
              variant="outline"
              onClick={nextSlide}
              className="border-orange-300 text-orange-700 hover:bg-orange-50"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Progress Indicators */}
        <div className="flex justify-center gap-2 mb-8">
          {industries.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`relative h-2 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? "w-12 bg-orange-500"
                  : "w-2 bg-neutral-300"
              }`}
            >
              {index === currentSlide && (
                <div
                  className="absolute top-0 left-0 h-full bg-orange-600 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Main Slideshow Content */}
      <div className="relative overflow-hidden rounded-3xl">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {industries.map((industry, index) => (
            <div key={index} className="w-full flex-shrink-0 px-4">
              <Card className="border-2 border-neutral-200 shadow-2xl overflow-hidden bg-white max-w-6xl mx-auto">
                <CardHeader className="bg-gradient-to-r from-orange-500 to-red-500 text-white relative overflow-hidden">
                  {/* Animated background elements */}
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-4 right-4 w-16 h-16 bg-white rounded-full animate-pulse"></div>
                    <div className="absolute bottom-4 left-4 w-12 h-12 bg-white rounded-full animate-pulse delay-500"></div>
                  </div>

                  <CardTitle className="flex items-center text-2xl lg:text-4xl relative z-10">
                    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mr-6 shadow-xl animate-bounce">
                      {React.createElement(industry.icon, {
                        className: "h-8 w-8",
                      })}
                    </div>
                    <div>
                      <div className="text-sm font-normal opacity-80 mb-1">
                        #{index + 1}
                      </div>
                      {industry.title}
                    </div>
                  </CardTitle>
                </CardHeader>

                <CardContent className="p-8 lg:p-12">
                  <div className="grid lg:grid-cols-2 gap-8">
                    {/* Before - Left Side */}
                    <div className="relative">
                      <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-8 border-2 border-red-200 shadow-lg transform transition-all duration-500 hover:scale-105 hover:shadow-xl">
                        {/* Animated danger icon */}
                        <div className="absolute -top-2 -right-2 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                          <X className="h-4 w-4 text-white" />
                        </div>

                        <h4 className="text-xl lg:text-2xl font-bold text-red-600 mb-6 flex items-center">
                          <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center mr-3 shadow-md">
                            <X className="h-4 w-4 text-white" />
                          </div>
                          {industry.beforeTitle}
                        </h4>
                        <p className="text-neutral-700 leading-relaxed text-lg">
                          {industry.before}
                        </p>
                      </div>
                    </div>

                    {/* After - Right Side */}
                    <div className="relative">
                      <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8 border-2 border-green-200 shadow-lg transform transition-all duration-500 hover:scale-105 hover:shadow-xl">
                        {/* Animated success icon */}
                        <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center shadow-lg animate-pulse delay-300">
                          <CheckCircle className="h-4 w-4 text-white" />
                        </div>

                        <h4 className="text-xl lg:text-2xl font-bold text-green-600 mb-6 flex items-center">
                          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mr-3 shadow-md">
                            <CheckCircle className="h-4 w-4 text-white" />
                          </div>
                          {industry.afterTitle}
                        </h4>

                        <ul className="space-y-3 mb-6">
                          {industry.after.map((item, itemIndex) => (
                            <li
                              key={itemIndex}
                              className="flex items-start text-neutral-700 text-lg"
                              style={{
                                animation: `fadeInUp 0.5s ease-out ${itemIndex * 0.1}s both`,
                              }}
                            >
                              <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                              {item}
                            </li>
                          ))}
                        </ul>

                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="flex justify-center mt-8 gap-3">
        {industries.map((industry, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              index === currentSlide
                ? "bg-orange-500 text-white shadow-lg scale-105"
                : "bg-neutral-200 text-neutral-600 hover:bg-neutral-300"
            }`}
          >
            {React.createElement(industry.icon, {
              className: `h-4 w-4 ${index === currentSlide ? "animate-pulse" : ""}`,
            })}
            <span className="hidden sm:inline">{industry.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default TargetAudienceSlideshow;
