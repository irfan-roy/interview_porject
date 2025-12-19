import React from "react";
import {
  Mail,
  Phone,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  MessageCircle,
} from "lucide-react";

export default function Footer() {
  const quickLinks = [
    "Home",
    "About",
    "Our Work",
    "Blogs",
    "Web Stories",
    "Contact",
    "Career",
  ];

  const services = [
    "Digital Marketing",
    "Print Advertising",
    "Radio Advertising",
    "Creative Services",
    "Content Marketing",
    "Web Development",
    "Celebrity Endorsements",
    "Influencer Marketing",
  ];

  return (
    <footer className="bg-[#0a1628] text-white relative">
      {/* Fixed Social Media Sidebar */}
      <div className="fixed right-0 top-1/2 transform -translate-y-1/2 z-50 flex flex-col gap-0 shadow-2xl rounded-l-lg overflow-hidden">
        <a
          href="https://facebook.com"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#1877f2] hover:bg-[#145dbf] p-3 transition-colors"
          aria-label="Facebook"
        >
          <Facebook className="w-5 h-5 text-white" />
        </a>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af] hover:opacity-90 p-3 transition-opacity"
          aria-label="Instagram"
        >
          <Instagram className="w-5 h-5 text-white" />
        </a>
        <a
          href="https://youtube.com"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#ff0000] hover:bg-[#cc0000] p-3 transition-colors"
          aria-label="YouTube"
        >
          <Youtube className="w-5 h-5 text-white" />
        </a>
        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#0077b5] hover:bg-[#005885] p-3 transition-colors"
          aria-label="LinkedIn"
        >
          <Linkedin className="w-5 h-5 text-white" />
        </a>
        <a
          href="https://twitter.com"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-black hover:bg-gray-800 p-3 transition-colors"
          aria-label="X (Twitter)"
        >
          <svg
            className="w-5 h-5 text-white"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        </a>
      </div>

      {/* WhatsApp Float Button */}
      <a
        href="https://wa.me/919220516777"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 bg-[#25d366] hover:bg-[#20bd5a] p-4 rounded-full shadow-2xl transition-all hover:scale-110"
        aria-label="WhatsApp"
      >
        <MessageCircle className="w-7 h-7 text-white fill-white" />
      </a>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Top Section */}
        <div className="mb-12">
          <p className="text-gray-300 text-base leading-relaxed max-w-5xl">
            Accelerate your journey to success with result-oriented solutions
            for Digital Advertising, Social Media Management, SEO, and
            Compelling Content backed by more than 17 years of advertising
            wisdom with a wide array of clients across all industries across the
            Indian subcontinent.
          </p>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="12" cy="12" r="3" />
                    <path d="M12 1v6m0 6v6m11-7h-6m-6 0H1" />
                  </svg>
                </div>
                <div>
                  <div className="text-yellow-500 font-bold text-lg">
                    RITZ MEDIA
                  </div>
                  <div className="text-yellow-500 text-xs tracking-wider">
                    WORLD
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-white font-bold mb-2">Address</h3>
                <address className="text-gray-400 text-sm not-italic leading-relaxed">
                  402 – 404,
                  <br />
                  4th floor Corporate Park,
                  <br />
                  Tower A1 Sector 142,
                  <br />
                  Noida
                </address>
              </div>

              <div>
                <h3 className="text-white font-bold mb-2">Email us</h3>
                <a
                  href="mailto:info@ritzmediaworld.com"
                  className="text-gray-400 hover:text-yellow-500 text-sm flex items-center gap-2 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  info@ritzmediaworld.com
                </a>
              </div>

              <div>
                <h3 className="text-white font-bold mb-2">Call us</h3>
                <div className="space-y-1">
                  <a
                    href="tel:+919220516777"
                    className="text-gray-400 hover:text-yellow-500 text-sm flex items-center gap-2 transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    +91 9220516777
                  </a>
                  <a
                    href="tel:+917290002168"
                    className="text-gray-400 hover:text-yellow-500 text-sm flex items-center gap-2 transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    +91 7290002168
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-yellow-500 text-sm transition-colors flex items-center gap-2"
                  >
                    <span className="text-yellow-500">•</span>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Services</h3>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-yellow-500 text-sm transition-colors flex items-center gap-2"
                  >
                    <span className="text-yellow-500">•</span>
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Google Reviews & Social */}
          <div>
            <div className="bg-white rounded-lg p-4 mb-6">
              <div className="flex items-center gap-3 mb-2">
                <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none">
                  <path
                    d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"
                    fill="#FFC107"
                  />
                  <path
                    d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"
                    fill="#FF3D00"
                  />
                  <path
                    d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0124 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"
                    fill="#4CAF50"
                  />
                  <path
                    d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 01-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"
                    fill="#1976D2"
                  />
                </svg>
                <div>
                  <div className="text-gray-700 font-bold text-sm">
                    Google reviews
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-gray-900 font-bold text-3xl">
                      4.8
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg
                    key={star}
                    className="w-5 h-5 text-yellow-400 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
            </div>

            {/* Social Media Links */}
            <div className="flex gap-3">
              <a
                href="#"
                className="bg-white/10 hover:bg-yellow-500 p-3 rounded-md transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="bg-white/10 hover:bg-yellow-500 p-3 rounded-md transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="bg-white/10 hover:bg-yellow-500 p-3 rounded-md transition-colors"
                aria-label="X"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="#"
                className="bg-white/10 hover:bg-yellow-500 p-3 rounded-md transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="bg-white/10 hover:bg-yellow-500 p-3 rounded-md transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Partner Logos */}
        <div className="flex flex-wrap items-center justify-center gap-8 mb-8 pb-8 border-b border-gray-700">
          <div className="bg-white px-6 py-3 rounded">
            <span className="text-blue-600 font-bold text-xl">INS</span>
          </div>
          <div className="bg-white px-6 py-3 rounded">
            <span className="text-blue-600 font-bold text-lg">meta</span>
            <span className="text-gray-600 text-xs ml-1">Business Partner</span>
          </div>
          <div className="bg-white px-6 py-3 rounded">
            <svg className="h-8" viewBox="0 0 80 28" fill="none">
              <path
                d="M13.5 14c0-3.866 3.134-7 7-7s7 3.134 7 7-3.134 7-7 7-7-3.134-7-7z"
                fill="#4285F4"
              />
              <path
                d="M20.5 7c3.866 0 7 3.134 7 7s-3.134 7-7 7"
                fill="#EA4335"
              />
              <path d="M13.5 21v-7c0-3.866 3.134-7 7-7" fill="#FBBC04" />
              <path d="M13.5 7v14" fill="#34A853" />
            </svg>
            <span className="text-gray-600 text-xs">Partner</span>
          </div>
          <div className="bg-white px-6 py-3 rounded">
            <div className="text-gray-900 font-bold text-sm">NEWS MEDIA</div>
            <div className="text-gray-600 text-xs">WORLD</div>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center text-gray-400 text-sm">
          © 2025{" "}
          <span className="text-white font-semibold">RITZ Media World</span>.
          All rights reserved.
        </div>
      </div>
    </footer>
  );
}
