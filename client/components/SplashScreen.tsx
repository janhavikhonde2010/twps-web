import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";

interface SplashScreenProps {
  onComplete: () => void;
}

const SplashScreen = ({ onComplete }: SplashScreenProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    setIsVisible(true);

    // Show text after a slight delay
    const textTimer = setTimeout(() => {
      setShowText(true);
    }, 500);

    // Auto-close splash screen after 2 seconds
    const timer = setTimeout(() => {
      onComplete();
    }, 2000);

    return () => {
      clearTimeout(timer);
      clearTimeout(textTimer);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-orange-50 via-white to-red-50 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-orange-200/20 rounded-full animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-24 h-24 bg-red-200/20 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-40 h-40 bg-orange-100/30 rounded-full animate-pulse delay-2000"></div>

        {/* Floating sparkles */}
        <div className="absolute top-20 left-20 animate-bounce">
          <Sparkles className="w-6 h-6 text-orange-400/60" />
        </div>
        <div className="absolute bottom-32 right-20 animate-bounce delay-1000">
          <Sparkles className="w-5 h-5 text-red-400/60" />
        </div>
        <div className="absolute top-40 right-32 animate-bounce delay-500">
          <Sparkles className="w-4 h-4 text-orange-300/70" />
        </div>
      </div>

      <div className="text-center relative z-10" onClick={onComplete}>
        {/* Logo Container with enhanced styling */}
        <div className="relative mb-6">
          {/* Glow effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-orange-400/20 to-red-400/20 rounded-full blur-3xl scale-150 animate-pulse"></div>

          {/* Main logo container */}
          <div
            className={`relative transition-all duration-1000 ${isVisible ? "opacity-100 scale-100 rotate-0" : "opacity-0 scale-50 rotate-12"}`}
          >
            {/* Rotating outer ring */}
            <div className="absolute inset-0 w-72 h-72 md:w-96 md:h-96 border-4 border-gradient-to-r from-orange-300/30 to-red-300/30 rounded-full animate-spin-slow"></div>

            {/* Inner rotating ring */}
            <div className="absolute inset-4 w-64 h-64 md:w-80 md:h-80 border-2 border-orange-400/40 rounded-full animate-spin-reverse"></div>

            {/* Logo */}
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2Fc6ae08b9a99c481b9453a29745a0b6b7%2F6e077abb292e45a19f653b07a18ed4af?format=webp&width=800"
              alt="The Wise Parrot"
              className="relative w-64 h-64 md:w-80 md:h-80 object-contain cursor-pointer hover:scale-110 transition-all duration-500 drop-shadow-2xl"
            />
          </div>
        </div>

        {/* Brand Text */}
        <div
          className={`transition-all duration-1000 delay-500 ${showText ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-2">
            The Wise Parrot
          </h1>
          <p className="text-lg md:text-xl text-gray-600 font-medium">
            Your AI-Powered Growth Partner
          </p>
        </div>

        {/* Loading indicator */}
        <div
          className={`mt-8 transition-all duration-1000 delay-700 ${showText ? "opacity-100" : "opacity-0"}`}
        >
          <div className="flex justify-center space-x-2">
            <div className="w-2 h-2 bg-orange-400 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-orange-500 rounded-full animate-bounce delay-100"></div>
            <div className="w-2 h-2 bg-red-500 rounded-full animate-bounce delay-200"></div>
          </div>
        </div>
      </div>

      {/* Click to continue hint */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-gray-400 text-sm animate-pulse">
        Click anywhere to continue
      </div>
    </div>
  );
};

export default SplashScreen;
