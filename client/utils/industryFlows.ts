// Industry-specific chatbot conversation flows

export interface ChatFlow {
  industry: string;
  initialMessage: string;
  flows: {
    [key: string]: {
      triggers: string[];
      response: string;
      nextState?: string;
      collectData?: string;
      quickReplies?: string[];
    };
  };
}

export const industryFlows: ChatFlow[] = [
  // Real Estate Industry
  {
    industry: "Real Estate",
    initialMessage: `Hello! 👋

I'm your <strong>AI Property Assistant</strong> 🏡

<strong>Welcome to The Dream Homes</strong> - your trusted partner in smart property choices!

<strong>How can I help you today?</strong>
✅ Find your perfect home
✅ Get expert guidance  
✅ Schedule property visits

Let's make your real estate journey <strong>simple and successful</strong>! 🎯`,
    flows: {
      greeting: {
        triggers: ["hi", "hello", "hey", "start"],
        response: `Great to meet you! 😊

I'm here to help you find your dream property. What are you looking for today?

1️�� Buy a Property
2️⃣ Rent a Property
3️⃣ Sell My Property
4️⃣ Get Property Valuation`,
        nextState: "property_type",
        quickReplies: [
          "Buy a Property",
          "Rent a Property",
          "Sell My Property",
          "Get Valuation",
        ],
      },
      property_type: {
        triggers: ["1", "buy", "purchase"],
        response: `Perfect! 🏠 Let's find you the ideal property to buy.

<strong>What's your preferred location?</strong>
📍 Please tell me the area or city you're interested in:`,
        nextState: "location",
        collectData: "propertyType",
        quickReplies: ["Mumbai", "Pune", "Bangalore", "Delhi", "Other"],
      },
      location: {
        triggers: ["location"],
        response: `Excellent choice! 🌟 {location} has great investment potential.

<strong>What's your budget range?</strong> 💰
This helps me show you the most relevant properties:`,
        nextState: "budget",
        collectData: "location",
        quickReplies: [
          "30L-50L",
          "50L-1Cr",
          "1Cr-2Cr",
          "2Cr+",
          "Custom Budget",
        ],
      },
      budget: {
        triggers: ["budget"],
        response: `Great! Budget of {budget} gives us good options. 💪

<strong>What configuration do you prefer?</strong> 🏡
- 1 BHK - Perfect for individuals
- 2 BHK - Ideal for small families  
- 3 BHK - Great for growing families
- 4+ BHK - Spacious luxury living`,
        nextState: "configuration",
        collectData: "budget",
        quickReplies: ["1 BHK", "2 BHK", "3 BHK", "4+ BHK"],
      },
      configuration: {
        triggers: ["bhk", "configuration"],
        response: `Perfect! Here are some <strong>top properties</strong> matching your criteria:

🏠 <strong>Premium Properties in {location}</strong>
���� Budget: {budget} | 🏡 Type: {configuration}

1️⃣ <strong>Skyline Residency</strong> - Ready to move
2️⃣ <strong>Green Valley Homes</strong> - Under construction  
3️⃣ <strong>Royal Heights</strong> - Premium amenities

Which property interests you most? 🤔`,
        nextState: "property_selection",
        collectData: "configuration",
        quickReplies: [
          "Skyline Residency",
          "Green Valley Homes",
          "Royal Heights",
          "Show More",
        ],
      },
    },
  },

  // Healthcare Industry
  {
    industry: "Healthcare",
    initialMessage: `Hello! 👋

I'm your <strong>Healthcare Assistant</strong> 🏥

<strong>Welcome to HealthEase</strong> - your trusted partner for easy, quick medical care!

<strong>How can I help you today?</strong>

✅ Book appointment
✅ Find specialist
✅ Explore health packages
✅ Emergency support

Your health is our priority! ����`,
    flows: {
      greeting: {
        triggers: ["hi", "hello", "help", "start"],
        response: `I'm here to help with your healthcare needs! 😊

What would you like to do today?

1️⃣ Book Doctor Appointment
2️⃣ Emergency Assistance  
3️⃣ Lab Test Booking
4️⃣ Get Health Information
5️⃣ View My Reports`,
        nextState: "service_type",
        quickReplies: [
          "Book Appointment",
          "Emergency",
          "Lab Tests",
          "Health Info",
          "My Reports",
        ],
      },
      service_type: {
        triggers: ["1", "appointment", "doctor", "book appointment", "book"],
        response: `Let me help you book an appointment! 📅

<strong>Which department do you need?</strong>
🩺 Choose your specialization:`,
        nextState: "department",
        quickReplies: [
          "General Medicine",
          "Cardiology",
          "Orthopedics",
          "Pediatrics",
          "Gynecology",
          "Dermatology",
        ],
      },
      department: {
        triggers: [
          "general medicine",
          "cardiology",
          "orthopedics",
          "pediatrics",
          "gynecology",
          "dermatology",
        ],
        response: `Great choice! <strong>{department}</strong> department selected. 👨‍⚕️

<strong>When would you like to schedule your appointment?</strong>
📅 Available slots:

🕘 Morning (9 AM - 12 PM)
🕐 Afternoon (2 PM - 5 PM)  
🕕 Evening (6 PM - 8 PM)`,
        nextState: "time_slot",
        collectData: "department",
        quickReplies: ["Morning", "Afternoon", "Evening", "Emergency"],
      },
    },
  },

  // E-commerce Industry
  {
    industry: "E-commerce",
    initialMessage: `Hello! 👋

I'm your <strong>Shopping Assistant</strong> 🛍️

<strong>Welcome to ShopMate</strong> - smart shopping made easy!

<strong>How can I help you today?</strong>

✅ Browse products
✅ Track my order
✅ Return / Exchange help
✅ Customer support

Let's make your shopping experience <strong>amazing</strong>! ✨`,
    flows: {
      greeting: {
        triggers: ["hi", "hello", "shop"],
        response: `Welcome to ShopSmart! 🛒

What are you looking for today?

1️⃣ Browse Categories
2️⃣ Search Products
3️⃣ Track My Order
4️⃣ Deals & Offers
5️⃣ Customer Support`,
        nextState: "shopping_intent",
        quickReplies: [
          "Browse Categories",
          "Search Products",
          "Track Order",
          "Deals",
          "Support",
        ],
      },
      shopping_intent: {
        triggers: ["1", "browse", "categories"],
        response: `Great! 🎯 Let's find what you're looking for.

<strong>Popular Categories:</strong>

📱 Electronics & Gadgets
👕 Fashion & Clothing  
🏠 Home & Garden
📚 Books & Education
💄 Beauty & Personal Care
🏃‍♂️ Sports & Fitness`,
        nextState: "category_selection",
        quickReplies: [
          "Electronics",
          "Fashion",
          "Home & Garden",
          "Books",
          "Beauty",
          "Sports",
        ],
      },
      category_selection: {
        triggers: ["electronics", "fashion", "category"],
        response: `Excellent choice! <strong>{category}</strong> is very popular! 🌟

<strong>What's your budget range?</strong> 💰
This helps me show you the best options:

💵 Under ₹1,000
💴 ₹1,000 - ₹5,000  
💶 ₹5,000 - ₹20,000
💷 Above ₹20,000`,
        nextState: "budget_range",
        collectData: "category",
        quickReplies: [
          "Under ₹1,000",
          "₹1,000-₹5,000",
          "₹5,000-₹20,000",
          "Above ₹20,000",
        ],
      },
    },
  },

  // Education Industry
  {
    industry: "Education",
    initialMessage: `Hello! 👋 Welcome to <strong>EduBright Academy</strong> 🎓

Empowering minds, shaping futures!

<strong>How can I assist you today?</strong>
✅ Course information
✅ Admission process
✅ Fee structure
✅ Exam schedules

Let's unlock your potential together! 🚀`,
    flows: {
      greeting: {
        triggers: ["hi", "hello", "admission"],
        response: `Welcome to EduBright Academy! ����

What information do you need today?

1️⃣ Course Information
2️⃣ Admission Process
3️⃣ Fee Structure  
4️⃣ Exam Schedules
5��⃣ Scholarships Available`,
        nextState: "education_service",
        quickReplies: [
          "Course Info",
          "Admission",
          "Fee Structure",
          "Exam Schedule",
          "Scholarships",
        ],
      },
      education_service: {
        triggers: ["1", "course", "information"],
        response: `Let me help you find the right course! 🎯

<strong>Which field interests you?</strong>

💻 Technology & Engineering
📊 Business & Management
🎨 Arts & Design
🏥 Medical & Healthcare  
⚖️ Law & Legal Studies
🔬 Science & Research`,
        nextState: "field_selection",
        quickReplies: [
          "Technology",
          "Business",
          "Arts & Design",
          "Medical",
          "Law",
          "Science",
        ],
      },
      field_selection: {
        triggers: ["technology", "business", "field"],
        response: `Great choice! <strong>{field}</strong> has excellent career prospects! 💼

<strong>What level of education are you looking for?</strong>

🎓 Undergraduate (Bachelor's)
🎓 Postgraduate (Master's)
🎓 Professional Certification
��� PhD/Doctorate
🎓 Short-term Courses`,
        nextState: "education_level",
        collectData: "field",
        quickReplies: [
          "Undergraduate",
          "Postgraduate",
          "Certification",
          "PhD",
          "Short Courses",
        ],
      },
    },
  },

  // Restaurant Industry
  {
    industry: "Restaurant",
    initialMessage: `Hello! 👋 Welcome to <strong>Tasty Bites Restaurant</strong> 🍽️

Serving delicious food with love since 2010!

<strong>How can I help you today?</strong>
✅ View our menu
✅ Make a reservation
✅ Order online
✅ Special events

Hungry? Let's get you fed! 😋`,
    flows: {
      greeting: {
        triggers: ["hi", "hello", "hungry", "food"],
        response: `Welcome to Tasty Bites! 🍴

What would you like to do?

1️⃣ View Menu & Order
2️⃣ Table Reservation
3️⃣ Takeaway/Delivery
4️⃣ Special Events
5️⃣ Today's Specials`,
        nextState: "restaurant_service",
        quickReplies: [
          "View Menu",
          "Reservation",
          "Takeaway",
          "Events",
          "Specials",
        ],
      },
      restaurant_service: {
        triggers: ["1", "menu", "order"],
        response: `Great! Let's see our delicious menu! 🍕

<strong>What type of cuisine are you in the mood for?</strong>

🍝 Italian - Pasta, Pizza, Risotto
🍛 Indian - Curries, Biryanis, Tandoor
🍜 Chinese - Noodles, Fried Rice, Dim Sum
�� Continental - Burgers, Steaks, Salads
🥗 Healthy Options - Salads, Soups, Grilled`,
        nextState: "cuisine_type",
        quickReplies: [
          "Italian",
          "Indian",
          "Chinese",
          "Continental",
          "Healthy Options",
        ],
      },
      cuisine_type: {
        triggers: ["italian", "indian", "chinese"],
        response: `Excellent choice! <strong>{cuisine}</strong> is our specialty! 👨‍🍳

<strong>Popular {cuisine} dishes:</strong>

���� Chef's Special - ₹499
🌟 Signature Dish - ₹399  
🌟 House Favorite - ₹349
🌟 Today's Special - ₹299

Would you like to see the full menu or order from these popular items?`,
        nextState: "dish_selection",
        collectData: "cuisine",
        quickReplies: [
          "Chef's Special",
          "Signature Dish",
          "House Favorite",
          "Full Menu",
        ],
      },
    },
  },

  // Automotive Industry
  {
    industry: "Automotive",
    initialMessage: `Hello! 👋 Welcome to <strong>AutoMax Dealership</strong> 🚗

Your trusted partner for all automotive needs!

<strong>How can I assist you today?</strong>
✅ Buy a new car
✅ Sell your car
✅ Service booking
✅ Test drive

Let's find your perfect ride! 🏎️`,
    flows: {
      greeting: {
        triggers: ["hi", "hello", "car"],
        response: `Welcome to AutoMax! 🚙

What automotive service do you need?

1️⃣ Buy New Car
2️⃣ Buy Used Car
3️⃣ Sell My Car
4️⃣ Service & Maintenance
5️⃣ Test Drive Booking`,
        nextState: "auto_service",
        quickReplies: [
          "Buy New",
          "Buy Used",
          "Sell Car",
          "Service",
          "Test Drive",
        ],
      },
      auto_service: {
        triggers: ["1", "buy", "new car"],
        response: `Perfect! Let's find your dream car! 🚗✨

<strong>What type of vehicle are you looking for?</strong>

🚗 Sedan - Comfortable & efficient
🚙 SUV - Spacious & powerful
🚕 Hatchback - Compact & economical  
🏎️ Sports Car - Performance & style
🚐 MUV - Family & utility`,
        nextState: "vehicle_type",
        quickReplies: ["Sedan", "SUV", "Hatchback", "Sports Car", "MUV"],
      },
      vehicle_type: {
        triggers: ["sedan", "suv", "hatchback"],
        response: `Great choice! <strong>{vehicleType}</strong> is very popular! 🌟

<strong>What's your budget range?</strong> 💰

🚗 ₹5-10 Lakh - Entry level
🚙 ₹10-20 Lakh - Mid range
���️ ₹20-50 Lakh - Premium
���� ₹50+ Lakh - Luxury`,
        nextState: "budget_range",
        collectData: "vehicleType",
        quickReplies: ["₹5-10 Lakh", "₹10-20 Lakh", "₹20-50 Lakh", "₹50+ Lakh"],
      },
    },
  },

  // Childcare Industry
  {
    industry: "Childcare",
    initialMessage: `Hello! 👋 Welcome to <strong>Little Angels Daycare</strong> 👶

Creating a safe, nurturing environment where children thrive!

<strong>How can I help you today?</strong>
✅ Enroll your child
✅ Daily programs
��� Schedule a visit
✅ Ask questions

Your child's happiness is our mission! ��`,
    flows: {
      greeting: {
        triggers: ["hi", "hello", "childcare"],
        response: `Welcome to Little Angels! 👼

How can we help your family today?

1️⃣ Enrollment Information
2️⃣ Programs & Activities
3️⃣ Schedule a Visit
4️⃣ Fees & Timing
5���� Nutrition & Meals`,
        nextState: "childcare_service",
        quickReplies: ["Enrollment", "Programs", "Visit", "Fees", "Nutrition"],
      },
      childcare_service: {
        triggers: ["1", "enrollment", "enroll"],
        response: `Wonderful! Let's get started with enrollment! 📝

<strong>How old is your child?</strong>

👶 6 months - 1 year (Infant care)
🧒 1 - 2 years (Toddler program)
👦 2 - 3 years (Pre-nursery)
👧 3 - 4 years (Nursery)
🧑 4 - 5 years (Pre-kindergarten)`,
        nextState: "child_age",
        quickReplies: [
          "6m-1yr",
          "1-2 years",
          "2-3 years",
          "3-4 years",
          "4-5 years",
        ],
      },
      child_age: {
        triggers: ["months", "years", "age"],
        response: `Perfect! We have an excellent program for <strong>{childAge}</strong> age group! 🎈

<strong>What type of schedule works best for your family?</strong>

🕘 Half Day (9 AM - 1 PM)
🕐 Full Day (8 AM - 6 PM)
🕕 Extended Care (7 AM - 7 PM)
⚡ Flexible Hours (Custom timing)`,
        nextState: "schedule_type",
        collectData: "childAge",
        quickReplies: [
          "Half Day",
          "Full Day",
          "Extended Care",
          "Flexible Hours",
        ],
      },
    },
  },

  // Schools & Colleges Industry
  {
    industry: "Schools & Colleges",
    initialMessage: `Hello! 👋

I'm your <strong>Education Assistant</strong> 🎓

<strong>Welcome to SmartLearn Assist</strong> - your guide to better school and college choices!

<strong>How can I help you today?</strong>

✅ Finding top schools & colleges
✅ Admission process & timelines
✅ Career counseling support
✅ Talk to a Counselor

Let's make your education journey <strong>simple and successful</strong>! 🎯`,
    flows: {
      greeting: {
        triggers: ["hi", "hello", "hey", "start"],
        response: `Great to meet you! 😊

I'm here to help you find the best education option. What are you looking for today?

1️⃣ Search Schools/Colleges
2️⃣ Admission Guidance
3️⃣ Talk to a Counselor
4️⃣ Career Counseling`,
        nextState: "education_type",
        quickReplies: [
          "Search Schools",
          "Admission Guidance",
          "Talk to Counselor",
          "Career Counseling",
        ],
      },
      education_type: {
        triggers: ["1", "search schools", "search", "schools"],
        response: `Perfect! Let's find the best education option for you. 🌟

Please share:

📍 <strong>Location</strong> (e.g., Pune, Mumbai)
🏫 <strong>Type</strong>: School / Junior College / Coaching Institute
📚 <strong>Preferred Board or Stream</strong>`,
        nextState: "location_type",
        collectData: "educationType",
        quickReplies: [
          "CBSE School",
          "ICSE School",
          "State Board",
          "Junior College",
        ],
      },
      location_type: {
        triggers: ["cbse", "icse", "state board", "junior college"],
        response: `Excellent choice! 🎓 {educationType} - great option.

<strong>Which location are you looking in?</strong>
📍 Please tell me your preferred city or area:`,
        nextState: "education_location",
        collectData: "educationType",
        quickReplies: ["Mumbai", "Pune", "Bangalore", "Delhi", "Other"],
      },
      education_location: {
        triggers: ["mumbai", "pune", "bangalore", "delhi", "other"],
        response: `Perfect! 📍 Thank you for your interest in {educationType} education in {educationLocation}. This is an excellent choice for quality education!

Our education counselor will contact you within 20 minutes with detailed information about top schools, admission procedures, and guidance for your educational journey! 📞

Let's make your education dreams come true! 🎓✨`,
        collectData: "educationLocation",
        quickReplies: ["Connect with Counselor", "Get More Info", "Call Me"],
      },
    },
  },

  // Service Agencies Industry
  {
    industry: "Service Agencies",
    initialMessage: `Hello! 👋

I'm your <strong>Service Assistant</strong> 🔧

<strong>Welcome to QuickFix</strong> - reliable help at your doorstep!

<strong>Choose the service you need:</strong>

✅ Electrician / Plumber / Appliance Repair
✅ Home / Deep Cleaning
✅ Beauty / Grooming at Home
✅ Talk to Support

Let's get your service <strong>booked quickly</strong>! 🎯`,
    flows: {
      greeting: {
        triggers: ["hi", "hello", "hey", "start"],
        response: `Great to meet you! 😊

I'm here to help you with home services. What do you need today?

1️⃣ Electrician / Plumber / Appliance Repair
2️⃣ Home / Deep Cleaning
3️⃣ Beauty / Grooming at Home
4️⃣ Talk to Support`,
        nextState: "service_type",
        quickReplies: ["Repairs", "Cleaning", "Beauty Services", "Support"],
      },
      service_type: {
        triggers: ["1", "repairs", "cleaning", "beauty services", "support"],
        response: `Perfect choice! 🔧 Let me help you with that.

Please share the following:

📍 <strong>Your Area/City</strong>
🏠 <strong>Service Needed</strong> (e.g., AC Repair, Sofa Cleaning)
📅 <strong>Preferred Date & Time</strong>`,
        nextState: "service_details",
        collectData: "serviceType",
        quickReplies: ["Today", "Tomorrow", "This Week", "Next Week"],
      },
      service_details: {
        triggers: ["today", "tomorrow", "week"],
        response: `Excellent! 📋 Thank you for choosing QuickFix for your {serviceType} service needs. I understand you need this done {serviceTime}.

Our service coordinator will call you within 30 minutes to confirm details and connect you with the best technician in your area! 📞

Reliable service guaranteed! 🔧✨`,
        collectData: "serviceTime",
        quickReplies: ["Confirm Booking", "Change Time", "Call Me Now"],
      },
    },
  },

  // Travel Agencies Industry
  {
    industry: "Travel Agencies",
    initialMessage: `Hello! 👋

I'm your <strong>Travel Assistant</strong> ✈️

<strong>Welcome to WanderWise</strong> - your travel assistant!

<strong>Choose what you'd like to do:</strong>

✅ Book flights
✅ Holiday packages
✅ Local tours & experiences
✅ Visa / Documentation help

Let's plan your <strong>perfect trip</strong>! 🌍`,
    flows: {
      greeting: {
        triggers: ["hi", "hello", "hey", "start"],
        response: `Excited to help you travel! 😊

What kind of trip are you planning?

1️⃣ Book Flights
2️⃣ Holiday Packages
3️⃣ Local Tours & Experiences
4️⃣ Visa / Documentation Help`,
        nextState: "travel_type",
        quickReplies: [
          "Book Flights",
          "Holiday Packages",
          "Local Tours",
          "Visa Help",
        ],
      },
      travel_type: {
        triggers: [
          "1",
          "book flights",
          "holiday packages",
          "local tours",
          "visa help",
        ],
        response: `Great choice! ��️ Let's plan your trip.

Please provide:

📍 <strong>Destination</strong>
📅 <strong>Travel Dates</strong>
👥 <strong>Number of People</strong>
💰 <strong>Budget Range</strong>`,
        nextState: "travel_details",
        collectData: "travelType",
        quickReplies: ["Domestic", "International", "Budget Travel", "Luxury"],
      },
      travel_details: {
        triggers: ["domestic", "international", "budget travel", "luxury"],
        response: `Perfect! 🌍 Thank you for choosing WanderWise for your {travelType} travel adventure. I understand you're looking for an amazing travel experience!

Our travel expert will call you within 1 hour with customized itinerary, best prices, and exclusive deals for your perfect trip! 📞

Get ready for an unforgettable journey! ✈️🌍✨`,
        collectData: "travelPreference",
        quickReplies: ["Get Quote", "Call Me", "Email Details"],
      },
    },
  },

  // Others - General Assistant
  {
    industry: "Others",
    initialMessage: `Hey! 👋

I'm your <strong>Smart Assistant</strong>

<strong>Welcome to SmartBot</strong> - your personal assistant!

<strong>Please tell me what you're looking for:</strong>

✅ Pet grooming at home
✅ Custom logo design
✅ Home tutor services
✅ Any other service

I'll find the <strong>best solution</strong> for you! 🎯`,
    flows: {
      greeting: {
        triggers: ["hi", "hello", "hey", "start"],
        response: `I'm here to help with any service! 😊

Please describe what you're looking for in a sentence or two.

Examples:
• Pet grooming at home
• Custom logo design
• Home tutor in Mumbai
• Any other service request`,
        nextState: "custom_request",
        quickReplies: ["Pet Services", "Design Services", "Tutoring", "Other"],
      },
      custom_request: {
        triggers: ["pet services", "design services", "tutoring", "other"],
        response: `Got it! 🎯 {customService} - I can definitely help with that.

<strong>Please provide more details:</strong>

📍 <strong>Location</strong> (City/Area)
📅 <strong>When do you need this?</strong>
💰 <strong>Budget range</strong> (if applicable)
📝 <strong>Any specific requirements?</strong>`,
        nextState: "service_requirements",
        collectData: "customService",
        quickReplies: ["ASAP", "This Week", "Flexible Timing", "Call Me"],
      },
            service_requirements: {
        triggers: ["asap", "this week", "flexible timing", "call me"],
        response: `Perfect! 📋 Thank you for choosing SmartBot for your {customService} needs. I understand you need this {serviceTimeline} and I'm here to help!

Our service coordinator will call you within 2 hours with the best service providers, quotes, and options tailored just for you! 📞

We'll find the perfect solution for your needs! ✨`,
        collectData: "serviceTimeline",
        quickReplies: ["Confirm", "Add Details", "Call Now"],
      },
    },
  },
];

// Function to get industry flow
export const getIndustryFlow = (industry: string): ChatFlow | null => {
  return industryFlows.find((flow) => flow.industry === industry) || null;
};

// Function to get response for user input
export const getFlowResponse = (
  flow: ChatFlow,
  currentState: string,
  userInput: string,
  userData: any = {},
): {
  response: string;
  nextState?: string;
  collectData?: string;
  quickReplies?: string[];
} | null => {
  const flowStep = flow.flows[currentState];
  if (!flowStep) return null;

  // Check if user input matches any triggers
  const inputLower = userInput.toLowerCase();
  const matchesTrigger = flowStep.triggers.some((trigger) =>
    inputLower.includes(trigger.toLowerCase()),
  );

  if (matchesTrigger || currentState === "greeting") {
    let response = flowStep.response;

    // Replace placeholders with collected data
    Object.keys(userData).forEach((key) => {
      response = response.replace(new RegExp(`{${key}}`, "g"), userData[key]);
    });

    return {
      response,
      nextState: flowStep.nextState,
      collectData: flowStep.collectData,
      quickReplies: flowStep.quickReplies,
    };
  }

  return null;
};
