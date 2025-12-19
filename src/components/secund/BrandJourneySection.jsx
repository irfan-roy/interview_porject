import React, { useState } from "react";

export default function BrandJourneySection() {
  const [activeService, setActiveService] = useState(0);

  const brands = [
    { name: "Sikka", logo: "/sikka.png" },
    { name: "TDI", logo: "/TDI.png" },
    { name: "Maasters", logo: "/maasters.png" },
    { name: "Landmark", logo: "/landmark.png" },
    { name: "ACE", logo: "/ACE.png" },
  ];

  const services = [
    {
      id: 1,
      title: "Digital Marketing",
      description:
        "We plan and create content that attracts, educates and nurtures your audience, building brand authority, engagement and high-quality leads.",
      image: "/graph.png",
    },
    {
      id: 2,
      title: "Creative Service",
      description:
        "Transform your brand vision into stunning visual experiences that captivate and convert your target audience.",
      image:
        "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop",
    },
    {
      id: 3,
      title: "Print Advertisement",
      description:
        "Create impactful print campaigns that leave lasting impressions and drive measurable results.",
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop",
    },
    {
      id: 4,
      title: "Radio Advertisement",
      description:
        "Reach your audience through compelling audio content that resonates and drives action.",
      image:
        "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=800&h=600&fit=crop",
    },
    {
      id: 5,
      title: "Content Marketing",
      description:
        "Strategic content creation that tells your brand story and builds meaningful connections.",
      image:
        "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop",
    },
    {
      id: 6,
      title: "Web Development",
      description:
        "Build powerful digital experiences with cutting-edge web solutions tailored to your needs.",
      image:
        "https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&h=600&fit=crop",
    },
    {
      id: 7,
      title: "Influencer Marketing",
      description:
        "Leverage authentic voices to amplify your brand message and reach new audiences.",
      image:
        "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop",
    },
    {
      id: 8,
      title: "Celebrity Endorsement",
      description:
        "Partner with celebrities to elevate brand visibility and credibility in the market.",
      image:
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop",
    },
  ];

  return (
    <div className="bg-white py-4 px-8">
      <div className="max-w-7xl mx-auto">
        {/* Brands Section */}
        <div className="mb-16">
          <div className="flex items-center justify-between flex-wrap gap-8">
            <div className="w-40 h-30 lin p-2 border-r-2 border-gray-300 flex items-center">
              <h2 className="text-2xl font-bold  ">Brands That Trust Us</h2>
            </div>

            <div className="flex items-center gap-8 flex-wrap">
              {brands.map((brand, index) => (
                <div
                  key={index}
                  className="text-4xl opacity-90 hover:opacity-100 transition-opacity"
                >
                  <img src={brand.logo} alt="" />
                </div>
              ))}
            </div>

            <button className="text-gray-600 hover:text-gray-900 font-medium">
              Show more
            </button>
          </div>
        </div>

        {/* Choose Your Brand Journey Section */}
        <div className="mb-8">
          <h2 className="text-4xl font-bold mb-4">Choose Your Brand Journey</h2>
          <p className="text-gray-600 text-lg">
            Tailored growth programmes engineered for the industries and
            audiences most.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Side - Services List */}
          <div className="space-y-1">
            {services.map((service, index) => (
              <button
                key={service.id}
                onClick={() => setActiveService(index)}
                className={`w-full text-left py-4 px-2 transition-all duration-300 ${
                  activeService === index
                    ? "text-black font-bold text-[30px]"
                    : "text-gray-300 font-normal text-[30px]hover:text-gray-500"
                }`}
              >
                <span className="text-sm mr-3">
                  {String(service.id).padStart(2, "0")}
                </span>
                {service.title}
              </button>
            ))}
          </div>

          {/* Right Side - Active Service Details */}
          <div className="space-y-6">
            <div className="relative  overflow-hidden shadow-xl">
              <img
                src={services[activeService].image}
                alt={services[activeService].title}
                className="w-full h-76 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            </div>

            <p className="text-gray-700 leading-relaxed text-lg">
              {services[activeService].description}
            </p>

            <button className="px-6 py-3 border-2 border-[#c99237] text-gray-800 font-semibold rounded hover:bg-gray-800 hover:text-white transition-colors duration-300">
              Explore {services[activeService].title}
            </button>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center lg:text-left">
          <p className="text-gray-700">
            Not sure which path fits your brand?{" "}
            <button className="font-bold underline hover:text-gray-900">
              Let's discuss your unique needs
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
