"use client";

import React from 'react';
import Image from 'next/image';

const LCLFutureAndConclusion = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-8 max-w-[1200px]">

        {/* =========================================
            OUR LCL EXPORT & IMPORT SERVICES
        ========================================= */}
        <div className="mb-16">
          <div className="w-16 h-1.5 bg-[#1677C8] mb-6"></div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mb-6">
            Our LCL Export & Import Services
          </h2>

          {/* 3 CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="relative w-full h-[220px] md:h-[260px] rounded-md overflow-hidden shadow-sm border border-gray-200"
              >
                <Image
                  src="/cont3.webp"
                  alt={`LCL service ${i}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
            ))}
          </div>

          <h3 className="text-xl md:text-2xl font-bold text-[#102A43] mb-4">
            At Continental Freight India Pvt. Ltd., we provide complete LCL logistics solutions:
          </h3>

          <ul className="list-disc pl-6 text-[#526477] text-base md:text-[17px] leading-relaxed space-y-2">
            <li>Export LCL shipment handling from India to worldwide destinations.</li>
            <li>Import LCL shipment handling from worldwide origins to India.</li>
            <li>Factory and warehouse cargo pickup.</li>
            <li>Cargo receiving and consolidation at origin.</li>
            <li>Export packing and palletization coordination.</li>
            <li>Export and import customs clearance assistance.</li>
            <li>Ocean freight booking and shipment coordination.</li>
            <li>Destination deconsolidation arrangements.</li>
            <li>Door-to-door delivery services.</li>
            <li>Shipment tracking and documentation support.</li>
          </ul>
        </div>

        {/* =========================================
            OUR LCL SHIPPING PROCESS
        ========================================= */}
        <div className="mb-16">
          <div className="w-16 h-1.5 bg-[#1677C8] mb-6"></div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mb-8">
            Our LCL Shipping Process
          </h2>

          <div className="space-y-6">
            {[
              {
                step: 1,
                title: "Cargo Details & Quotation",
                desc: "Receive cargo dimensions, gross weight, pickup and delivery details to provide a competitive quotation.",
              },
              {
                step: 2,
                title: "Cargo Pickup",
                desc: "Arrange collection from your factory, supplier or warehouse.",
              },
              {
                step: 3,
                title: "Cargo Receiving & Consolidation",
                desc: "Receive cargo at the designated warehouse and consolidate it with other shipments.",
              },
              {
                step: 4,
                title: "Export Customs & Documentation",
                desc: "Coordinate required export documents and customs procedures.",
              },
              {
                step: 5,
                title: "Ocean Freight Transportation",
                desc: "Ship consolidated cargo through the selected international shipping route.",
              },
              {
                step: 6,
                title: "Destination Deconsolidation",
                desc: "Arrange unloading, segregation and cargo release at the destination warehouse.",
              },
              {
                step: 7,
                title: "Final Delivery",
                desc: "Coordinate customs clearance and delivery to the consignee's premises, as per the agreed service scope.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="flex gap-4 bg-white border border-gray-200 rounded-md p-5 shadow-sm"
              >
                <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#1677C8] text-white flex items-center justify-center font-bold text-lg md:text-xl">
                  {item.step}
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-[#102A43] mb-1">
                    {item.title}
                  </h3>
                  <p className="text-[#526477] text-sm md:text-base leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* =========================================
            WHY CHOOSE CONTINENTAL FREIGHT INDIA PVT. LTD.?
        ========================================= */}
        <div className="mb-16">
          <div className="w-16 h-1.5 bg-[#1677C8] mb-6"></div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mb-8">
            Why Choose Continental Freight India Pvt. Ltd.?
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* LEFT: IMAGE */}
            <div className="relative w-full h-[300px] md:h-[420px] rounded-md overflow-hidden shadow-md">
              <Image
                src="/air_services.webp"
                alt="Why choose Continental Freight India"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            {/* RIGHT: CONTENT */}
            <div className="text-[#526477] text-base md:text-[17px] leading-relaxed">
              <ul className="list-disc pl-5 space-y-2 mb-6">
                <li>Competitive international LCL freight rates.</li>
                <li>Strong worldwide freight forwarding network.</li>
                <li>Reliable consolidation partners.</li>
                <li>Efficient export and import coordination.</li>
                <li>Flexible shipping options for different industries.</li>
                <li>Dedicated customer support.</li>
                <li>Transparent freight quotations.</li>
                <li>End-to-end logistics management.</li>
              </ul>
              <p className="text-[#102A43] font-medium">
                We understand that every shipment is important to your business. Our team focuses on
                delivering reliable, flexible and cost-effective LCL freight solutions to meet your
                international shipping requirements.
              </p>
            </div>
          </div>
        </div>

        {/* =========================================
            REQUEST AN LCL FREIGHT QUOTATION
        ========================================= */}
        <div className="mb-16">
          <div className="w-16 h-1.5 bg-[#1677C8] mb-6"></div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mb-6">
            Request an LCL Freight Quotation
          </h2>

          <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-4">
            Looking for the best LCL sea freight rates for your export or import shipments?
          </p>
          <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-6">
            Connect with Continental Freight India Pvt. Ltd. for competitive freight costs, reliable
            transit schedules and worldwide LCL shipping solutions.
          </p>

          <h3 className="text-lg md:text-xl font-bold text-[#102A43] mb-3">
            Share your shipment details with us:
          </h3>
          <ul className="list-disc pl-6 text-[#526477] text-base md:text-[17px] leading-relaxed space-y-2 mb-8">
            <li>Origin city / port</li>
            <li>Destination city / port</li>
            <li>Number of packages</li>
            <li>Cargo dimensions (L × W × H)</li>
            <li>Total gross weight</li>
            <li>Commodity description</li>
            <li>Pickup and delivery requirements</li>
          </ul>

          {/* TAGLINE CARD */}
          <div className="bg-[#102A43] rounded-md p-6 md:p-8 mb-8">
            <p className="text-white text-lg md:text-xl font-semibold mb-2">
              Continental Freight India Pvt. Ltd. – Your Trusted Partner for Worldwide LCL Sea Freight Services.
            </p>
            <p className="text-[#F28C28] text-xl md:text-2xl font-bold">
              Share the Space. Save the Cost. Ship Worldwide.
            </p>
          </div>
        </div>

        {/* =========================================
            SEO SECTION
        ========================================= */}
        <div className="bg-gray-50 rounded-md p-6 md:p-8 border border-gray-200">
          <h3 className="text-xl md:text-2xl font-bold text-[#102A43] mb-4">
            Suggested Website SEO Keywords
          </h3>
          <ul className="list-disc pl-6 text-[#526477] text-sm md:text-base space-y-1 mb-6">
            <li>LCL Sea Freight Services</li>
            <li>LCL Export Services from India</li>
            <li>LCL Import Services in India</li>
            <li>International LCL Shipping</li>
            <li>Cheapest LCL Freight Rates</li>
            <li>Worldwide LCL Cargo Services</li>
            <li>Door-to-Door LCL Shipping</li>
            <li>LCL vs FCL Freight Comparison</li>
            <li>LCL Consolidation Services</li>
          </ul>

          <p className="text-[#102A43] text-sm md:text-base mb-2">
            <strong>Recommended SEO page title:</strong> LCL Sea Freight Services | Worldwide Export & Import | Continental Freight India
          </p>
          <p className="text-[#102A43] text-sm md:text-base mb-2">
            <strong>Meta description:</strong> Continental Freight India Pvt. Ltd. offers competitive LCL export and import sea freight services worldwide, with cargo consolidation, customs support, pickup and door-to-door delivery.
          </p>
          <p className="text-[#102A43] text-sm md:text-base">
            <strong>Website picture recommendation:</strong> Use the generated LCL infographic as a service-page visual, alongside the individual warehouse, cargo consolidation, container ship and port photographs above. The illustrative cost figures should be replaced with your actual quotations before publishing.
          </p>
        </div>

      </div>
    </section>
  );
};

export default LCLFutureAndConclusion;