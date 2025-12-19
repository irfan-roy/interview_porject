import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

export default function AwardsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const awards = [
    {
      image: "/new1.png",
      title: "Best Creative Agency (Real Estate) in Delhi/NCR By Big FM",
      badge: "Excellence",
    },
    {
      image: "/new3.png",
      title:
        "Best Real Estate Podcast In India - HT Smartcast Podmasters Awards 2025",
      badge: "Excellence",
    },
    {
      image: "/new4.png",
      title:
        "Most Trusted Advertising Agency in Delhi/NCR – The Economic Times (2024)",
      badge: "Excellence",
    },
    {
      image:
        "https://images.unsplash.com/photo-1569163139394-de4798aa62b6?w=800&q=80",
      title: "Best Digital Marketing Agency - India Business Awards 2024",
      badge: "Excellence",
    },
    {
      image:
        "https://images.unsplash.com/photo-1595666945516-3a8a95d3e8c9?w=800&q=80",
      title:
        "Top Advertising Agency in North India - Marketing Excellence Awards",
      badge: "Excellence",
    },
  ];

  const itemsPerView = 3;
  const maxIndex = Math.max(0, awards.length - itemsPerView);

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  return (
    <div className="bg-black text-white py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-yellow-900/20 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-gradient-to-tl from-yellow-900/20 to-transparent rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex justify-between items-center mb-12">
          <div>
            <p className="text-yellow-600 text-sm font-semibold tracking-wider uppercase mb-2">
              ACHIEVEMENT AWARDS
            </p>
            <h2 className="text-4xl md:text-5xl font-bold">
              Awards & Company Recognitions
            </h2>
          </div>

          {/* Navigation Arrows */}
          <div className="hidden md:flex gap-4">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className={`w-12 h-12 rounded-full border-2 border-white/30 flex items-center justify-center transition-all hover:bg-white/10 ${
                currentIndex === 0 ? "opacity-50 cursor-not-allowed" : ""
              }`}
              aria-label="Previous"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={handleNext}
              disabled={currentIndex === maxIndex}
              className={`w-12 h-12 rounded-full border-2 border-white/30 flex items-center justify-center transition-all hover:bg-white/10 ${
                currentIndex === maxIndex ? "opacity-50 cursor-not-allowed" : ""
              }`}
              aria-label="Next"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Awards Carousel */}
        <div className="relative">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${
                  currentIndex * (100 / itemsPerView)
                }%)`,
              }}
            >
              {awards.map((award, index) => (
                <div key={index} className="w-full md:w-1/3 flex-shrink-0 px-4">
                  <div className="bg-gradient-to-br from-gray-900 to-black rounded-lg overflow-hidden border border-gray-800 hover:border-yellow-600/50 transition-all group">
                    {/* Excellence Badge */}
                    <div className="relative">
                      <div className="absolute top-4 left-4 z-10">
                        <div className="bg-white rounded-full px-4 py-2 flex items-center gap-2 shadow-lg">
                          <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                          <span className="text-sm font-semibold text-gray-900">
                            {award.badge}
                          </span>
                        </div>
                      </div>

                      {/* Award Image */}
                      <div className="aspect-[4/3] overflow-hidden">
                        <img
                          src={award.image}
                          alt={award.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                    </div>

                    {/* Award Title */}
                    <div className="p-6">
                      <h3 className="text-lg font-semibold leading-tight text-white">
                        {award.title}
                      </h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="flex md:hidden justify-center gap-4 mt-8">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className={`w-12 h-12 rounded-full border-2 border-white/30 flex items-center justify-center transition-all hover:bg-white/10 ${
              currentIndex === 0 ? "opacity-50 cursor-not-allowed" : ""
            }`}
            aria-label="Previous"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={handleNext}
            disabled={currentIndex === maxIndex}
            className={`w-12 h-12 rounded-full border-2 border-white/30 flex items-center justify-center transition-all hover:bg-white/10 ${
              currentIndex === maxIndex ? "opacity-50 cursor-not-allowed" : ""
            }`}
            aria-label="Next"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Progress Indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-1.5 rounded-full transition-all ${
                idx === currentIndex
                  ? "w-8 bg-yellow-600"
                  : "w-1.5 bg-gray-600 hover:bg-gray-500"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
