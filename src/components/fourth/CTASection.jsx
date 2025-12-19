import React from "react";

export default function CTASection() {
  const handleScheduleClick = () => {
    console.log("Schedule consultation clicked");
    // Add your scheduling logic here
  };

  return (
    <div className="bg-gray-50 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
          Ready to Elevate Your Brand?
        </h2>
        <p className="text-xl md:text-2xl text-gray-700 mb-8">
          Let's discuss your next brand-elevating campaign
        </p>
        <button
          onClick={handleScheduleClick}
          className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-md transition-colors duration-300 text-lg shadow-lg hover:shadow-xl"
        >
          Schedule Free Consultation
        </button>
      </div>
    </div>
  );
}
