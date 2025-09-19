import Navigation from "@/components/Navigation";
import EnhancedFooter from "@/components/EnhancedFooter";
import {
  User,
  Calendar,
  Eye,
  ThumbsUp,
  PlusCircle,
  BookOpen,
  TrendingUp,
  Sparkles,
  X,
  Heart,
  Share2,
  Bookmark,
  Clock,
  Upload,
  Image,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

interface Blog {
  id: number;
  title: string;
  description: string;
  author: string;
  date: string;
  views: number;
  likes: number;
  isUserCreated?: boolean;
  image?: string;
  expanded?: boolean;
}

export default function Blogs() {
  const [showForm, setShowForm] = useState(false);
  const [newBlog, setNewBlog] = useState({
    title: "",
    description: "",
    author: "",
    image: null as File | null,
  });
  const [userBlogs, setUserBlogs] = useState<Blog[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>("");
  const [bookmarkedBlogs, setBookmarkedBlogs] = useState<Set<string | number>>(new Set());
  const [expandedBlogs, setExpandedBlogs] = useState<Set<string | number>>(new Set());
  const [showPreview, setShowPreview] = useState(false);

  // Load user blogs from API on component mount
  useEffect(() => {
    fetchUserBlogs();
    loadBookmarks();
  }, []);

  const loadBookmarks = () => {
    const bookmarks = JSON.parse(localStorage.getItem('bookmarkedBlogs') || '[]');
    const bookmarkIds = new Set(bookmarks.map((b: Blog) => b.id));
    setBookmarkedBlogs(bookmarkIds);
  };

  const loadBlogsFromStorage = () => {
    try {
      const savedBlogs = localStorage.getItem('userBlogs');
      if (savedBlogs) {
        const parsedBlogs = JSON.parse(savedBlogs);
        setUserBlogs(parsedBlogs);
        console.log('Loaded blogs from localStorage:', parsedBlogs.length);
        return parsedBlogs.length;
      } else {
        setUserBlogs([]);
        return 0;
      }
    } catch (error) {
      console.error('Error loading from localStorage:', error);
      setUserBlogs([]);
      return 0;
    }
  };

  const fetchUserBlogs = async () => {
    try {
      setIsLoading(true);
      setError("");

      // Load from localStorage only - no network calls
      const localBlogCount = loadBlogsFromStorage();
      setIsLoading(false);

      // Show appropriate message based on data
      if (localBlogCount > 0) {
        setError(''); // Clear any previous errors
      } else {
        setError('No blogs yet - create your first blog below!');
      }

    } catch (error) {
      console.error('Error loading blogs:', error);
      setUserBlogs([]);
      setIsLoading(false);
      setError('Error loading blogs. Please refresh the page.');
    }
  };

  const blogs: Blog[] = [
    {
      id: 1,
      title: "🚀 Why Most Ads Fail (And What The Wise Parrot Fixes)",
      description:
        "🎯 Running successful ads isn't the challenge today - any business can get clicks, impressions, and leads. The real problem starts after someone clicks your ad. What happens next determines whether your marketing budget generates revenue or just vanishes into digital space.\n\n💡 The harsh reality: 80% of businesses lose potential customers not because their ads are bad, but because their follow-up strategy is broken. When someone clicks your ad, they're emotionally invested. They have a problem, they've seen your solution, and they're ready to engage. But then what?\n\n❌ Most businesses either respond too late, send generic messages, or completely miss the emotional window. Your lead goes from \"interested prospect\" to \"another number in your CRM\" within hours.\n\n✅ The Wise Parrot changes this entire dynamic by turning your ad clicks into intelligent, personalized conversations that happen instantly. 🤖💬\n\n🚀 Key Benefits:\n• Instant response to every lead (6 seconds or less)\n• Personalized conversations that feel human\n• Smart qualification to identify hot prospects\n• Seamless handoff to your sales team\n• 10x higher conversion rates than traditional follow-up",
      author: "The Wise Parrot Team",
      date: "2024-07-01",
      views: 0,
      likes: 0,
    },
    {
      id: 2,
      title:
        "🏘️ From Missed Leads to Monthly Closures: A Real Estate Agent's Journey with The Wise Parrot",
      description:
        "👨‍💼 Meet Rajat, a real estate agent in Pune who was drowning in leads but struggling to convert them into actual sales. Like most agents, he was spending ₹50,000+ monthly on Facebook ads and MagicBricks listings, generating 80-100 leads every month. Sounds great, right? Wrong. 😔\n\n📊 Here's what was actually happening:\n• 60% of leads never answered his calls 📞\n• 70% said 'we'll think about it' and disappeared forever 👻\n• Working 12-hour days with manual follow-ups ⏰\n• Closing only 1-2 deals per month 📉\n• ROI was terrible, stress through the roof 😰\n\n🎯 Then he discovered The Wise Parrot. Within 30 days, everything changed:\n\n✅ Amazing Results:\n• AI engaged every lead within 6 seconds\n• Smart qualifying questions automatically sent\n• Personalized property videos delivered instantly\n• Site visits booked automatically through chat\n• Conversion rate jumped from 2% to 12%\n• Closed a ₹1.2 Cr deal with zero manual follow-ups\n\n🏆 Today: Rajat works 6 hours instead of 12 and closes 8-10 deals monthly! His stress is gone, his income tripled, and he actually has time for his family. 💪💰\n\n🌟 The Secret: Smart automation that feels personal, not robotic.",
      author: "The Wise Parrot Team",
      date: "2024-07-05",
      views: 0,
      likes: 0,
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      // Create blog entry first (offline-first)
      let imageUrl = "";
      if (newBlog.image) {
        imageUrl = URL.createObjectURL(newBlog.image);
      }

      const newEntry: Blog = {
        id: Date.now(),
        title: newBlog.title,
        description: newBlog.description,
        author: newBlog.author,
        date: new Date().toISOString().split("T")[0],
        views: 0,
        likes: 0,
        isUserCreated: true,
        image: imageUrl || undefined,
      };

      // Add to current blogs and save locally
      const currentBlogs = [...userBlogs, newEntry];
      setUserBlogs(currentBlogs);
      localStorage.setItem('userBlogs', JSON.stringify(currentBlogs));

      // Reset form
      setNewBlog({ title: "", description: "", author: "", image: null });
      setShowForm(false);

      // Blog saved successfully to localStorage - no server sync needed
      console.log('Blog saved locally successfully');

    } catch (error) {
      console.error('Error creating blog:', error);
      setError('Failed to create blog. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteUserBlog = async (blogId: string | number) => {
    if (!confirm("Are you sure you want to delete this blog?")) return;

    try {
      setIsLoading(true);

      // Delete locally first (offline-first)
      const updatedBlogs = userBlogs.filter(blog => blog.id !== blogId);
      setUserBlogs(updatedBlogs);
      localStorage.setItem('userBlogs', JSON.stringify(updatedBlogs));

      // Blog deleted successfully from localStorage - no server sync needed
      console.log('Blog deleted locally successfully');

    } catch (error) {
      console.error('Error deleting blog:', error);
      setError('Failed to delete blog. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleShare = async (blog: Blog) => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: blog.title,
          text: blog.description,
          url: window.location.href,
        });
      } else {
        // Fallback for browsers that don't support Web Share API
        const shareData = `${blog.title}\n\n${blog.description}\n\n${window.location.href}`;
        await navigator.clipboard.writeText(shareData);
        alert('Blog content copied to clipboard!');
      }
    } catch (error) {
      console.error('Error sharing:', error);
      // Fallback: copy to clipboard
      try {
        const shareData = `${blog.title}\n\n${blog.description}\n\n${window.location.href}`;
        await navigator.clipboard.writeText(shareData);
        alert('Blog content copied to clipboard!');
      } catch (clipboardError) {
        alert('Sharing not supported on this browser');
      }
    }
  };

  const handleBookmark = (blog: Blog) => {
    const bookmarks = JSON.parse(localStorage.getItem('bookmarkedBlogs') || '[]');
    const isBookmarked = bookmarkedBlogs.has(blog.id);

    if (isBookmarked) {
      const updatedBookmarks = bookmarks.filter((b: Blog) => b.id !== blog.id);
      localStorage.setItem('bookmarkedBlogs', JSON.stringify(updatedBookmarks));
      setBookmarkedBlogs(prev => {
        const newSet = new Set(prev);
        newSet.delete(blog.id);
        return newSet;
      });
      alert('Removed from bookmarks');
    } else {
      bookmarks.push(blog);
      localStorage.setItem('bookmarkedBlogs', JSON.stringify(bookmarks));
      setBookmarkedBlogs(prev => new Set(prev).add(blog.id));
      alert('Added to bookmarks');
    }
  };

  const toggleExpandBlog = (blogId: string | number) => {
    setExpandedBlogs(prev => {
      const newSet = new Set(prev);
      if (newSet.has(blogId)) {
        newSet.delete(blogId);
      } else {
        newSet.add(blogId);
      }
      return newSet;
    });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatBlogContent = (content: string) => {
    // Split content into paragraphs
    const paragraphs = content.split('\n\n');

    return paragraphs.map((paragraph, index) => {
      // Remove asterisks and apply enhanced styling for bold text
      let formattedParagraph = paragraph.replace(/\*\*(.*?)\*\*/g, '<span class="font-bold text-gray-900 bg-gradient-to-r from-orange-100 to-red-100 px-2 py-1 rounded-md">$1</span>');

      // Format bullet points with enhanced styling
      const lines = formattedParagraph.split('\n');
      const formattedLines = lines.map(line => {
        if (line.trim().startsWith('•') || line.trim().startsWith('-')) {
          return `<div class="flex items-start gap-3 mb-2 pl-2">
            <span class="text-[#ef631d] font-bold mt-1 text-lg">●</span>
            <span class="text-gray-700 leading-relaxed">${line.replace(/^[•\-]\s*/, '')}</span>
          </div>`;
        }
        return line;
      });

      const isListContainer = formattedLines.some(line => line.includes('class="flex items-start gap-3'));

      if (isListContainer) {
        return (
          <div key={index} className="mb-6 bg-gradient-to-r from-orange-50/50 to-red-50/50 p-4 rounded-xl border-l-4 border-[#ef631d]">
            <div dangerouslySetInnerHTML={{ __html: formattedLines.join('') }} />
          </div>
        );
      }

      // Enhanced paragraph styling
      return (
        <p key={index} className="mb-4 text-gray-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: formattedParagraph }} />
      );
    });
  };

  const allBlogs = [...blogs, ...userBlogs];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-16 sm:pt-20 md:pt-24 lg:pt-28 pb-16 sm:pb-20 md:pb-24 lg:pb-28 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-[0.02]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, #ef631d 1px, transparent 0)`,
              backgroundSize: "40px 40px",
            }}
          ></div>
        </div>

        <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            {/* Blog Logo Card */}
            <div className="flex justify-center mb-6 sm:mb-8 md:mb-10 lg:mb-12">
              <div className="bg-white rounded-xl sm:rounded-2xl md:rounded-3xl p-3 sm:p-4 md:p-6 lg:p-8 shadow-lg sm:shadow-xl md:shadow-2xl border border-gray-100">
                <div className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 mx-auto bg-gradient-to-br from-orange-100 to-red-100 rounded-lg sm:rounded-xl flex items-center justify-center">
                  <BookOpen className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 text-orange-600" />
                </div>
              </div>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-7xl font-black text-gray-900 mb-3 sm:mb-4 md:mb-6 leading-tight px-2 sm:px-0">
              Our <span className="text-[#ef631d]">Blog</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-600 mb-3 sm:mb-4 md:mb-6 max-w-4xl mx-auto leading-relaxed px-2 sm:px-0">
              Discover Valuable Insights and Smart Advertising Tips
            </p>


            {/* Info Display */}
            {error && (
              <div className="mb-6 max-w-2xl mx-auto">
                <div className={`px-4 py-3 rounded-lg ${
                  error.includes('No blogs yet')
                    ? 'bg-blue-100 border border-blue-400 text-blue-700'
                    : error.includes('Error')
                    ? 'bg-red-100 border border-red-400 text-red-700'
                    : 'bg-yellow-100 border border-yellow-400 text-yellow-700'
                }`}>
                  <p className="text-sm">{error}</p>
                  {error.includes('Error') && (
                    <button
                      onClick={() => {
                        setError("");
                        fetchUserBlogs();
                      }}
                      className="mt-1 text-xs underline hover:no-underline"
                    >
                      Try again
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-6 max-w-md sm:max-w-lg md:max-w-2xl mx-auto px-2 sm:px-0">
              <div className="bg-white rounded-lg sm:rounded-xl md:rounded-2xl p-3 sm:p-4 md:p-6 shadow-lg border border-gray-100">
                <div className="text-xl sm:text-2xl md:text-3xl font-black text-[#ef631d] mb-1 sm:mb-2">
                  {allBlogs.length}
                </div>
                <div className="text-xs sm:text-sm md:text-base text-gray-600 font-medium">
                  Total Articles
                </div>
              </div>
              <div className="bg-white rounded-lg sm:rounded-xl md:rounded-2xl p-3 sm:p-4 md:p-6 shadow-lg border border-gray-100">
                <div className="text-xl sm:text-2xl md:text-3xl font-black text-[#ef631d] mb-1 sm:mb-2">
                  {userBlogs.length}
                </div>
                <div className="text-xs sm:text-sm md:text-base text-gray-600 font-medium">
                  Your Blogs
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Content */}
      <section className="pb-8 sm:pb-12 md:pb-16 lg:pb-20">
        <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            
            {/* Add Blog Button - Enhanced */}
            <div className="flex justify-center mb-8 sm:mb-10 md:mb-12">
              <Button
                onClick={(e) => {
                  e.preventDefault();
                  console.log('Create New Article button clicked. Current showForm:', showForm);
                  setShowForm(!showForm);
                  console.log('showForm should now be:', !showForm);
                }}
                className="group bg-gradient-to-r from-[#ef631d] to-[#d55419] hover:from-[#d55419] hover:to-[#bf4515] text-white px-4 sm:px-6 md:px-8 py-3 sm:py-4 text-sm sm:text-base md:text-lg font-bold rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <PlusCircle className="mr-2 sm:mr-3 h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 group-hover:rotate-90 transition-transform duration-300" />
                <span className="hidden sm:inline">{showForm ? 'Cancel' : 'Create New Article'}</span>
                <span className="sm:hidden">{showForm ? 'Cancel' : 'Create Article'}</span>
                <Sparkles className="ml-2 sm:ml-3 h-4 w-4 sm:h-5 sm:w-5 opacity-70" />
              </Button>
            </div>


            {/* Blog Form - Enhanced */}
            {showForm && (
              <div className="mb-8 sm:mb-10 md:mb-12 mx-2 sm:mx-4 md:mx-0">
                <div className="bg-white rounded-2xl sm:rounded-3xl shadow-xl sm:shadow-2xl border border-gray-100 overflow-hidden">
                  <div className="bg-gradient-to-r from-[#ef631d] to-[#d55419] p-4 sm:p-6 md:p-8 text-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-1 sm:mb-2">Create New Article</h3>
                        <p className="text-orange-100 text-sm sm:text-base">Share your insights with the community</p>
                      </div>
                      <button
                        onClick={() => setShowForm(false)}
                        className="p-1.5 sm:p-2 hover:bg-white/20 rounded-lg transition-colors"
                      >
                        <X className="h-5 w-5 sm:h-6 sm:w-6" />
                      </button>
                    </div>
                  </div>
                  <form onSubmit={handleSubmit} className="p-4 sm:p-6 md:p-8 space-y-4 sm:space-y-6">
                    <div>
                      <label className="block text-base sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3">
                        Article Title
                        <span className="text-xs sm:text-sm font-normal text-gray-500 ml-2">
                          (Add emojis to make it catchy! 🎯)
                        </span>
                      </label>
                      <input
                        type="text"
                        value={newBlog.title}
                        onChange={(e) => setNewBlog({ ...newBlog, title: e.target.value })}
                        className="w-full p-3 sm:p-4 border-2 border-gray-200 rounded-lg sm:rounded-xl focus:border-[#ef631d] focus:ring-2 focus:ring-orange-100 transition-colors text-sm sm:text-base md:text-lg"
                        placeholder="🚀 Enter a compelling title with emojis..."
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-base sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3">
                        Description
                        <span className="text-xs sm:text-sm font-normal text-gray-500 ml-2">
                          (Support emojis 😊 and rich formatting)
                        </span>
                      </label>
                      <textarea
                        value={newBlog.description}
                        onChange={(e) => setNewBlog({ ...newBlog, description: e.target.value })}
                        className="w-full p-3 sm:p-4 border-2 border-gray-200 rounded-lg sm:rounded-xl focus:border-[#ef631d] focus:ring-2 focus:ring-orange-100 transition-colors text-sm sm:text-base md:text-lg min-h-[120px] sm:min-h-[150px]"
                        placeholder="📝 Write your article content...

💡 Formatting Tips:
• Add emojis to make it engaging 🎉
• Use • for bullet points
• Press Enter twice for paragraphs
• Important text will be automatically highlighted

Example:
🚀 Why this matters:
Your amazing content here with emojis! ✨

✅ Key benefits:
• Point one 📈
• Point two 💪
• Point three 🎯"
                        required
                      />

                      {/* Emoji Quick Access */}
                      <div className="mt-2 flex flex-wrap gap-1">
                        <span className="text-xs text-gray-500 mr-2">Quick emojis:</span>
                        {['🚀', '💡', '✅', '❌', '📈', '💪', '🎯', '⭐', '🔥', '💰', '📱', '🎉'].map((emoji) => (
                          <button
                            key={emoji}
                            type="button"
                            onClick={() => {
                              const textarea = document.querySelector('textarea[placeholder*="Write your article"]') as HTMLTextAreaElement;
                              if (textarea) {
                                const start = textarea.selectionStart;
                                const end = textarea.selectionEnd;
                                const newValue = newBlog.description.substring(0, start) + emoji + newBlog.description.substring(end);
                                setNewBlog({ ...newBlog, description: newValue });
                                // Reset cursor position
                                setTimeout(() => {
                                  textarea.setSelectionRange(start + emoji.length, start + emoji.length);
                                  textarea.focus();
                                }, 0);
                              }
                            }}
                            className="text-lg hover:bg-gray-100 rounded px-1 py-0.5 transition-colors"
                          >
                            {emoji}
                          </button>
                        ))}
                      </div>

                      {/* Preview Toggle */}
                      {newBlog.description && (
                        <div className="mt-3">
                          <button
                            type="button"
                            onClick={() => setShowPreview(!showPreview)}
                            className="text-[#ef631d] hover:text-[#d55419] font-semibold text-sm transition-colors duration-200"
                          >
                            {showPreview ? '📝 Edit Content' : '👁️ Preview Content'}
                          </button>

                          {showPreview && (
                            <div className="mt-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
                              <h4 className="font-semibold text-gray-900 mb-2">Preview:</h4>
                              <div className="text-sm text-gray-700 leading-relaxed">
                                {formatBlogContent(newBlog.description)}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                    <div>
                      <label className="block text-base sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3">Author Name</label>
                      <input
                        type="text"
                        value={newBlog.author}
                        onChange={(e) => setNewBlog({ ...newBlog, author: e.target.value })}
                        className="w-full p-3 sm:p-4 border-2 border-gray-200 rounded-lg sm:rounded-xl focus:border-[#ef631d] focus:ring-2 focus:ring-orange-100 transition-colors text-sm sm:text-base md:text-lg"
                        placeholder="Your name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-base sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3">
                        Article Image
                        <span className="text-xs sm:text-sm font-normal text-gray-500 ml-1 sm:ml-2">(Optional)</span>
                      </label>
                      <div className="border-2 border-dashed border-gray-200 rounded-lg sm:rounded-xl p-4 sm:p-6 text-center hover:border-[#ef631d] transition-colors">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => {
                            const file = e.target.files?.[0] || null;
                            setNewBlog({ ...newBlog, image: file });
                          }}
                          className="hidden"
                          id="image-upload"
                        />
                        <label
                          htmlFor="image-upload"
                          className="cursor-pointer flex flex-col items-center space-y-2"
                        >
                          {newBlog.image ? (
                            <div className="text-center">
                              <img
                                src={URL.createObjectURL(newBlog.image)}
                                alt="Preview"
                                className="max-w-xs max-h-32 mx-auto rounded-lg mb-2"
                              />
                              <p className="text-sm text-gray-600">{newBlog.image.name}</p>
                              <p className="text-xs text-gray-400">Click to change image</p>
                            </div>
                          ) : (
                            <div className="text-center">
                              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                                <Image className="w-6 h-6 text-gray-400" />
                              </div>
                              <p className="text-gray-600">Click to upload an image</p>
                              <p className="text-xs text-gray-400">PNG, JPG, GIF up to 10MB</p>
                            </div>
                          )}
                        </label>
                      </div>
                    </div>
                    <div className="flex justify-end pt-3 sm:pt-4">
                      <Button
                        type="submit"
                        disabled={isLoading}
                        className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 disabled:bg-gray-400 text-white px-4 sm:px-6 md:px-8 py-2.5 sm:py-3 text-sm sm:text-base md:text-lg font-bold rounded-lg sm:rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                      >
                        {isLoading ? 'Publishing...' : 'Publish Article'}
                      </Button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* Loading Indicator */}
            {isLoading && !showForm && (
              <div className="flex justify-center py-12">
                <div className="text-center">
                  <div className="w-8 h-8 border-2 border-[#ef631d] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                  <p className="text-gray-600">Loading blogs...</p>
                </div>
              </div>
            )}

            {/* Blog Articles Grid - Enhanced */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
              {allBlogs.map((blog) => (
                <article
                  key={blog.id}
                  onClick={() => toggleExpandBlog(blog.id)}
                  className={`group bg-white rounded-xl sm:rounded-2xl md:rounded-3xl shadow-lg hover:shadow-2xl border transition-all duration-300 hover:transform hover:scale-[1.02] cursor-pointer overflow-hidden ${
                    expandedBlogs.has(blog.id)
                      ? 'border-[#ef631d] shadow-xl shadow-orange-500/10'
                      : 'border-gray-100'
                  }`}
                >
                  {/* Blog Image */}
                  {blog.image && (
                    <div className="aspect-video overflow-hidden">
                      <img
                        src={blog.image}
                        alt={blog.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}

                  {/* Blog Header */}
                  <div className="p-4 sm:p-6 md:p-8">
                    <div className="flex items-start justify-between mb-3 sm:mb-4">
                      <div className="flex items-center space-x-2 sm:space-x-3">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-orange-100 to-red-100 rounded-lg sm:rounded-xl flex items-center justify-center">
                          {blog.isUserCreated ? (
                            <User className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-orange-600" />
                          ) : (
                            <BookOpen className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-orange-600" />
                          )}
                        </div>
                        <div>
                          <p className="text-xs sm:text-sm font-semibold text-gray-900">{blog.author}</p>
                          <p className="text-xs text-gray-500">{formatDate(blog.date)}</p>
                        </div>
                      </div>
                      {blog.isUserCreated && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteUserBlog(blog.id);
                          }}
                          className="opacity-0 group-hover:opacity-100 p-2 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition-all duration-200"
                          title="Delete blog"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      )}
                    </div>

                    <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 leading-tight group-hover:text-[#ef631d] transition-colors">
                      {blog.title}
                    </h2>

                    <div className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 leading-relaxed relative">
                      <div className={`transition-all duration-500 ease-in-out ${expandedBlogs.has(blog.id) ? 'max-h-none' : 'max-h-20 overflow-hidden relative'}`}>
                        <div className={expandedBlogs.has(blog.id) ? '' : 'line-clamp-3'}>
                          {expandedBlogs.has(blog.id) ? (
                            <div>{formatBlogContent(blog.description)}</div>
                          ) : (
                            <p>{blog.description}</p>
                          )}
                        </div>

                        {!expandedBlogs.has(blog.id) && blog.description.length > 150 && (
                          <div className="absolute bottom-0 left-0 right-0 h-6 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none"></div>
                        )}
                      </div>

                      {blog.description.length > 150 && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleExpandBlog(blog.id);
                          }}
                          className="inline-flex items-center text-[#ef631d] hover:text-[#d55419] font-semibold text-sm mt-3 transition-all duration-200 hover:gap-2 group"
                        >
                          {expandedBlogs.has(blog.id) ? (
                            <>
                              Read Less
                              <ChevronUp className="h-4 w-4 ml-1 group-hover:transform group-hover:-translate-y-0.5 transition-transform" />
                            </>
                          ) : (
                            <>
                              Read Full Article
                              <ChevronDown className="h-4 w-4 ml-1 group-hover:transform group-hover:translate-y-0.5 transition-transform" />
                            </>
                          )}
                        </button>
                      )}
                    </div>

                    {/* Blog Stats */}
                    <div className="flex items-center justify-between pt-3 sm:pt-4 border-t border-gray-100">
                      <div className="flex items-center space-x-3 sm:space-x-4 text-xs sm:text-sm text-gray-500">
                        <span className="flex items-center space-x-1">
                          <Clock className="h-3 w-3 sm:h-4 sm:w-4" />
                          <span>5 min read</span>
                        </span>
                        <span className="flex items-center space-x-1 bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs">
                          <BookOpen className="h-3 w-3" />
                          <span>Free to Read</span>
                        </span>
                      </div>

                      <div className="flex items-center space-x-1 sm:space-x-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleShare(blog);
                          }}
                          className="p-1.5 sm:p-2 text-gray-400 hover:bg-blue-50 hover:text-blue-500 rounded-lg transition-all duration-200"
                          title="Share article"
                        >
                          <Share2 className="h-3 w-3 sm:h-4 sm:w-4" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleBookmark(blog);
                          }}
                          className={`p-1.5 sm:p-2 rounded-lg transition-all duration-200 ${
                            bookmarkedBlogs.has(blog.id)
                              ? 'bg-yellow-50 text-yellow-500'
                              : 'text-gray-400 hover:bg-yellow-50 hover:text-yellow-500'
                          }`}
                          title={bookmarkedBlogs.has(blog.id) ? "Remove from bookmarks" : "Add to bookmarks"}
                        >
                          <Bookmark className={`h-3 w-3 sm:h-4 sm:w-4 ${bookmarkedBlogs.has(blog.id) ? 'fill-current' : ''}`} />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Empty State */}
            {allBlogs.length === 0 && (
              <div className="text-center py-12 sm:py-16 px-4">
                <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-orange-100 to-red-100 rounded-2xl sm:rounded-3xl flex items-center justify-center mx-auto mb-4 sm:mb-6">
                  <BookOpen className="w-10 h-10 sm:w-12 sm:h-12 text-orange-600" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 sm:mb-3">No articles yet</h3>
                <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8 max-w-md mx-auto">
                  Start sharing your insights and knowledge with the community by creating your first article.
                </p>
                <Button
                  onClick={() => setShowForm(true)}
                  className="bg-gradient-to-r from-[#ef631d] to-[#d55419] hover:from-[#d55419] hover:to-[#bf4515] text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg sm:rounded-xl text-sm sm:text-base"
                >
                  Create Your First Article
                </Button>
              </div>
            )}

            {/* Floating Stats Card */}
            {userBlogs.length > 0 && (
              <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 bg-white rounded-xl sm:rounded-2xl shadow-xl border border-gray-100 p-3 sm:p-4 max-w-xs z-40">
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-green-100 to-emerald-100 rounded-lg sm:rounded-xl flex items-center justify-center">
                    <TrendingUp className="h-5 w-5 sm:h-6 sm:w-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm font-semibold text-gray-900">Your Impact</p>
                    <p className="text-xs text-gray-500">{userBlogs.length} articles published</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <EnhancedFooter />
    </div>
  );
}
