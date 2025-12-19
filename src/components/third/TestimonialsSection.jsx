import React, { useState } from "react";

export default function TestimonialsSection() {
  const [activeTab, setActiveTab] = useState("text");
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    {
      text: "To me, advertising my brand was merely a means to ensure my elongated presence in the market. Thanks to ritz Media world, my advertisements not only ensured my brand's sustenance but have also got me a great number of quality leads.",
      name: "Madhusudan Ghee",
      position: "Managing Director",
    },
    {
      text: "If there is one thing serving as a full service digital agency for more than a decade taught us, it has to be the value of relationships. Therefore, our relationship with our clients is both a priority and a point of pride to us.",
      name: "FAIRFOX - EON",
      position: "Marketing Head",
    },
    {
      text: "They not only make sure that they deliver on their promises, but also educate you on what exactly is needed to be done for your brand, thereby preventing you from under or over spending your precious money.",
      name: "Eldeco Group",
      position: "Managing Director",
    },
  ];

  return (
    <div className="bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <p className="text-orange-500 text-sm font-semibold tracking-wider uppercase mb-2">
            CLIENTS TESTIMONIALS
          </p>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              What Our Clients Say
            </h2>
            <p className="text-gray-600">
              Don't just take our word for it – hear from the brands we've
              helped transform.
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-12">
          <button
            onClick={() => setActiveTab("text")}
            className={`px-6 py-3 rounded-md font-semibold transition-colors ${
              activeTab === "text"
                ? "bg-orange-500 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Text Tutorial
          </button>
          <button
            onClick={() => setActiveTab("video")}
            className={`px-6 py-3 rounded-md font-semibold transition-colors ${
              activeTab === "video"
                ? "bg-orange-500 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Video Tutorial
          </button>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="relative">
              {/* Quote Icon */}
              <div className="absolute -top-2 -right-2 text-gray-200 text-8xl font-serif leading-none">
                "
              </div>

              {/* Testimonial Content */}
              <div className="relative bg-white p-8 rounded-lg">
                <p className="text-gray-700 text-base leading-relaxed mb-8">
                  {testimonial.text}
                </p>

                {/* Author Info */}
                <div className="border-t pt-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    {testimonial.name}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {testimonial.position}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Carousel Indicators */}
        <div className="flex justify-center gap-3">
          <button
            onClick={() => setCurrentSlide(0)}
            className={`h-1 rounded-full transition-all ${
              currentSlide === 0 ? "w-12 bg-gray-900" : "w-8 bg-gray-300"
            }`}
            aria-label="Slide 1"
          />
          <button
            onClick={() => setCurrentSlide(1)}
            className={`h-1 rounded-full transition-all ${
              currentSlide === 1 ? "w-12 bg-gray-900" : "w-8 bg-gray-300"
            }`}
            aria-label="Slide 2"
          />
        </div>
      </div>
    </div>
  );
}
