import { useState, useEffect } from "react";
import {
  X,
  Download,
  Eye,
  Play,
  Zap,
  MessageCircle,
  Send,
  Bot,
  User,
  Sparkles,
  Brain,
  Mic,
  Phone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { getRealEstateChatResponse } from "./CleanChatResponses";

interface TemplatePreviewProps {
  isOpen: boolean;
  onClose: () => void;
  template: {
    id: number;
    title: string;
    description: string;
    category: string;
    industry: string;
    previewImage: string;
    features: string[];
    estimatedTime: string;
    difficulty: string;
  };
}

interface ChatMessage {
  id: number;
  sender: "bot" | "user";
  message: string;
  timestamp: string;
}

export default function TemplatePreview({
  isOpen,
  onClose,
  template,
}: TemplatePreviewProps) {
  const [activeTab, setActiveTab] = useState("preview");
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isAIThinking, setIsAIThinking] = useState(false);
  const [showQuickReplies, setShowQuickReplies] = useState(false);
  const [currentQuickReplies, setCurrentQuickReplies] = useState<string[]>([]);

  // AI-driven chatbot state management
  const [chatState, setChatState] = useState("greeting");
  const [conversationHistory, setConversationHistory] = useState<string[]>([]);
  const [userPreferences, setUserPreferences] = useState({
    location: "",
    budget: "",
    configuration: "",
    propertyInterest: "",
    name: "",
    phone: "",
    email: "",
  });
  const [leadScore, setLeadScore] = useState(0);
  const [aiInsights, setAiInsights] = useState<string[]>([]);

  // AI Intelligence Functions
  const calculateLeadScore = (userInput: string, currentPrefs: any) => {
    let score = leadScore;

    // Increase score based on engagement
    if (userInput.length > 10) score += 5;
    if (userInput.includes("interested") || userInput.includes("yes"))
      score += 10;
    if (userInput.includes("budget") || userInput.includes("price"))
      score += 15;
    if (userInput.includes("book") || userInput.includes("visit")) score += 25;
    if (userInput.match(/\d+/)) score += 10; // Contains numbers

    setLeadScore(Math.min(score, 100));
    return score;
  };

  const generateAIInsight = (userInput: string, state: string) => {
    const insights = [];

    if (userInput.includes("urgent") || userInput.includes("asap")) {
      insights.push("🚨 High-priority lead - showing urgency");
    }
    if (userInput.includes("family") || userInput.includes("kids")) {
      insights.push("👨‍👩‍👧‍👦 Family-oriented buyer - emphasize schools and safety");
    }
    if (userInput.includes("investment") || userInput.includes("roi")) {
      insights.push(
        "💰 Investment buyer - focus on appreciation and rental yield",
      );
    }
    if (userInput.length > 50) {
      insights.push(
        "💬 Highly engaged - detailed responses indicate serious interest",
      );
    }

    setAiInsights((prev) => [...prev.slice(-2), ...insights]);
  };

  const getQuickReplies = (state: string) => {
    switch (state) {
      case "greeting":
        return ["Find My Dream Property", "About Us", "Talk To Expert"];
      case "location":
        return ["Hinjewadi", "Baner", "Kharadi", "Pune Airport"];
      case "budget":
        return ["80L-90L", "90L-1 Cr", "1 Cr+", "Custom Budget"];
      case "configuration":
        return ["1BHK", "2BHK", "3BHK", "4BHK+"];
      case "property_selection":
        return ["Show Details", "More Options", "Book Visit"];
      default:
        return [];
    }
  };

  // Get initial greeting message with AI enhancement
  const getInitialMessage = () => {
    const quickReplies = getQuickReplies("greeting");
    setCurrentQuickReplies(quickReplies);
    setShowQuickReplies(true);

    if (template.industry === "Real Estate") {
      return {
        id: 1,
        sender: "bot" as const,
        message: `Hello! 👋 I'm your <strong>AI-powered property assistant</strong>

<strong>Welcome to The Dream Homes</strong> your trusted partner in smart property choices! 🏡

<strong>With 5+ years of experience, we help you:</strong>
✅ Your perfect home is just a choice away
✅ Invest with confidence and clarity
✅ Get expert, honest guidance

Let's make your real estate journey <strong>simple, smart and successful</strong>.

🎯 <strong>AI Feature:</strong> I learn from your preferences to show you the most relevant properties!`,
        timestamp: new Date().toLocaleTimeString(),
      };
    }
    return {
      id: 1,
      sender: "bot" as const,
      message:
        "👋 Welcome! I'm your AI-powered assistant. How can I help you today? ✨",
      timestamp: new Date().toLocaleTimeString(),
    };
  };

  // Initialize chat with AI-enhanced greeting
  useEffect(() => {
    if (activeTab === "preview" && isOpen) {
      setChatMessages([getInitialMessage()]);
      setChatState("greeting");
      setUserPreferences({
        location: "",
        budget: "",
        configuration: "",
        propertyInterest: "",
        name: "",
        phone: "",
        email: "",
      });
      setLeadScore(0);
      setAiInsights([]);
      setConversationHistory([]);
    }
  }, [activeTab, isOpen, template.industry]);

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const newMessage: ChatMessage = {
      id: Date.now(),
      sender: "user",
      message: inputMessage,
      timestamp: new Date().toLocaleTimeString(),
    };

    setChatMessages((prev) => [...prev, newMessage]);
    const userInput = inputMessage.toLowerCase().trim();

    // AI Intelligence Processing
    calculateLeadScore(userInput, userPreferences);
    generateAIInsight(userInput, chatState);
    setConversationHistory((prev) => [...prev, inputMessage]);

    setInputMessage("");
    setShowQuickReplies(false);

    // Generate AI-powered bot response
    setTimeout(() => {
      setIsAIThinking(true);
      setIsTyping(true);
      setTimeout(() => {
        let botResponse = "";

        if (template.industry === "Real Estate") {
          botResponse = getRealEstateChatResponse(
            userInput,
            chatState,
            userPreferences,
            setChatState,
            setUserPreferences,
          );
          if (
            chatState === "greeting" &&
            (userInput.includes("hi") ||
              userInput.includes("hello") ||
              userInput.includes("hey") ||
              userInput.includes("hie"))
          ) {
            botResponse = `Hello! 👋
**Welcome to The Dream Homes** your trusted partner in smart property choices! 🏡

**With 5+ years of experience, we help you:**
✅ Your perfect home is just a choice away
✅ Invest with confidence and clarity
✅ Get expert, honest guidance

Let's make your real estate journey **simple, smart and successful**.

1️⃣ Find My Dream Property
2️⃣ About Us
3️⃣ Talk To an Expert`;
            setChatState("main_menu");
          }

          // Handle main menu options
          else if (chatState === "main_menu" || chatState === "greeting") {
            if (
              userInput.includes("1") ||
              userInput.includes("find") ||
              userInput.includes("dream") ||
              userInput.includes("property")
            ) {
              botResponse = `🏗 **Awesome!** Let's find your perfect space in Pune. Just a few quick questions so we can recommend the best-fit properties for you.

📍 **Let's start with your preferred locations?**
(e.g. Baner, Hinjewadi, Kharadi)
I'll shortlist the best available rental properties based on your choice 🏙`;
              setChatState("location");
            } else if (userInput.includes("2") || userInput.includes("about")) {
              botResponse = `💛 **Welcome to Dream Homes!**

At Dream Homes, your dreams matter. We make your journey to a perfect home smooth, clear and joyful. Let's turn your dream home into reality today!

**Let's turn your dream home into your real home today!** 😊

1️⃣ Why Choose Us
2️⃣ Our Commitment
3️⃣ What sets us apart`;
              setChatState("about_menu");
            } else if (
              userInput.includes("3") ||
              userInput.includes("expert") ||
              userInput.includes("talk")
            ) {
              botResponse = `**Great choice!** ✨
**Let's make your home journey easier.** 🏡

You can talk directly to our **The Dream Homes expert** for personalized guidance, site visit bookings and transparent advice.

📞 **Call us now at:** +919766112145

We're here to help you find your dream home seamlessly! 💛`;
              setChatState("expert");
            }
          }

          // Handle location selection
          else if (chatState === "location") {
            setUserPreferences((prev) => ({ ...prev, location: inputMessage }));
            botResponse = `✨ **Excellent choice!**
${inputMessage} is one of the fastest-growing residential corridors with premium projects and excellent connectivity. 🚇

What's your budget range for the property? 💰
(Example: 80L-90L, 90L-1 Cr, 1 Cr+)`;
            setChatState("budget");
          }

          // Handle budget selection
          else if (chatState === "budget") {
            setUserPreferences((prev) => ({ ...prev, budget: inputMessage }));
            botResponse = `💸 **Got it!**
We'll focus on premium properties around ${inputMessage} that offer the best value and future appreciation in ${userPreferences.location}. 📈

Now just one last question…
🔍 What configuration are you looking for?
(Example: 1BHK, 2BHK, 3BHK or any specific preference?)`;
            setChatState("configuration");
          }

          // Handle configuration selection
          else if (chatState === "configuration") {
            setUserPreferences((prev) => ({
              ...prev,
              configuration: inputMessage,
            }));
            botResponse = `🏡 **Wonderful!**
A ${inputMessage} in ${userPreferences.location} around ₹${userPreferences.budget} is a solid choice.

**Here are some top property options available for you:**

1️⃣ **Serene Enclave**
📍 Location: Hinjewadi Phase 2
🏡 Configuration: 2BHK

2️⃣ **Green Valley Residency**
📍 Location: Hinjewadi Phase 1
🏡 Configuration: 2BHK

3️⃣ **Royal Heights**
📍 Location: Hinjewadi IT Park
🏡 Configuration: 2BHK

Which one catches your eye? Or would you like me to show more options? 😊`;
            setChatState("property_selection");
          }

          // Handle property details request
          else if (chatState === "property_selection") {
            if (
              userInput.includes("1") ||
              userInput.includes("first") ||
              userInput.includes("serene")
            ) {
              botResponse = `Beautiful choice! 😍
**Serene Enclave** is ideal for peaceful living with great resale value. Here's a snapshot:

🏡 **Serene Enclave**
🆔 Property Code: SE2024
📍 Location: Hinjewadi Phase 2
🏠 Configuration: 2BHK
💰 Price Range: ₹95L - ₹98L
🗓 Possession Status: Ready to Move
📅 Possession Date: Immediate
📐 Carpet Area: 850 sq.ft.

✨ **Highlights:**
- Premium gated community
- 24/7 security and power backup
- Swimming pool and gym
- Near IT hubs and schools

Shall I share Walkthrough (Videos/Images)? 😊`;
              setUserPreferences((prev) => ({
                ...prev,
                propertyInterest: "Serene Enclave",
              }));
              setChatState("property_details");
            }
          }

          // Handle walkthrough request
          else if (chatState === "property_details") {
            if (
              userInput.includes("yes") ||
              userInput.includes("share") ||
              userInput.includes("show")
            ) {
              botResponse = `Awesome! 🎥📸
Sending over the images & walkthrough video of ${userPreferences.propertyInterest} now - it's a lovely space you'll really enjoy! 🌟🏡

[Video Link: www.dreamhomes.com/serene-enclave-video]
[Image Gallery: www.dreamhomes.com/serene-enclave-images]

Once you've seen them…
Would you like to book a site visit?`;
              setChatState("site_visit");
            }
          }

          // Handle site visit booking
          else if (chatState === "site_visit") {
            if (userInput.includes("yes") || userInput.includes("book")) {
              botResponse = `Brilliant! 🎉
You can directly book your visit to **${userPreferences.propertyInterest}** with the link below 👇

🔗 **Book Site Visit Now:** www.thewiseparrot.com

We'll handle the rest and make sure everything's ready for your visit. 🏡
Let me know once you've booked - or if you'd like help with anything else! 😊`;
              setChatState("completed");
            }
          }

          // Handle about us sub-menu
          else if (chatState === "about_menu") {
            if (
              userInput.includes("1") ||
              userInput.includes("why") ||
              userInput.includes("choose")
            ) {
              botResponse = `🏡 **Why Dream Homes?**

✔ Trusted partners for hassle-free property needs
��� Quick, reliable maintenance for stress-free living
✔ All-in-one solutions so you live with ease

✨ **Dream Homes – Your comfort, our priority!**`;
            } else if (
              userInput.includes("2") ||
              userInput.includes("commitment")
            ) {
              botResponse = `**At Dream Homes**, we promise trust, comfort and reliability in every step. From seamless deals to prompt support, we're committed to making your home journey stress-free and fulfilling.

**Your dreams, our promise!** ✨`;
            } else if (
              userInput.includes("3") ||
              userInput.includes("apart") ||
              userInput.includes("sets")
            ) {
              botResponse = `**What Sets Us Apart** ✨
Personalized service, seamless processes and genuine care in every step.
We don't just sell homes; we create experiences where your dreams truly feel at home.

**Your comfort, our priority!** ✨`;
            }
          }

          // Default response
          else {
            botResponse =
              "I understand! Feel free to type 'hi' to start over or let me know what specific information you'd like about our properties. I'm here to help! 😊";
          }
        }
        // Handle other industries with simpler responses
        else {
          botResponse =
            "Thanks for your message! This is an interactive demo. The actual template would provide industry-specific responses based on your input.";
        }

        const botReply: ChatMessage = {
          id: Date.now() + 1,
          sender: "bot",
          message: botResponse,
          timestamp: new Date().toLocaleTimeString(),
        };
        setChatMessages((prev) => [...prev, botReply]);
        setIsTyping(false);
        setIsAIThinking(false);

        // Update quick replies for next interaction
        const newQuickReplies = getQuickReplies(chatState);
        if (newQuickReplies.length > 0) {
          setCurrentQuickReplies(newQuickReplies);
          setShowQuickReplies(true);
        }
      }, 1500);
    }, 500);
  };

  const handleQuickReply = (reply: string) => {
    setInputMessage(reply);
    setShowQuickReplies(false);
    // Auto-send the quick reply
    setTimeout(() => {
      handleSendMessage();
    }, 100);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Eye className="h-6 w-6 text-white" />
            <h2 className="text-xl font-semibold text-white">
              Template Preview
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white transition-colors p-1"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="flex h-[calc(90vh-80px)]">
          {/* Left Sidebar - AI Dashboard */}
          <div className="w-80 bg-gradient-to-br from-blue-50 to-indigo-50 border-r border-blue-200 p-6 overflow-y-auto">
            <div className="space-y-6">
              {/* AI Status */}
              <div className="bg-white rounded-lg p-4 border border-blue-200 shadow-sm">
                <div className="flex items-center space-x-2 mb-3">
                  <Brain className="h-5 w-5 text-blue-600" />
                  <h3 className="font-semibold text-gray-900">AI Dashboard</h3>
                </div>

                {/* Lead Score */}
                <div className="mb-3">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm text-gray-600">Lead Score</span>
                    <span className="text-sm font-medium text-blue-600">
                      {leadScore}/100
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${leadScore}%` }}
                    ></div>
                  </div>
                </div>

                {/* AI Insights */}
                {aiInsights.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium text-gray-700 flex items-center">
                      <Sparkles className="h-4 w-4 mr-1 text-yellow-500" />
                      AI Insights
                    </h4>
                    {aiInsights.map((insight, index) => (
                      <div
                        key={index}
                        className="text-xs bg-yellow-50 border border-yellow-200 rounded p-2 text-gray-700"
                      >
                        {insight}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Template Info */}
              <div className="bg-white rounded-lg p-4 border border-blue-200 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {template.title}
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  {template.description}
                </p>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Industry:</span>
                    <span className="font-medium">{template.industry}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Category:</span>
                    <span className="font-medium">{template.category}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">AI Features:</span>
                    <span className="font-medium text-green-600">Active</span>
                  </div>
                </div>
              </div>

              {/* AI Features */}
              <div className="bg-white rounded-lg p-4 border border-blue-200 shadow-sm">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                  <Zap className="h-4 w-4 mr-2 text-blue-500" />
                  AI Capabilities
                </h4>
                <ul className="space-y-2">
                  <li className="flex items-start space-x-2 text-sm">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                    <span className="text-gray-600">
                      Real-time lead scoring
                    </span>
                  </li>
                  <li className="flex items-start space-x-2 text-sm">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                    <span className="text-gray-600">
                      Intelligent conversation flow
                    </span>
                  </li>
                  <li className="flex items-start space-x-2 text-sm">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                    <span className="text-gray-600">Automated follow-ups</span>
                  </li>
                  <li className="flex items-start space-x-2 text-sm">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                    <span className="text-gray-600">Preference learning</span>
                  </li>
                </ul>
              </div>

              {/* Actions */}
              <div className="space-y-3">
                <Button className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white">
                  <Phone className="h-4 w-4 mr-2" />
                  Request Live Demo
                </Button>
              </div>
            </div>
          </div>

          {/* Main Preview Area */}
          <div className="flex-1 bg-white">
            {/* Tabs */}
            <div className="border-b border-gray-200 px-6">
              <div className="flex space-x-8">
                <button
                  onClick={() => setActiveTab("preview")}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === "preview"
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                >
                  Preview
                </button>
                <button
                  onClick={() => setActiveTab("details")}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === "details"
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                >
                  Details
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 h-full overflow-y-auto">
              {activeTab === "preview" ? (
                <div className="h-full bg-gray-50 rounded-lg border border-gray-200 flex flex-col">
                  {/* AI-Enhanced Chat Header */}
                  <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-4 rounded-t-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                        {isAIThinking ? (
                          <Brain className="h-6 w-6 animate-pulse" />
                        ) : (
                          <Bot className="h-6 w-6" />
                        )}
                      </div>
                      <div>
                        <h3 className="font-semibold flex items-center">
                          {template.title} The Wise Parrot Assistant
                          <Sparkles className="h-4 w-4 ml-2 text-yellow-300" />
                        </h3>
                        <p className="text-sm text-blue-100">
                          {isAIThinking
                            ? "AI is analyzing..."
                            : "AI-Powered • Interactive Demo"}
                        </p>
                      </div>
                      <div className="ml-auto flex items-center space-x-2">
                        <div className="text-xs bg-green-400 text-green-900 px-2 py-1 rounded-full font-medium">
                          Score: {leadScore}
                        </div>
                        <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                      </div>
                    </div>
                  </div>

                  {/* Chat Messages */}
                  <div className="flex-1 p-4 space-y-4 overflow-y-auto max-h-96">
                    {chatMessages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`flex items-start space-x-3 ${
                          msg.sender === "user"
                            ? "flex-row-reverse space-x-reverse"
                            : ""
                        }`}
                      >
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            msg.sender === "bot"
                              ? "bg-blue-500 text-white"
                              : "bg-gray-300 text-gray-700"
                          }`}
                        >
                          {msg.sender === "bot" ? (
                            <Bot className="h-4 w-4" />
                          ) : (
                            <User className="h-4 w-4" />
                          )}
                        </div>
                        <div
                          className={`max-w-sm px-4 py-2 rounded-lg ${
                            msg.sender === "bot"
                              ? "bg-white border border-gray-200 text-gray-800"
                              : "bg-blue-500 text-white"
                          }`}
                        >
                          <p className="text-sm">{msg.message}</p>
                          <p className="text-xs opacity-70 mt-1">
                            {msg.timestamp}
                          </p>
                        </div>
                      </div>
                    ))}

                    {/* AI Typing Indicator */}
                    {isTyping && (
                      <div className="flex items-start space-x-3">
                        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white">
                          {isAIThinking ? (
                            <Brain className="h-4 w-4 animate-pulse" />
                          ) : (
                            <Bot className="h-4 w-4" />
                          )}
                        </div>
                        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 px-4 py-2 rounded-lg">
                          <div className="flex items-center space-x-2">
                            <div className="flex space-x-1">
                              <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                              <div
                                className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"
                                style={{ animationDelay: "0.1s" }}
                              ></div>
                              <div
                                className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"
                                style={{ animationDelay: "0.2s" }}
                              ></div>
                            </div>
                            <span className="text-xs text-blue-600 font-medium ml-2">
                              {isAIThinking ? "AI analyzing..." : "Typing..."}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Quick Replies */}
                    {showQuickReplies && currentQuickReplies.length > 0 && (
                      <div className="space-y-2">
                        <p className="text-xs text-gray-500 text-center">
                          Quick replies:
                        </p>
                        <div className="flex flex-wrap gap-2 justify-center">
                          {currentQuickReplies.map((reply, index) => (
                            <button
                              key={index}
                              onClick={() => handleQuickReply(reply)}
                              className="px-3 py-1 bg-blue-100 hover:bg-blue-200 text-blue-700 text-sm rounded-full border border-blue-300 transition-colors duration-200"
                            >
                              {reply}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* AI-Enhanced Chat Input */}
                  <div className="border-t border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50 p-4">
                    <div className="flex space-x-2">
                      <input
                        type="text"
                        value={inputMessage}
                        onChange={(e) => setInputMessage(e.target.value)}
                        onKeyPress={(e) =>
                          e.key === "Enter" && handleSendMessage()
                        }
                        placeholder="Type your message or use quick replies..."
                        className="flex-1 px-3 py-2 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white"
                        disabled={isTyping}
                      />
                      <Button
                        onClick={handleSendMessage}
                        size="sm"
                        className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white px-4"
                        disabled={isTyping || !inputMessage.trim()}
                      >
                        <Send className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <p className="text-xs text-blue-600 flex items-center">
                        <Sparkles className="h-3 w-3 mr-1" />
                        AI-powered conversation • Lead Score: {leadScore}/100
                      </p>
                      <div className="flex items-center space-x-2 text-xs text-gray-500">
                        <Mic className="h-3 w-3" />
                        <span>Voice input available</span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">
                      Template Details
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {template.description}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      What's Included
                    </h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h5 className="font-medium text-gray-900 mb-2">
                          Pre-built Components
                        </h5>
                        <p className="text-sm text-gray-600">
                          Ready-to-use UI components and layouts
                        </p>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h5 className="font-medium text-gray-900 mb-2">
                          Automation Workflows
                        </h5>
                        <p className="text-sm text-gray-600">
                          Smart automation sequences and triggers
                        </p>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h5 className="font-medium text-gray-900 mb-2">
                          Integration Setup
                        </h5>
                        <p className="text-sm text-gray-600">
                          Pre-configured third-party integrations
                        </p>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h5 className="font-medium text-gray-900 mb-2">
                          Documentation
                        </h5>
                        <p className="text-sm text-gray-600">
                          Complete setup and customization guide
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      Industry-Specific Features
                    </h4>
                    <ul className="space-y-2">
                      {template.features.map((feature, index) => (
                        <li key={index} className="flex items-start space-x-3">
                          <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-gray-600">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
