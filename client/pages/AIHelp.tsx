import { useState } from "react";
import {
  MessageCircle,
  Send,
  Bot,
  User,
  Sparkles,
  Brain,
  Lightbulb,
  Zap,
  Star,
  Clock,
  CheckCircle,
} from "lucide-react";
import Navigation from "@/components/Navigation";
import EnhancedFooter from "@/components/EnhancedFooter";
import { Button } from "@/components/ui/button";
import { openAIService } from "@/services/openai";

interface Message {
  id: number;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

// Component to format text with engaging emoji support and visual styling
const FormattedMessage = ({ text }: { text: string }) => {
  // Validate props
  if (!text || typeof text !== "string") {
    return <div className="text-gray-500 italic">Invalid message content</div>;
  }
  const formatText = (text: string) => {
    // Sanitize input to prevent HTML injection
    const sanitizedText = text
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#x27;");

    return sanitizedText
      .replace(
        /\*\*(.*?)\*\*/g,
        '<strong class="font-semibold text-gray-900 bg-gradient-to-r from-orange-100 to-red-100 px-2 py-1 rounded-md">$1</strong>',
      )
      .replace(
        /• (.*?)(?=\n|$)/g,
        '<div class="flex items-start space-x-2 my-1 hover:bg-orange-50 transition-colors duration-200 p-1 rounded"><span class="text-orange-500 font-bold">•</span><span>$1</span></div>',
      )
      .replace(
        /✅ (.*?)(?=\n|$)/g,
        '<div class="flex items-start space-x-2 my-1 bg-green-50 border border-green-200 rounded-lg p-2 hover:shadow-md transition-all duration-200"><span class="text-green-500">✅</span><span class="font-medium text-green-800">$1</span></div>',
      )
      .replace(
        /❌ (.*?)(?=\n|$)/g,
        '<div class="flex items-start space-x-2 my-1 bg-red-50 border border-red-200 rounded-lg p-2"><span class="text-red-500">❌</span><span class="font-medium text-red-800">$1</span></div>',
      )
      .replace(
        /⭐ (.*?)(?=\n|$)/g,
        '<div class="flex items-start space-x-2 my-1 bg-yellow-50 border border-yellow-200 rounded-lg p-2 hover:shadow-md transition-all duration-200"><span class="text-yellow-500">⭐</span><span class="font-medium text-yellow-800">$1</span></div>',
      )
      .replace(
        /🚀 (.*?)(?=\n|$)/g,
        '<div class="flex items-start space-x-2 my-1 bg-blue-50 border border-blue-200 rounded-lg p-2 hover:shadow-md transition-all duration-200"><span class="text-blue-500">🚀</span><span class="font-medium text-blue-800">$1</span></div>',
      )
      .replace(
        /💡 (.*?)(?=\n|$)/g,
        '<div class="flex items-start space-x-2 my-1 bg-amber-50 border border-amber-200 rounded-lg p-2 hover:shadow-md transition-all duration-200"><span class="text-amber-500">💡</span><span class="font-medium text-amber-800">$1</span></div>',
      )
      .replace(
        /🔥 (.*?)(?=\n|$)/g,
        '<div class="flex items-start space-x-2 my-1 bg-orange-50 border border-orange-200 rounded-lg p-2 hover:shadow-md transition-all duration-200"><span class="text-orange-500">🔥</span><span class="font-medium text-orange-800">$1</span></div>',
      )
      .replace(
        /💎 (.*?)(?=\n|$)/g,
        '<div class="flex items-start space-x-2 my-1 bg-purple-50 border border-purple-200 rounded-lg p-2 hover:shadow-md transition-all duration-200"><span class="text-purple-500">💎</span><span class="font-medium text-purple-800">$1</span></div>',
      )
      .replace(
        /(\d+)���⃣ (.*?)(?=\n|$)/g,
        '<div class="flex items-start space-x-3 my-2 hover:bg-gradient-to-r hover:from-orange-50 hover:to-red-50 transition-all duration-300 p-2 rounded-lg"><span class="bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold shadow-lg">$1</span><span class="font-semibold text-gray-800">$2</span></div>',
      )
      .replace(
        /🏢 (.*?)(?=\n|$)/g,
        '<div class="bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-400 pl-4 py-2 my-2 rounded-r-lg shadow-sm"><span class="text-blue-700 font-semibold">🏢 $1</span></div>',
      )
      .replace(
        /⚡ (.*?)(?=\n|$)/g,
        '<div class="flex items-start space-x-2 my-1 bg-gradient-to-r from-yellow-50 to-orange-50 p-2 rounded-lg border border-yellow-200"><span class="text-yellow-500 animate-bounce">⚡</span><span class="font-medium text-yellow-800">$1</span></div>',
      )
      .replace(
        /📊 (.*?)(?=\n|$)/g,
        '<div class="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg p-3 my-2 shadow-sm hover:shadow-md transition-all duration-200"><span class="text-green-700 font-semibold">📊 $1</span></div>',
      )
      .replace(
        /🎯 (.*?)(?=\n|$)/g,
        '<div class="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-lg p-3 my-2 shadow-sm hover:shadow-md transition-all duration-200"><span class="text-indigo-700 font-semibold">🎯 $1</span></div>',
      )
      .replace(
        /📈 (.*?)(?=\n|$)/g,
        '<div class="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-lg p-3 my-2 shadow-sm hover:shadow-md transition-all duration-200"><span class="text-purple-700 font-semibold">📈 $1</span></div>',
      )
      .replace(
        /🎁 (.*?)(?=\n|$)/g,
        '<div class="bg-gradient-to-r from-pink-50 to-rose-50 border border-pink-200 rounded-lg p-2 my-1 shadow-sm hover:shadow-md transition-all duration-200"><span class="text-pink-700 font-semibold">�� $1</span></div>',
      )
      .replace(
        /💰 (.*?)(?=\n|$)/g,
        '<div class="bg-gradient-to-r from-green-50 to-teal-50 border border-green-200 rounded-lg p-2 my-1 shadow-sm hover:shadow-md transition-all duration-200"><span class="text-green-700 font-semibold">💰 $1</span></div>',
      )
      .replace(
        /🔗 (.*?)(?=\n|$)/g,
        '<div class="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-lg p-2 my-1 shadow-sm hover:shadow-md transition-all duration-200"><span class="text-blue-700 font-semibold">🔗 $1</span></div>',
      )
      .replace(
        /🆘 (.*?)(?=\n|$)/g,
        '<div class="bg-gradient-to-r from-red-50 to-pink-50 border border-red-200 rounded-lg p-2 my-1 shadow-sm hover:shadow-md transition-all duration-200"><span class="text-red-700 font-semibold">🆘 $1</span></div>',
      )
      .replace(
        /🏭 (.*?)(?=\n|$)/g,
        '<div class="bg-gradient-to-r from-gray-50 to-slate-50 border border-gray-200 rounded-lg p-2 my-1 shadow-sm hover:shadow-md transition-all duration-200"><span class="text-gray-700 font-semibold">🏭 $1</span></div>',
      )
      .replace(/\n\n/g, '<div class="my-4"></div>')
      .replace(/\n/g, "<br>");
  };

  return (
    <div
      className="formatted-message"
      dangerouslySetInnerHTML={{
        __html: formatText(text),
      }}
    />
  );
};

export default function AIHelp() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: Date.now() - 1000,
      text: `**👋 Welcome to The Wise Parrot Assistant!**

**Ready to transform your productivity?** I'm your intelligent AI guide!

**I'm here to help you with:**
• **Workflow Automation** - Setup, optimization & best practices
• **AI Features** - Capabilities, implementation and configuration
• **Industry Templates** - Ready-to-use solutions for your business
• **Getting Started** - Onboarding, tutorials and first steps
• **Integrations** - Connect tools and data synchronization
• **Pricing & Plans** - Feature comparisons and recommendations

✅ **Save time** with intelligent automation
✅ **Boost productivity** with AI-powered workflows
✅ **Scale your business** efficiently

**Key Features:**
• **Smart AI Responses** - Get instant, personalized help
• **Free Templates** - Industry-specific solutions ready to deploy
• **Quick Setup** - Book demo in under 5 minutes

**💡 Pro Tip:** Use the buttons above for common questions or ask me anything specific!

What would you like to explore first?`,
      isBot: true,
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const quickActions = [
    {
      icon: Zap,
      title: "Workflow Automation",
      description: "Transform tasks into automated workflows",
      query: "Show me workflow automation examples",
    },
    {
      icon: Brain,
      title: "AI Features",
      description: "Discover powerful AI capabilities",
      query: "What AI features are available?",
    },
    {
      icon: Lightbulb,
      title: "Industry Templates",
      description: "Ready-to-use templates for your business",
      query: "Show me industry templates",
    },
    {
      icon: Star,
      title: "Getting Started",
      description: "Quick setup guide and onboarding help",
      query: "Help me book demo",
    },
  ];

  const handleSendMessage = async (text: string) => {
    if (!text || typeof text !== "string" || !text.trim()) return;

    // Prevent spam by limiting message length
    if (text.length > 1000) {
      console.warn("Message too long, truncating");
      text = text.substring(0, 1000);
    }

    // Add user message
    const userMessage: Message = {
      id: Date.now(),
      text: text,
      isBot: false,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    try {
      // Get AI response from OpenAI with detailed context
      const enhancedPrompt = `You are a helpful assistant for The Wise Parrot platform. Provide well-structured, systematic responses using the following formatting:

**Format Guidelines:**
- Use **bold text** for important headings and key points
- Use bullet points (•) for features and benefits
- Use numbered steps (1️⃣, 2️⃣, etc.) for processes
- Use checkmarks (✅) for benefits and confirmations
- Use emojis strategically for visual organization
- Structure responses with clear sections and spacing

Focus on being genuinely helpful with organized, scannable information rather than promotional content.`;

      // Create conversation history for better context
      const conversationHistory = messages
        .slice(-6)
        .map((msg) => msg.text)
        .filter((text) => text && text.trim().length > 0); // Filter out empty messages

      const botResponse = await openAIService.generateResponse(
        "The Wise Parrot Platform",
        text,
        conversationHistory,
        enhancedPrompt,
      );

      // Validate response
      if (
        !botResponse ||
        typeof botResponse !== "string" ||
        botResponse.trim().length === 0
      ) {
        console.warn(
          "Empty or invalid response from AI service, using fallback",
        );
        throw new Error("Invalid response from AI service");
      }

      const botMessage: Message = {
        id: Date.now() + 1,
        text: botResponse,
        isBot: true,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.info(
        "Using fallback response due to AI service issue:",
        error instanceof Error ? error.message : String(error),
      );
      // Fallback to mock response if API fails
      const fallbackResponse = generateAIResponse(text);
      const botMessage: Message = {
        id: Date.now() + 2,
        text: fallbackResponse,
        isBot: true,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const generateAIResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();

    if (input.includes("workflow") || input.includes("automat")) {
      return `**🔄 Workflow Automation Capabilities**

**Get ready to automate your business processes efficiently!**

**Key Features:**
• **Smart Automation** - Let AI handle repetitive tasks while you focus on strategic work
• **Seamless Integrations** - Connect all your tools and data sources
• **AI-Powered Optimization** - Continuously improves and learns
• **Drag & Drop Builder** - Easy-to-use visual workflow designer

**Benefits:**
✅ **Save 80% of Your Time** - Focus on high-value activities
✅ **Eliminate Human Errors** - Consistent, accurate results
✅ **Smart Insights** - AI reveals hidden patterns and opportunities
✅ **Reduce Stress** - Automate repetitive work

**Popular Automations:**
• **Email Management** - Auto-sort, respond and organize
• **Report Generation** - Automated data collection and reporting
• **Data Entry** - Eliminate repetitive typing tasks
• **Smart Notifications** - Priority-based alert system

💡 **Impact:** Our users save an average of 15 hours per week on routine tasks.

Ready to see automation examples for your industry?`;
    }

    if (input.includes("ai") || input.includes("artificial")) {
      return `**AI Features & Capabilities**

**Welcome to intelligent automation!**

**🔮 Mind-Blowing AI Technologies:**
• 🗣️ **Natural Language Magic** - AI that actually GETS what you're saying!
• 🔮 **Crystal Ball Analytics** - Predict the future with scary accuracy!
• 📄 **Document Genius** - Reads and understands docs faster than humans!
• 🎯 **Smart Decision Maker** - Like having a genius consultant 24/7!
• 🧠 **Learning Machine** - Gets smarter every single day!

**🚀 How Our AI Works Its Magic:**
1️⃣ 👀 **Study Phase**: AI watches and learns your team's superpowers
2️⃣ ⚡ **Optimization Phase**: Suggests improvements that blow your mind
3️⃣ �� **Evolution Phase**: Becomes your personalized productivity monster!

**🎊 Incredible Results:**
📈 **70% Productivity Explosion** - Your team becomes unstoppable!
🎯 **99% Better Decisions** - Say goodbye to guesswork forever!
🚀 **10x Faster Processing** - What took hours now takes minutes!
💎 **Effortless Excellence** - Quality work without the stress!

🔥 **AI Features That Will Blow Your Mind:**
💡 **Smart Suggestions** - AI predicts what you need before you ask!
🎨 **Creative Assistant** - Helps brainstorm and generate ideas!
📊 **Instant Analytics** - Real-time insights that amaze!
🛡️ **Error Prevention** - Catches mistakes before they happen!

🎉 **Which AI superpower would you like to explore first?** 🎉`;
    }

    if (input.includes("start") || input.includes("begin")) {
      return `**������ Your Amazing Journey Starts HERE! 🎉🚀**

⚡ **Ready to become a productivity SUPERHERO in just 5 minutes?** ⚡

**🎯 Super-Simple Setup Journey:**
1️⃣ 📝 **Sign Up Magic**: Create your FREE account (no credit card needed!)
2️⃣ 🔗 **Connect Everything**: Link ALL your favorite tools in seconds!
3️⃣ 🎨 **Pick Your Power**: Choose from 50+ amazing templates!
4️⃣ ���️ **Make It Yours**: Customize like a pro with our easy tools!
5️⃣ 🚀 **LAUNCH TIME**: Watch your first workflow come alive!

**🎁 Incredible Welcome Package:**
✅ 🚀 **Instant Setup** - Get started in minutes, pure awesomeness!
✅ 👨‍�� **Personal Success Coach** - We'll hold your hand through setup!
✅ �� **50+ Ready Templates** - Industry-specific magic at your fingertips!
✅ 🎥 **Pro Training Videos** - Become a master in minutes!
✅ 📞 **VIP Support Line** - Get help from our friendly experts!

�� **Bonus Surprises:**
�� **Free Premium Features** during trial
🎊 **Exclusive Templates** not available anywhere else
⚡ **Lightning Setup** - Most users go live in under 3 minutes!
🏆 **Success Guarantee** - We'll make sure you succeed!

🎯 **Fun Fact:** 95% of our users say "Why didn't I start sooner?!"

🎉 **Ready to transform your life? Want me to be your personal setup guide?** 🎉`;
    }

    if (input.includes("price") || input.includes("cost")) {
      return `**💰 Pricing Plans**

**🆓 Free Tier**
• Up to 3 workflows
• Basic automation features
• 5GB storage
• Community support

**⭐ Professional ($29/month)**
• Unlimited workflows
• Advanced AI features
• 100GB storage
• Priority email support
• Team collaboration tools

**🏢 Enterprise (Custom)**
• Custom integrations
• Dedicated support
• Advanced security
• SLA guarantees
• Volume discounts

**Ready to Get Started?**
🎁 **Complete Setup Support** - We'll help you every step of the way
🎁 **Premium Templates** - Industry-specific solutions ready to deploy

Would you like help getting started with your business automation?`;
    }

    if (input.includes("productivity") || input.includes("efficient")) {
      return `**📈 Productivity Optimization Tips**

**Top 5 Strategies:**
1️⃣ **Automate First**: Start with your most repetitive tasks
   • Email sorting and responses
   • Data entry and reporting
   • File organization and backups

2️⃣ **Use AI Insights**: Let data guide your decisions
   • Performance analytics
   ��� Trend predictions
   • Resource optimization

3️⃣ **Smart Notifications**: Reduce interruptions
   • Priority-based alerts
   • Batched updates
   • Focus time protection

4️⃣ **Team Collaboration**: Streamline communication
   • Automated status updates
   • Progress tracking
   • Resource sharing

5️⃣ **Performance Tracking**: Measure and improve
   • Time savings metrics
   • Efficiency reports
   • ROI analysis

**Expected Results:**
📊 **50-80% time savings** on routine tasks
🎯 **Better focus** on high-value work
📈 **Measurable productivity gains** within 30 days

Which area would you like to focus on improving first?`;
    }

    if (input.includes("integrate") || input.includes("connect")) {
      return `**🔗 Integration Capabilities**

**Popular Integrations (100+ tools):**

**📧 Communication**
• Slack, Microsoft Teams, Discord
• Gmail, Outlook, Zoom

**📊 Productivity**
• Google Workspace, Microsoft 365
• Trello, Asana, Monday.com
• Notion, Airtable

**💼 Business Tools**
• Salesforce, HubSpot, Pipedrive
• QuickBooks, Stripe, PayPal
• Shopify, WooCommerce

**🔧 Developer Tools**
• GitHub, GitLab, Jira
• AWS, Azure, Google Cloud

**How It Works:**
1️⃣ **One-Click Setup**: Connect apps instantly
2️⃣ **Smart Mapping**: AI automatically links data fields
3️⃣ **Real-Time Sync**: Keep everything updated
4️⃣ **Intelligent Workflows**: Create cross-platform automations

**Benefits:**
✅ **No Manual Data Entry**: Information flows automatically
✅ **Single Source of Truth**: All tools stay synchronized
✅ **Reduced Errors**: Eliminate copy-paste mistakes

What tools would you like to connect?`;
    }

    if (input.includes("support") || input.includes("help")) {
      return `**🆘 Support & Assistance**

**Support Channels:**

**💬 WhatsApp Chat**
• Available 24/7
• Instant responses
• Technical troubleshooting

**📧 Email Support**
• Response within 2 hours
• Detailed problem resolution
• Follow-up assistance

**📞 Video Consultations**
�� Screen sharing sessions
• Personalized guidance
• Strategy planning

**📚 Self-Service Resources**
• Comprehensive knowledge base
• Video tutorials and guides
• Community forum with 10k+ members

**Enterprise Support:**
🏢 **Dedicated Account Manager**
���� **Priority Phone Support**
🏢 **Custom Training Sessions**
🏢 **SLA Guarantees**

**Response Times:**
⚡ **WhatsApp Chat**: Immediate
⚡ **Email**: <2 hours
⚡ **Enterprise**: <30 minutes

What type of support do you need right now?`;
    }

    if (input.includes("template") || input.includes("industry")) {
      return `**🏭 Industry Templates**

**Available Templates:**

**🏢 Business & Finance**
• CRM automation
• Invoice processing
• Financial reporting
�� Lead management

**🛒 E-commerce**
• Order processing
• Inventory management
• Customer service
• Marketing automation

**🏥 Healthcare**
• Patient scheduling
• Records management
• Billing automation
• Compliance tracking

**🎓 Education**
• Student enrollment
• Grade management
• Communication automation
• Resource allocation

**🏭 Manufacturing**
• Supply chain optimization
• Quality control
• Production scheduling
• Maintenance tracking

**🎯 Marketing**
• Campaign management
• Social media automation
• Lead nurturing
• Analytics reporting

**Template Features:**
✅ **Pre-configured**: Ready to use in minutes
✅ **Customizable**: Adapt to your specific needs
✅ **Best Practices**: Built by industry experts
✅ **Regular Updates**: New templates added monthly

Which industry template interests you most?`;
    }

    // Default response
    return `**👋 Welcome to The Wise Parrot Assistant**

**I can help you with:**

**🔄 Workflow Automation**
• Setup and configuration
• Process optimization
• Integration guidance

**�� AI Features**
• Capabilities overview
• Implementation tips
• Best practices

**🚀 Getting Started**
• Account setup
• First workflow creation
• Training resources

**💰 Pricing & Plans**
• Feature comparisons
• Cost calculations
• Custom solutions

**🔗 Integrations**
• Tool connections
• Data synchronization
• API documentation

**📞 Support**
• Technical assistance
• Training sessions
• Community resources

**Next Steps:**
Could you tell me more about your specific needs or challenges? I'd be happy to provide personalized recommendations tailored to your situation.`;
  };

  const handleQuickAction = (query: string) => {
    handleSendMessage(query);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50">
      <style>{`
        .formatted-message strong {
          color: #1f2937;
          font-weight: 600;
        }
        .formatted-message .my-1 {
          margin: 0.25rem 0;
        }
        .formatted-message .my-2 {
          margin: 0.5rem 0;
        }
        .formatted-message .my-3 {
          margin: 0.75rem 0;
        }
        .formatted-message .my-4 {
          margin: 1rem 0;
        }
        .formatted-message div {
          line-height: 1.5;
        }
        .animate-bounce {
          animation: bounce 1s infinite;
        }
        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        @keyframes bounce {
          0%, 100% {
            transform: translateY(-25%);
            animation-timing-function: cubic-bezier(0.8,0,1,1);
          }
          50% {
            transform: none;
            animation-timing-function: cubic-bezier(0,0,0.2,1);
          }
        }
        @keyframes pulse {
          50% {
            opacity: .5;
          }
        }
        .group:hover .group-hover\\:animate-bounce {
          animation: bounce 0.5s infinite;
        }
        .group:hover .group-hover\\:animate-pulse {
          animation: pulse 1s infinite;
        }
      `}</style>
      <Navigation />
      <div className="pt-24 pb-28">
        <div className="container mx-auto px-4 lg:px-6">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="absolute inset-0 bg-orange-200/30 rounded-full blur-xl animate-pulse"></div>
                <div className="relative w-20 h-20 bg-gradient-to-br from-orange-100/60 to-red-100/40 backdrop-blur-md rounded-full border-4 border-orange-200/60 shadow-2xl overflow-hidden">
                  <img
                    src="https://cdn.builder.io/api/v1/image/assets%2Fc6ae08b9a99c481b9453a29745a0b6b7%2F5a4e88d2b8a740d7987f96abfcf9ac10?format=webp&width=800"
                    alt="The Wise Parrot"
                    className="w-full h-full object-cover scale-90"
                  />
                </div>
              </div>
            </div>

            <h1 className="text-4xl lg:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                The Wise Parrot Assistant
              </span>
            </h1>
            <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
              Get instant help from our intelligent The Wise Parrot assistant. Ask questions,
              get guidance and discover how to maximize your productivity.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            {/* Quick Actions */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickAction(action.query)}
                  className="bg-white/60 backdrop-blur-lg border border-orange-200/50 rounded-xl p-4 text-left hover:bg-gradient-to-r hover:from-orange-50 hover:to-red-50 hover:shadow-xl hover:border-orange-300 transition-all duration-300 hover:scale-110 hover:-translate-y-1 group"
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 group-hover:animate-bounce transition-all duration-300 shadow-lg">
                    <action.icon className="h-6 w-6 text-white group-hover:animate-pulse" />
                  </div>
                  <h3 className="font-bold text-neutral-900 mb-2 group-hover:text-orange-600 transition-colors duration-300">
                    {action.title}
                  </h3>
                  <p className="text-sm text-neutral-600 group-hover:text-neutral-700 transition-colors duration-300">
                    {action.description}
                  </p>
                </button>
              ))}
            </div>

            {/* Chat Interface */}
            <div className="bg-white/70 backdrop-blur-lg border border-orange-200/50 rounded-2xl shadow-xl overflow-hidden">
              {/* Chat Header */}
              <div className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 p-4 relative overflow-hidden">
                {/* Animated background effects */}
                <div className="absolute inset-0 bg-gradient-to-r from-orange-400/20 via-red-400/20 to-pink-400/20"></div>
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400"></div>

                <div className="flex items-center space-x-3 relative z-10">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center shadow-lg">
                    <Bot className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-lg flex items-center">
                      The Wise Parrot AI
                      <span className="ml-2 text-yellow-300">✨</span>
                    </h3>
                    <div className="flex items-center text-white/90 text-sm font-medium">
                      <div className="w-3 h-3 bg-green-400 rounded-full mr-2 shadow-md"></div>
                      Online & Ready to Help!
                    </div>
                  </div>
                  <div className="ml-auto">
                    <div className="bg-white/20 rounded-full px-3 py-1 text-xs text-white font-semibold">
                      AI ACTIVE
                    </div>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="h-96 overflow-y-auto p-4 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.isBot ? "justify-start" : "justify-end"}`}
                  >
                    <div className="flex items-start space-x-2 max-w-xs lg:max-w-md">
                      {message.isBot && (
                        <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center flex-shrink-0">
                          <Bot className="h-4 w-4 text-white" />
                        </div>
                      )}

                      <div
                        className={`px-4 py-3 rounded-2xl ${
                          message.isBot
                            ? "bg-white border border-orange-200/50"
                            : "bg-gradient-to-r from-orange-500 to-red-500 text-white"
                        }`}
                      >
                        <div className="text-sm leading-relaxed">
                          <FormattedMessage text={message.text} />
                        </div>
                        <div
                          className={`text-xs mt-2 ${
                            message.isBot ? "text-neutral-500" : "text-white/70"
                          }`}
                        >
                          {message.timestamp instanceof Date
                            ? message.timestamp.toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit",
                              })
                            : "Invalid time"}
                        </div>
                      </div>

                      {!message.isBot && (
                        <div className="w-8 h-8 bg-neutral-600 rounded-full flex items-center justify-center flex-shrink-0">
                          <User className="h-4 w-4 text-white" />
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                {/* Typing Indicator */}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="flex items-start space-x-2">
                      <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center">
                        <Bot className="h-4 w-4 text-white" />
                      </div>
                      <div className="bg-white border border-orange-200/50 px-4 py-3 rounded-2xl">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce delay-100"></div>
                          <div className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce delay-200"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Input */}
              <div className="border-t border-orange-200/50 p-4 bg-gradient-to-r from-orange-50/50 to-red-50/50">
                <div className="flex space-x-3">
                  <div className="flex-1 relative">
                    <input
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          handleSendMessage(inputValue);
                        }
                      }}
                      placeholder="Ask me anything about The Wise Parrot..."
                      className="w-full px-4 py-3 bg-white/80 border-2 border-orange-200/50 rounded-lg focus:outline-none focus:ring-4 focus:ring-orange-300/50 focus:border-orange-400 transition-all duration-300 hover:border-orange-300 hover:shadow-md text-gray-800 placeholder-gray-500"
                    />
                    <div className="absolute right-3 top-3 text-orange-400">
                      💬
                    </div>
                  </div>
                  <Button
                    onClick={() => handleSendMessage(inputValue)}
                    className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 hover:from-orange-600 hover:via-red-600 hover:to-pink-600 text-white px-6 py-3 rounded-lg hover:scale-105 hover:shadow-lg transition-all duration-300 group"
                  >
                    <Send className="h-5 w-5 group-hover:animate-bounce" />
                    <span className="ml-2 hidden sm:inline font-semibold">
                      Send ✨
                    </span>
                  </Button>
                </div>
                <div className="flex justify-center mt-2">
                  <div className="text-xs text-orange-600 font-medium flex items-center">
                    <span>⚡</span>
                    <span className="ml-1">
                      Powered by super-intelligent AI
                    </span>
                    <span className="ml-1">🚀</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <div className="bg-gradient-to-br from-white/60 to-orange-50/60 backdrop-blur-lg border border-orange-200/50 rounded-xl p-6 text-center hover:scale-105 hover:shadow-xl transition-all duration-300 group">
                <div className="relative">
                  <Clock className="h-10 w-10 text-orange-600 mx-auto mb-3 group-hover:animate-spin transition-all duration-300" />
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full animate-pulse"></div>
                </div>
                <h3 className="font-bold text-neutral-900 mb-2 text-lg">
                  24/7 Support Available
                </h3>
                <p className="text-sm text-neutral-600 font-medium">
                  Get instant help anytime, anywhere with our dedicated support
                  team
                </p>
              </div>

              <div className="bg-gradient-to-br from-white/60 to-purple-50/60 backdrop-blur-lg border border-purple-200/50 rounded-xl p-6 text-center hover:scale-105 hover:shadow-xl transition-all duration-300 group">
                <Sparkles className="h-10 w-10 text-purple-600 mx-auto mb-3 group-hover:animate-pulse transition-all duration-300" />
                <h3 className="font-bold text-neutral-900 mb-2 text-lg">
                  Smart AI Responses
                </h3>
                <p className="text-sm text-neutral-600 font-medium">
                  Intelligent, context-aware answers tailored to your specific
                  needs
                </p>
              </div>

              <div className="bg-gradient-to-br from-white/60 to-green-50/60 backdrop-blur-lg border border-green-200/50 rounded-xl p-6 text-center hover:scale-105 hover:shadow-xl transition-all duration-300 group">
                <CheckCircle className="h-10 w-10 text-green-600 mx-auto mb-3 group-hover:animate-bounce transition-all duration-300" />
                <h3 className="font-bold text-neutral-900 mb-2 text-lg">
                  Instant Solutions
                </h3>
                <p className="text-sm text-neutral-600 font-medium">
                  Quick, accurate answers to help you solve problems efficiently
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <EnhancedFooter />
    </div>
  );
}
