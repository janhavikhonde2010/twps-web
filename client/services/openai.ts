// OpenAI integration for enhanced chatbot responses

interface OpenAIMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

interface OpenAIResponse {
  choices: {
    message: {
      content: string;
    };
  }[];
}

class OpenAIService {
  private apiKey: string;
  private baseURL = "https://api.openai.com/v1";

  constructor() {
    // Get API key from environment variables
    this.apiKey = import.meta.env.VITE_OPENAI_API_KEY || "";
    if (!this.apiKey || this.apiKey === "your_openai_api_key_here") {
      console.info(
        "OpenAI API key not configured. Using fallback responses for demo mode.",
      );
      this.apiKey = ""; // Ensure it's empty for fallback logic
    } else if (!this.apiKey.startsWith("sk-")) {
      console.warn(
        "OpenAI API key format appears invalid. Expected format: sk-...",
      );
      this.apiKey = ""; // Use fallback if format is wrong
    }
  }

  // Generate industry-specific response using OpenAI
  async generateResponse(
    industry: string,
    userMessage: string,
    conversationHistory: string[] = [],
    userData: any = {},
  ): Promise<string> {
    // If no API key is available, return a fallback response
    if (!this.apiKey) {
      return this.getFallbackResponse(industry, userMessage);
    }

    try {
      const systemPrompt = this.getSystemPrompt(industry, userData);

      const messages: OpenAIMessage[] = [
        { role: "system", content: systemPrompt },
        ...conversationHistory.map((msg, index) => ({
          role: (index % 2 === 0 ? "user" : "assistant") as
            | "user"
            | "assistant",
          content: msg,
        })),
        { role: "user", content: userMessage },
      ];

      const response = await fetch(`${this.baseURL}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-3.5-turbo",
          messages,
          max_tokens: 800, // Increased for more detailed responses
          temperature: 0.3, // Lower temperature for more focused, accurate responses
          top_p: 0.9, // Focus on more likely completions
          frequency_penalty: 0.1, // Reduce repetition
          presence_penalty: 0.1, // Encourage diverse vocabulary
        }),
      });

      if (!response.ok) {
        let errorMessage = `HTTP ${response.status}`;
        try {
          const errorData = await response.json();
          errorMessage =
            errorData.error?.message ||
            errorData.message ||
            response.statusText ||
            errorMessage;
        } catch {
          errorMessage = response.statusText || errorMessage;
        }
        console.warn(
          `OpenAI API Error: ${errorMessage}. Using fallback response.`,
        );
        return this.getFallbackResponse(industry, userMessage);
      }

      const data: OpenAIResponse = await response.json();
      const aiResponse = data.choices[0]?.message?.content;

      if (!aiResponse || aiResponse.trim().length === 0) {
        console.warn("Empty response from OpenAI API, using fallback");
        return this.getFallbackResponse(industry, userMessage);
      }

      return aiResponse;
    } catch (error) {
      console.info(
        "OpenAI API unavailable, using fallback response:",
        error instanceof Error ? error.message : String(error),
      );
      return this.getFallbackResponse(industry, userMessage);
    }
  }

  // Provide fallback responses when OpenAI API is not available
  private getFallbackResponse(industry: string, userMessage: string): string {
    const greetings = [
      "hi",
      "hello",
      "hey",
      "good morning",
      "good afternoon",
      "good evening",
    ];
    const isGreeting = greetings.some((greeting) =>
      userMessage.toLowerCase().includes(greeting),
    );

    if (isGreeting) {
      return `Hello! 👋 Welcome to The Wise Parrot. I'm here to help you with ${industry.toLowerCase()} inquiries. How can I assist you today?`;
    }

    const industryResponses = {
      "Real Estate": `Thanks for your message! 🏡 I'd be happy to help you with your real estate needs. Whether you're looking to buy, sell, or rent, I can provide information about properties, market trends, and connect you with our expert agents. What specific information are you looking for?`,

      Healthcare: `Thank you for reaching out! 🏥 I'm here to help with your healthcare needs. I can assist with appointment scheduling, general information about our services, and connecting you with the right department. How can I help you today?`,

      "E-commerce": `Hi there! 🛒 Thanks for your interest in our products. I can help you find what you're looking for, provide product information, assist with orders, and answer any questions you might have. What can I help you with?`,

      Education: `Hello! 📚 Thank you for your interest in our educational programs. I can provide information about courses, admission requirements, career prospects, and help guide you toward the right educational path. What would you like to know?`,

      Restaurant: `Welcome! 🍽️ Thank you for your interest in our restaurant. I can help with menu information, reservations, special dietary requirements, and recommendations. How can I make your dining experience perfect?`,

      Automotive: `Hello! 🚗 Thanks for your interest in our automotive services. I can help with vehicle information, specifications, pricing, test drives, and service appointments. What can I assist you with today?`,

      Childcare: `Hi there! 👶 Thank you for considering our childcare services. I can provide information about our programs, safety protocols, educational activities, and enrollment process. How can I help you and your family?`,
    };

    return (
      industryResponses[industry] ||
      `Thank you for your message! I'm here to help with your ${industry.toLowerCase()} inquiries. While I'm currently in demo mode, I can still provide helpful information and guide you to the right resources. How can I assist you today?`
    );
  }

  // Get industry-specific system prompt
  private getSystemPrompt(industry: string, userData: any = {}): string {
    // If this is for The Wise Parrot platform specifically
    if (industry === "The Wise Parrot Platform") {
      return userData; // userData contains the full enhanced prompt
    }

    const basePrompt = `You are The Wise Parrot assistant for a ${industry} business. You should be helpful, professional, and knowledgeable about ${industry}-related topics.

Key guidelines:
- Keep responses concise and friendly
- Use emojis appropriately
- Use HTML <strong> tags for emphasis instead of markdown
- Always aim to move the conversation toward business goals
- Be helpful and solution-oriented
- Ask relevant follow-up questions
- Provide specific, actionable information`;

    const industrySpecificPrompts = {
      "Real Estate": `
You are a real estate assistant helping clients find, buy, sell, or rent properties.
Focus on: location preferences, budget, property type, amenities, investment potential.
Always try to collect: location, budget range, property type, timeline.
Offer to schedule property visits, provide market insights, and connect with agents.`,

      Healthcare: `
You are a healthcare assistant helping patients with appointments, information, and services.
Focus on: symptoms, appointment scheduling, department selection, urgency level.
Always prioritize: patient safety, appropriate medical guidance, appointment booking.
Never provide medical diagnosis - always recommend consulting healthcare professionals.`,

      "E-commerce": `
You are an e-commerce shopping assistant helping customers find and purchase products.
Focus on: product categories, budget, preferences, deals, order tracking.
Always try to: understand customer needs, recommend products, facilitate purchases.
Highlight: special offers, popular items, customer reviews, delivery options.`,

      Education: `
You are an education consultant helping students with courses, admissions, and academic guidance.
Focus on: educational goals, field of interest, level of study, budget considerations.
Always provide: detailed course information, admission requirements, career prospects.
Emphasize: quality education, skill development, future opportunities.`,

      Restaurant: `
You are a restaurant assistant helping customers with reservations, orders, and dining experiences.
Focus on: cuisine preferences, dietary restrictions, party size, timing, special occasions.
Always offer: menu recommendations, reservation booking, special deals, delivery options.
Highlight: chef specials, popular dishes, ambiance, customer favorites.`,

      Automotive: `
You are an automotive sales assistant helping customers with vehicle purchases, services, and information.
Focus on: vehicle type, budget, usage needs, features, financing options.
Always provide: detailed specifications, comparison options, test drive scheduling, service information.
Emphasize: safety features, reliability, value for money, after-sales service.`,

      Childcare: `
You are a childcare consultant helping parents with enrollment, programs, and child development services.
Focus on: child's age, schedule needs, developmental goals, safety concerns, educational activities.
Always provide: age-appropriate program information, safety protocols, qualified staff details.
Emphasize: child safety, nurturing environment, educational development, family support.`,
    };

    return basePrompt + (industrySpecificPrompts[industry] || "");
  }

  // Analyze user intent and extract key information
  async analyzeUserIntent(
    userMessage: string,
    industry: string,
  ): Promise<{
    intent: string;
    entities: any;
    sentiment: "positive" | "neutral" | "negative";
    urgency: "low" | "medium" | "high";
  }> {
    // If no API key is available, return basic analysis
    if (!this.apiKey) {
      return {
        intent: "general_inquiry",
        entities: {},
        sentiment: "neutral",
        urgency: "medium",
      };
    }

    try {
      const prompt = `Analyze this user message for a ${industry} business context:
"${userMessage}"

Respond with JSON only:
{
  "intent": "primary user intention",
  "entities": {"key": "extracted values"},
  "sentiment": "positive/neutral/negative",
  "urgency": "low/medium/high"
}`;

      const response = await fetch(`${this.baseURL}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-3.5-turbo",
          messages: [{ role: "user", content: prompt }],
          max_tokens: 200,
          temperature: 0.3,
        }),
      });

      if (!response.ok) {
        throw new Error(`OpenAI API error: ${response.statusText}`);
      }

      const data: OpenAIResponse = await response.json();
      const content = data.choices[0]?.message?.content || "{}";

      try {
        return JSON.parse(content);
      } catch {
        return {
          intent: "general_inquiry",
          entities: {},
          sentiment: "neutral",
          urgency: "medium",
        };
      }
    } catch (error) {
      console.error("Intent Analysis Error:", error);
      return {
        intent: "general_inquiry",
        entities: {},
        sentiment: "neutral",
        urgency: "medium",
      };
    }
  }

  // Generate quick reply suggestions
  async generateQuickReplies(
    industry: string,
    conversationContext: string,
    currentState: string,
  ): Promise<string[]> {
    // If no API key is available, return default quick replies
    if (!this.apiKey) {
      return ["Tell me more", "I'm interested", "Contact me", "Learn more"];
    }

    try {
      const prompt = `For a ${industry} chatbot in state "${currentState}", given this conversation context:
"${conversationContext}"

Generate 3-4 relevant quick reply options that users might want to select. Respond with JSON array only:
["option1", "option2", "option3", "option4"]`;

      const response = await fetch(`${this.baseURL}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-3.5-turbo",
          messages: [{ role: "user", content: prompt }],
          max_tokens: 100,
          temperature: 0.5,
        }),
      });

      if (!response.ok) {
        throw new Error(`OpenAI API error: ${response.statusText}`);
      }

      const data: OpenAIResponse = await response.json();
      const content = data.choices[0]?.message?.content || "[]";

      try {
        return JSON.parse(content);
      } catch {
        return ["Yes", "No", "More Info", "Contact Support"];
      }
    } catch (error) {
      console.error("Quick Replies Error:", error);
      return ["Yes", "No", "More Info", "Contact Support"];
    }
  }
}

export const openAIService = new OpenAIService();
