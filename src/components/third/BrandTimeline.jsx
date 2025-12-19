import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function BrandTimeline() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const milestones = [
    {
      year: "2008",
      title: "Foundation",
      description:
        "Ritz Media World launched with a mission to reimagine brand communication for India's growth markets.",
      icon: "/r.png",
    },
    {
      year: "2012",
      title: "Innovation Leadership",
      description:
        "Pioneered centrespread storytelling in Hindustan Times, setting new creative benchmarks for print.",
      icon: "/b.png",
    },
    {
      year: "2016",
      title: "Digital Expansion",
      description:
        "Scaled into 360° digital marketing, unifying performance, content, and automation for premium brands.",
      icon: "/m.png",
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % milestones.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + milestones.length) % milestones.length
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="text-orange-500 text-sm font-semibold tracking-wider uppercase mb-3">
            OUR JOURNEY
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            17 Years of Brand Excellence
          </h1>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            From pioneering print innovations to 360° digital mastery, our
            journey reflects our commitment to excellence.
          </p>
        </div>

        {/* Navigation Arrows */}
        <div className="flex justify-end gap-4 mb-8">
          <button
            onClick={prevSlide}
            className="w-10 h-10 rounded border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition"
            aria-label="Previous"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextSlide}
            className="w-10 h-10 rounded border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition"
            aria-label="Next"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Horizontal line - hidden on mobile */}

          {milestones.map((milestone, index) => (
            <div key={index} className="relative ">
              {/* Year */}
              <div className="text-center mb-8 ">
                <h2 className="text-4xl font-bold text-gray-900 relative ">
                  {milestone.year}
                  {/* Timeline dot */}
                  <div className="hidden md:block absolute -bottom-20 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-gray-400 rounded-full" />
                </h2>
              </div>

              {/* Icon Circle */}
              <div className="flex justify-center mb-8 mt-16">
                <div
                  className={`w-48 h-48 rounded-full flex items-center justify-center text-7xl ${
                    index === 2
                      ? "bg-blue-400 border-4 border-white shadow-lg"
                      : "bg-gray-200"
                  }`}
                >
                  <img
                    src={milestone.icon}
                    alt={milestone.title || "milestone icon"}
                    className="w-20 h-20 object-contain"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="text-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {milestone.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {milestone.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
