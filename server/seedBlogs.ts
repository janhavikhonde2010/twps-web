import { connectToDatabase } from './db/connection';
import Blog from './models/Blog';

const sampleBlogs = [
  {
    title: "Why Most Ads Fail (And What The Wise Parrot Fixes)",
    excerpt: "Running ads isn't hard today. But what happens next? The problem isn't your product. It's your follow-up failure.",
    content: {
      sections: [
        {
          title: "Part 1: The Hidden Truth Behind Ad Failure",
          content: [
            "Running ads isn't hard today. Any business can run Facebook or Google ads with a ₹1,000 budget. But what happens next?",
            "You get 30 leads. You try calling 10. 3 answer. 2 say \"I'll think about it.\" And... you wait. Nothing closes. The problem? It's not your product. It's your follow-up failure.",
            "Why Most Ads Don't Convert:",
            "• You reply late (hours or days later)",
            "• You sound too salesy (instead of being helpful)",
            "• You forget who said what",
            "• You call when they're busy",
            "• You miss building trust"
          ]
        },
        {
          title: "Part 2: What Changes with The Wise Parrot",
          content: [
            "The Wise Parrot fixes the exact points of failure.",
            "✅ Replies instantly when the user is interested (emotionally hot!)",
            "✅ Asks smart questions to qualify them",
            "✅ Recommends the right solution (not just \"What do you want?\")",
            "✅ Handles doubts: budget, timing, approvals",
            "✅ Sends personalized case studies, videos and payment links",
            "All of this happens on WhatsApp, where the user is comfortable, responsive and emotionally open."
          ]
        }
      ]
    },
    author: "The Wise Parrot Team",
    readTime: "8 min read",
    category: "Growth Strategy",
    featured: true,
    published: true,
    views: 2400,
    likes: 156,
    tags: ["growth", "ads", "automation", "conversion"]
  },
  {
    title: "From Missed Leads to Monthly Closures: A Real Estate Agent's Journey",
    excerpt: "Meet Rajat. A real estate agent in Pune with big dreams and a bigger problem. Here's how he turned it around.",
    content: {
      sections: [
        {
          title: "Part 1: The Frustration Every Realtor Feels",
          content: [
            "Meet Rajat. A real estate agent in Pune with big dreams and a bigger problem.",
            "He ran ads on Meta, listed properties on MagicBricks and got 80–100 leads every month. But...",
            "• 60% didn't answer his calls.",
            "• 25% said, \"will visit next weekend\" and never did.",
            "• Only 2–3 site visits happened per week.",
            "The result? Stress, burnout and doubts about whether this career was even worth it."
          ]
        },
        {
          title: "Part 2: The Turning Point",
          content: [
            "In April 2024, Rajat attended a growth workshop where he saw a demo of The Wise Parrot.",
            "He was skeptical. \"Another chatbot?\" he thought.",
            "But this wasn't a chatbot. It was a real estate sales assistant trained in psychology, automation and emotional conversion.",
            "Here's what changed:",
            "• Every Facebook ad lead got a reply within 6 seconds on WhatsApp.",
            "• Leads were asked qualifying questions: Budget? Preferred area? Urgency to move?",
            "• The bot suggested 2 matching projects instantly, with brochures and site pics."
          ]
        }
      ]
    },
    author: "Success Stories",
    readTime: "10 min read",
    category: "Case Study",
    featured: false,
    published: true,
    views: 1800,
    likes: 89,
    tags: ["real estate", "success story", "automation", "sales"]
  },
  {
    title: "Why Doctors Hate Selling (And How We Fixed It With Conversations)",
    excerpt: "Doctors are healers. Not marketers. Not salespeople. But today, even the most qualified doctor faces new pressures.",
    content: {
      sections: [
        {
          title: "Part 1: The Silent Pain Doctors Feel",
          content: [
            "Doctors are healers. Not marketers. Not salespeople.",
            "But today, even the most qualified doctor faces a new pressure:",
            "• Compete with rising clinics",
            "• Handle incoming leads from ads or referrals",
            "• Answer pricing questions",
            "• Explain complex treatments over phone or WhatsApp",
            "It's exhausting. And it's not what they signed up for."
          ]
        },
        {
          title: "Part 2: The Wise Parrot = The Conversational Cure",
          content: [
            "The Wise Parrot was built to solve this exact gap: To bring empathy, clarity and confidence into patient conversations-without making doctors sound like sellers.",
            "What It Does:",
            "• Replies instantly to health inquiries with emotionally intelligent messages",
            "• Shares simple explanations of treatment processes",
            "• Sends introductory videos of the doctor/team",
            "• Offers appointment booking options"
          ]
        }
      ]
    },
    author: "Healthcare Team",
    readTime: "7 min read",
    category: "Healthcare",
    featured: false,
    published: true,
    views: 3100,
    likes: 203,
    tags: ["healthcare", "doctors", "patient care", "automation"]
  }
];

export async function seedBlogs() {
  try {
    await connectToDatabase();
    
    // Clear existing blogs
    await Blog.deleteMany({});
    
    // Insert sample blogs
    const blogs = await Blog.insertMany(sampleBlogs);
    console.log(`Successfully seeded ${blogs.length} blogs`);
    
    return blogs;
  } catch (error) {
    console.error('Error seeding blogs:', error);
    throw error;
  }
}

// Run if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  seedBlogs()
    .then(() => {
      console.log('Blog seeding completed');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Blog seeding failed:', error);
      process.exit(1);
    });
}
