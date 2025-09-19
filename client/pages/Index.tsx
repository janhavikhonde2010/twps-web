import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Shield,
  Zap,
  Users,
  CheckCircle,
  Star,
  Play,
  ArrowDown,
  Target,
  BarChart3,
  Lightbulb,
  TrendingUp,
  MessageCircle,
  Brain,
  Clock,
  Heart,
  Phone,
  Building,
  Stethoscope,
  GraduationCap,
  Scissors,
  X,
  Home,
  Calendar,
  FileText,
  TrendingDown,
  TrendingUp as TrendingUpIcon,
  Smile,
  Package,
  Rocket,

  Award,
} from "lucide-react";
import Navigation from "@/components/Navigation";
import HeroSlider from "@/components/HeroSlider";
import EnhancedFooter from "@/components/EnhancedFooter";
import {
  BeforeAfterSlider,
  MetricsSlider,
} from "@/components/DiagramSliders";
import TargetAudienceSlideshow from "@/components/TargetAudienceSlideshow";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Index() {
  const [isVisible, setIsVisible] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const painPoints = [
    {
      icon: TrendingDown,
      title: "Low-Quality Leads",
      description:
        "Spending on ads but only receiving unqualified leads or no responses at all.",
    },
    {
      icon: Clock,
      title: "Missed Opportunities",
      description:
        "Losing valuable deals by failing to follow up promptly at the right moment.",
    },
    {
      icon: MessageCircle,
      title: "Manual Replies",
      description: "All incoming messages are replied to manually instead of using automated responses.",
    },
    {
      icon: Users,
      title: "Inconsistent Growth",
      description: "You've hired more people, but your business growth is still patchy and unreliable.",
    },
  ];

  const features = [
    {
      icon: Brain,
      title: "AI-Powered Lead Engagement",
      description:
        "Leads greeted, qualified, and guided instantly, anytime. (24/7)",
    },
    {
      icon: Heart,
      title: "Emotion-Based Flows",
      description: "Understands when to push, pause, and guide.",
    },
    {
      icon: Target,
      title: "Smart Recommendations",
      description:
        "Ai recommends property or service based on your needs.",
    },
    {
      icon: Zap,
      title: "Follow-Up That Never Fails",
      description:
        "Reminds, informs, entertains to keep users engaged.",
    },
    {
      icon: Calendar,
      title: "Book, Remind, Nurture, Repeat",
      description: "All via WhatsApp, no separate app needed.",
    },
  ];

  const results = [
    { metric: "3x", description: "more demo bookings in the first 10 days" },
    { metric: "50%", description: "increase in show-up rate for appointments" },
    {
      metric: "4x",
      description: "ROI on ad spend through better lead conversion",
    },
  ];

  const howItWorksSteps = [
    {
      step: "01",
      icon: MessageCircle,
      title: "User Starts a Conversation",
      description:
        "They message you on WhatsApp, DM you on Instagram or click an ad.",
    },
    {
      step: "02",
      icon: Target,
      title: "AI Qualifies Their Needs",
      description:
        "The Wise Parrot smartly asks 2-4 probing questions to understand their intent, urgency, budget and preferences.",
    },
    {
      step: "03",
      icon: Lightbulb,
      title: "The Wise Parrot Recommends the Best Option",
      description:
        "It shows 1-2 options personalized to their needs, adds emotional hooks and links to videos, brochures, reviews.",
    },
    {
      step: "04",
      icon: Shield,
      title: "Handles Objections With Human-Like Logic",
      description:
        'From "price is too high" to "need to talk to family," it shares smart responses, stories or limited-time urgency triggers.',
    },
    {
      step: "05",
      icon: CheckCircle,
      title: "Books or Closes the Deal",
      description:
        "User books appointment, site visit or buys instantly. If they don't, The Wise Parrot sets auto-reminders, sends updates and follows up without sounding robotic.",
    },
  ];

  const industries = [
    {
      icon: Home,
      title: "Real Estate",
      beforeTitle: "Before The Wise Parrot:",
      before:
        "Leads from 99acres, MagicBricks, paid Ads - 80% don't respond. You keep calling, hoping they're serious, until they block you.",
      afterTitle: "After The Wise Parrot:",
      after: [
        "Greets by name, asks budget and location, suggests properties, shares details, books visits, follows up with comparisons and EMI info.",
      ],
      outcome: "High visits, higher conversions, highest comfort.",
    },
    {
      icon: Stethoscope,
      title: "Healthcare",
      beforeTitle: "Before The Wise Parrot:",
      before:
        "Leads from ads or referrals ask about price or treatment, then vanish. Front desk is too busy or untrained to convert them.",
      afterTitle: "After The Wise Parrot:",
      after: [
        "Answers queries instantly, books consults, sends payment links, reminds for follow-ups and collects reviews.",
      ],
      outcome: "You win trust before they walk in.",
    },
    {
      icon: BarChart3,
      title: "Marketing Agencies",
      beforeTitle: "Before The Wise Parrot:",
      before:
        "You pitch chatbot automation but lack the tools, design and training. Clients drop off after just three months.",
      afterTitle: "After The Wise Parrot:",
      after: [
        "You resell a ready-to-go AI service, deliver visible ROI and save hours with plug-and-play flows, while earning from subscriptions, setups and ad revenue.",
      ],
      outcome: "You become an AI growth partner, not a struggling freelancer.",
    },
    {
      icon: Scissors,
      title: "Small Businesses",
      beforeTitle: "Before The Wise Parrot:",
      before:
        "Customers message anytime. You reply late, miss sales and spend the day chasing DMs.",
      afterTitle: "After The Wise Parrot:",
      after: [
        "Replies instantly, shares location, services, offers and pricing, books appointments or trials and collects feedback automatically.",
      ],
      outcome: "Run your business. Let The Wise Parrot handle the talk.",
    },
  ];

  const industryPacks = [
    { name: "Real Estate", icon: Home },
    { name: "Hospitals & Clinics", icon: Stethoscope },
    { name: "Coaching Classes", icon: GraduationCap },
    { name: "Service Agencies", icon: BarChart3 },
    { name: "Freelancers", icon: Users },
    { name: "Salons, Spas & Fitness", icon: Scissors },
  ];

  const testimonials = [
    {
      quote:
        "I closed a ₹1.2 Cr deal with zero manual follow-ups. The Wise Parrot handled 8 conversations, booked 2 visits and even sent legal paperwork. Game changer.",
      name: "Rajat",
      role: "Pune Real Estate Agent",
      rating: 5,
    },
    {
      quote:
        "We booked 40 patient consultations in 7 days. My receptionist now spends more time caring for walk-ins while The Wise Parrot handles all incoming leads.",
      name: "Dr. Priya",
      role: "Fertility Specialist in Gorakhpur",
      rating: 5,
    },
    {
      quote:
        "We onboarded 4 new clients in a month just by reselling The Wise Parrot as our agency's AI automation service. Clients love the results. We love the revenue.",
      name: "Amit",
      role: "Growth Marketer, Delhi",
      rating: 5,
    },
  ];

  const comparisonFeatures = [
    {
      feature: "Smart Human-Like Chat",
      wiseParrot: true,
      whatsAppCRM: false,
      aiBots: "partial",
      freelancers: false,
    },
    {
      feature: "Emotional Pitching",
      wiseParrot: true,
      whatsAppCRM: false,
      aiBots: false,
      freelancers: false,
    },
    {
      feature: "AI Lead Qualification",
      wiseParrot: true,
      whatsappCRM: "partial",
      aiBots: true,
      freelancers: false,
    },
    {
      feature: "After-Sales Follow-Up",
      wiseParrot: true,
      whatsAppCRM: false,
      aiBots: false,
      freelancers: false,
    },
    {
      feature: "Built for WhatsApp",
      wiseParrot: true,
      whatsappCRM: true,
      aiBots: "partial",
      freelancers: false,
    },
    {
      feature: "Industry-Specific Kits",
      wiseParrot: true,
      whatsAppCRM: false,
      aiBots: false,
      freelancers: false,
    },
  ];

  // Pricing plans removed as requested


  const beforeAfterComparisons = [
    {
      title: "Real Estate Lead Management",
      beforeIcon: TrendingDown,
      afterIcon: TrendingUpIcon,
      beforeText:
        "80% of leads from Facebook, 99acres or MagicBricks don't reply. You manually call each one, hope they're serious and follow-up until they block you.",
      afterText:
        "Instant greeting by name, budget qualification, property recommendations, brochure sharing, site visit booking and automated follow-up with comparisons and testimonials.",
      beforeColor: "bg-red-500",
      afterColor: "bg-green-500",
    },
    {
      title: "Healthcare Patient Acquisition",
      beforeIcon: Clock,
      afterIcon: Heart,
      beforeText:
        "Leads ask for price or treatment info and disappear. Front desk is overloaded or untrained to convert interest into appointments.",
      afterText:
        "Instant treatment explanations, testimonial sharing, doctor intro videos, consultation booking, payment links and review collection automation.",
      beforeColor: "bg-red-500",
      afterColor: "bg-green-500",
    },
    {
      title: "Agency Client Retention",
      beforeIcon: Users,
      afterIcon: Award,
      beforeText:
        "You pitch chatbot automation but lack tools, design and training. Clients don't retain after 3 months due to poor results.",
      afterText:
        "Full productized AI service, visible ROI results, plug & play industry flows, monthly subscriptions and setup revenue streams.",
      beforeColor: "bg-red-500",
      afterColor: "bg-green-500",
    },
  ];

  const metricsData = [
    {
      metric: "3x",
      description: "more demo bookings in the first 10 days",
      icon: TrendingUpIcon,
      color: "purple",
      gradient: "bg-gradient-to-r from-purple-500 to-purple-600",
    },
    {
      metric: "50%",
      description: "increase in show-up rate for appointments",
      icon: Calendar,
      color: "blue",
      gradient: "bg-gradient-to-r from-blue-500 to-blue-600",
    },
    {
      metric: "4x",
      description: "ROI on ad spend through better lead conversion",
      icon: TrendingUpIcon,
      color: "green",
      gradient: "bg-gradient-to-r from-green-500 to-green-600",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <HeroSlider setShowVideo={setShowVideo} />

      {/* Video Section */}
      {showVideo && (
        <section
          id="video-section"
          className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-neutral-50 to-white"
        >
          <div className="container mx-auto px-3 sm:px-4 lg:px-6">
            <div className="text-center mb-8 sm:mb-10 lg:mb-12">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-900 mb-3 sm:mb-4">
                See The Wise Parrot in Action
              </h2>
              <p className="text-lg sm:text-xl text-neutral-600 max-w-2xl mx-auto px-4 sm:px-0">
                Watch how our AI-powered platform transforms business
                conversations.
              </p>
            </div>

            <div className="max-w-4xl mx-auto px-3 sm:px-4 lg:px-0">
              <div className="relative aspect-video rounded-xl sm:rounded-2xl overflow-hidden shadow-xl sm:shadow-2xl bg-neutral-100">
                <iframe
                  src="https://www.youtube.com/embed/8t6LmirNJas"
                  title="The Wise Parrot Demo Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                ></iframe>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Section 1: Why The Wise Parrot */}
      <section className="py-8 sm:py-12 md:py-16 lg:py-20 bg-gradient-to-br from-red-50 to-orange-50">
        <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12 md:mb-14 lg:mb-16">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-5xl xl:text-6xl font-bold text-neutral-900 mb-3 sm:mb-4 md:mb-6 leading-tight break-words px-2">
              Why Keep Chasing Leads When You Can Make Them Chase You?
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-neutral-700 max-w-4xl mx-auto leading-relaxed px-3 sm:px-4">
              Running a business in today's world means dealing with scattered
              leads, missed calls, forgotten follow-ups and endless hours trying
              to convince people to trust you.
            </p>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-bold text-orange-600 mt-3 sm:mt-4 md:mt-6 px-3 sm:px-4 break-words">
              That's where The Wise Parrot changes everything.
            </p>
          </div>

          {/* The Pain You Feel */}
          <div className="mb-12 sm:mb-16 md:mb-18 lg:mb-20">
            <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold text-center text-red-600 mb-6 sm:mb-8 md:mb-10 lg:mb-12 px-3 sm:px-4 break-words">
              The Pain You Feel:
            </h3>
            <div className={"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 lg:gap-8 px-2 sm:px-3 md:px-4\""}>
              {painPoints.map((pain, index) => (
                <Card
                  key={index}
                  className="border-2 border-red-200 hover:border-red-300 transition-all duration-300 bg-white shadow-lg hover:shadow-xl"
                >
                  <CardContent className="p-4 sm:p-6 text-center">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                      <pain.icon className="h-6 w-6 sm:h-8 sm:w-8 text-red-600" />
                    </div>
                    <h4 className="text-base sm:text-lg font-bold text-neutral-900 mb-2 sm:mb-3">
                      {pain.title}
                    </h4>
                    <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                      {pain.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* The Promise We Deliver */}
          <div className="text-center mb-12 sm:mb-16 lg:mb-20 px-3 sm:px-4">
            <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-green-600 mb-4 sm:mb-6 lg:mb-8">
              The Promise We Deliver:
            </h3>
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl sm:rounded-2xl lg:rounded-3xl p-4 sm:p-6 md:p-8 lg:p-12 max-w-5xl mx-auto border border-green-200 shadow-lg sm:shadow-xl">
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-neutral-700 leading-relaxed font-medium">
                The Wise Parrot becomes the brain behind your business
                conversations. It doesn't just talk to your leads - it sells to
                them smartly. It builds trust, answers questions, handles
                objections and converts curiosity into action.
              </p>
            </div>
          </div>

          {/* Features That Speak in Benefits */}
          <div className="mb-16 sm:mb-18 lg:mb-20">
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-orange-600 mb-8 sm:mb-10 lg:mb-12 px-4 sm:px-0">
              Features That Speak in Benefits:
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 px-4 sm:px-0">
              {features.map((feature, index) => (
                <Card
                  key={index}
                  className="border-2 border-orange-200 hover:border-orange-300 transition-all duration-300 bg-white shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  <CardContent className="p-4 sm:p-6">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-orange-100 to-red-100 rounded-xl sm:rounded-2xl flex items-center justify-center mb-3 sm:mb-4">
                      <feature.icon className="h-6 w-6 sm:h-8 sm:w-8 text-orange-600" />
                    </div>
                    <h4 className="text-lg sm:text-xl font-bold text-neutral-900 mb-2 sm:mb-3">
                      {feature.title}
                    </h4>
                    <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Results Our Clients See - Interactive Metrics Slider */}
          <div className="text-center">
            <MetricsSlider
              metrics={metricsData}
              title="Results Our Clients See"
            />
          </div>
        </div>
      </section>

      {/* Section 2: Who Is This For - Fast Slideshow */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-6">
          <TargetAudienceSlideshow
            industries={industries}
            autoPlaySpeed={4000}
          />

          {/* Results Summary Cards */}
          <div className="mt-20">
            <div className="max-w-5xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                {[
                  {
                    text: "High visits, higher conversions, highest comfort.",
                    icon: "📈",
                    gradient: "from-green-100 to-emerald-100",
                    border: "border-green-200"
                  },
                  {
                    text: "Win trust, build loyalty, become their first choice.",
                    icon: "🤝",
                    gradient: "from-blue-100 to-cyan-100",
                    border: "border-blue-200"
                  },
                  {
                    text: "Run smoother → Sell more → Scale faster",
                    icon: "⚡",
                    gradient: "from-orange-100 to-red-100",
                    border: "border-orange-200"
                  },
                  {
                    text: "Grow revenue, grow clients, grow authority.",
                    icon: "💰",
                    gradient: "from-purple-100 to-violet-100",
                    border: "border-purple-200"
                  }
                ].map((item, index) => (
                  <div
                    key={index}
                    className={`bg-gradient-to-br ${item.gradient} rounded-2xl p-6 sm:p-8 border ${item.border} shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1`}
                  >
                    <div className="text-center">
                      <div className="text-3xl sm:text-4xl mb-4">{item.icon}</div>
                      <p className="text-lg sm:text-xl font-semibold text-neutral-800 leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Section 4: Our Secret Sauce */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-6xl font-bold text-neutral-900 mb-6">
              Every Business Gets Its Own Wise Core
            </h2>
            <p className="text-2xl lg:text-3xl text-purple-600 font-semibold">
              (AI Brain)
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl p-8 lg:p-12 text-white shadow-2xl mb-12">
              <div className="text-center mb-8">
                <Brain className="h-16 w-16 mx-auto mb-4" />
                <h3 className="text-3xl lg:text-4xl font-bold mb-6">
                  The Wise Core is your business's brain.
                </h3>
                <p className="text-xl mb-8">We train it with:</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {[
                  "Your services/products",
                  "Your unique selling points",
                  "Your client pain points",
                  "Your perfect pitch",
                  "Your brand tone & voice",
                ].map((item, index) => (
                  <div
                    key={index}
                    className="bg-white/20 rounded-xl p-4 backdrop-blur-sm"
                  >
                    <CheckCircle className="h-6 w-6 mb-2" />
                    <p className="font-medium">{item}</p>
                  </div>
                ))}
              </div>

              <div className="text-center">
                <p className="text-xl mb-4">
                  Once trained, this Wise Core becomes the "face and voice" of
                  your business instantly solving queries, guiding leads and
                  closing deals like your top employee would.
                </p>
                <div className="flex flex-wrap justify-center gap-4 text-lg">
                  <span className="bg-white/20 px-4 py-2 rounded-full">
                    You can update it anytime.
                  </span>
                  <span className="bg-white/20 px-4 py-2 rounded-full">
                    It evolves. Learns. Improves with each chat.
                  </span>
                </div>
              </div>
            </div>

            <div className="text-center bg-white rounded-2xl p-8 shadow-xl border border-purple-200">
              <h4 className="text-2xl lg:text-3xl font-bold text-purple-600 mb-4">
                Think of it as:
              </h4>
              <p className="text-xl lg:text-2xl text-neutral-700 font-semibold">
                Your digital twin. Your most polite, patient, persuasive self.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section: How Wise Parrot Works - Simple & Attractive */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-orange-50 via-white to-red-50">
        <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            {/* Simple Header */}
            <div className="text-center mb-12 sm:mb-16 lg:mb-20">
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900 mb-4 sm:mb-6 leading-tight">
                How The Wise Parrot Works
              </h2>
              <p className="text-xl sm:text-2xl md:text-3xl font-semibold text-orange-600 mb-6">
                (In 5 Magical Steps)
              </p>
              <p className="text-base sm:text-lg md:text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
                See how our AI transforms conversations into conversions through intelligent automation
              </p>
            </div>

            {/* Simple Steps Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8 mb-16">
              {howItWorksSteps.map((step, index) => (
                <div key={index} className="relative group">
                  {/* Connecting Arrow for desktop */}
                  {index < 4 && (
                    <div className="hidden lg:block absolute top-20 -right-4 z-10">
                      <ArrowRight className="h-6 w-6 text-orange-400" />
                    </div>
                  )}

                  {/* Step Card */}
                  <div className="bg-white rounded-2xl p-6 sm:p-8 border-2 border-orange-100 hover:border-orange-300 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group h-full">

                    {/* Step Number */}
                    <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl font-bold text-lg sm:text-xl mb-4 shadow-lg">
                      {step.step}
                    </div>

                    {/* Icon */}
                    <div className="mb-6">
                      <step.icon className="h-10 w-10 sm:h-12 sm:w-12 text-orange-600 group-hover:scale-110 transition-transform duration-300" />
                    </div>

                    {/* Content */}
                    <h3 className="text-lg sm:text-xl font-bold text-neutral-900 mb-3 leading-tight">
                      {step.title}
                    </h3>

                    <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Simple CTA Section */}
            <div className="text-center">
              <div className="bg-gradient-to-r from-orange-100 to-red-100 rounded-2xl sm:rounded-3xl p-8 sm:p-12 border border-orange-200 shadow-xl max-w-4xl mx-auto">
                <div className="text-4xl sm:text-5xl mb-6">🪄</div>

                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-neutral-900 mb-4 sm:mb-6">
                  Ready to see the magic in action?
                </h3>

                <p className="text-base sm:text-lg md:text-xl text-neutral-600 mb-8 max-w-2xl mx-auto leading-relaxed">
                  Watch how The Wise Parrot transforms your business conversations into consistent sales results
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <button
                    onClick={() => window.open('https://pages.razorpay.com/pl_Qu551vpvmVgqUI/view', '_blank')}
                    className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-8 sm:px-10 md:px-12 py-3 sm:py-4 rounded-xl font-bold text-base sm:text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center gap-3"
                  >
                    Book Demo
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </button>

                  <div className="text-center">
                    <p className="text-sm text-neutral-500 mb-2">✨ No setup fees • 72-hour delivery</p>
                    <div className="flex items-center gap-1 justify-center">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                      ))}
                      <span className="text-sm text-neutral-600 ml-2">Trusted across businesses and industries</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Industry Packs */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-6xl font-bold text-neutral-900 mb-6">
              Plug-and-Play Industry Growth Kits
            </h2>
          </div>

          <div className="max-w-5xl mx-auto mb-16">
            <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-3xl p-8 lg:p-12 border border-orange-200">
              <h3 className="text-2xl lg:text-3xl font-bold text-center text-orange-600 mb-8">
                Each industry pack includes:
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  "AI Smart WhatsApp Bot",
                  "Ready-to-launch Paid Ads + Creative Copy",
                  "Automated Nurturing Scripts",
                  "Lead Follow-Up Sequences",
                  "Onboarding SOPs",
                ].map((item, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-xl p-4 shadow-md border border-orange-200"
                  >
                    <CheckCircle className="h-6 w-6 text-green-500 mb-2" />
                    <p className="font-medium text-neutral-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mb-16">
            <h3 className="text-3xl lg:text-4xl font-bold text-center text-neutral-900 mb-12">
              Available For:
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {industryPacks.map((pack, index) => (
                <Card
                  key={index}
                  className="border-2 border-neutral-200 hover:border-orange-300 hover:shadow-xl transition-all duration-300 bg-white transform hover:-translate-y-1"
                >
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-orange-100 to-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <pack.icon className="h-8 w-8 text-orange-600" />
                    </div>
                    <h4 className="text-xl font-bold text-neutral-900">
                      {pack.name}
                    </h4>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="text-center bg-gradient-to-r from-green-100 to-emerald-100 rounded-2xl p-8 max-w-3xl mx-auto border border-green-200">
            <Rocket className="h-12 w-12 text-green-600 mx-auto mb-4" />
            <h3 className="text-2xl lg:text-3xl font-bold text-green-600 mb-4">
              These are ready in 72 hours.
            </h3>
            <p className="text-xl text-neutral-700 font-semibold">
              Just plug, play and scale.
            </p>
          </div>
        </div>
      </section>

      {/* Section 6: Why Customers Love Us */}
      <section className="py-20 bg-gradient-to-br from-yellow-50 to-orange-50">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-6xl font-bold text-neutral-900 mb-6">
              Real Businesses. Real Wins.
            </h2>
            <p className="text-2xl lg:text-3xl text-orange-600 font-semibold">
              A Few Stories That Speak Volumes:
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="border-2 border-orange-200 shadow-xl bg-white hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <CardContent className="p-8">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, starIndex) => (
                      <Star
                        key={starIndex}
                        className="h-5 w-5 text-yellow-400 fill-current"
                      />
                    ))}
                  </div>
                  <blockquote className="text-lg text-neutral-700 mb-6 leading-relaxed italic">
                    "{testimonial.quote}"
                  </blockquote>
                  <div className="border-t border-neutral-200 pt-4">
                    <p className="font-bold text-neutral-900">
                      {testimonial.name}
                    </p>
                    <p className="text-orange-600 font-medium">
                      {testimonial.role}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

        </div>
      </section>

      {/* Section 7: Compare Us */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-6xl font-bold text-neutral-900 mb-6">
              We Are Not Just Another Bot. We Are Wise.
            </h2>
          </div>

          {/* Responsive Scrollable Table */}
          <div className="w-full overflow-x-auto">
            <div className="min-w-[800px] max-w-6xl mx-auto">
              <div className="bg-white rounded-2xl shadow-2xl border border-neutral-200 overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
                    <th className="text-left p-6 text-lg font-bold">Feature</th>
                    <th className="text-center p-6 text-lg font-bold">
                      The Wise Parrot
                    </th>
                    <th className="text-center p-6 text-lg font-bold">
                      WhatsApp CRMs
                    </th>
                    <th className="text-center p-6 text-lg font-bold">
                      AI Bot Tools
                    </th>
                    <th className="text-center p-6 text-lg font-bold">
                      Freelancers
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonFeatures.map((row, index) => (
                    <tr
                      key={index}
                      className={index % 2 === 0 ? "bg-neutral-50" : "bg-white"}
                    >
                      <td className="p-3 sm:p-4 lg:p-6 font-medium text-neutral-900 text-sm sm:text-base whitespace-nowrap">
                        {row.feature}
                      </td>
                      <td className="text-center p-3 sm:p-4 lg:p-6">
                        {row.wiseParrot === true ? (
                          <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 text-green-500 mx-auto" />
                        ) : (row.wiseParrot as unknown as string) ===
                          "partial" ? (
                          <span className="text-yellow-500 font-bold text-lg sm:text-xl">⚠️</span>
                        ) : (
                          <X className="h-5 w-5 sm:h-6 sm:w-6 text-red-500 mx-auto" />
                        )}
                      </td>
                      <td className="text-center p-3 sm:p-4 lg:p-6">
                        {row.whatsAppCRM === true ? (
                          <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 text-green-500 mx-auto" />
                        ) : row.whatsAppCRM === "partial" ? (
                          <span className="text-yellow-500 font-bold text-lg sm:text-xl">
                            ⚠���
                          </span>
                        ) : (
                          <X className="h-5 w-5 sm:h-6 sm:w-6 text-red-500 mx-auto" />
                        )}
                      </td>
                      <td className="text-center p-3 sm:p-4 lg:p-6">
                        {row.aiBots === true ? (
                          <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 text-green-500 mx-auto" />
                        ) : row.aiBots === "partial" ? (
                          <span className="text-yellow-500 font-bold text-lg sm:text-xl">⚠️</span>
                        ) : (
                          <X className="h-5 w-5 sm:h-6 sm:w-6 text-red-500 mx-auto" />
                        )}
                      </td>
                      <td className="text-center p-3 sm:p-4 lg:p-6">
                        {row.freelancers === true ? (
                          <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 text-green-500 mx-auto" />
                        ) : row.freelancers === "partial" ? (
                          <span className="text-yellow-500 font-bold text-lg sm:text-xl">⚠️</span>
                        ) : (
                          <X className="h-5 w-5 sm:h-6 sm:w-6 text-red-500 mx-auto" />
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              </div>
            </div>
          </div>

          {/* Mobile Scroll Hint */}
          <div className="text-center mt-4 lg:hidden">
            <p className="text-sm text-neutral-500 italic">
              ← Swipe left to see more →
            </p>
          </div>
        </div>
      </section>

      {/* Pricing section removed as requested */}

      {/* Enhanced Footer */}
      <EnhancedFooter />
    </div>
  );
}
