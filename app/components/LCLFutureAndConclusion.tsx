// "use client";

// import React from 'react';
// import Image from 'next/image';

// const LCLFutureAndConclusion = () => {
//   return (
//     <section className="py-16 bg-white">
//       <div className="container mx-auto px-4 md:px-8 max-w-[1400px]">

//         {/* =========================================
//             OUR LCL EXPORT & IMPORT SERVICES
//         ========================================= */}
//         <div className="mb-16">
//           <div className="w-16 h-1.5 bg-[#102A43] mb-6"></div>
//           <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mb-6">
//             Our LCL Export & Import Services
//           </h2>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//   {[
//     { src: "/lcls.jpg", alt: "LCL service 1" },
//     { src: "/lcls1.jpg", alt: "LCL service 2" },
//     { src: "/lcls2.jpg", alt: "LCL service 3" },
//   ].map((item, idx) => (
//     <div
//       key={item.src}
//       className="relative w-full h-[220px] md:h-[260px] rounded-md overflow-hidden shadow-sm border border-gray-200"
//     >
//       <Image
//         src={item.src}
//         alt={item.alt}
//         fill
//         className="object-cover"
//         sizes="(max-width: 768px) 100vw, 33vw"
//       />
//     </div>
//   ))}
// </div>

//           <h3 className="text-xl md:text-2xl font-bold text-[#102A43] mb-4">
//             At Continental Freight India Pvt. Ltd., we provide complete LCL logistics solutions:
//           </h3>

//           <ul className="list-disc pl-6 text-[#526477] text-base md:text-[17px] leading-relaxed space-y-2">
//             <li>Export LCL shipment handling from India to worldwide destinations.</li>
//             <li>Import LCL shipment handling from worldwide origins to India.</li>
//             <li>Factory and warehouse cargo pickup.</li>
//             <li>Cargo receiving and consolidation at origin.</li>
//             <li>Export packing and palletization coordination.</li>
//             <li>Export and import customs clearance assistance.</li>
//             <li>Ocean freight booking and shipment coordination.</li>
//             <li>Destination deconsolidation arrangements.</li>
//             <li>Door-to-door delivery services.</li>
//             <li>Shipment tracking and documentation support.</li>
//           </ul>
//         </div>

//         {/* =========================================
//             OUR LCL SHIPPING PROCESS
//         ========================================= */}
//    <div className="mb-16 w-full text-left">
//   <h2 className="text-2xl md:text-4xl font-bold text-[#102A43] mb-8 tracking-tight">
//     Our LCL Shipping Process
//   </h2>

//   <div className="flex flex-col space-y-5 text-left">
//     {[
//       {
//         title: "Cargo Details & Quotation",
//         desc: "Receive cargo dimensions, gross weight, pickup and delivery details to provide a competitive quotation.",
//       },
//       {
//         title: "Cargo Pickup",
//         desc: "Arrange collection from your factory, supplier or warehouse.",
//       },
//       {
//         title: "Cargo Receiving & Consolidation",
//         desc: "Receive cargo at the designated warehouse and consolidate it with other shipments.",
//       },
//       {
//         title: "Export Customs & Documentation",
//         desc: "Coordinate required export documents and customs procedures.",
//       },
//       {
//         title: "Ocean Freight Transportation",
//         desc: "Ship consolidated cargo through the selected international shipping route.",
//       },
//       {
//         title: "Destination Deconsolidation",
//         desc: "Arrange unloading, segregation and cargo release at the destination warehouse.",
//       },
//       {
//         title: "Final Delivery",
//         desc: "Coordinate customs clearance and delivery to the consignee's premises, as per the agreed service scope.",
//       },
//     ].map((item, index) => (
//       <div key={index} className="bg-white py-2">
//         <h3 className="text-base md:text-lg font-bold text-[#102A43] mb-1">
//           {item.title}
//         </h3>
//         <p className="text-slate-600 text-sm md:text-[15px] leading-relaxed">
//           {item.desc}
//         </p>
//       </div>
//     ))}
//   </div>
// </div>

//         {/* =========================================
//             WHY CHOOSE CONTINENTAL FREIGHT INDIA PVT. LTD.?
//         ========================================= */}
//         <div className="mb-16">
        
//           <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mb-8">
//             Why Choose Continental Freight India Pvt. Ltd.?
//           </h2>

//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
//             {/* LEFT: IMAGE */}
//             <div className="relative w-full h-[300px] md:h-[420px] overflow-hidden shadow-md">
//               <Image
//                 src="/lclba.png"
//                 alt="Why choose Continental Freight India"
//                 fill
//                 className="object-cover"
//                 sizes="(max-width: 1024px) 100vw, 50vw"
//               />
//             </div>

//             {/* RIGHT: CONTENT */}
//             <div className="text-[#526477] text-base md:text-[17px] leading-relaxed">
//               <ul className="list-disc pl-5 space-y-2 mb-6">
//                 <li>Competitive international LCL freight rates.</li>
//                 <li>Strong worldwide freight forwarding network.</li>
//                 <li>Reliable consolidation partners.</li>
//                 <li>Efficient export and import coordination.</li>
//                 <li>Flexible shipping options for different industries.</li>
//                 <li>Dedicated customer support.</li>
//                 <li>Transparent freight quotations.</li>
//                 <li>End-to-end logistics management.</li>
//               </ul>
//               <p className="text-[#102A43] font-medium">
//                 We understand that every shipment is important to your business. Our team focuses on
//                 delivering reliable, flexible and cost-effective LCL freight solutions to meet your
//                 international shipping requirements.
//               </p>
//             </div>
//           </div>
//         </div>

//       <div className="mb-16">
//   {/* TOP BANNER */}
//   <div className="relative w-full h-[220px] sm:h-[320px] md:h-[400px] rounded-md overflow-hidden shadow-sm mb-8">
//     <Image
//       src="/iplbaner.jpg"
//       alt="Request an LCL Freight Quotation"
//       fill
//       className="object-cover object-center"
//       sizes="100vw"
//     />
//   </div>

 
//   <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mb-6">
//     Request an LCL Freight Quotation
//   </h2>

//   <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-4">
//     Looking for the best LCL sea freight rates for your Export  shipments?
//   </p>
//   <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-6">
//     Connect with Continental Freight India Pvt. Ltd. for competitive freight costs, reliable
//     transit schedules and worldwide LCL shipping solutions.
//   </p>

//   <h3 className="text-lg md:text-xl font-bold text-[#102A43] mb-3">
//     Share your shipment details with us:
//   </h3>
//   <ul className="list-disc pl-6 text-[#526477] text-base md:text-[17px] leading-relaxed space-y-2 mb-8">
//     <li>Origin city / port</li>
//     <li>Destination city / port</li>
//     <li>Number of packages</li>
//     <li>Cargo dimensions (L × W × H)</li>
//     <li>Total gross weight</li>
//     <li>Commodity description</li>
//     <li>Pickup and delivery requirements</li>
//   </ul>

//   {/* TAGLINE CARD */}
//   <div className="bg-[#102A43] rounded-md p-6 md:p-8 mb-8">
//     <p className="text-white text-lg md:text-xl font-semibold mb-2">
//       Continental Freight India Pvt. Ltd. – Your Trusted Partner for Worldwide LCL Sea Freight Services.
//     </p>
//     <p className="text-[#F28C28] text-xl md:text-2xl font-bold">
//       Share the Space. Save the Cost. Ship Worldwide.
//     </p>
//   </div>

//   Continental Freight India Pvt. Ltd. – Your Trusted Partner for Worldwide LCL Sea Freight Services.
// </div>

//         {/* =========================================
//             SEO SECTION
//         ========================================= */}
//         <div className="bg-gray-50 rounded-md p-6 md:p-8 border border-gray-200">
//           <h3 className="text-xl md:text-2xl font-bold text-[#102A43] mb-4">
//             Suggested Website SEO Keywords
//           </h3>
//           <ul className="list-disc pl-6 text-[#526477] text-sm md:text-base space-y-1 mb-6">
//             <li>LCL Sea Freight Services</li>
//             <li>LCL Export Services from India</li>
//             <li>LCL Import Services in India</li>
//             <li>International LCL Shipping</li>
//             <li>Cheapest LCL Freight Rates</li>
//             <li>Worldwide LCL Cargo Services</li>
//             <li>Door-to-Door LCL Shipping</li>
//             <li>LCL vs FCL Freight Comparison</li>
//             <li>LCL Consolidation Services</li>
//           </ul>

//           <p className="text-[#102A43] text-sm md:text-base mb-2">
//             <strong>Recommended SEO page title:</strong> LCL Sea Freight Services | Worldwide Export & Import | Continental Freight India
//           </p>
//           <p className="text-[#102A43] text-sm md:text-base mb-2">
//             <strong>Meta description:</strong> Continental Freight India Pvt. Ltd. offers competitive LCL export and import sea freight services worldwide, with cargo consolidation, customs support, pickup and door-to-door delivery.
//           </p>
//           <p className="text-[#102A43] text-sm md:text-base">
//             <strong>Website picture recommendation:</strong> Use the generated LCL infographic as a service-page visual, alongside the individual warehouse, cargo consolidation, container ship and port photographs above. The illustrative cost figures should be replaced with your actual quotations before publishing.
//           </p>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default LCLFutureAndConclusion;




"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const LCLFutureAndConclusion = () => {
  return (
    <section className="pt-4 pb-16 bg-white">
      <div className="container mx-auto px-4 md:px-8 max-w-[1400px]">

        {/* =========================================
            OUR LCL EXPORT & IMPORT SERVICES
        ========================================= */}
        <div className="mb-16">
          <div className="w-16 h-1.5 bg-[#102A43] mb-4"></div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mb-6">
            Our LCL Export & Import Services
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-8">
            {[
              { src: "/ecomars/girles.jpeg", alt: "LCL service 1" },
              { src: "/lcls1.jpg", alt: "LCL service 2" },
              { src: "/lcls2.jpg", alt: "LCL service 3" },
            ].map((item, idx) => (
              <div
                key={item.src}
                className="relative w-full h-[220px] md:h-[260px] rounded-md overflow-hidden shadow-sm border border-gray-200"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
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
        <div className="mb-16 w-full text-left">
          <h2 className="text-2xl md:text-4xl font-bold text-[#102A43] mb-8 tracking-tight">
            Our LCL Shipping Process
          </h2>

          <div className="flex flex-col space-y-4 text-left">
            {[
              { title: "Cargo Details & Quotation", desc: "Receive cargo dimensions, gross weight, pickup and delivery details to provide a competitive quotation." },
              { title: "Cargo Pickup", desc: "Arrange collection from your factory, supplier or warehouse." },
              { title: "Cargo Receiving & Consolidation", desc: "Receive cargo at the designated warehouse and consolidate it with other shipments." },
              { title: "Export Customs & Documentation import", desc: "Coordinate required export documents and customs procedures." },
              { title: "Ocean Freight Transportation", desc: "Ship consolidated cargo through the selected international shipping route." },
              { title: "Destination Deconsolidation", desc: "Arrange unloading, segregation and cargo release at the destination warehouse." },
              { title: "Final Delivery", desc: "Coordinate customs clearance and delivery to the consignee's premises, as per the agreed service scope." },
            ].map((item, index) => (
              <div key={index} className="bg-white py-2 border-b border-gray-100 last:border-0">
                <h3 className="text-base md:text-lg font-bold text-[#102A43] mb-1">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm md:text-[15px] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* =========================================
            WHY CHOOSE CONTINENTAL FREIGHT INDIA PVT. LTD.?
        ========================================= */}
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mb-6">
            Why Choose Continental Freight India Pvt. Ltd.?
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* LEFT: IMAGE */}
            <div className="relative w-full h-[300px] md:h-[420px] overflow-hidden shadow-md rounded-md">
              <Image
                src="/ecomars/namenhi.png"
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
                We understand that every shipment is important to your business. Our team focuses on delivering reliable, flexible and cost-effective LCL freight solutions to meet your international shipping requirements.
              </p>
            </div>
          </div>
        </div>

        {/* =========================================
            REQUEST QUOTATION SECTION
        ========================================= */}
        <div className="mb-16">
          {/* TOP BANNER */}
          <div className="relative w-full h-[220px] sm:h-[320px] md:h-[400px] rounded-md overflow-hidden shadow-sm mb-8">
            <Image
              src="/iplbaner.jpg"
              alt="Request an LCL Freight Quotation"
              fill
              className="object-cover object-center"
              sizes="100vw"
            />
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mb-6">
            Request an LCL Freight Quotation
          </h2>

          <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-4">
            Looking for the best LCL sea freight rates for your Export  shipments?
          </p>
          <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-6">
            Connect with Continental Freight India Pvt. Ltd. for competitive freight costs, reliable transit schedules and worldwide LCL shipping solutions.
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
          <div className="bg-[#102A43] rounded-md p-6 md:p-8 mb-6">
            <p className="text-white text-lg md:text-xl font-semibold mb-2">
              Continental Freight India Pvt. Ltd. – Your Trusted Partner for Worldwide LCL Sea Freight Services.
            </p>
            <p className="text-[#F28C28] text-xl md:text-2xl font-bold">
              Share the Space. Save the Cost. Ship Worldwide.
            </p>
          </div>
          
         <p className="text-[#102A43] text-base md:text-lg font-medium text-center mt-4">
  Continental Freight India Pvt. Ltd. – Your Trusted Partner for Worldwide LCL Sea Freight Services.
</p>

<div className="mt-6 flex justify-center">
  <Link
    href="/contact"
    className="inline-block rounded-md bg-[#F28C28] px-8 py-3 text-sm font-bold uppercase tracking-wider text-white shadow-sm transition-colors hover:bg-[#102A43] md:text-base"
  >
    Contact Us
  </Link>
</div>
        </div>

       

      </div>
    </section>
  );
};

export default LCLFutureAndConclusion;