import Navigation from "@/components/Navigation";
import ContactSlider from "@/components/ContactSlider";
import EnhancedFooter from "@/components/EnhancedFooter";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import { Mail, Phone, MapPin, MessageCircle, CheckCircle, AlertCircle } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to send message');
      }

      setSubmitStatus('success');
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        message: ''
      });

      // Auto-hide success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus('idle');
      }, 5000);

    } catch (error) {
      console.error('Error submitting contact form:', error);
      setSubmitStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactMethods = [
    {
      icon: Mail,
      title: "Email Us",
      description: "Get in touch via email",
      contact: "hello@thewiseparrot.com",
      color: "from-blue-500 to-blue-600",
      onClick: () => window.open('mailto:hello@thewiseparrot.com', '_blank'),
    },
    {
      icon: Phone,
      title: "Call Us",
      description: "Speak directly with our team",
      contact: "+91 93709 88425",
      color: "from-green-500 to-green-600",
      onClick: () => window.open('tel:+919370988425', '_blank'),
    },
    {
      icon: MessageCircle,
      title: "WhatsApp Chat",
      description: "Chat with our support team",
      contact: "+91 91563 73983",
      color: "from-purple-500 to-purple-600",
      onClick: () => window.open('tel:+919156373983', '_blank'),
    },
    {
      icon: MessageCircle,
      title: "WhatsApp Chat",
      description: "Quick chat via WhatsApp",
      contact: "Click to start WhatsApp chat",
      color: "from-green-400 to-green-500",
      onClick: () => window.open('https://wa.me/919156373983?text=Hi,%20I%20want%20to%20learn%20more%20about%20The%20Wise%20Parrot!', '_blank'),
    },
    {
      icon: MapPin,
      title: "Visit Us",
      description: "Our office location",
      contact: "Pune, Maharashtra, India - Remote Support Available",
      color: "from-orange-500 to-red-600",
      onClick: () => window.open('https://maps.google.com/maps?q=Pune,Maharashtra,India', '_blank'),
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-25 via-white to-red-25">
      <Navigation />
      <div className="pt-16 sm:pt-20 md:pt-24 pb-20 sm:pb-24 md:pb-28">
        <div className="container mx-auto px-3 sm:px-4 lg:px-6">
          <div className="max-w-4xl mx-auto text-center mb-8 sm:mb-12 md:mb-16">
            <div className="flex justify-center mb-6 sm:mb-8">
              <div className="relative">
                {/* Glow effect */}
                <div className="absolute inset-0 bg-orange-200/30 rounded-full blur-xl animate-pulse"></div>

                {/* Circular logo container - responsive sizing */}
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 bg-gradient-to-br from-orange-100/60 to-red-100/40 backdrop-blur-md rounded-full border-2 sm:border-3 border-orange-200/60 shadow-xl sm:shadow-2xl overflow-hidden hover:scale-110 transition-transform duration-300">
                  <img
                    src="https://cdn.builder.io/api/v1/image/assets%2Fc6ae08b9a99c481b9453a29745a0b6b7%2F5a4e88d2b8a740d7987f96abfcf9ac10?format=webp&width=800"
                    alt="The Wise Parrot"
                    className="w-full h-full object-cover scale-90"
                  />
                </div>
              </div>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold mb-4 sm:mb-6 px-2">
              <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                Contact Us
              </span>
            </h1>

            <div className="bg-white/60 backdrop-blur-lg border border-orange-200/50 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 shadow-lg mx-2 sm:mx-0 hover:bg-white/70 transition-all duration-300">
              <p className="text-base sm:text-lg md:text-xl text-neutral-700 mb-3 sm:mb-4 leading-relaxed">
                Ready to transform your workflow with AI? We'd love to hear from
                you!
              </p>
              <p className="text-sm sm:text-base md:text-lg text-neutral-600">
                Get in touch with our team to learn how The Wise Parrot can
                revolutionize your business processes.
              </p>
            </div>
          </div>

          {/* Contact Methods Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8 max-w-4xl mx-auto mb-8 sm:mb-12 md:mb-16 px-2 sm:px-0">
            {contactMethods.map((method, index) => (
              <div
                key={index}
                onClick={method.onClick}
                className="bg-white/50 backdrop-blur-lg border border-orange-200/40 rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl hover:bg-white/70 transition-all duration-300 hover:scale-105 cursor-pointer active:scale-95 touch-manipulation"
              >
                <div className="relative mb-4 sm:mb-6">
                  <div
                    className={`w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-r ${method.color} rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto shadow-lg hover:shadow-xl transition-shadow duration-300`}
                  >
                    <method.icon className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8 text-white" />
                  </div>
                </div>

                <h3 className="text-base sm:text-lg md:text-xl font-bold text-neutral-900 mb-1 sm:mb-2 text-center">
                  {method.title}
                </h3>
                <p className="text-xs sm:text-sm md:text-base text-neutral-600 text-center mb-2 sm:mb-3">
                  {method.description}
                </p>
                <p className="text-xs sm:text-sm md:text-base text-center font-semibold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent break-words">
                  {method.contact}
                </p>
              </div>
            ))}
          </div>

          {/* Contact Methods Slider */}
          <ContactSlider />

          {/* WhatsApp Widget */}
          <div className="max-w-2xl mx-auto mb-6 sm:mb-8 md:mb-12 lg:mb-16 px-2 sm:px-0">
            <WhatsAppWidget />
          </div>

          {/* Contact Form */}
          <div className="max-w-2xl mx-auto px-2 sm:px-0">
            <div className="bg-white/60 backdrop-blur-lg border border-orange-200/50 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 shadow-lg hover:bg-white/70 transition-all duration-300">
              <h3 className="text-xl sm:text-2xl font-bold text-center mb-4 sm:mb-6 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                Send us a Message
              </h3>

              {/* Success/Error Messages */}
              {submitStatus === 'success' && (
                <div className="mb-6 p-4 bg-green-100 border border-green-400 rounded-lg flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                  <p className="text-green-700 text-sm">
                    Thank you! Your message has been sent successfully. We'll get back to you soon.
                  </p>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="mb-6 p-4 bg-red-100 border border-red-400 rounded-lg flex items-center">
                  <AlertCircle className="h-5 w-5 text-red-600 mr-2" />
                  <p className="text-red-700 text-sm">
                    {errorMessage}
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-neutral-700 mb-1 sm:mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base bg-white/60 border border-orange-200/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white/80 transition-all duration-200 touch-manipulation"
                      placeholder="Your first name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-neutral-700 mb-1 sm:mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base bg-white/60 border border-orange-200/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white/80 transition-all duration-200 touch-manipulation"
                      placeholder="Your last name"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-neutral-700 mb-1 sm:mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base bg-white/60 border border-orange-200/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white/80 transition-all duration-200 touch-manipulation"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-neutral-700 mb-1 sm:mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={4}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base bg-white/60 border border-orange-200/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white/80 transition-all duration-200 resize-none touch-manipulation"
                    placeholder="Tell us about your project or ask us a question..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 active:from-orange-700 active:to-red-700 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed text-white py-2 sm:py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl active:shadow-md transition-all duration-300 touch-manipulation text-sm sm:text-base transform hover:scale-105 active:scale-95 disabled:transform-none"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <EnhancedFooter />
    </div>
  );
}
