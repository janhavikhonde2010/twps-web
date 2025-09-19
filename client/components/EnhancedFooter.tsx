import { useState, useEffect } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  ArrowRight,
  Heart,
  Globe,
  Shield,
  Award,
  Users,
  MessageSquare,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { FaWhatsapp } from "react-icons/fa";

const EnhancedFooter = () => {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState("");
  const [isSubscribing, setIsSubscribing] = useState(false);
  const { toast } = useToast();

  // Rotating content state
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);

  const rotatingMessages = [
    "The wise parrot - Your Digital Growth Assistant",
    "The wise parrot ❤️ your customers, the wise parrot ❤️ your business growth"
  ];

  // Rotate messages every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessageIndex((prev) => (prev + 1) % rotatingMessages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim()) {
      toast({
        title: "Email Required",
        description: "Please enter your email address.",
        variant: "destructive",
      });
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      toast({
        title: "Invalid Email",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      return;
    }

    setIsSubscribing(true);

    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      toast({
        title: "Successfully Subscribed!",
        description:
          "Thank you for subscribing to our newsletter. You'll receive updates soon!",
      });

      setEmail("");
    } catch (error) {
      toast({
        title: "Subscription Failed",
        description: "Something went wrong. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubscribing(false);
    }
  };

  const socialLinks = [
    {
      icon: Facebook,
      href: "https://www.facebook.com/profile.php?id=61554979870831",
      label: "Facebook",
      color: "hover:text-blue-600",
    },
    {
      icon: FaWhatsapp, // ✅ Use FaWhatsapp from react-icons
      href: "https://wa.me/919156373983",
      label: "WhatsApp",
      color: "hover:text-green-600",
    },
    {
      icon: Instagram,
      href: "https://www.instagram.com/thewiseparrot.ai?utm_source=ig_web_button_share_sheet&igsh=MTU4OGJ1Ym1iazM5Zg==",
      label: "Instagram",
      color: "hover:text-pink-600",
    },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/company/the-wise-parrot/",
      label: "LinkedIn",
      color: "hover:text-blue-700",
    },
    {
      icon: Youtube,
      href: "http://www.youtube.com/@TheWiseParrot",
      label: "YouTube",
      color: "hover:text-red-600",
    },
  ];

  return (
    <footer className="relative overflow-hidden">
      {/* Background with gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-neutral-900 via-neutral-800 to-orange-900"></div>

      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-40 h-40 bg-orange-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-60 h-60 bg-red-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/3 w-32 h-32 bg-orange-400/5 rounded-full blur-2xl animate-pulse delay-2000"></div>
      </div>

      <div className="relative">
        {/* Rotating Content Bar */}
        <div className="bg-gradient-to-r from-orange-600 via-red-600 to-orange-600 py-3 sm:py-4">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-white font-semibold text-sm sm:text-base md:text-lg transition-all duration-500 ease-in-out">
                {rotatingMessages[currentMessageIndex]}
              </p>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="border-b border-white/10">
          <div className="container mx-auto px-4 lg:px-6 py-12">
            <div className="max-w-4xl mx-auto text-center px-4">
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-3 sm:mb-4">
                Stay Updated with The Wise Parrot
              </h3>
              <p className="text-sm sm:text-base text-neutral-300 mb-6 sm:mb-8 max-w-2xl mx-auto">
                Get the latest updates, tips and insights delivered straight to
                your inbox. Join our community of AI-powered professionals.
              </p>

              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center max-w-lg mx-auto"
              >
                <div className="relative flex-1 w-full sm:w-auto">
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isSubscribing}
                    className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-neutral-300 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent disabled:opacity-50"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isSubscribing}
                  className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubscribing ? "Subscribing..." : "Subscribe"}
                  <Send className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="max-w-4xl mx-auto text-center">
            {/* Brand Section */}
            <div className="mb-8">
              <div className="flex items-center justify-center space-x-3 mb-4 sm:mb-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg">
                  <img
                    src="https://cdn.builder.io/api/v1/image/assets%2Fc6ae08b9a99c481b9453a29745a0b6b7%2F5a4e88d2b8a740d7987f96abfcf9ac10?format=webp&width=800"
                    alt="The Wise Parrot"
                    className="w-full h-full object-cover scale-90 rounded-lg sm:rounded-xl"
                  />
                </div>
                <span className="text-xl sm:text-2xl font-bold text-white">
                  The Wise Parrot
                </span>
              </div>

              <p className="text-neutral-300 mb-8 leading-relaxed max-w-2xl mx-auto">
                Empowering teams worldwide with AI-driven workflow automation,
                intelligent insights and seamless collaboration tools.
              </p>

              {/* Contact Info Grid */}
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="flex items-center justify-center text-neutral-300">
                  <Mail className="h-4 w-4 mr-3 text-orange-400" />
                  <span className="text-sm">hello@thewiseparrot.com</span>
                </div>


                <div className="flex items-center justify-center text-neutral-300">
                  <MessageSquare className="h-4 w-4 mr-3 text-orange-400" />
                  <span className="text-sm">WhatsApp Chat: +91 91563 73983</span>
                </div>
              </div>

              <div className="flex items-center justify-center text-neutral-300 mb-8">
                <MapPin className="h-4 w-4 mr-3 text-orange-400" />
                <span className="text-sm text-center">
                  Unit-508, Sky Max Mall, near Datta Mandir chowk, Konark Nagar,
                  Clover Park, Viman Nagar, Pune, Maharashtra 411014
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10">
          <div className="container mx-auto px-4 lg:px-6 py-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              {/* Copyright */}
              <div className="flex items-center text-neutral-400 text-sm">
                <span className="pl-10">{'\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0'}© 2025 Built with love for the world ❤️</span>
              </div>

              {/* Footer Links */}
              <div className="flex items-center space-x-6 text-sm">
                <a
                  href="/privacy"
                  className="text-neutral-300 hover:text-orange-400 transition-colors duration-300"
                >
                  Privacy
                </a>
                <a
                  href="/terms"
                  className="text-neutral-300 hover:text-orange-400 transition-colors duration-300"
                >
                  Terms
                </a>
                <a
                  href="/refund"
                  className="text-neutral-300 hover:text-orange-400 transition-colors duration-300"
                >
                  Refund
                </a>
              </div>

              {/* Social Links */}
              <div className="flex items-center space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className={`w-10 h-10 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center text-neutral-300 ${social.color} hover:bg-white/20 transition-all duration-300 hover:scale-110`}
                  >
                    <social.icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default EnhancedFooter;
