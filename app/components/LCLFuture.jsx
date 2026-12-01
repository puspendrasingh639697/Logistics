import React from 'react';
import Image from 'next/image';

const LCLFutureAndConclusion = () => {
  // 4 features ka data
  const features = [
    {
      id: 1,
      title: "Local teams within a global network",
      description: "We leverage local expertise worldwide to ensure the smooth handling of your shipments.",
      image: "/aboutleft.png", // Aapke diye gaye paths
      alt: "Global network teams"
    },
    {
      id: 2,
      title: "Fixed schedules and defined lead times",
      description: "These help you forecast and plan effectively, reducing uncertainty in your supply chain.",
      image: "/ai.png",
      alt: "Calendar and hourglass"
    },
    {
      id: 3,
      title: "End-to-end transparency via Frescon",
      description: "Monitor and track your shipments in real time from our digital platform, Frescon, enhancing visibility and control.",
      image: "/ai1.png",
      alt: "Digital tracking platform"
    },
    {
      id: 4,
      title: "Dedicated CFS at all major gateways",
      description: "This infrastructure investment ensures increased reliability in the movement of your goods.",
      image: "/Advantages.webp",
      alt: "Shipping containers at port"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        
        {/* Top Section: Heading and Intro */}
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Embracing the Future with Freight Systems
          </h2>
          <p className="text-gray-700 text-lg mb-4">
            The logistics industry is ever-evolving, and LCL shipping continues to adapt and thrive. As global trade expands, LCL remains a vital component of door-to-door logistics solutions, offering accessibility, cost-efficiency, and sustainability.
          </p>
          <p className="text-gray-700 text-lg">
            Our commitment to excellence in LCL shipping includes:
          </p>
        </div>

        {/* 2x2 Grid for Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12 mb-16">
          {features.map((feature) => (
            <div key={feature.id} className="flex flex-col items-center text-center">
              
              {/* Image Container */}
              <div className="relative w-full h-56 md:h-64 mb-6 rounded-lg overflow-hidden">
                <Image
                  src={feature.image}
                  alt={feature.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              {/* Title and Description */}
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-base leading-relaxed px-4">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Conclusion Section */}
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Conclusion
          </h2>
          <p className="text-gray-700 text-base leading-relaxed mb-8 text-justify">
            In conclusion, LCL shipping, with its inherent flexibility and cost advantages, empowers businesses of all sizes to engage in international trade. From understanding the meaning of LCL shipment to appreciating its environmental benefits and role in global expansion, choosing Freight Systems ensures you have a trusted partner in navigating the complexities of international commerce. As the world continues to shrink due to globalization, Freight Systems stands as a beacon of efficiency and accessibility in the realm of international trade.
          </p>
          
          {/* Button */}
          <button className="bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-8 rounded transition duration-300">
            Request a Quote
          </button>
        </div>

      </div>
    </section>
  );
};

export default LCLFutureAndConclusion;

