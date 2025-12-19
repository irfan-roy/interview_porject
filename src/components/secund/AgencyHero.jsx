import React from "react";

export default function AgencyHero() {
  return (
    <div className=" bg-white flex items-center justify-center p-8">
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
        {/* Left Content */}
        <div className="space-">
          <h1 className="text-2xl md:text-2xl lg:text-[30px] font-bold text-gray-900 line-height-[42px] leading-tight p-2">
            What can you expect from the It's a potent question with a
            surprisingly simple answer.
          </h1>

          <p className="text-gray-900 text-[16px] line-height-[28px]">
            You can expect a dose of obsession with creative storytelling with a
            strong hint of consistency.
          </p>

          <div className="space-y-2 text-[16px]">
            <p className="text-gray-900 font-semibold my-2">
              Best advertising agency in NOIDA?{" "}
              <span className="text-gray-600 my-2 text-[16px]">
                That's what
              </span>{" "}
              <span className="text-[#c99237] font-bold my-2">
                Ritz Media World
              </span>{" "}
              <span className="text-gray-600 my-6">is all about.</span>
            </p>
          </div>

          <button className="border-2 border-[#C99237] text-black px-8 py-3 rounded hover:bg-orange-500 hover:text-white transition-colors duration-300 font-medium">
            Click to know more
          </button>
        </div>

        {/* Right Content - Image and Stats */}
        <div className="space-y-8">
          {/* Lightbulb Image */}
          <div className="flex justify-center">
            <div className="relative">
              <img
                src="/bulb.jpg"
                alt="Creative Ideas"
                className="w-80 h-80 rounded-full object-cover shadow-2xl"
              />
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-100">
            <div className="text-5xl font-bold text-gray-900 mb-2">1M+</div>
            <div className="text-gray-600 text-sm">Creatives Published</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-100">
            <div className="text-5xl font-bold text-gray-900 mb-2">1K+</div>
            <div className="text-gray-600 text-sm">Campaigns Executed</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-100">
            <div className="text-5xl font-bold text-gray-900 mb-2">500+</div>
            <div className="text-gray-600 text-sm">Success Stories</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-100">
            <div className="text-5xl font-bold text-gray-900 mb-2">1B+</div>
            <div className="text-gray-600 text-sm">Words Written</div>
          </div>
        </div>
      </div>
    </div>
  );
}
