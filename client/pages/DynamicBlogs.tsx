import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navigation from "@/components/Navigation";
import EnhancedFooter from "@/components/EnhancedFooter";
import {
  ArrowRight,
  Clock,
  User,
  Calendar,
  Eye,
  ThumbsUp,
  Quote,
  CheckCircle,
  Search,
  Filter,
  Loader2,
  Plus,
  Edit,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface BlogSection {
  title: string;
  content: string[];
}

interface Blog {
  _id: string;
  title: string;
  excerpt: string;
  content: {
    sections: BlogSection[];
  };
  author: string;
  date: string;
  readTime: string;
  category: string;
  featured: boolean;
  views: number;
  likes: number;
  image?: string;
  tags: string[];
  slug: string;
}

interface BlogStats {
  totalReaders: number;
  totalLikes: number;
  totalArticles: number;
}

export default function DynamicBlogs() {
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState<BlogStats>({
    totalReaders: 0,
    totalLikes: 0,
    totalArticles: 0
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [email, setEmail] = useState("");
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [subscriptionMessage, setSubscriptionMessage] = useState("");
  const [isSeeding, setIsSeeding] = useState(false);

  const categories = [
    "All",
    "Growth Strategy",
    "Case Study", 
    "Healthcare",
    "Real Estate",
    "Technology",
    "Tips & Tricks"
  ];

  useEffect(() => {
    fetchBlogs();
  }, [searchQuery, selectedCategory, featuredOnly]);

  const fetchBlogs = async () => {
    try {
      setIsLoading(true);
      const params = new URLSearchParams();
      
      if (searchQuery) params.append('search', searchQuery);
      if (selectedCategory !== 'All') params.append('category', selectedCategory);
      if (featuredOnly) params.append('featured', 'true');
      
      const response = await fetch(`/api/blogs?${params.toString()}`);
      const data = await response.json();

      if (data.success) {
        setBlogs(data.data);
        calculateStats(data.data);
      }
    } catch (error) {
      console.error('Error fetching blogs:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const calculateStats = (blogData: Blog[]) => {
    const totalViews = blogData.reduce((sum, blog) => sum + blog.views, 0);
    const totalLikes = blogData.reduce((sum, blog) => sum + blog.likes, 0);
    
    setStats({
      totalReaders: totalViews,
      totalLikes: totalLikes,
      totalArticles: blogData.length
    });
  };

  const handleBlogClick = (blog: Blog) => {
    navigate(`/blog/${blog.slug}`);
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim()) {
      setSubscriptionMessage("Please enter your email address");
      return;
    }

    setIsSubscribing(true);
    setSubscriptionMessage("");

    try {
      const response = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: email.trim() }),
      });

      const data = await response.json();

      if (data.success) {
        setSubscriptionMessage(data.message);
        setEmail("");
      } else {
        setSubscriptionMessage(data.message || 'Subscription failed. Please try again.');
      }
    } catch (error) {
      console.error('Subscription error:', error);
      setSubscriptionMessage('Network error. Please check your connection and try again.');
    } finally {
      setIsSubscribing(false);
    }
  };

  const handleSeedBlogs = async () => {
    if (!confirm('This will add 3 sample blog posts to get you started. Continue?')) return;

    setIsSeeding(true);
    try {
      const response = await fetch('/api/blogs/seed', {
        method: 'POST',
      });

      const data = await response.json();

      if (data.success) {
        alert(data.message);
        fetchBlogs(); // Refresh the blogs list
      } else {
        alert('Failed to seed blogs: ' + data.message);
      }
    } catch (error) {
      console.error('Error seeding blogs:', error);
      alert('Failed to seed blogs. Please try again.');
    } finally {
      setIsSeeding(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short'
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-24 sm:pt-28 lg:pt-32 pb-20 sm:pb-24 lg:pb-28 relative overflow-hidden">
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

        <div className="container mx-auto px-3 sm:px-4 lg:px-6 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            {/* Blog Logo Card */}
            <div className="flex justify-center mb-8 sm:mb-10 lg:mb-12">
              <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-xl sm:shadow-2xl border border-gray-100">
                <div className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 mx-auto">
                  <img
                    src="https://cdn.builder.io/api/v1/image/assets%2Fc6ae08b9a99c481b9453a29745a0b6b7%2F13f3d08451ce4d20b59a0ff65bdabe10?format=webp&width=800"
                    alt="The Wise Parrot"
                    className="w-full h-full object-cover rounded-xl sm:rounded-2xl"
                  />
                </div>
              </div>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black text-gray-900 mb-4 sm:mb-6 leading-tight px-4 sm:px-0">
              Our <span className="text-[#ef631d]">Blog</span>
            </h1>
            <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 mb-6 sm:mb-8 lg:mb-10 max-w-4xl mx-auto leading-relaxed px-4 sm:px-0">
              Insights, success stories and strategies to help your business
              grow with AI-powered automation
            </p>


            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-3xl mx-auto px-4 sm:px-0">
              <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg border border-gray-100">
                <div className="text-2xl sm:text-3xl font-black text-[#ef631d] mb-1 sm:mb-2">
                  {stats.totalReaders.toLocaleString()}+
                </div>
                <div className="text-sm sm:text-base text-gray-600 font-medium">
                  Total Readers
                </div>
              </div>
              <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg border border-gray-100">
                <div className="text-2xl sm:text-3xl font-black text-[#ef631d] mb-1 sm:mb-2">
                  {stats.totalLikes}
                </div>
                <div className="text-sm sm:text-base text-gray-600 font-medium">
                  Total Likes
                </div>
              </div>
              <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg border border-gray-100">
                <div className="text-2xl sm:text-3xl font-black text-[#ef631d] mb-1 sm:mb-2">
                  {stats.totalArticles}
                </div>
                <div className="text-sm sm:text-base text-gray-600 font-medium">
                  Articles
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="pb-8">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search articles..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#ef631d] focus:border-transparent"
                  />
                </div>

                {/* Category Filter */}
                <div className="relative">
                  <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none z-10" />
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#ef631d] appearance-none cursor-pointer"
                  >
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Featured Filter */}
                <div className="flex items-center justify-center">
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={featuredOnly}
                      onChange={(e) => setFeaturedOnly(e.target.checked)}
                      className="mr-2 rounded"
                    />
                    <span className="text-sm font-medium text-gray-700">Featured Only</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Articles */}
      <section className="pb-12 sm:pb-16 lg:pb-20">
        <div className="container mx-auto px-3 sm:px-4 lg:px-6">
          {isLoading ? (
            <div className="flex items-center justify-center py-16">
              <div className="text-center">
                <Loader2 className="h-8 w-8 animate-spin text-[#ef631d] mx-auto mb-4" />
                <p className="text-gray-600">Loading articles...</p>
              </div>
            </div>
          ) : blogs.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {searchQuery || selectedCategory !== "All" || featuredOnly ? "No articles found" : "No blog posts yet"}
              </h3>
              <p className="text-gray-600 mb-6">
                {searchQuery || selectedCategory !== "All" || featuredOnly
                  ? "Try adjusting your search criteria"
                  : "Get started by adding some sample blog posts or create your own"}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                {(searchQuery || selectedCategory !== "All" || featuredOnly) ? (
                  <Button
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedCategory("All");
                      setFeaturedOnly(false);
                    }}
                    variant="outline"
                  >
                    Clear Filters
                  </Button>
                ) : (
                  <>
                    <Button
                      onClick={handleSeedBlogs}
                      disabled={isSeeding}
                      className="bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      {isSeeding ? 'Adding...' : 'Add Sample Blogs'}
                    </Button>
                  </>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-8 sm:space-y-12 lg:space-y-16">
              {blogs.map((blog, index) => (
                <div key={blog._id} className="max-w-6xl mx-auto">
                  {/* Article Card */}
                  <div 
                    className="bg-white rounded-2xl sm:rounded-3xl shadow-xl sm:shadow-2xl border border-gray-100 overflow-hidden relative mx-4 sm:mx-0 cursor-pointer hover:shadow-3xl transition-shadow duration-300"
                    onClick={() => handleBlogClick(blog)}
                  >
                    {blog.featured && (
                      <div className="absolute top-4 sm:top-6 right-4 sm:right-6 z-10">
                        <div className="bg-[#ef631d] text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold">
                          ⭐ Featured
                        </div>
                      </div>
                    )}

                    {/* Header Section */}
                    <div className="bg-gradient-to-r from-[#ef631d] to-[#d55419] p-6 sm:p-8 lg:p-12 text-white relative overflow-hidden">
                      {/* Decorative Elements */}
                      <div className="absolute top-4 left-4 w-16 h-16 border-2 border-white/20 rounded-full"></div>
                      <div className="absolute bottom-4 right-4 w-12 h-12 bg-white/10 rounded-full"></div>

                      <div className="relative z-10">
                        {/* Meta Info Cards */}
                        <div className="flex flex-wrap gap-3 mb-6">
                          <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium flex items-center">
                            <User className="h-3 w-3 mr-2" />
                            {blog.author}
                          </div>
                          <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium flex items-center">
                            <Calendar className="h-3 w-3 mr-2" />
                            {formatDate(blog.date)}
                          </div>
                          <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium flex items-center">
                            <Clock className="h-3 w-3 mr-2" />
                            {blog.readTime}
                          </div>
                          <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium flex items-center">
                            <Eye className="h-3 w-3 mr-2" />
                            {blog.views.toLocaleString()}
                          </div>
                          <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium flex items-center">
                            <ThumbsUp className="h-3 w-3 mr-2" />
                            {blog.likes}
                          </div>
                        </div>

                        <h2 className="text-2xl lg:text-4xl font-black leading-tight mb-4">
                          {blog.title}
                        </h2>
                        <p className="text-lg lg:text-xl text-white/90 leading-relaxed max-w-4xl">
                          {blog.excerpt}
                        </p>

                        {/* Tags */}
                        {blog.tags.length > 0 && (
                          <div className="flex flex-wrap gap-2 mt-6">
                            {blog.tags.slice(0, 3).map((tag, tagIndex) => (
                              <span
                                key={tagIndex}
                                className="bg-white/20 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-medium"
                              >
                                #{tag}
                              </span>
                            ))}
                            {blog.tags.length > 3 && (
                              <span className="bg-white/20 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-medium">
                                +{blog.tags.length - 3} more
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Featured Image */}
                    {blog.image && (
                      <div className="aspect-video overflow-hidden">
                        <img
                          src={blog.image}
                          alt={blog.title}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    )}

                    {/* Content Preview */}
                    <div className="p-6 sm:p-8 lg:p-12">
                      {blog.content.sections.length > 0 && (
                        <div className="bg-gray-50 rounded-2xl p-6 mb-8">
                          <h3 className="text-xl font-bold text-gray-900 mb-4">
                            {blog.content.sections[0].title}
                          </h3>
                          <div className="space-y-3">
                            {blog.content.sections[0].content.slice(0, 2).map((paragraph, pIndex) => (
                              <p key={pIndex} className="text-gray-700 leading-relaxed">
                                {paragraph.length > 200 ? `${paragraph.substring(0, 200)}...` : paragraph}
                              </p>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Read More CTA */}
                      <div className="text-center">
                        <Button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleBlogClick(blog);
                          }}
                          className="bg-[#ef631d] hover:bg-[#d55419] text-white px-8 py-3 text-lg font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group"
                        >
                          Read Full Article
                          <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="pb-12">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
              <div className="bg-[#ef631d] p-8 lg:p-12 text-white text-center relative">
                <div className="absolute top-4 left-4 w-20 h-20 border-2 border-white/20 rounded-full"></div>
                <div className="absolute bottom-4 right-4 w-16 h-16 bg-white/10 rounded-full"></div>
                <div className="relative z-10">
                  <h2 className="text-3xl lg:text-4xl font-black mb-6">
                    Stay Updated with Our Latest Insights
                  </h2>
                  <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
                    Get the latest strategies, case studies and growth tips
                    delivered to your inbox every week.
                  </p>
                </div>
              </div>
              <div className="p-8 lg:p-12">
                <form onSubmit={handleSubscribe} className="max-w-lg mx-auto">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      className="flex-1 px-6 py-4 rounded-2xl border border-gray-200 text-gray-900 text-lg focus:outline-none focus:ring-2 focus:ring-[#ef631d] focus:border-transparent"
                      disabled={isSubscribing}
                      required
                    />
                    <Button
                      type="submit"
                      size="lg"
                      disabled={isSubscribing}
                      className="bg-[#ef631d] hover:bg-[#d55419] disabled:bg-gray-400 text-white px-8 py-4 text-lg font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      {isSubscribing ? 'Subscribing...' : 'Subscribe'}
                    </Button>
                  </div>
                  {subscriptionMessage && (
                    <div className={`mt-4 text-center text-sm ${subscriptionMessage.includes('Successfully') ? 'text-green-600' : 'text-red-600'}`}>
                      {subscriptionMessage}
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <EnhancedFooter />

    </div>
  );
}
