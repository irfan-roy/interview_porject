import React, { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Users,
  Globe,
} from "lucide-react";
import { FaArrowLeftLong, FaArrowRightLong } from "react-icons/fa6";

export default function SuccessStoriesSection() {
  const [currentStory, setCurrentStory] = useState(0);

  const stories = [
    {
      category: "Luxury Real Estate",
      title: "Digital Advertising",
      description:
        "Our digital advertising case studies showcase how smart targeting, compelling creatives, and data-driven optimisation translate into real business outcomes. Explore how brands across sectors achieved higher visibility, stronger engagement, and measurable conversions through strategic, performance-focused campaigns.",
      image: "/success.png",
      metrics: [
        {
          value: "250%",
          label: "Increase in qualified leads",
          icon: TrendingUp,
        },
        { value: "85%", label: "Target audience reach", icon: Users },
        { value: "40%", label: "Conversion rate", icon: Globe },
      ],
    },
    {
      category: "E-Commerce Brand",
      title: "Social Media Marketing",
      description:
        "Transforming social presence into revenue streams through strategic content, influencer partnerships, and community engagement. Our approach resulted in exponential growth across all key performance indicators.",
      image:
        "https://images.unsplash.com/photo-1557838923-2985c318be48?w=800&h=600&fit=crop",
      metrics: [
        { value: "180%", label: "Increase in engagement", icon: TrendingUp },
        { value: "92%", label: "Brand awareness", icon: Users },
        { value: "65%", label: "Sales conversion", icon: Globe },
      ],
    },
    {
      category: "Healthcare Provider",
      title: "Content Marketing Strategy",
      description:
        "Building trust and authority through educational content and thought leadership. Our comprehensive content strategy positioned the brand as an industry leader while driving qualified patient inquiries.",
      image:
        "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop",
      metrics: [
        { value: "300%", label: "Organic traffic growth", icon: TrendingUp },
        { value: "78%", label: "Lead quality score", icon: Users },
        { value: "55%", label: "Appointment bookings", icon: Globe },
      ],
    },
  ];

  const nextStory = () => {
    setCurrentStory((prev) => (prev + 1) % stories.length);
  };

  const prevStory = () => {
    setCurrentStory((prev) => (prev - 1 + stories.length) % stories.length);
  };

  const currentData = stories[currentStory];

  return (
    <div className="bg-white py-16 px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-start mb-12">
          <div>
            <p className="text-[#c99237] text-sm font-semibold mb-2 uppercase tracking-wide">
              PROVEN RESULTS
            </p>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Success Stories That Inspire
            </h2>
            <p className="text-gray-600 text-lg">
              Real challenges. Creative solutions. Measurable results
            </p>
          </div>

          {/* Navigation Arrows */}
          <div className="flex gap-2">
            <button
              onClick={prevStory}
              className="w-10 h-10  flex items-center justify-center hover:border-gray-900 hover:bg-gray-50 transition-colors"
              aria-label="Previous story"
            >
              <FaArrowLeftLong />
            </button>
            <button
              onClick={nextStory}
              className="w-10 h-10 flex items-center justify-center hover:border-gray-900 hover:bg-gray-50 transition-colors"
              aria-label="Next story"
            >
              <FaArrowRightLong />
            </button>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Side - Image */}
          <div className="relative">
            <img
              src={currentData.image}
              alt={currentData.title}
              className="w-full h-96 object-cover shadow-lg"
            />
          </div>

          {/* Right Side - Content */}
          <div className="space-y-6">
            <div>
              <p className="text-[#c99237] text-sm font-semibold mb-2">
                {currentData.category}
              </p>
              <h3 className="text-3xl font-bold mb-4">{currentData.title}</h3>
              <p className="text-gray-700 leading-relaxed">
                {currentData.description}
              </p>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-3 gap-4 pt-6">
              {currentData.metrics.map((metric, index) => {
                const IconComponent = metric.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="flex justify-center mb-3">
                      <IconComponent className="w-8 h-8 text-[#c99237]" />
                    </div>
                    <div className="text-4xl font-bold mb-2">
                      {metric.value}
                    </div>
                    <div className="text-sm text-gray-600 leading-tight">
                      {metric.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-2 mt-12">
          {stories.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentStory(index)}
              className={`h-2 rounded-full transition-all ${
                currentStory === index ? "w-8 bg-orange-500" : "w-2 bg-gray-300"
              }`}
              aria-label={`Go to story ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
