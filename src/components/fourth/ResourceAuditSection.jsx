import React, { useState } from "react";
import { Download, ArrowRight } from "lucide-react";

export default function ResourceAuditSection() {
  const [phone, setPhone] = useState("");

  const handleDownload = () => {
    console.log("Download requested for phone:", phone);
    // Add your download logic here
  };

  const handleAuditRequest = () => {
    console.log("Audit request clicked");
    // Add your audit request logic here
  };

  return (
    <div className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Brand Impact Report */}
          <div className="bg-white p-8 lg:p-12 rounded-lg shadow-sm">
            <div className="mb-6">
              <p className="text-orange-500 text-sm font-bold tracking-wider uppercase mb-3">
                FREE RESOURCE
              </p>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                2025 Brand Impact Report
              </h2>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Download Our
              </h3>
              <p className="text-gray-600 text-base leading-relaxed mb-8">
                Get exclusive insights into real estate and lifestyle brand
                marketing trends, strategies, and ROI benchmarks for 2025.
              </p>
            </div>

            {/* Feature List */}
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-black rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-900 text-base">
                  Industry benchmarks for real estate marketing ROI
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-black rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-900 text-base">
                  Proven strategies for UHNI audience targeting
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-black rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-900 text-base">
                  2025 digital and print advertising trends
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-black rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-900 text-base">
                  Case studies with measurable results
                </span>
              </li>
            </ul>

            {/* Download Form */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter your phone (e.g., +91 9220516777)"
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
                <button
                  onClick={handleDownload}
                  className="bg-orange-500 text-white px-8 py-3 rounded-md font-semibold hover:bg-orange-600 transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  Free Download
                  <Download className="w-5 h-5" />
                </button>
              </div>
              <p className="text-gray-500 text-sm">
                No spam, unsubscribe anytime. We respect your privacy.
              </p>
            </div>
          </div>

          {/* Right Column - Brand Audit */}
          <div className="bg-white p-8 lg:p-12 rounded-lg shadow-sm border border-gray-200 relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Or Get a Free{" "}
                <span className="text-orange-500">Brand Audit</span>
              </h2>

              <p className="text-gray-600 text-base leading-relaxed mb-8">
                Let our experts analyze your current brand positioning and
                provide actionable recommendations.
              </p>

              {/* Features List */}
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-black rounded-full mt-2 flex-shrink-0"></span>
                  <span className="text-gray-900 text-base">
                    Comprehensive brand analysis
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-black rounded-full mt-2 flex-shrink-0"></span>
                  <span className="text-gray-900 text-base">
                    Competitor positioning review
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-black rounded-full mt-2 flex-shrink-0"></span>
                  <span className="text-gray-900 text-base">
                    Growth opportunity identification
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-black rounded-full mt-2 flex-shrink-0"></span>
                  <span className="text-gray-900 text-base">
                    Customized strategy roadmap
                  </span>
                </li>
              </ul>

              {/* CTA Button */}
              <button
                onClick={handleAuditRequest}
                className="inline-flex items-center gap-2 text-gray-900 font-bold text-lg border-b-2 border-gray-900 hover:text-orange-500 hover:border-orange-500 transition-colors pb-1"
              >
                Request A Free Audit
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            {/* Decorative Image */}
            <div className="absolute bottom-0 right-0 w-2/3 lg:w-3/5">
              <img
                src="https://images.unsplash.com/photo-1551836022-4c4c79ecde51?w=600&q=80"
                alt="Brand Audit Illustration"
                className="w-full h-auto object-contain opacity-90"
              />
            </div>

            {/* Chart Overlay */}
            <div className="absolute bottom-12 right-12 w-32 h-32 bg-white rounded-full shadow-lg flex items-center justify-center">
              <div className="relative w-24 h-24">
                <svg viewBox="0 0 100 100" className="transform -rotate-90">
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#e5e7eb"
                    strokeWidth="8"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="8"
                    strokeDasharray="75 251"
                    strokeLinecap="round"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#eab308"
                    strokeWidth="8"
                    strokeDasharray="50 251"
                    strokeDashoffset="-75"
                    strokeLinecap="round"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#f97316"
                    strokeWidth="8"
                    strokeDasharray="62 251"
                    strokeDashoffset="-125"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
