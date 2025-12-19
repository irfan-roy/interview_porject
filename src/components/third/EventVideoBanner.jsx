import React, { useState } from "react";
import { Play } from "lucide-react";

export default function EventVideoBanner() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="w-full px-8 py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Video Container */}
        <div className="relative w-full rounded-lg overflow-hidden shadow-2xl border- border-blue-500">
          {/* Background Image/Video Placeholder */}
          <div className="relative w-full aspect-video bg-gradient-to-br from-purple-900 via-blue-800 to-purple-800">
            {/* Event Backdrop Pattern */}
            <div className="absolute inset-0 opacity-30">
              {/* Diamond pattern overlay */}
              <div className="grid grid-cols-6 gap-4 h-full p-8">
                {[...Array(24)].map((_, i) => (
                  <div
                    key={i}
                    className="transform rotate-45 bg-white opacity-10 rounded-lg"
                  />
                ))}
              </div>
            </div>

            {/* Sponsor Logos Pattern (simulated) */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="grid grid-cols-4 md:grid-cols-6 gap-8 p-12 opacity-20">
                {[...Array(12)].map((_, i) => (
                  <div
                    key={i}
                    className="w-16 h-16 bg-white rounded-lg flex items-center justify-center text-xs font-bold text-gray-800"
                  >
                    KEI
                  </div>
                ))}
              </div>
            </div>

            {/* Main Content Overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-8">
              {/* Logo/Icon at top */}
              <div className="mb-8">
                <div className="flex flex-col items-center">
                  <div className="text-yellow-400 text-2xl font-bold mb-2">
                    <div className="flex gap-2">
                      <div className="w-12 h-12 border-4 border-yellow-400 transform -skew-x-12"></div>
                      <div className="w-12 h-12 border-4 border-yellow-400 transform -skew-x-12"></div>
                      <div className="w-12 h-12 border-4 border-yellow-400 transform -skew-x-12"></div>
                    </div>
                  </div>
                  <div className="text-yellow-400 text-6xl md:text-8xl font-bold tracking-wider">
                    BIG
                  </div>
                </div>
              </div>

              {/* Event Title */}
              <div className="mb-2">
                <div className="text-gray-300 text-sm md:text-base tracking-widest uppercase mb-2">
                  Dream Makers
                </div>
                <div className="text-gray-400 text-xs md:text-sm tracking-wider uppercase">
                  Conclave & Awards 2025
                </div>
              </div>

              {/* Play Button */}
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="my-8 w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300 group z-10"
                aria-label="Play video"
              >
                <Play
                  className="w-8 h-8 text-gray-900 ml-1 group-hover:text-blue-600 transition-colors"
                  fill="currentColor"
                />
              </button>

              {/* Partner Information */}
              <div className="mt-4">
                <div className="text-white text-3xl md:text-5xl font-serif mb-2">
                  My Property Fact
                </div>
                <div className="text-yellow-400 text-xl md:text-3xl font-light">
                  Proptech Knowledge Partner
                </div>
              </div>
            </div>

            {/* Video Player (when playing) */}
            {isPlaying && (
              <div className="absolute inset-0 bg-black z-20">
                <video
                  className="w-full h-full"
                  controls
                  autoPlay
                  src="your-video-url.mp4"
                >
                  Your browser does not support the video tag.
                </video>
              </div>
            )}
          </div>

          {/* Bottom gradient overlay for depth */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>
        </div>
      </div>
    </div>
  );
}
