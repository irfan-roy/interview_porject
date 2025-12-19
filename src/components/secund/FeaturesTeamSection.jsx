import React, { useState } from "react";
import { Clock, Users, MessageSquare } from "lucide-react";

export default function FeaturesTeamSection() {
  const [isPlaying, setIsPlaying] = useState(false);

  const features = [
    {
      icon: Clock,
      title: "Seamless Global Time-Zone Alignment",
      description: "Smooth collaboration with near-zero time differences",
    },
    {
      icon: Users,
      title: "Expert Talent Delivered at Competitive Prices",
      description: "Premium expertise delivered at the right value",
    },
    {
      icon: MessageSquare,
      title: "Culture-Driven Values & Clear Communication",
      description: "Smooth, reliable support — always just a call away",
    },
  ];

  return (
    <div className="bg-white py-16 px-8">
      <div className="max-w-7xl mx-auto">
        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {features.map((feature, index) => (
            <div key={index} className="text-center px-4">
              {/* Icon */}
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 flex items-center justify-center">
                  <feature.icon className="w-12 h-12 text-yellow-600 stroke-[1.5]" />
                </div>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold mb-3 leading-tight">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Team Photo/Video Section */}
        <div className="relative w-full rounded-lg overflow-hidden border-4 border-blue-400 shadow-lg">
          {/* Placeholder team image with play button overlay */}
          <div className="relative aspect-video bg-gradient-to-br from-gray-100 to-gray-200">
            {/* Team photo placeholder */}
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&h=600&fit=crop"
              alt="Team photo"
              className="w-full h-full object-cover"
            />

            {/* Play button overlay */}
            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-20">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300 group"
              >
                <div className="w-0 h-0 border-t-[12px] border-t-transparent border-l-[20px] border-l-gray-800 border-b-[12px] border-b-transparent ml-1 group-hover:border-l-blue-600 transition-colors"></div>
              </button>
            </div>

            {/* Optional: Tower label in image */}
            <div className="absolute top-4 right-4 bg-white bg-opacity-80 px-3 py-1 rounded text-sm font-medium text-gray-700">
              Tower A-II
            </div>
          </div>

          {/* If you want to show actual video when playing */}
          {isPlaying && (
            <div className="absolute inset-0 bg-img(Culture-Driven)">
              <video className="w-full h-full" controls autoPlay src="">
                Your browser does not support the video tag.
              </video>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
