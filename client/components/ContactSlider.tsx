import { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Clock,
  Users,
  Headphones,
  Globe,
} from "lucide-react";

interface ContactMethod {
  id: number;
  icon: any;
  title: string;
  description: string;
  contact: string;
  availability: string;
  responseTime: string;
  color: string;
  bgGradient: string;
}

const ContactSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  const contactMethods: ContactMethod[] = [
    {
      id: 1,
      icon: MessageCircle,
      title: "Live Chat Support",
      description:
        "Get instant help from our support team through our real-time chat system. Perfect for quick questions and immediate assistance.",
      contact: "+91 91563 73983",
      availability: "24/7 Available",
      responseTime: "< 30 seconds",
      color: "from-blue-500 to-blue-600",
      bgGradient: "from-blue-50 to-blue-100",
    },
    {
      id: 2,
      icon: Mail,
      title: "Email Support",
      description:
        "Send us detailed inquiries and get comprehensive responses from our expert support team. Best for complex technical questions.",
      contact: "hello@thewiseparrot.com",
      availability: "Business Hours",
      responseTime: "< 2 hours",
      color: "from-green-500 to-green-600",
      bgGradient: "from-green-50 to-green-100",
    },
    {
      id: 3,
      icon: Phone,
      title: "Phone Support",
      description:
        "Speak directly with our technical experts for personalized assistance and complex problem resolution.",
      contact: "+91 93709 88425",
      availability: "Mon-Fri 9AM-6PM IST",
      responseTime: "Immediate",
      color: "from-orange-500 to-red-600",
      bgGradient: "from-orange-50 to-red-50",
    },
    {
      id: 4,
      icon: Headphones,
      title: "Video Call Support",
      description:
        "Schedule one-on-one video sessions with our specialists for detailed walkthroughs and personalized training.",
      contact: "Book via calendar link",
      availability: "By Appointment",
      responseTime: "Same day",
      color: "from-purple-500 to-purple-600",
      bgGradient: "from-purple-50 to-purple-100",
    },
    {
      id: 5,
      icon: Users,
      title: "Community Forum",
      description:
        "Join our vibrant community of users to share experiences, get tips and find solutions from fellow The Wise Parrot users.",
      contact: "www.thewiseparrot.com/community",
      availability: "Always Active",
      responseTime: "Community driven",
      color: "from-pink-500 to-pink-600",
      bgGradient: "from-pink-50 to-pink-100",
    },
    {
      id: 6,
      icon: Globe,
      title: "Help Center",
      description:
        "Access our comprehensive knowledge base with tutorials, FAQs and step-by-step guides for all features.",
      contact: "www.thewiseparrot.com/help",
      availability: "24/7 Access",
      responseTime: "Instant",
      color: "from-teal-500 to-teal-600",
      bgGradient: "from-teal-50 to-teal-100",
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % contactMethods.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + contactMethods.length) % contactMethods.length,
    );
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  // Auto-play functionality
  useEffect(() => {
    if (isAutoPlay) {
      const interval = setInterval(nextSlide, 5000);
      return () => clearInterval(interval);
    }
  }, [isAutoPlay]);

  const currentMethod = contactMethods[currentSlide];

  return (
    <div className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-slate-50 via-white to-orange-50">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-orange-100 to-red-100 text-orange-700 rounded-full text-sm font-medium mb-6 border border-orange-200">
            <Headphones className="w-4 h-4 mr-2" />
            Multiple Ways to Connect
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-neutral-900 mb-4">
            Choose Your Preferred
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600">
              Support Channel
            </span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-neutral-600 max-w-3xl mx-auto">
            We offer multiple support channels to ensure you get the help you
            need, when you need it, in the way that works best for you.
          </p>
        </div>

        {/* Main Contact Method Display */}
        <div
          className="relative max-w-4xl mx-auto"
          onMouseEnter={() => setIsAutoPlay(false)}
          onMouseLeave={() => setIsAutoPlay(true)}
        >
          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="hidden sm:flex absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 z-10 w-10 h-10 sm:w-12 sm:h-12 bg-white/80 backdrop-blur-sm border border-orange-200 rounded-full items-center justify-center shadow-lg hover:bg-white hover:shadow-xl transition-all duration-300 group"
          >
            <ChevronLeft className="h-6 w-6 text-orange-600 group-hover:text-orange-700" />
          </button>

          <button
            onClick={nextSlide}
            className="hidden sm:flex absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 z-10 w-10 h-10 sm:w-12 sm:h-12 bg-white/80 backdrop-blur-sm border border-orange-200 rounded-full items-center justify-center shadow-lg hover:bg-white hover:shadow-xl transition-all duration-300 group"
          >
            <ChevronRight className="h-6 w-6 text-orange-600 group-hover:text-orange-700" />
          </button>

          {/* Contact Method Card */}
          <div className="px-4 sm:px-8 md:px-16">
            <div
              className={`bg-gradient-to-br ${currentMethod.bgGradient} border border-white/50 rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl transition-all duration-700`}
            >
              <div className="text-center">
                {/* Icon */}
                <div className="relative mb-8">
                  <div
                    className={`w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-gradient-to-r ${currentMethod.color} rounded-3xl flex items-center justify-center mx-auto shadow-xl`}
                  >
                    <currentMethod.icon className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 text-white" />
                  </div>
                  {/* Glow effect */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${currentMethod.color} rounded-3xl blur-xl opacity-30 animate-pulse`}
                  ></div>
                </div>

                {/* Content */}
                <h3 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-4">
                  {currentMethod.title}
                </h3>

                <p className="text-base sm:text-lg md:text-xl text-neutral-600 mb-8 max-w-2xl mx-auto leading-relaxed">
                  {currentMethod.description}
                </p>

                {/* Contact Info */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 border border-white/50">
                    <div className="text-sm text-neutral-500 mb-1">Contact</div>
                    <div className="font-semibold text-neutral-900">
                      {currentMethod.contact}
                    </div>
                  </div>
                  <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 border border-white/50">
                    <div className="text-sm text-neutral-500 mb-1 flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      Availability
                    </div>
                    <div className="font-semibold text-neutral-900">
                      {currentMethod.availability}
                    </div>
                  </div>
                  <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 border border-white/50">
                    <div className="text-sm text-neutral-500 mb-1">
                      Response Time
                    </div>
                    <div className="font-semibold text-green-600">
                      {currentMethod.responseTime}
                    </div>
                  </div>
                </div>

                {/* CTA Button */}
                <button
                  onClick={() =>
                    window.open(
                      "https://pages.razorpay.com/pl_Qu551vpvmVgqUI/view",
                      "_blank",
                    )
                  }
                  className={`bg-gradient-to-r ${currentMethod.color} text-white w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105`}
                >
                  Book Demo
                </button>
              </div>
            </div>
          </div>

          {/* Method Thumbnails */}
          <div className="flex justify-center mt-12 space-x-3 overflow-x-auto pb-4">
            {contactMethods.map((method, index) => (
              <button
                key={method.id}
                onClick={() => goToSlide(index)}
                className={`flex-shrink-0 p-3 rounded-xl border transition-all duration-300 ${
                  index === currentSlide
                    ? "bg-white shadow-lg border-orange-300 scale-110"
                    : "bg-white/50 border-neutral-200 hover:bg-white/80 hover:border-orange-200"
                }`}
              >
                <div
                  className={`w-10 h-10 bg-gradient-to-r ${method.color} rounded-lg flex items-center justify-center mx-auto mb-1`}
                >
                  <method.icon className="h-5 w-5 text-white" />
                </div>
                <div className="text-xs font-medium text-neutral-700 text-center max-w-16">
                  {method.title.split(" ")[0]}
                </div>
              </button>
            ))}
          </div>

          {/* Dots Navigation */}
          <div className="flex justify-center mt-8 space-x-2">
            {contactMethods.map((_, index) => (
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

          {/* Support Stats */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-xl sm:text-2xl font-bold text-orange-600">24/7</div>
              <div className="text-sm text-neutral-600">Support Available</div>
            </div>
            <div className="text-center">
              <div className="text-xl sm:text-2xl font-bold text-green-600">&lt;30s</div>
              <div className="text-sm text-neutral-600">Average Response</div>
            </div>
            <div className="text-center">
              <div className="text-xl sm:text-2xl font-bold text-blue-600">98%</div>
              <div className="text-sm text-neutral-600">Satisfaction Rate</div>
            </div>
            <div className="text-center">
              <div className="text-xl sm:text-2xl font-bold text-purple-600">6</div>
              <div className="text-sm text-neutral-600">Support Channels</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactSlider;
