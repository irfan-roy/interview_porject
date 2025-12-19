import HeroBadge from "./HeroBadge";
import { IoMdPlay } from "react-icons/io";

// Hero Section Component
const HeroSection = () => {
  return (
    <section className="relative min-h-screen bg-black overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-900/20 via-black to-black"></div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-20 w-48 h-48 bg-yellow-600/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-64 h-64 bg-yellow-600/10 rounded-full blur-3xl"></div>

      {/* Abstract 3D Shape - Colorful flowing ribbons */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-full">
        <div className="relative w-full h-full">
          {/* Main flowing shape with transparency */}
          <div className="absolute inset-0 opacity-60">
            {/* Create ribbon-like transparent shapes */}
            <div className="absolute top-1/4 right-1/4 w-96 h-2 bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent rotate-12 blur-sm"></div>
            <div className="absolute top-1/3 right-1/5 w-80 h-3 bg-gradient-to-r from-transparent via-purple-500/40 to-transparent -rotate-6 blur-sm"></div>
            <div className="absolute top-2/5 right-1/6 w-72 h-2 bg-gradient-to-r from-transparent via-pink-500/30 to-transparent rotate-3 blur-sm"></div>
            <div className="absolute top-1/2 right-1/4 w-64 h-4 bg-gradient-to-r from-transparent via-blue-400/40 to-transparent -rotate-12 blur-sm"></div>

            {/* Colorful particles/dots scattered */}
            <div className="absolute top-1/4 right-1/3 w-2 h-2 bg-red-500 rounded-full"></div>
            <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-yellow-400 rounded-full"></div>
            <div className="absolute top-2/5 right-1/5 w-2 h-2 bg-green-500 rounded-full"></div>
            <div className="absolute top-1/2 right-1/3 w-2 h-2 bg-blue-500 rounded-full"></div>
            <div className="absolute top-1/3 right-1/6 w-3 h-3 bg-purple-500 rounded-full"></div>
            <div className="absolute top-2/5 right-1/4 w-2 h-2 bg-orange-500 rounded-full"></div>
            <div className="absolute top-1/2 right-1/5 w-2 h-2 bg-cyan-400 rounded-full"></div>
            <div className="absolute top-1/4 right-1/5 w-2 h-2 bg-pink-500 rounded-full"></div>

            {/* Glowing elements */}
            <div className="absolute top-1/3 right-1/4 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl"></div>
            <div className="absolute top-2/5 right-1/5 w-40 h-40 bg-cyan-400/20 rounded-full blur-3xl"></div>
            <div className="absolute top-1/2 right-1/4 w-36 h-36 bg-pink-500/20 rounded-full blur-2xl"></div>
          </div>
        </div>
      </div>
      <img
        src="/bird.png"
        alt=""
        className="absolute md:top-[110px] md:left-[80px]  lg:top-[107px] lg:left-[510px] h-[469px] w-[835px] opacity-40"
      />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-full opacity-30">
        <div className="relative w-full h-full">
          <div className="absolute top-1/4 right-1/4 w-32 h-32 bg-gradient-to-br from-red-500 to-purple-500 rounded-full blur-xl"></div>

          <div className="absolute top-1/3 right-1/3 w-24 h-24 bg-gradient-to-br from-blue-500 to-green-500 rounded-full blur-xl"></div>

          <div className="absolute top-1/2 right-1/4 w-40 h-40 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-full blur-xl"></div>
        </div>
      </div>

      {/* Decorative Camera Icon */}
      <div className="absolute top-32 right-32 w-24 h-24 border-4 border-yellow-600 rounded-full flex items-center justify-center">
        <div className="w-12 h-12 bg-yellow-600 rounded-full"></div>
      </div>

      {/* Play Button Triangle */}
      <div className="absolute bottom-32 right-64 w-32 h-32 border-4 border-yellow-600 rotate-45"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20">
        <div className="max-w-3xl">
          {/* Tagline */}
          <p className="text-white text-sm uppercase tracking-wider mb-6">
            WE CRAFT BRANDS, WEBSITES, & CAMPAIGNS THAT MOVE YOUR BUSINESS
            <br />
            CLOSER TO ITS VISION.
          </p>

          {/* Main Heading */}
          <h1 className="text-6xl md:text-7xl font-bold mb-12">
            <span className="text-yellow-600">Beyond</span>{" "}
            <span className="text-white">your typical</span>
            <br />
            <span className="text-white">Advertising agency</span>
          </h1>

          {/* Badge */}
          <div className="mb-12">
            <HeroBadge />
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-6">
            <button className="bg-yellow-600 text-white px-8 py-2 rounded-md font-semibold hover:bg-yellow-500 transition text-lg">
              Free Consulting
            </button>
            <button className="flex items-center space-x-3 text-white hover:text-yellow-600 transition group">
              <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center group-hover:bg-yellow-600 transition">
                <span className="text-black text-xl ml-1">
                  <IoMdPlay />
                </span>
              </div>
              <span className="font-semibold text-lg">Watch Our Story</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
