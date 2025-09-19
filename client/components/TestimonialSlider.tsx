import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  avatar?: string;
  companyLogo?: string;
}

const TestimonialSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Product Manager",
      company: "TechCorp",
      content:
        "The Wise Parrot transformed how we work. The efficiency gains are incredible and our team productivity has increased by 300%.",
      rating: 5,
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Startup Founder",
      company: "InnovateLab",
      content:
        "The best investment we've made for our team's productivity. The AI insights are game-changing for our workflow optimization.",
      rating: 5,
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      role: "Operations Director",
      company: "ScaleUp Inc",
      content:
        "Intuitive, powerful and exactly what we needed to scale. The automation features saved us 40 hours per week.",
      rating: 5,
    },
    {
      id: 4,
      name: "David Park",
      role: "CTO",
      company: "Digital Solutions",
      content:
        "Outstanding platform with excellent support. The AI recommendations have revolutionized our development process.",
      rating: 5,
    },
    {
      id: 5,
      name: "Lisa Wang",
      role: "Team Lead",
      company: "Creative Agency",
      content:
        "Amazing results from day one. Our clients love the improved efficiency and quality of our deliverables.",
      rating: 5,
    },
    {
      id: 6,
      name: "James Thompson",
      role: "VP of Engineering",
      company: "Tech Innovations",
      content:
        "We can't imagine working without it now. The Wise Parrot has become essential to our daily operations.",
      rating: 5,
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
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

  const getVisibleTestimonials = () => {
    const visible = [];
    for (let i = 0; i < 3; i++) {
      const index = (currentSlide + i) % testimonials.length;
      visible.push(testimonials[index]);
    }
    return visible;
  };

  return (
    <div className="py-20 bg-gradient-to-br from-orange-50 to-red-50">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-orange-100 to-red-100 text-orange-700 rounded-full text-sm font-medium mb-6 border border-orange-200">
            <Star className="w-4 h-4 mr-2 fill-current" />
            Customer Success Stories
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold text-neutral-900 mb-4">
            Loved by teams
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600">
              worldwide
            </span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
            Join thousands of teams who have transformed their workflow with The
            Wise Parrot's AI-powered platform.
          </p>
        </div>

        {/* Slider Container */}
        <div
          className="relative max-w-7xl mx-auto"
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

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-3 gap-6 px-16">
            {getVisibleTestimonials().map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`transform transition-all duration-500 ${
                  index === 1
                    ? "scale-105 md:scale-110"
                    : "scale-95 md:scale-100 opacity-75 md:opacity-90"
                }`}
              >
                <div className="bg-white/70 backdrop-blur-lg border border-orange-200/50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 relative">
                  {/* Quote Icon */}
                  <div className="absolute -top-3 -left-3 w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center shadow-lg">
                    <Quote className="h-4 w-4 text-white" />
                  </div>

                  {/* Rating */}
                  <div className="flex mb-4 justify-center">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 text-yellow-400 fill-current"
                      />
                    ))}
                  </div>

                  {/* Content */}
                  <p className="text-neutral-700 mb-6 leading-relaxed text-center italic">
                    "{testimonial.content}"
                  </p>

                  {/* Author */}
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gradient-to-r from-orange-400 to-red-500 rounded-full mx-auto mb-3 flex items-center justify-center">
                      <span className="text-white font-bold text-lg">
                        {testimonial.name.charAt(0)}
                      </span>
                    </div>
                    <div className="font-semibold text-neutral-900">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-neutral-500">
                      {testimonial.role}
                    </div>
                    <div className="text-sm font-medium text-orange-600">
                      {testimonial.company}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Dots Navigation */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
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
            <div className="bg-orange-200 rounded-full h-1 overflow-hidden">
              <div
                className="bg-gradient-to-r from-orange-500 to-red-500 h-full transition-all duration-300 rounded-full"
                style={{
                  width: `${((currentSlide + 1) / testimonials.length) * 100}%`,
                }}
              />
            </div>
            <div className="text-center text-sm text-neutral-500 mt-2">
              {currentSlide + 1} of {testimonials.length}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialSlider;
