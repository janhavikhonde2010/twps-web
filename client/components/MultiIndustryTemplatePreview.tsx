import { useState, useEffect } from "react";
import {
  X,
  Eye,
  Play,
  Zap,
  Send,
  Bot,
  User,
  Sparkles,
  Brain,
  Mic,
  Phone,
  TrendingUp,
  MessageSquare,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { getIndustryFlow, getFlowResponse } from "@/utils/industryFlows";
import { openAIService } from "@/services/openai";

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
  isAI?: boolean;
}

export default function MultiIndustryTemplatePreview({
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
  const [useAI, setUseAI] = useState(true);

  // Enhanced chatbot state management
  const [chatState, setChatState] = useState("greeting");
  const [conversationHistory, setConversationHistory] = useState<string[]>([]);
  const [userData, setUserData] = useState<any>({});
  const [leadScore, setLeadScore] = useState(0);
  const [aiInsights, setAiInsights] = useState<string[]>([]);
  const [responseTime, setResponseTime] = useState(0);

  // Get industry-specific flow
  const industryFlow = getIndustryFlow(template.industry);

  // AI Intelligence Functions
  const calculateLeadScore = (userInput: string, analysis: any) => {
    let score = leadScore;

    // Base engagement scoring
    if (userInput.length > 10) score += 5;
    if (userInput.length > 50) score += 10;

    // Intent-based scoring
    if (analysis.intent.includes("purchase") || analysis.intent.includes("buy"))
      score += 25;
    if (
      analysis.intent.includes("booking") ||
      analysis.intent.includes("appointment")
    )
      score += 20;
    if (analysis.intent.includes("inquiry")) score += 10;

    // Sentiment scoring
    if (analysis.sentiment === "positive") score += 15;
    if (analysis.sentiment === "negative") score -= 5;

    // Urgency scoring
    if (analysis.urgency === "high") score += 20;
    if (analysis.urgency === "medium") score += 10;

    // Entity scoring (specific information provided)
    const entityCount = Object.keys(analysis.entities || {}).length;
    score += entityCount * 5;

    setLeadScore(Math.min(Math.max(score, 0), 100));
    return score;
  };

  const generateAIInsight = (analysis: any, userInput: string) => {
    const insights = [];

    if (analysis.urgency === "high") {
      insights.push("🚨 High urgency detected - prioritize immediate response");
    }

    if (analysis.sentiment === "negative") {
      insights.push("⚠️ Customer seems frustrated - use empathetic language");
    }

    if (analysis.sentiment === "positive") {
      insights.push("😊 Positive customer mood - good conversion opportunity");
    }

    if (userInput.length > 100) {
      insights.push("�� Detailed input shows high engagement level");
    }

    if (Object.keys(analysis.entities || {}).length > 2) {
      insights.push("📊 Customer provided specific details - qualified lead");
    }

    if (analysis.intent.includes("price") || analysis.intent.includes("cost")) {
      insights.push(
        "💰 Price-sensitive customer - highlight value proposition",
      );
    }

    setAiInsights((prev) => [...prev.slice(-2), ...insights]);
  };

  // Get initial message
  const getInitialMessage = () => {
    if (industryFlow) {
      return {
        id: 1,
        sender: "bot" as const,
        message: industryFlow.initialMessage,
        timestamp: new Date().toLocaleTimeString(),
      };
    }

    return {
      id: 1,
      sender: "bot" as const,
      message: `Hello! 👋 Welcome to <strong>${template.title}</strong> 

I'm your <strong>AI-Enhanced Assistant</strong> with automatic intelligent responses! ✨

✅ <strong>AI Auto-Enhanced</strong> - Smart conversations enabled
✅ Real-time lead scoring and insights
✅ Dynamic response generation

Ready to help with all your ${template.industry.toLowerCase()} needs! How can I assist you today?`,
      timestamp: new Date().toLocaleTimeString(),
    };
  };

  // Initialize chat
  useEffect(() => {
    if (activeTab === "preview" && isOpen) {
      const initialMsg = getInitialMessage();
      setChatMessages([initialMsg]);
      setChatState("greeting");
      setUserData({});
      setLeadScore(0);
      setAiInsights([]);
      setConversationHistory([]);

      // Set initial quick replies if available
      if (industryFlow?.flows.greeting?.quickReplies) {
        setCurrentQuickReplies(industryFlow.flows.greeting.quickReplies);
        setShowQuickReplies(true);
      }
    }
  }, [activeTab, isOpen, template.industry]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const startTime = Date.now();
    const newMessage: ChatMessage = {
      id: Date.now(),
      sender: "user",
      message: inputMessage,
      timestamp: new Date().toLocaleTimeString(),
    };

    setChatMessages((prev) => [...prev, newMessage]);
    const userInput = inputMessage.trim();
    setInputMessage("");
    setShowQuickReplies(false);

    // Update conversation history
    setConversationHistory((prev) => [...prev, userInput]);

    setTimeout(async () => {
      setIsTyping(true);
      if (useAI) setIsAIThinking(true);

      try {
        let botResponse = "";
        let newQuickReplies: string[] = [];
        let isAIGenerated = false;

        if (useAI) {
          // Use OpenAI for enhanced responses
          const analysis = await openAIService.analyzeUserIntent(
            userInput,
            template.industry,
          );

          // Calculate lead score and generate insights
          calculateLeadScore(userInput, analysis);
          generateAIInsight(analysis, userInput);

          // Generate AI response
          botResponse = await openAIService.generateResponse(
            template.industry,
            userInput,
            conversationHistory,
            userData,
          );

          // Generate dynamic quick replies
          newQuickReplies = await openAIService.generateQuickReplies(
            template.industry,
            userInput,
            chatState,
          );

          isAIGenerated = true;
        } else if (industryFlow) {
          // Use predefined industry flows
          const flowResponse = getFlowResponse(
            industryFlow,
            chatState,
            userInput,
            userData,
          );

          if (flowResponse) {
            botResponse = flowResponse.response;
            if (flowResponse.nextState) setChatState(flowResponse.nextState);
            if (flowResponse.collectData) {
              setUserData((prev) => ({
                ...prev,
                [flowResponse.collectData!]: userInput,
              }));
            }
            newQuickReplies = flowResponse.quickReplies || [];
          } else {
            botResponse = `Thank you for your message! I understand you're interested in our ${template.industry.toLowerCase()} services. How can I help you further? 😊`;
            newQuickReplies = [
              "Get More Info",
              "Contact Support",
              "Start Over",
            ];
          }
        } else {
          // Fallback response
          botResponse = `Thanks for your interest in our ${template.industry.toLowerCase()} services! I'm here to help you with any questions you might have. 😊`;
          newQuickReplies = ["Learn More", "Book Demo", "Contact Us"];
        }

        const endTime = Date.now();
        setResponseTime(endTime - startTime);

        const botReply: ChatMessage = {
          id: Date.now() + 1,
          sender: "bot",
          message: botResponse,
          timestamp: new Date().toLocaleTimeString(),
          isAI: isAIGenerated,
        };

        setChatMessages((prev) => [...prev, botReply]);
        setConversationHistory((prev) => [...prev, botResponse]);

        // Update quick replies
        if (newQuickReplies.length > 0) {
          setCurrentQuickReplies(newQuickReplies);
          setShowQuickReplies(true);
        }
      } catch (error) {
        console.error("Chat Error:", error);
        const errorReply: ChatMessage = {
          id: Date.now() + 1,
          sender: "bot",
          message:
            "I'm sorry, I'm experiencing some technical difficulties. Please try again! 😊",
          timestamp: new Date().toLocaleTimeString(),
        };
        setChatMessages((prev) => [...prev, errorReply]);
      } finally {
        setIsTyping(false);
        setIsAIThinking(false);
      }
    }, 500);
  };

  const handleQuickReply = (reply: string) => {
    setInputMessage(reply);
    setShowQuickReplies(false);
    setTimeout(() => {
      handleSendMessage();
    }, 100);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4">
      <div className="bg-white rounded-lg sm:rounded-2xl shadow-2xl w-full h-full sm:max-w-6xl sm:max-h-[95vh] sm:h-auto overflow-hidden flex flex-col">
        {/* Header - Mobile Optimized */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 px-3 sm:px-4 md:px-6 py-3 sm:py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-2 sm:space-x-3 flex-1 min-w-0">
            <Eye className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-white shrink-0" />
            <h2 className="text-sm sm:text-base md:text-xl font-semibold text-white truncate">
              {template.industry} AI Template Preview
            </h2>
          </div>
          <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
            <div className="hidden sm:flex items-center space-x-2">
              <div className="flex items-center text-white text-xs sm:text-sm bg-green-500/20 px-2 sm:px-3 py-1 rounded-full">
                <Sparkles className="h-3 w-3 mr-1 text-green-300" />
                <span className="text-green-100 font-medium">
                  AI Auto-Enhanced
                </span>
              </div>
              <label className="flex items-center text-white text-xs sm:text-sm">
                <input
                  type="checkbox"
                  checked={useAI}
                  onChange={(e) => setUseAI(e.target.checked)}
                  className="mr-2"
                />
                Advanced Mode
              </label>
            </div>
            <button
              onClick={onClose}
              className="text-white/80 hover:text-white transition-colors p-1 sm:p-2 rounded-lg hover:bg-white/10"
            >
              <X className="h-5 w-5 sm:h-6 sm:w-6" />
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row flex-1 min-h-0">
          {/* Left Sidebar - Enhanced AI Dashboard - Hidden on mobile */}
          <div className="hidden lg:block lg:w-80 bg-gradient-to-br from-blue-50 to-indigo-50 border-r border-blue-200 p-4 xl:p-6 overflow-y-auto">
            <div className="space-y-6">
              {/* AI Status */}
              <div className="bg-white rounded-lg p-4 border border-blue-200 shadow-sm">
                <div className="flex items-center space-x-2 mb-3">
                  <Brain className="h-5 w-5 text-blue-600" />
                  <h3 className="font-semibold text-gray-900">
                    AI Analytics Dashboard
                  </h3>
                  {useAI && (
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                      LIVE
                    </span>
                  )}
                </div>

                {/* Lead Score */}
                <div className="mb-4">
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
                  <p className="text-xs text-gray-500 mt-1">
                    {leadScore < 30
                      ? "Cold Lead"
                      : leadScore < 60
                        ? "Warm Lead"
                        : leadScore < 80
                          ? "Hot Lead"
                          : "Qualified Lead"}
                  </p>
                </div>

                {/* Response Time */}
                <div className="mb-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      Response Time
                    </span>
                    <span className="text-sm font-medium text-green-600">
                      {responseTime}ms
                    </span>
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
                    <span className="text-gray-500">AI Features:</span>
                    <span className="font-medium text-green-600">
                      {useAI ? "Active" : "Disabled"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Conversations:</span>
                    <span className="font-medium">
                      {Math.max(0, chatMessages.length - 1)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Industry-Specific Features */}
              <div className="bg-white rounded-lg p-4 border border-blue-200 shadow-sm">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                  <TrendingUp className="h-4 w-4 mr-2 text-blue-500" />
                  {template.industry} Features
                </h4>
                <ul className="space-y-2">
                  {template.features.slice(0, 4).map((feature, index) => (
                    <li
                      key={index}
                      className="flex items-start space-x-2 text-sm"
                    >
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Actions */}
              <div className="space-y-3">
                <Button className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white">
                  <Phone className="h-4 w-4 mr-2" />
                  Deploy Template
                </Button>
              </div>
            </div>
          </div>

          {/* Main Preview Area - Mobile Responsive */}
          <div className="flex-1 bg-white flex flex-col min-h-0">
            {/* Content - Mobile Responsive */}
            <div className="p-3 sm:p-4 md:p-6 flex-1 min-h-0 overflow-y-auto">
              <div className="h-full bg-gray-50 rounded-lg border border-gray-200 flex flex-col">
                {/* Enhanced Chat Header - Mobile Responsive */}
                <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-3 sm:p-4 rounded-t-lg shrink-0">
                  <div className="flex items-center space-x-2 sm:space-x-3">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white/20 rounded-full flex items-center justify-center">
                      {isAIThinking ? (
                        <Brain className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 animate-pulse" />
                      ) : (
                        <Bot className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-semibold flex items-center text-sm sm:text-base">
                        <span className="truncate">
                          {template.industry} The Wise Parrot Assistant
                        </span>
                        {useAI && (
                          <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 ml-1 sm:ml-2 text-yellow-300 shrink-0" />
                        )}
                      </h3>
                      <p className="text-xs sm:text-sm text-blue-100 truncate">
                        {isAIThinking
                          ? "AI is analyzing..."
                          : useAI
                            ? "Auto-Enhanced • Live Demo"
                            : "Template Flow • Demo"}
                      </p>
                    </div>
                    <div className="ml-auto flex items-center space-x-1 sm:space-x-2 shrink-0">
                      <div className="text-xs bg-green-400 text-green-900 px-1.5 sm:px-2 py-1 rounded-full font-medium">
                        <span className="hidden sm:inline">Score: </span>
                        {leadScore}
                      </div>
                      <div className="w-2 h-2 sm:w-3 sm:h-3 bg-green-400 rounded-full animate-pulse"></div>
                    </div>
                  </div>
                </div>

                {/* Chat Messages - Mobile Responsive */}
                <div className="flex-1 p-2 sm:p-3 md:p-4 space-y-3 sm:space-y-4 overflow-y-auto">
                  {chatMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex items-start space-x-2 sm:space-x-3 ${
                        msg.sender === "user"
                          ? "flex-row-reverse space-x-reverse"
                          : ""
                      }`}
                    >
                      <div
                        className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 ${
                          msg.sender === "bot"
                            ? msg.isAI
                              ? "bg-gradient-to-r from-purple-500 to-indigo-600 text-white"
                              : "bg-blue-500 text-white"
                            : "bg-gray-300 text-gray-700"
                        }`}
                      >
                        {msg.sender === "bot" ? (
                          msg.isAI ? (
                            <Sparkles className="h-3 w-3 sm:h-4 sm:w-4" />
                          ) : (
                            <Bot className="h-3 w-3 sm:h-4 sm:w-4" />
                          )
                        ) : (
                          <User className="h-3 w-3 sm:h-4 sm:w-4" />
                        )}
                      </div>
                      <div
                        className={`flex-1 max-w-xs sm:max-w-sm px-3 sm:px-4 py-2 rounded-lg ${
                          msg.sender === "bot"
                            ? msg.isAI
                              ? "bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-200 text-gray-800"
                              : "bg-white border border-gray-200 text-gray-800"
                            : "bg-blue-500 text-white"
                        }`}
                      >
                        <div
                          className="text-xs sm:text-sm leading-relaxed"
                          dangerouslySetInnerHTML={{
                            __html: msg.message.replace(/\n/g, "<br>"),
                          }}
                        />
                        <div className="flex items-center justify-between mt-1">
                          <p className="text-xs opacity-70">{msg.timestamp}</p>
                          {msg.isAI && (
                            <span className="text-xs text-purple-600 font-medium">
                              AI
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Enhanced Typing Indicator */}
                  {isTyping && (
                    <div className="flex items-start space-x-3">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-white ${
                          useAI
                            ? "bg-gradient-to-r from-purple-500 to-indigo-600"
                            : "bg-gradient-to-r from-blue-500 to-indigo-600"
                        }`}
                      >
                        {isAIThinking ? (
                          <Brain className="h-4 w-4 animate-pulse" />
                        ) : (
                          <Bot className="h-4 w-4" />
                        )}
                      </div>
                      <div
                        className={`px-4 py-2 rounded-lg ${
                          useAI
                            ? "bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-200"
                            : "bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200"
                        }`}
                      >
                        <div className="flex items-center space-x-2">
                          <div className="flex space-x-1">
                            <div
                              className={`w-2 h-2 rounded-full animate-bounce ${
                                useAI ? "bg-purple-500" : "bg-blue-500"
                              }`}
                            ></div>
                            <div
                              className={`w-2 h-2 rounded-full animate-bounce ${
                                useAI ? "bg-purple-500" : "bg-blue-500"
                              }`}
                              style={{ animationDelay: "0.1s" }}
                            ></div>
                            <div
                              className={`w-2 h-2 rounded-full animate-bounce ${
                                useAI ? "bg-purple-500" : "bg-blue-500"
                              }`}
                              style={{ animationDelay: "0.2s" }}
                            ></div>
                          </div>
                          <span
                            className={`text-xs font-medium ml-2 ${
                              useAI ? "text-purple-600" : "text-blue-600"
                            }`}
                          >
                            {isAIThinking
                              ? "AI analyzing..."
                              : useAI
                                ? "AI generating..."
                                : "Typing..."}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Dynamic Quick Replies */}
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
                            className={`px-3 py-1 text-sm rounded-full border transition-colors duration-200 ${
                              useAI
                                ? "bg-purple-100 hover:bg-purple-200 text-purple-700 border-purple-300"
                                : "bg-blue-100 hover:bg-blue-200 text-blue-700 border-blue-300"
                            }`}
                          >
                            {reply}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Enhanced Chat Input - Mobile Responsive */}
                <div
                  className={`border-t p-2 sm:p-3 md:p-4 shrink-0 ${
                    useAI
                      ? "border-purple-200 bg-gradient-to-r from-purple-50 to-indigo-50"
                      : "border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50"
                  }`}
                >
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      onKeyPress={(e) =>
                        e.key === "Enter" && handleSendMessage()
                      }
                      placeholder={
                        useAI
                          ? "Type message... (AI-enhanced)"
                          : "Type message or use replies..."
                      }
                      className={`flex-1 px-3 py-2.5 sm:py-2 border rounded-lg focus:outline-none focus:ring-2 text-sm bg-white ${
                        useAI
                          ? "border-purple-300 focus:ring-purple-500 focus:border-purple-500"
                          : "border-blue-300 focus:ring-blue-500 focus:border-blue-500"
                      }`}
                      disabled={isTyping}
                    />
                    <Button
                      onClick={handleSendMessage}
                      size="sm"
                      className={`px-3 sm:px-4 py-2.5 sm:py-2 ${
                        useAI
                          ? "bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700"
                          : "bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700"
                      } text-white`}
                      disabled={isTyping || !inputMessage.trim()}
                    >
                      <Send className="h-3 w-3 sm:h-4 sm:w-4" />
                    </Button>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    {/* Mobile AI Toggle - Visible on small screens */}
                    <div className="flex items-center space-x-2 sm:hidden">
                      <label className="flex items-center text-xs">
                        <input
                          type="checkbox"
                          checked={useAI}
                          onChange={(e) => setUseAI(e.target.checked)}
                          className="mr-1"
                        />
                        <span
                          className={
                            useAI ? "text-purple-600" : "text-blue-600"
                          }
                        >
                          AI Mode
                        </span>
                      </label>
                    </div>

                    <p
                      className={`text-xs flex items-center ${
                        useAI ? "text-purple-600" : "text-blue-600"
                      }`}
                    >
                      {useAI ? (
                        <>
                          <Sparkles className="h-3 w-3 mr-1" />
                          <span className="hidden sm:inline">
                            OpenAI-powered •{" "}
                          </span>
                          Score: {leadScore}/100
                        </>
                      ) : (
                        <>
                          <Zap className="h-3 w-3 mr-1" />
                          Template-based • Score: {leadScore}/100
                        </>
                      )}
                    </p>
                    <div className="flex items-center space-x-2 text-xs text-gray-500">
                      <Mic className="h-3 w-3" />
                      <span>Voice input ready</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
