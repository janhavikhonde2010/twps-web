import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  Clock,
  User,
  Eye,
  ThumbsUp,
  Share2,
  Quote,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import Navigation from "@/components/Navigation";
import EnhancedFooter from "@/components/EnhancedFooter";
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

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [blog, setBlog] = useState<Blog | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasLiked, setHasLiked] = useState(false);
  const [relatedBlogs, setRelatedBlogs] = useState<Blog[]>([]);

  useEffect(() => {
    if (slug) {
      fetchBlog(slug);
    }
  }, [slug]);

  const fetchBlog = async (blogSlug: string) => {
    try {
      setIsLoading(true);
      const response = await fetch(`/api/blogs/${blogSlug}`);
      const data = await response.json();

      if (data.success) {
        setBlog(data.data);
        // Fetch related blogs
        fetchRelatedBlogs(data.data.category, data.data._id);
      } else {
        console.error('Blog not found');
        navigate('/blogs');
      }
    } catch (error) {
      console.error('Error fetching blog:', error);
      navigate('/blogs');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchRelatedBlogs = async (category: string, currentBlogId: string) => {
    try {
      const response = await fetch(`/api/blogs?category=${category}&limit=3`);
      const data = await response.json();

      if (data.success) {
        // Filter out current blog
        const filtered = data.data.filter((b: Blog) => b._id !== currentBlogId);
        setRelatedBlogs(filtered.slice(0, 3));
      }
    } catch (error) {
      console.error('Error fetching related blogs:', error);
    }
  };

  const handleLike = async () => {
    if (!blog || hasLiked) return;

    try {
      const response = await fetch(`/api/blogs/${blog._id}/like`, {
        method: 'POST',
      });

      const data = await response.json();

      if (data.success) {
        setBlog(prev => prev ? { ...prev, likes: data.data.likes } : null);
        setHasLiked(true);
      }
    } catch (error) {
      console.error('Error liking blog:', error);
    }
  };

  const handleShare = async () => {
    if (!blog) return;

    try {
      await navigator.share({
        title: blog.title,
        text: blog.excerpt,
        url: window.location.href,
      });
    } catch (error) {
      // Fallback to copying URL
      navigator.clipboard.writeText(window.location.href);
      alert('URL copied to clipboard!');
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <Navigation />
        <div className="pt-24 pb-20 flex items-center justify-center">
          <div className="text-center">
            <div className="w-8 h-8 border-2 border-[#ef631d] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Loading blog post...</p>
          </div>
        </div>
        <EnhancedFooter />
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen bg-white">
        <Navigation />
        <div className="pt-24 pb-20 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Blog not found</h1>
            <Button onClick={() => navigate('/blogs')}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Blogs
            </Button>
          </div>
        </div>
        <EnhancedFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <article className="pt-24 pb-20">
        <div className="container mx-auto px-4 lg:px-6">
          {/* Back Button */}
          <Button
            variant="outline"
            onClick={() => navigate('/blogs')}
            className="mb-8"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Blogs
          </Button>

          {/* Blog Header */}
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
              {/* Featured Image */}
              {blog.image && (
                <div className="aspect-video overflow-hidden">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {/* Header Content */}
              <div className="bg-gradient-to-r from-[#ef631d] to-[#d55419] p-8 lg:p-12 text-white relative overflow-hidden">
                {/* Decorative Elements */}
                <div className="absolute top-4 left-4 w-16 h-16 border-2 border-white/20 rounded-full"></div>
                <div className="absolute bottom-4 right-4 w-12 h-12 bg-white/10 rounded-full"></div>

                <div className="relative z-10">
                  {/* Meta Info */}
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
                    <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium">
                      {blog.category}
                    </div>
                    {blog.featured && (
                      <div className="bg-yellow-400/90 text-yellow-900 px-3 py-1 rounded-full text-sm font-bold">
                        ⭐ Featured
                      </div>
                    )}
                  </div>

                  <h1 className="text-3xl lg:text-5xl font-black leading-tight mb-6">
                    {blog.title}
                  </h1>
                  <p className="text-xl text-white/90 leading-relaxed max-w-4xl">
                    {blog.excerpt}
                  </p>

                  {/* Stats and Actions */}
                  <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/20">
                    <div className="flex items-center space-x-6 text-sm">
                      <div className="flex items-center">
                        <Eye className="h-4 w-4 mr-1" />
                        {blog.views.toLocaleString()} views
                      </div>
                      <div className="flex items-center">
                        <ThumbsUp className="h-4 w-4 mr-1" />
                        {blog.likes} likes
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Button
                        onClick={handleLike}
                        disabled={hasLiked}
                        variant="outline"
                        className="border-white/30 text-white hover:bg-white/10"
                      >
                        <ThumbsUp className={`h-4 w-4 mr-2 ${hasLiked ? 'fill-current' : ''}`} />
                        {hasLiked ? 'Liked' : 'Like'}
                      </Button>
                      <Button
                        onClick={handleShare}
                        variant="outline"
                        className="border-white/30 text-white hover:bg-white/10"
                      >
                        <Share2 className="h-4 w-4 mr-2" />
                        Share
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Blog Content */}
              <div className="p-8 lg:p-12">
                <div className="max-w-none prose prose-lg">
                  <div className="space-y-12">
                    {blog.content.sections.map((section, sectionIndex) => (
                      <section
                        key={sectionIndex}
                        className="bg-white rounded-2xl p-8 border border-gray-100 shadow-lg"
                      >
                        <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6 flex items-center">
                          <div className="w-8 h-8 bg-[#ef631d] rounded-lg flex items-center justify-center mr-4 text-white font-bold text-sm">
                            {sectionIndex + 1}
                          </div>
                          {section.title}
                        </h2>
                        <div className="space-y-4">
                          {section.content.map((paragraph, paragraphIndex) => {
                            const isQuote = paragraph.startsWith('"');
                            const isBulletPoint = paragraph.startsWith("•");
                            const isEmoji = /^[🏡🏥🎯✅]/.test(paragraph);

                            if (isQuote) {
                              return (
                                <blockquote
                                  key={paragraphIndex}
                                  className="bg-[#ef631d]/5 border-l-4 border-[#ef631d] rounded-r-2xl p-6 my-6"
                                >
                                  <Quote className="h-6 w-6 text-[#ef631d] mb-3" />
                                  <p className="text-lg italic text-gray-700 font-medium">
                                    {paragraph}
                                  </p>
                                </blockquote>
                              );
                            } else if (isBulletPoint || isEmoji) {
                              return (
                                <div
                                  key={paragraphIndex}
                                  className="flex items-start bg-gray-50 rounded-xl p-4"
                                >
                                  <CheckCircle className="h-5 w-5 text-[#ef631d] mr-3 mt-0.5 flex-shrink-0" />
                                  <p className="text-gray-700 leading-relaxed">
                                    {paragraph.replace(/^[•✅]/, "").trim()}
                                  </p>
                                </div>
                              );
                            } else {
                              return (
                                <p
                                  key={paragraphIndex}
                                  className="text-lg text-gray-700 leading-relaxed"
                                >
                                  {paragraph}
                                </p>
                              );
                            }
                          })}
                        </div>
                      </section>
                    ))}
                  </div>
                </div>

                {/* Tags */}
                {blog.tags.length > 0 && (
                  <div className="mt-12 pt-8 border-t border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Tags</h3>
                    <div className="flex flex-wrap gap-2">
                      {blog.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-[#ef631d]/10 text-[#ef631d] rounded-full text-sm font-medium"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* CTA */}
                <div className="mt-12 bg-gradient-to-r from-[#ef631d]/5 to-[#d55419]/5 rounded-2xl p-8 border border-[#ef631d]/20 text-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Ready to Transform Your Business?
                  </h3>
                  <p className="text-gray-600 mb-6 text-lg">
                    See how The Wise Parrot can automate your growth like the success stories above.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button
                      className="bg-[#ef631d] hover:bg-[#d55419] text-white px-8 py-4 text-lg font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group"
                      onClick={() =>
                        window.open(
                          "https://pages.razorpay.com/pl_Qu551vpvmVgqUI/view",
                          "_blank",
                        )
                      }
                    >
                      Book Demo
                      <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => window.open('https://wa.me/919156373983?text=Hi,%20I%20read%20your%20blog%20and%20want%20to%20learn%20more%20about%20The%20Wise%20Parrot!', '_blank')}
                      className="border-2 border-[#ef631d] text-[#ef631d] hover:bg-[#ef631d] hover:text-white px-8 py-4 text-lg font-bold rounded-2xl transition-all duration-300"
                    >
                      Start WhatsApp Chat
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Related Blogs */}
          {relatedBlogs.length > 0 && (
            <div className="max-w-6xl mx-auto mt-16">
              <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-8">
                Related Articles
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedBlogs.map((relatedBlog) => (
                  <div
                    key={relatedBlog._id}
                    className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow duration-300 cursor-pointer"
                    onClick={() => navigate(`/blog/${relatedBlog.slug}`)}
                  >
                    {relatedBlog.image && (
                      <div className="aspect-video overflow-hidden">
                        <img
                          src={relatedBlog.image}
                          alt={relatedBlog.title}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}
                    <div className="p-6">
                      <div className="flex items-center space-x-2 text-sm text-gray-500 mb-3">
                        <span>{relatedBlog.category}</span>
                        <span>•</span>
                        <span>{relatedBlog.readTime}</span>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
                        {relatedBlog.title}
                      </h3>
                      <p className="text-gray-600 text-sm line-clamp-3">
                        {relatedBlog.excerpt}
                      </p>
                      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                        <div className="flex items-center text-sm text-gray-500">
                          <Eye className="h-3 w-3 mr-1" />
                          {relatedBlog.views}
                        </div>
                        <div className="flex items-center text-sm text-gray-500">
                          <ThumbsUp className="h-3 w-3 mr-1" />
                          {relatedBlog.likes}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>

      <EnhancedFooter />
    </div>
  );
}
