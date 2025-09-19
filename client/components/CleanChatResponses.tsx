// Clean chatbot responses without * and # symbols
export const getRealEstateChatResponse = (
  userInput: string,
  chatState: string,
  userPreferences: any,
  setChatState: any,
  setUserPreferences: any,
) => {
  let botResponse = "";

  // Handle greetings
  if (
    chatState === "greeting" &&
    (userInput.includes("hi") ||
      userInput.includes("hello") ||
      userInput.includes("hey") ||
      userInput.includes("hie"))
  ) {
    botResponse = `Hello! 👋

<strong>Welcome to The Dream Homes</strong> your trusted partner in smart property choices! 🏡

<strong>With 5+ years of experience, we help you:</strong>
✅ Your perfect home is just a choice away
✅ Invest with confidence and clarity
✅ Get expert, honest guidance

Let's make your real estate journey <strong>simple, smart and successful</strong>.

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
      botResponse = `🏗 <strong>Awesome!</strong> Let's find your perfect space in Pune. Just a few quick questions so we can recommend the best-fit properties for you.

📍 <strong>What's your preferred location?</strong>
(e.g. Baner, Hinjewadi, Kharadi)
I'll shortlist the best available properties based on your choice 🏙`;
      setChatState("location");
    } else if (userInput.includes("2") || userInput.includes("about")) {
      botResponse = `💛 <strong>Welcome to Dream Homes!</strong>

At Dream Homes, your dreams matter. We make your journey to a perfect home smooth, clear and joyful. Let's turn your dream home into reality today!

<strong>Let's turn your dream home into your real home today!</strong> 😊

1️⃣ Why Choose Us
2️⃣ Our Commitment
3️⃣ What sets us apart`;
      setChatState("about_menu");
    } else if (
      userInput.includes("3") ||
      userInput.includes("expert") ||
      userInput.includes("talk")
    ) {
      botResponse = `<strong>Great choice!</strong> ✨
<strong>Let's make your home journey easier.</strong> 🏡

You can talk directly to our <strong>The Dream Homes expert</strong> for personalized guidance, site visit bookings and transparent advice.

📞 <strong>Call us now at:</strong> +919766112145

We're here to help you find your dream home seamlessly! 💛`;
      setChatState("expert");
    }
  }

  // Handle location selection
  else if (chatState === "location") {
    setUserPreferences((prev) => ({ ...prev, location: userInput }));
    botResponse = `✨ <strong>Excellent choice!</strong>
${userInput} is one of the fastest-growing residential corridors with premium projects and excellent connectivity. 🚇

What's your budget range for the property? 💰
(Example: 80L-90L, 90L-1Cr, 1Cr+)`;
    setChatState("budget");
  }

  // Handle budget selection
  else if (chatState === "budget") {
    setUserPreferences((prev) => ({ ...prev, budget: userInput }));
    botResponse = `💸 <strong>Got it!</strong>
We'll focus on premium properties around ${userInput} that offer the best value and future appreciation in ${userPreferences.location}. 📈

Now just one last question…
🔍 What configuration are you looking for?
(Example: 1BHK, 2BHK, 3BHK or any specific preference?)`;
    setChatState("configuration");
  }

  // Handle configuration selection
  else if (chatState === "configuration") {
    setUserPreferences((prev) => ({ ...prev, configuration: userInput }));
    botResponse = `🏡 <strong>Wonderful!</strong>
A ${userInput} in ${userPreferences.location} around ₹${userPreferences.budget} is a solid choice.

<strong>Here are some top property options available for you:</strong>

1️⃣ <strong>Serene Enclave</strong>
📍 Location: Hinjewadi Phase 2
🏡 Configuration: 2BHK

2️⃣ <strong>Green Valley Residency</strong>
📍 Location: Hinjewadi Phase 1
🏡 Configuration: 2BHK

3️⃣ <strong>Royal Heights</strong>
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
<strong>Serene Enclave</strong> is ideal for peaceful living with great resale value. Here's a snapshot:

🏡 <strong>Serene Enclave</strong>
🆔 Property Code: SE2024
📍 Location: Hinjewadi Phase 2
🏠 Configuration: 2BHK
💰 Price Range: ₹95L - ₹98L
🗓 Possession Status: Ready to Move
📅 Possession Date: Immediate
📐 Carpet Area: 850 sq.ft.

✨ <strong>Highlights:</strong>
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
Sending over the images and walkthrough video of ${userPreferences.propertyInterest} now - it's a lovely space you'll really enjoy! 🌟🏡

🎬 Video Link: www.dreamhomes.com/serene-enclave-video
📸 Image Gallery: www.dreamhomes.com/serene-enclave-images

Once you've seen them…
Would you like to book a site visit?`;
      setChatState("site_visit");
    }
  }

  // Handle site visit booking
  else if (chatState === "site_visit") {
    if (userInput.includes("yes") || userInput.includes("book")) {
      botResponse = `Brilliant! 🎉
You can directly book your visit to <strong>${userPreferences.propertyInterest}</strong> with the link below 👇

🔗 <strong>Book Site Visit Now:</strong> www.thewiseparrot.com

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
      botResponse = `🏡 <strong>Why Dream Homes?</strong>

✔ Trusted partners for hassle-free property needs
✔ Quick, reliable maintenance for stress-free living
✔ All-in-one solutions so you live with ease

✨ <strong>Dream Homes – Your comfort, our priority!</strong>`;
    } else if (userInput.includes("2") || userInput.includes("commitment")) {
      botResponse = `<strong>At Dream Homes</strong>, we promise trust, comfort and reliability in every step. From seamless deals to prompt support, we're committed to making your home journey stress-free and fulfilling.

<strong>Your dreams, our promise!</strong> ✨`;
    } else if (
      userInput.includes("3") ||
      userInput.includes("apart") ||
      userInput.includes("sets")
    ) {
      botResponse = `<strong>What Sets Us Apart</strong> ✨
Personalized service, seamless processes and genuine care in every step.
We don't just sell homes; we create experiences where your dreams truly feel at home.

<strong>Your comfort, our priority!</strong> ✨`;
    }
  }

  // Default response
  else {
    botResponse =
      "I understand! Feel free to type 'hi' to start over or let me know what specific information you'd like about our properties. I'm here to help! 😊";
  }

  return botResponse;
};
