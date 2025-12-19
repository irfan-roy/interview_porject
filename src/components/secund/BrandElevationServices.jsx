import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { FaArrowRight, FaArrowRightLong } from "react-icons/fa6";
import { FaArrowLeftLong } from "react-icons/fa6";

export default function BrandElevationServices() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const services = [
    {
      category: "Digital Marketing",
      categoryColor: "text-blue-500",
      title: "Digital marketing strategies that drive growth",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
      features: [
        "SEO (Search Engine Optimization)",
        "PPC (Google Ads) Services",
        "Social Media Management",
        "ORM (Online Reputation Management)",
      ],
    },
    {
      category: "Creative Services",
      categoryColor: "text-orange-500",
      title: "Creative design solutions that elevate brands",
      image:
        "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop",
      features: [
        "Branding & Identity Development",
        "Graphic Design",
        "Logo Design",
        "Print Advertising Design",
      ],
    },
    {
      category: "Print Advertising",
      categoryColor: "text-orange-500",
      title: "Print advertising campaigns that maximize impact",
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop",
      features: [
        "Ad Placement",
        "Copywriting",
        "Ad Scheduling",
        "Cost Negotiation",
      ],
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % services.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + services.length) % services.length);
  };

  return (
    <div className="bg-[#f7f7f7] py-16 px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <p className="text-orange-500 text-sm font-semibold mb-2 uppercase tracking-wide">
            WHAT WE DO
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            360° Brand Elevation Services
          </h2>
          <p className="text-gray-600 text-lg max-w-4xl">
            Our in-house team masters the entire spectrum of digital marketing,
            from strategy and creative development to sophisticated campaigns.
            Our in-house team masters the entire spectrum
          </p>
        </div>

        {/* Services Carousel */}
        <div className="relative">
          {/* Navigation Arrows */}
          <div className="absolute top-[-55px] right-0 flex gap-2 z-10">
            <button
              onClick={prevSlide}
              className="w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-gray-100 transition-colors"
              aria-label="Previous slide"
            >
              <FaArrowLeftLong />
            </button>
            <button
              onClick={nextSlide}
              className="w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-gray-100 transition-colors"
              aria-label="Next slide"
            >
              {/* <ChevronRight className="w-5 h-5" /> */}
              <FaArrowRightLong />
            </button>
          </div>

          {/* Cards Container */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {services.map((service, index) => (
                <div key={index} className="min-w-full px-2">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Render the current card and next 2 cards */}
                    {[0, 1, 2].map((offset) => {
                      const cardIndex = (index + offset) % services.length;
                      const cardService = services[cardIndex];

                      return (
                        <div
                          key={cardIndex}
                          className="bg-white  shadow-md overflow-hidden   hover:shadow-xl transition-shadow relative"
                        >
                          {/* Image */}
                          <div className="relative h-56 overflow-hidden">
                            <img
                              src={cardService.image}
                              alt={cardService.category}
                              className="w-full h-full object-cover"
                            />
                          </div>

                          {/* Content */}
                          <div className="p-6 ">
                            <p
                              className={`${cardService.categoryColor} text-sm font-semibold mb-3`}
                            >
                              {cardService.category}
                            </p>
                            <h3 className="text-xl font-bold mb-4 leading-tight">
                              {cardService.title}
                            </h3>

                            {/* Features List */}
                            <ul className="space-y-2 mb-6">
                              {cardService.features.map((feature, idx) => (
                                <li
                                  key={idx}
                                  className="text-gray-700 text-sm flex items-start"
                                >
                                  <span className="mr-2">•</span>
                                  <span>{feature}</span>
                                </li>
                              ))}
                            </ul>

                            {/* Read More Link */}
                            <button className="text-gray-900 font-semibold hover:text-blue-600 transition-colors">
                              Read More
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {services.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 rounded-full transition-all ${
                  currentSlide === index ? "w-8 bg-blue-500" : "w-2 bg-gray-300"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
