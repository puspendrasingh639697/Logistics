import React from 'react';
import Image from 'next/image';

const LCLAdvantages = () => {
  const advantages = [
    {
      id: 1,
      title: "Mastering LCL Consolidation",
      description: "We seamlessly merge multiple LCL shipments into one container, optimizing space and cost with precision. This expertise is our forte and offers businesses unmatched efficiency and substantial cost savings. With Freight Systems, LCL consolidation stands as a core strength, revolutionizing supply chains while significantly reducing inventory costs.",
      image: "/Advantages1.webp",
      alt: "Forklift loading cargo in container"
    },
    {
      id: 2,
      title: "LCL Door to Door: Seamlessly Connecting Global Markets",
      description: "One of the many strengths of LCL shipping is its door-to-door capabilities. Our LCL door-to-door services ensure that cargo smoothly moves from the sender's location to the recipient's doorstep. This streamlined approach simplifies logistics and eliminates the complexities associated with multiple transport modes and handling points.",
      image: "/Advantages2.webp",
      alt: "Warehouse loading dock with truck"
    },
    {
      id: 3,
      title: "Buyers Consolidation: Empowering Consignees",
      description: "Buyers consolidation is designed for importers who source goods from multiple suppliers or factories. Rather than each supplier arranging their own separate consignment, Freight Systems coordinates the collection of cargo from each origin point, consolidates everything at the origin CFS, and ships it as one combined load to your facility.",
      image: "/Advantages3.webp",
      alt: "Person checking inventory with clipboard"
    }
  ];

  return (
    <section className="py-16 bg-gray-50"> {/* Background thoda grey taaki white cards pop karein */}
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Section Heading */}
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8">
          Advantages of LCL service with Freight Systems
        </h2>

        {/* Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          
          {advantages.map((item) => (
            <div 
              key={item.id} 
              // Card Styling: White bg, rounded corners, shadow, border, flex-col for stacking
              className="flex flex-col bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden border border-gray-200"
            >
              
              {/* Image Container: Fixed height, relative for next/image fill */}
              <div className="relative w-full h-[220px] md:h-[250px]">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  className="object-cover" // Image ko container mein fit karega without stretching
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>

              {/* Text Content */}
              <div className="p-6 flex flex-col gap-3">
                <h3 className="text-xl font-bold text-gray-900 leading-snug">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed text-left">
                  {item.description}
                </p>
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default LCLAdvantages;