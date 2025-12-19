import React from "react";
import { Calendar } from "lucide-react";

export default function BlogInsightsSection() {
  const blogs = [
    {
      date: "09-12-2025",
      title: "UGC & Influencers: How to Brief, Track, and Pay for Performance",
      image: "/10.png",
      badge: "UGC & Influencers",
      subtitle: "How to Brief, Track, and Pay for Performance",
    },
    {
      date: "08-12-2025",
      title: "How Generative AI is Helping Brands Evolve Through Storytelling",
      image: "/11.png",
      badge: "How Generative AI is Helping Brands",
      subtitle: "Evolve Through Storytelling",
    },
    {
      date: "03-12-2025",
      title:
        "Salary & Roles in India: Performance Marketer, SEO, Analyst: 2025 Snapshot",
      image: "/12.png",
      badge: "Salary & Roles in India",
      subtitle: "Performance Marketer, SEO, Analyst 2025 Snapshot",
    },
  ];

  return (
    <div className="bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-6 mb-12">
          <div className="max-w-3xl">
            <p className="text-orange-500 text-sm font-semibold tracking-wider uppercase mb-3">
              LATEST INSIGHTS
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Here's what we've been up to
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Explore industry insights, expert tips, and creative inspiration
              from the Ritz team. Our blog is where we share knowledge, ideas,
              and what's next in digital.
            </p>
          </div>

          <button className="border-2 border-[#C99237] text-black px-8 py-3  font-semibold hover:bg-orange-500 hover:text-white transition-colors whitespace-nowrap self-start lg:self-center">
            Read more blogs
          </button>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((blog, index) => (
            <div
              key={index}
              className="group cursor-pointer rounded-lg overflow-hidden border-2 border-cyan-400 hover:shadow-2xl transition-all duration-300"
            >
              {/* Card Image with Overlay */}
              <div className="relative aspect-[16/10] bg-gradient-to-br from-blue-900 via-indigo-900 to-blue-900 overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-20">
                  <div
                    className="absolute inset-0"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)",
                      backgroundSize: "20px 20px",
                    }}
                  ></div>
                </div>

                {/* RitX Logo */}
                <div className="absolute top-6 left-6 z-10">
                  <div className="flex items-center gap-1">
                    <span className="text-yellow-400 font-bold text-2xl tracking-tight">
                      R
                    </span>
                    <div className="w-5 h-5 rounded-full border-2 border-yellow-400 flex items-center justify-center">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                    </div>
                    <span className="text-yellow-400 font-bold text-2xl tracking-tight">
                      X
                    </span>
                  </div>
                </div>

                {/* Content Badge */}
                <div className="absolute top-1/2 left-6 right-6 transform -translate-y-1/2 z-10">
                  <div className="bg-yellow-400 text-gray-900 px-4 py-2 font-bold text-lg mb-2 inline-block">
                    {blog.badge}
                  </div>
                  <div className="text-white text-xl font-bold leading-tight">
                    {blog.subtitle}
                  </div>
                </div>

                {/* Decorative Elements */}
                {index === 0 && (
                  <div className="absolute bottom-6 right-6">
                    <div className="w-16 h-16 rounded-full border-4 border-orange-400"></div>
                  </div>
                )}

                {index === 1 && (
                  <div className="absolute top-1/2 right-6 transform -translate-y-1/2">
                    <img
                      src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&q=80"
                      alt="AI Illustration"
                      className="w-40 h-40 object-contain"
                    />
                  </div>
                )}

                {index === 2 && (
                  <div className="absolute right-0 top-1/2 transform -translate-y-1/2">
                    <img
                      src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80"
                      alt="Analytics Illustration"
                      className="w-48 h-48 object-contain"
                    />
                  </div>
                )}
              </div>

              {/* Card Content */}
              <div className="bg-white p-6">
                <div className="flex items-center gap-2 text-gray-500 text-sm mb-3">
                  <Calendar className="w-4 h-4" />
                  <span>{blog.date}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 leading-tight group-hover:text-orange-500 transition-colors">
                  {blog.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
