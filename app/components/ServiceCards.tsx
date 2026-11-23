// File: app/components/ServiceCards.tsx

"use client";

import Image from "next/image";

export default function ServiceCards() {
  return (
    <div className="w-full bg-white py-20 px-8 md:px-20 relative z-20">
      <div className="max-w-7xl mx-auto">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#071537] drop-shadow-md mb-4">
            Our Specialized Services
          </h2>
          <div className="w-24 h-1 bg-blue-800 mx-auto rounded-full"></div>
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Card 1: LCL Freight */}
          <div 
            className="group bg-white p-8 rounded-md shadow-sm border border-blue-800 transition-all duration-500 hover:shadow-2xl cursor-pointer relative overflow-hidden"
            onMouseEnter={(e) => e.currentTarget.style.background = 'radial-gradient(at 18% 18%, #071537, transparent 70%), radial-gradient(at 82% 18%, #07127d, transparent 70%), radial-gradient(at 82% 82%, #070947, transparent 70%), radial-gradient(at 18% 82%, #142597, transparent 70%), #071537'}
            onMouseLeave={(e) => e.currentTarget.style.background = ''}
          >
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-4">
                {/* Icon wrapper without background */}
                <div className="transition-transform duration-300 group-hover:scale-110">
                  <Image 
                    src="/iconslogo.png" 
                    alt="LCL Freight" 
                    width={40} 
                    height={40} 
                    className="object-contain"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-800 group-hover:text-white transition-colors duration-300">LCL Freight</h3>
              </div>
              <p className="text-black leading-relaxed text-sm md:text-base group-hover:text-blue-100 transition-colors duration-300">
                Regardless of commodity, size, weight or configuration, we can offer the best cargo-based solution available.
              </p>
            </div>
          </div>

          {/* Card 2: FCL Freight */}
          <div 
            className="group bg-white p-8 rounded-md shadow-sm border blue-800 transition-all duration-500 hover:shadow-2xl cursor-pointer relative overflow-hidden"
            onMouseEnter={(e) => e.currentTarget.style.background = 'radial-gradient(at 18% 18%, #071537, transparent 70%), radial-gradient(at 82% 18%, #07127d, transparent 70%), radial-gradient(at 82% 82%, #070947, transparent 70%), radial-gradient(at 18% 82%, #142597, transparent 70%), #071537'}
            onMouseLeave={(e) => e.currentTarget.style.background = ''}
          >
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-4">
                <div className="transition-transform duration-300 group-hover:scale-110">
                  <Image 
                    src="/chain.png" 
                    alt="FCL Freight" 
                    width={40} 
                    height={40} 
                    className="object-contain"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-800 group-hover:text-white transition-colors duration-300">FCL Freight</h3>
              </div>
              <p className="text-black leading-relaxed text-sm md:text-base group-hover:text-blue-100 transition-colors duration-300">
                With complete control over shipment with reduced risk of damage learn more about our FCL services across the globe.
              </p>
            </div>
          </div>

          {/* Card 3: Air Freight */}
          <div 
            className="group bg-white p-8 rounded-md shadow-sm border blue-800 transition-all duration-500 hover:shadow-2xl cursor-pointer relative overflow-hidden"
            onMouseEnter={(e) => e.currentTarget.style.background = 'radial-gradient(at 18% 18%, #071537, transparent 70%), radial-gradient(at 82% 18%, #07127d, transparent 70%), radial-gradient(at 82% 82%, #070947, transparent 70%), radial-gradient(at 18% 82%, #142597, transparent 70%), #071537'}
            onMouseLeave={(e) => e.currentTarget.style.background = ''}
          >
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-4">
                <div className="transition-transform duration-300 group-hover:scale-110">
                  <Image 
                    src="/air-freight.png" 
                    alt="Air Freight" 
                    width={40} 
                    height={40} 
                    className="object-contain"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-800 group-hover:text-white transition-colors duration-300">Air Freight</h3>
              </div>
              <p className="text-black leading-relaxed text-sm md:text-base group-hover:text-blue-100 transition-colors duration-300">
                We offer a wide range of international and customized air services to meet ever-changing customer needs and faster delivery requirements.
              </p>
            </div>
          </div>

          {/* Card 4: Contract Logistics */}
          <div 
            className="group bg-white p-8 rounded-md shadow-sm border blue-800 transition-all duration-500 hover:shadow-2xl cursor-pointer relative overflow-hidden"
            onMouseEnter={(e) => e.currentTarget.style.background = 'radial-gradient(at 18% 18%, #071537, transparent 70%), radial-gradient(at 82% 18%, #07127d, transparent 70%), radial-gradient(at 82% 82%, #070947, transparent 70%), radial-gradient(at 18% 82%, #142597, transparent 70%), #071537'}
            onMouseLeave={(e) => e.currentTarget.style.background = ''}
          >
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-4">
                <div className="transition-transform duration-300 group-hover:scale-110">
                  <Image 
                    src="/optimization-analysis.png" 
                    alt="Contract Logistics" 
                    width={40} 
                    height={40} 
                    className="object-contain"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-800 group-hover:text-white transition-colors duration-300">Contract Logistics</h3>
              </div>
              <p className="text-black leading-relaxed text-sm md:text-base group-hover:text-blue-100 transition-colors duration-300">
                More than 3 million square feet of space at strategic locations with sustainable and customized warehousing solutions.
              </p>
            </div>
          </div>

          {/* Card 5: Customs & Compliance */}
          <div 
            className="group bg-white p-8 rounded-md shadow-sm border blue-800 transition-all duration-500 hover:shadow-2xl cursor-pointer relative overflow-hidden"
            onMouseEnter={(e) => e.currentTarget.style.background = 'radial-gradient(at 18% 18%, #071537, transparent 70%), radial-gradient(at 82% 18%, #07127d, transparent 70%), radial-gradient(at 82% 82%, #070947, transparent 70%), radial-gradient(at 18% 82%, #142597, transparent 70%), #071537'}
            onMouseLeave={(e) => e.currentTarget.style.background = ''}
          >
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-4">
                <div className="transition-transform duration-300 group-hover:scale-110">
                  <Image 
                    src="/pen.png" 
                    alt="Customs & Compliance" 
                    width={40} 
                    height={40} 
                    className="object-contain"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-800 group-hover:text-white transition-colors duration-300">Customs & Compliance</h3>
              </div>
              <p className="text-black leading-relaxed text-sm md:text-base group-hover:text-blue-100 transition-colors duration-300">
                Our customs brokers and specialists are well versed in local rules & regulations to ensure smooth and easy customs clearance.
              </p>
            </div>
          </div>

          {/* Card 6: E-Commerce Solutions */}
          <div 
            className="group bg-white p-8 rounded-md shadow-sm border blue-800 transition-all duration-500 hover:shadow-2xl cursor-pointer relative overflow-hidden"
            onMouseEnter={(e) => e.currentTarget.style.background = 'radial-gradient(at 18% 18%, #071537, transparent 70%), radial-gradient(at 82% 18%, #07127d, transparent 70%), radial-gradient(at 82% 82%, #070947, transparent 70%), radial-gradient(at 18% 82%, #142597, transparent 70%), #071537'}
            onMouseLeave={(e) => e.currentTarget.style.background = ''}
          >
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-4">
                <div className="transition-transform duration-300 group-hover:scale-110">
                  <Image 
                    src="/ecommerce.png" 
                    alt="E-Commerce Solutions" 
                    width={40} 
                    height={40} 
                    className="object-contain"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-800 group-hover:text-white transition-colors duration-300">E-Commerce Solutions</h3>
              </div>
              <p className="text-black leading-relaxed text-sm md:text-base group-hover:text-blue-100 transition-colors duration-300">
                We strive to provide efficient cross-border logistics solutions to empower global e-commerce success.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}