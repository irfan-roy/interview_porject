import { useState } from "react";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <img src="/logo.png" alt="" />

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#services"
              className="text-white hover:text-yellow-600 transition"
            >
              Services
            </a>
            <a
              href="#work"
              className="text-white hover:text-yellow-600 transition"
            >
              Our Work
            </a>
            <a
              href="#company"
              className="text-white hover:text-yellow-600 transition"
            >
              Company
            </a>
            <a
              href="#contact"
              className="text-white hover:text-yellow-600 transition"
            >
              Contact
            </a>
            <button className="bg-yellow-600 text-white px-6 py-2 rounded-md font-semibold hover:bg-yellow-500 transition">
              Free Consulting
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white text-2xl"
          >
            {isMenuOpen ? "✖" : "☰"}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-4">
            <a
              href="#services"
              className="block text-white hover:text-yellow-600"
            >
              Services
            </a>
            <a href="#work" className="block text-white hover:text-yellow-600">
              Our Work
            </a>
            <a
              href="#company"
              className="block text-white hover:text-yellow-600"
            >
              Company
            </a>
            <a
              href="#contact"
              className="block text-white hover:text-yellow-600"
            >
              Contact
            </a>
            <button className="w-full bg-yellow-600 text-white px-6 py-2 rounded-md font-semibold">
              Free Consulting
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
