// File: app/components/ServiceDetails.tsx

import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

export default function ServiceDetails() {
  return (
    <section className="w-full bg-white py-20 px-6 md:px-16 lg:px-20">
      <div className="max-w-7xl mx-auto">
        
        {/* Heading Section */}
        <div className="mb-12">
          <h2 className="inline-block text-3xl md:text-4xl font-bold text-[#102A43] border-l-8 border-[#1677C8] pl-4 py-1 leading-tight">
            Understanding LCL Shipment
          </h2>
        </div>

        {/* Content Grid (Left Image, Right Text) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Side: Image */}
          <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border border-gray-100">
            <Image
              src="/shipimages.png" // <--- Tumhari image
              alt="LCL Container Shipment"
              fill
              className="object-cover object-center"
            />
          </div>

          {/* Right Side: Text Content */}
          <div className="w-full">
            <p className="text-[#526477] text-lg leading-relaxed mb-6 text-justify">
              Less than Container Load shipping — commonly known as LCL — is an international ocean freight service where multiple shippers' cargo is consolidated into a single shared container, with each shipper paying only for the space their goods occupy.
            </p>
            <p className="text-[#526477] text-lg leading-relaxed mb-8 text-justify">
              LCL is the most cost-effective ocean freight solution for shipments under 15 CBM, giving small and medium-sized businesses access to global shipping lanes without the cost commitment of booking a full container. At Continental Freight India Pvt. Ltd., we manage end-to-end LCL shipping across the UAE, India, Saudi Arabia, and key international markets — from origin pickup and CFS consolidation through to customs clearance and last-mile delivery at destination.
            </p>

            {/* Quick Points */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 size={24} className="text-[#1677C8] shrink-0" />
                <p className="text-[#102A43] font-medium text-lg">Cost-effective for small & medium businesses.</p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 size={24} className="text-[#1677C8] shrink-0" />
                <p className="text-[#102A43] font-medium text-lg">Ideal for shipments under 15 CBM.</p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 size={24} className="text-[#1677C8] shrink-0" />
                <p className="text-[#102A43] font-medium text-lg">End-to-end management from origin to destination.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}