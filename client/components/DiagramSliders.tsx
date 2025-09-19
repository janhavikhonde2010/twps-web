import React, { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Target,
  Brain,
  CheckCircle,
  Users,
  TrendingUp,
  Zap,
  Clock,
  Heart,
  Star,
  ArrowRight,
  ArrowDown,
  Play,
  Pause,
  RotateCcw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface DiagramStep {
  id: number;
  title: string;
  description: string;
  icon: any;
  color: string;
  gradient: string;
  details?: string[];
}

interface ProcessDiagramSliderProps {
  steps: DiagramStep[];
  title: string;
  autoPlay?: boolean;
  speed?: number;
}

export const ProcessDiagramSlider = ({
  steps,
  title,
  autoPlay = true,
  speed = 4000,
}: ProcessDiagramSliderProps) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setCurrentStep((current) => (current + 1) % steps.length);
            return 0;
          }
          return prev + 100 / (speed / 100);
        });
      }, 100);
    }

    return () => clearInterval(interval);
  }, [isPlaying, steps.length, speed]);

  const nextStep = () => {
    setCurrentStep((prev) => (prev + 1) % steps.length);
    setProgress(0);
  };

  const prevStep = () => {
    setCurrentStep((prev) => (prev - 1 + steps.length) % steps.length);
    setProgress(0);
  };

  const goToStep = (index: number) => {
    setCurrentStep(index);
    setProgress(0);
  };

  return (
    <div className="relative bg-gradient-to-br from-blue-50 to-indigo-100 rounded-3xl p-8 lg:p-12 shadow-2xl overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 right-10 w-32 h-32 bg-blue-200/30 rounded-full animate-pulse"></div>
        <div className="absolute bottom-10 left-10 w-24 h-24 bg-indigo-200/30 rounded-full animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <h3 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-4">
            {title}
          </h3>
          <div className="flex justify-center items-center gap-4 mb-6">
            <Button
              size="sm"
              variant="outline"
              onClick={() => setIsPlaying(!isPlaying)}
              className="border-blue-300 text-blue-700 hover:bg-blue-50"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4" />
              )}
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                setCurrentStep(0);
                setProgress(0);
              }}
              className="border-blue-300 text-blue-700 hover:bg-blue-50"
            >
              <RotateCcw className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Process Flow Visualization */}
        <div className="mb-12">
          <div className="grid lg:grid-cols-5 gap-4 lg:gap-2">
            {steps.map((step, index) => (
              <div key={step.id} className="relative">
                {/* Step Circle */}
                <div
                  className={`relative mx-auto w-20 h-20 lg:w-24 lg:h-24 rounded-full border-4 transition-all duration-500 cursor-pointer ${
                    index === currentStep
                      ? `border-${step.color}-500 scale-110 shadow-2xl`
                      : index < currentStep
                        ? `border-green-500 bg-green-50`
                        : `border-neutral-300 bg-neutral-50`
                  }`}
                  onClick={() => goToStep(index)}
                >
                  <div
                    className={`absolute inset-0 rounded-full transition-all duration-500 ${
                      index === currentStep ? step.gradient : ""
                    }`}
                  >
                    <div className="flex items-center justify-center w-full h-full">
                      {React.createElement(step.icon, {
                        className: `h-8 w-8 lg:h-10 lg:w-10 transition-colors duration-500 ${
                          index === currentStep
                            ? "text-white"
                            : index < currentStep
                              ? "text-green-600"
                              : "text-neutral-400"
                        }`,
                      })}
                    </div>
                  </div>

                  {/* Progress Ring */}
                  {index === currentStep && (
                    <svg className="absolute inset-0 w-full h-full -rotate-90">
                      <circle
                        cx="50%"
                        cy="50%"
                        r="45%"
                        fill="none"
                        stroke="rgba(255,255,255,0.3)"
                        strokeWidth="3"
                      />
                      <circle
                        cx="50%"
                        cy="50%"
                        r="45%"
                        fill="none"
                        stroke="white"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeDasharray={`${2 * Math.PI * 45}`}
                        strokeDashoffset={`${2 * Math.PI * 45 * (1 - progress / 100)}`}
                        className="transition-all duration-300"
                      />
                    </svg>
                  )}

                  {/* Step Number */}
                  <div
                    className={`absolute -top-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                      index === currentStep
                        ? "bg-white text-blue-600"
                        : index < currentStep
                          ? "bg-green-500 text-white"
                          : "bg-neutral-300 text-neutral-600"
                    }`}
                  >
                    {index < currentStep ? (
                      <CheckCircle className="h-4 w-4" />
                    ) : (
                      index + 1
                    )}
                  </div>
                </div>

                {/* Connecting Arrow */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 -right-8 z-10">
                    <ArrowRight
                      className={`h-6 w-6 transition-colors duration-500 ${
                        index < currentStep
                          ? "text-green-500"
                          : "text-neutral-300"
                      }`}
                    />
                  </div>
                )}

                {/* Mobile Arrow */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center my-4">
                    <ArrowDown
                      className={`h-6 w-6 transition-colors duration-500 ${
                        index < currentStep
                          ? "text-green-500"
                          : "text-neutral-300"
                      }`}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Current Step Details */}
        <Card className="bg-white/80 backdrop-blur-md border-2 border-white/50 shadow-xl">
          <CardContent className="p-8">
            <div className="text-center">
              <div
                className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 ${steps[currentStep].gradient}`}
              >
                {React.createElement(steps[currentStep].icon, {
                  className: "h-8 w-8 text-white",
                })}
              </div>
              <h4 className="text-2xl lg:text-3xl font-bold text-neutral-900 mb-4">
                {steps[currentStep].title}
              </h4>
              <p className="text-lg text-neutral-600 mb-6 leading-relaxed">
                {steps[currentStep].description}
              </p>

              {steps[currentStep].details && (
                <div className="grid md:grid-cols-2 gap-4">
                  {steps[currentStep].details?.map((detail, index) => (
                    <div key={index} className="flex items-start text-left">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                      <span className="text-neutral-700">{detail}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Navigation Controls */}
        <div className="flex justify-center items-center gap-6 mt-8">
          <Button
            variant="outline"
            size="lg"
            onClick={prevStep}
            className="border-blue-300 text-blue-700 hover:bg-blue-50"
          >
            <ChevronLeft className="h-5 w-5 mr-2" />
            Previous
          </Button>

          <div className="flex gap-2">
            {steps.map((_, index) => (
              <button
                key={index}
                onClick={() => goToStep(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentStep
                    ? "bg-blue-500 scale-125"
                    : index < currentStep
                      ? "bg-green-500"
                      : "bg-neutral-300"
                }`}
              />
            ))}
          </div>

          <Button
            variant="outline"
            size="lg"
            onClick={nextStep}
            className="border-blue-300 text-blue-700 hover:bg-blue-50"
          >
            Next
            <ChevronRight className="h-5 w-5 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
};

// Comparison Slider Component
interface ComparisonItem {
  title: string;
  beforeIcon: any;
  afterIcon: any;
  beforeText: string;
  afterText: string;
  beforeColor: string;
  afterColor: string;
}

export const BeforeAfterSlider = ({
  comparisons,
  title,
}: {
  comparisons: ComparisonItem[];
  title: string;
}) => {
  const [currentComparison, setCurrentComparison] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const nextComparison = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentComparison((prev) => (prev + 1) % comparisons.length);
      setIsAnimating(false);
    }, 150);
  };

  const prevComparison = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentComparison(
        (prev) => (prev - 1 + comparisons.length) % comparisons.length,
      );
      setIsAnimating(false);
    }, 150);
  };

  useEffect(() => {
    const interval = setInterval(nextComparison, 5000);
    return () => clearInterval(interval);
  }, [comparisons.length]);

  const current = comparisons[currentComparison];

  return (
    <div className="relative bg-gradient-to-br from-red-50 to-green-50 rounded-3xl p-8 lg:p-12 shadow-2xl overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-40 h-40 bg-red-200/20 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-32 h-32 bg-green-200/20 rounded-full animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <h3 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-6">
            {title}
          </h3>
          <div className="flex justify-center gap-2 mb-6">
            {comparisons.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentComparison(index)}
                className={`w-4 h-4 rounded-full transition-all duration-300 ${
                  index === currentComparison
                    ? "bg-orange-500 scale-125"
                    : "bg-neutral-300 hover:bg-neutral-400"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Comparison Content */}
        <div
          className={`transition-all duration-300 ${isAnimating ? "opacity-50 scale-95" : "opacity-100 scale-100"}`}
        >
          <h4 className="text-2xl font-bold text-center text-neutral-900 mb-8">
            {current.title}
          </h4>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Before */}
            <Card
              className={`border-2 border-red-200 bg-red-50/80 backdrop-blur-md shadow-xl transform transition-all duration-500 hover:scale-105`}
            >
              <CardContent className="p-8 text-center">
                <div
                  className={`w-20 h-20 ${current.beforeColor} rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg`}
                >
                  {React.createElement(current.beforeIcon, {
                    className: "h-10 w-10 text-white",
                  })}
                </div>
                <h5 className="text-xl font-bold text-red-600 mb-4 flex items-center justify-center">
                  <span className="text-2xl mr-2">❌</span>
                  Before The Wise Parrot
                </h5>
                <p className="text-neutral-700 leading-relaxed">
                  {current.beforeText}
                </p>
              </CardContent>
            </Card>

            {/* After */}
            <Card
              className={`border-2 border-green-200 bg-green-50/80 backdrop-blur-md shadow-xl transform transition-all duration-500 hover:scale-105`}
            >
              <CardContent className="p-8 text-center">
                <div
                  className={`w-20 h-20 ${current.afterColor} rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg`}
                >
                  {React.createElement(current.afterIcon, {
                    className: "h-10 w-10 text-white",
                  })}
                </div>
                <h5 className="text-xl font-bold text-green-600 mb-4 flex items-center justify-center">
                  <span className="text-2xl mr-2">✅</span>
                  After The Wise Parrot
                </h5>
                <p className="text-neutral-700 leading-relaxed">
                  {current.afterText}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-center items-center gap-4 mt-8">
          <Button
            variant="outline"
            onClick={prevComparison}
            className="border-orange-300 text-orange-700 hover:bg-orange-50"
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <span className="text-neutral-600 font-medium">
            {currentComparison + 1} of {comparisons.length}
          </span>
          <Button
            variant="outline"
            onClick={nextComparison}
            className="border-orange-300 text-orange-700 hover:bg-orange-50"
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
};

// Metrics Slider Component
interface MetricItem {
  metric: string;
  description: string;
  icon: any;
  color: string;
  gradient: string;
}

export const MetricsSlider = ({
  metrics,
  title,
}: {
  metrics: MetricItem[];
  title: string;
}) => {
  const [currentMetric, setCurrentMetric] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMetric((prev) => (prev + 1) % metrics.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [metrics.length]);

  return (
    <div className="relative bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-8 lg:p-12 shadow-2xl overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {metrics.map((_, index) => (
          <div
            key={index}
            className={`absolute w-24 h-24 rounded-full opacity-10 animate-bounce`}
            style={{
              top: `${20 + index * 15}%`,
              left: `${10 + index * 20}%`,
              animationDelay: `${index * 0.5}s`,
              background: `linear-gradient(45deg, #8B5CF6, #EC4899)`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <h3 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-6">
            {title}
          </h3>
        </div>

        {/* Metrics Display */}
        <div className="grid md:grid-cols-3 gap-8">
          {metrics.map((metric, index) => (
            <Card
              key={index}
              className={`border-2 transition-all duration-500 transform hover:scale-105 ${
                index === currentMetric
                  ? "border-purple-400 shadow-2xl scale-110 bg-white"
                  : "border-purple-200 shadow-lg bg-white/80"
              }`}
            >
              <CardContent className="p-8 text-center">
                <div
                  className={`w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-all duration-500 ${
                    index === currentMetric ? metric.gradient : "bg-neutral-100"
                  }`}
                >
                  {React.createElement(metric.icon, {
                    className: `h-10 w-10 transition-colors duration-500 ${
                      index === currentMetric
                        ? "text-white"
                        : "text-neutral-400"
                    }`,
                  })}
                </div>
                <div
                  className={`text-4xl lg:text-6xl font-black mb-4 transition-all duration-500 ${
                    index === currentMetric
                      ? "text-purple-600 scale-110"
                      : "text-neutral-600"
                  }`}
                >
                  {metric.metric}
                </div>
                <p className="text-lg text-neutral-700 font-medium">
                  {metric.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Progress Indicators */}
        <div className="flex justify-center gap-3 mt-8">
          {metrics.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all duration-500 ${
                index === currentMetric
                  ? "w-12 bg-purple-500"
                  : "w-2 bg-neutral-300"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
