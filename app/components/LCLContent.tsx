// // File: app/components/LCLContent.tsx

// import Image from "next/image";
// import Link from "next/link";
// import { ArrowRight } from "lucide-react";

// export default function LCLContent() {
//   return (
//     <div className="w-full bg-white">

//       <section className="w-full py-8 md:py-14 px-4 md:px-10 bg-white">
//   <div className="max-w-7xl mx-auto">
//     <h2 className="text-xl md:text-2xl font-medium text-[#102A43] mb-8 md:mb-12">
//       Continental Freight India Pvt Ltd 
//     </h2>

//     <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
      
//       {/* Image Side - Badha diya hai */}
//       <div className="relative w-full aspect-[4/3] flex justify-center">
//         <Image
//           src="/fclhome.jpeg"
//           alt="LCL Container Shipment"
//           width={600}
//           height={450}
//           className="object-contain w-full h-auto"
//           priority
//         />
//       </div>

//       {/* Text Side - Ab 2 columns mein fit hoga */}
//       <div className="w-full">
//         <p className="text-[#102A43] text-base md:text-[17px] leading-[1.8] text-justify">
//           LCL (Less than Container Load) freight shipping is an economical international shipping solution for importers and exporters who do not have enough cargo to fill an entire shipping container.
//           With LCL shipping, cargo from multiple customers is consolidated into one container. Each customer pays for the space occupied by their own cargo rather than paying for the entire container.
//         </p>
//       </div>

//     </div>
//   </div>
// </section>
      
     
//    <section className="w-full bg-white py-20 px-6 md:px-16 lg:px-24 overflow-hidden">
//   <div className="max-w-8xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
    
//     {/* LEFT CONTENT */}
//     <div className="w-full lg:w-1/2 flex flex-col items-start">
//       <div className="w-16 h-1.5 bg-[#1677C8] mb-8"></div>
//       <h2 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-4">
//         What is LCL freight shipment?
//       </h2>
//       <h3 className="text-lg md:text-xl font-medium text-[#102A43] mb-6">
//         LCL stands for Less than Container Load.
//       </h3>
      
//       <div className="text-black text-base md:text-[17px]  mb-8 text-justify">
//         <p className="mb-4">
//           It is a sea freight service in which smaller shipments from different exporters or importers are combined into one shared container.
//         </p>
//         <p className="font-semibold text-[#102A43] mb-2">For example:</p>
//         <ul className="list-disc pl-5 space-y-2 mb-4 ">
//           <li>Customer A has 3 CBM of cargo.</li>
//           <li>Customer B has 4 CBM of cargo.</li>
//           <li>Customer C has 5 CBM of cargo.</li>
//         </ul>
//         <p className="mb-2">
//           All three shipments can be consolidated into one container, subject to cargo compatibility and loading requirements.
//         </p>
//         <p>
//           This process is called LCL cargo consolidation.
//         </p>
//       </div>

//       <Link 
//         href="/contact" 
//         className="bg-[#F28C28] hover:bg-[#d87a20] text-white px-8 py-3.5 rounded-sm font-bold text-sm transition-colors duration-300 uppercase tracking-wide shadow-md"
//       >
//         Contact Us
//       </Link>
//     </div>

//     {/* RIGHT IMAGE WITH ORANGE BOX (Badi Width) */}
//     <div className="w-full lg:w-1/2 relative flex justify-center lg:justify-end mt-10 lg:mt-0">
      
//       {/* Orange Background Box - Thoda bada kiya */}
//       <div className="absolute top-0 right-0 w-[95%] h-full bg-[#F28C28] z-0 translate-x-4 -translate-y-4 sm:translate-x-6 sm:-translate-y-6"></div>
      
//       {/* Image Container - Width badha di (max-w-[600px]) taaki image full dikhe */}
//       <div className="relative z-10 w-full max-w-[600px] h-[400px] sm:h-[500px] bg-white">
//         <Image
//           src="/meting1.png"
//           alt="Business meeting"
//           fill
//           className="object-cover object-center" // object-cover se image container bhar degi
//           sizes="(max-width: 768px) 100vw, 50vw"
//         />
//       </div>
//     </div>

//   </div>
// </section>

//     <section className="w-full bg-[#FFFFFF] py-16 md:py-24 px-6 md:px-16 lg:px-24">
//   <div className="max-w-7xl mx-auto text-[#526477] text-base md:text-[17px] leading-[1.8] text-left sm:text-justify space-y-16">
    
//     {/* --- NEW SECTION: LCL BLOG CARDS (Your Images) --- */}
//     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
      
//       {/* Card 1: Cost-effective shipping */}
//       <div className="bg-white rounded-md shadow-md overflow-hidden border border-gray-100">
//         <div className="relative w-full h-48">
//           <Image src="/fclblog.jpeg" alt="Cost-effective shipping" fill className="object-cover" />
//         </div>
//         <div className="p-6">
//           <h3 className="text-lg font-bold text-[#102A43] mb-2">1. Cost-effective shipping</h3>
//           <p className="text-sm text-[#526477]">Pay only for the space occupied by your cargo instead of booking an entire container.</p>
//         </div>
//       </div>

//       {/* Card 2: Ideal for small shipments */}
//       <div className="bg-white rounded-md shadow-md overflow-hidden border border-gray-100">
//         <div className="relative w-full h-48">
//           <Image src="/fclblog1.jpeg" alt="Ideal for small shipments" fill className="object-cover" />
//         </div>
//         <div className="p-6">
//           <h3 className="text-lg font-bold text-[#102A43] mb-2">2. Ideal for small shipments</h3>
//           <p className="text-sm text-[#526477]">Suitable for businesses shipping smaller quantities internationally.</p>
//         </div>
//       </div>

//       {/* Card 3: Flexible shipping */}
//       <div className="bg-white rounded-md shadow-md overflow-hidden border border-gray-100">
//         <div className="relative w-full h-48">
//           <Image src="/fclblog2.jpeg" alt="Flexible shipping" fill className="object-cover" />
//         </div>
//         <div className="p-6">
//           <h3 className="text-lg font-bold text-[#102A43] mb-2">3. Flexible shipping</h3>
//           <p className="text-sm text-[#526477]">Access international sea freight without requiring a 20-foot or 40-foot container booking.</p>
//         </div>
//       </div>

//       {/* Card 4: International market access */}
//       <div className="bg-white rounded-md shadow-md overflow-hidden border border-gray-100">
//         <div className="relative w-full h-48">
//           <Image src="/fclblog3.jpeg" alt="International market access" fill className="object-cover" />
//         </div>
//         <div className="p-6">
//           <h3 className="text-lg font-bold text-[#102A43] mb-2">4. International market access</h3>
//           <p className="text-sm text-[#526477]">Helps small and medium-sized businesses reach overseas suppliers and customers.</p>
//         </div>
//       </div>

//       {/* Card 5: LCL Cargo Stuffing Process */}
//       <div className="bg-white rounded-md shadow-md overflow-hidden border border-gray-100">
//         <div className="relative w-full h-48">
//           <Image src="/fclblog4.jpeg" alt="LCL cargo stuffing process" fill className="object-cover" />
//         </div>
//         <div className="p-6">
//           <h3 className="text-lg font-bold text-[#102A43] mb-2">LCL Cargo Stuffing Process Chart</h3>
//           <p className="text-sm text-[#526477]">The following chart explains the complete LCL export stuffing process handled through a freight forwarder and origin Container Freight Station (CFS).</p>
//         </div>
//       </div>

//       {/* Card 6: Placeholder (Optional) */}
//       <div className="bg-white rounded-md shadow-md overflow-hidden border border-gray-100">
//         <div className="relative w-full h-48">
//           <Image src="/fclblog5.jpeg" alt="LCL Logistics" fill className="object-cover" />
//         </div>
//         <div className="p-6">
//           <h3 className="text-lg font-bold text-[#102A43] mb-2">Global Logistics</h3>
//           <p className="text-sm text-[#526477]">Seamless supply chain solutions for your business.</p>
//         </div>
//       </div>
//       <p>The following chart explains the complete LCL export stuffing process handled through a freight forwarder and origin Container Freight Station (CFS).</p>

//     </div>

//     {/* --- PURANA CONTENT (Jaisa tha waisa) --- */}
//     <div>
//       <div className="w-16 h-1.5 bg-[#1677C8] mb-6"></div>
//       <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mb-6">LCL stuffing workflow</h2>

//       {/* 1. Booking confirmation */}
//       <div className="mb-4 text-black">
//         <span className="text-[#102A43] font-semibold cursor-pointer hover:underline">Booking confirmation</span> 
//         <p className="text-sm text-[#526477] mt-1">Shipper shares origin, destination, cargo details, dimensions, weight and shipping documents.</p>
//       </div>
      
//       {/* 2. Cargo pickup / receiving */}
//       <div className="mb-4 text-black">
//         <span className="text-[#102A43] font-semibold cursor-pointer hover:underline">Cargo pickup / receiving</span> 
//         <p className="text-sm text-black mt-1">Cargo is collected from the shipper or received at the designated CFS warehouse.</p>
//       </div>

//       {/* 3. Cargo inspection and measurement */}
//       <div className="mb-4 text-black">
//         <span className="text-[#102A43] font-semibold cursor-pointer hover:underline">Cargo inspection and measurement</span> 
//         <p className="text-sm text-black mt-1">Check package condition, quantity, dimensions, gross weight, markings and shipping documents.</p>
//       </div>

//       {/* 4. Cargo labelling and segregation */}
//       <div className="mb-4 text-black">
//         <span className="text-[#102A43] font-semibold cursor-pointer hover:underline">Cargo labelling and segregation</span> 
//         <p className="text-sm text-black mt-1">Identify each shipment and segregate cargo according to destination, handling and compatibility.</p>
//       </div>

//       {/* 5. Palletization and packing */}
//       <div className="mb-4 text-black">
//         <span className="text-[#102A43] font-semibold cursor-pointer hover:underline">Palletization and packing</span> 
//         <p className="text-sm text-black mt-1">Secure cargo using pallets, stretch wrapping, strapping and protective packing where required.</p>
//       </div>

//       {/* 6. Container stuffing */}
//       <div className="mb-4 text-black">
//         <span className="text-[#102A43] font-semibold cursor-pointer hover:underline">Container stuffing</span> 
//         <p className="text-sm text-black mt-1">Load different customers' shipments into a shared container, optimizing space and securing cargo.</p>
//       </div>

//       {/* 7. Container sealing and documentation */}
//       <div className="mb-4 text-black">
//         <span className="text-[#102A43] font-semibold cursor-pointer hover:underline">Container sealing and documentation</span> 
//         <p className="text-sm text-black mt-1">Complete loading checks, record container and seal details, and prepare shipping documentation.</p>
//       </div>

//       {/* 8. Port movement and vessel loading */}
//       <div className="mb-4 text-black">
//         <span className="text-[#102A43] font-semibold cursor-pointer hover:underline">Port movement and vessel loading</span> 
//         <p className="text-sm text-black mt-1">Move the container to the port for customs/export formalities and vessel loading.</p>
//       </div>

//       {/* 9. Destination de-stuffing */}
//       <div className="mb-4 text-black">
//         <span className="text-[#102A43] font-semibold cursor-pointer hover:underline">Destination de-stuffing</span> 
//         <p className="text-sm text-black mt-1">At destination, the container is opened and individual shipments are separated at the destination CFS.</p>
//       </div>

//       {/* 10. Customs clearance and final delivery */}
//       <div className="mb-4 text-black">
//         <span className="text-[#102A43] font-semibold cursor-pointer hover:underline">Customs clearance and final delivery</span> 
//         <p className="text-sm text-black mt-1">Complete import formalities, release the cargo and arrange delivery to the consignee.</p>
//       </div>
      
//     </div>





//   </div>
// </section>

//     </div>
//   );
// }


// File: app/components/LCLContent.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useState } from "react";


export default function LCLContent() {
  const [activeStep, setActiveStep] = useState(1);
  return (
    <div className="w-full bg-white">

      {/* =========================================
          SECTION 1 (Top Image & Text)
      ========================================= */}
      {/* Padding kam ki hai taaki neeche gap na bache */}
      <section className="w-full pt-10 pb-4 px-4 md:px-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-xl md:text-2xl font-bold text-[#102A43] mb-6">
            Continental Freight India Pvt Ltd 
          </h2>

          {/* items-start kiya hai taaki text image ke top se align ho */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            
            {/* Image Side */}
            <div className="relative w-full aspect-[4/3] flex justify-center">
              <Image
                src="/fclhome.jpeg"
                alt="LCL Container Shipment"
                width={600}
                height={450}
                className="object-contain w-full h-auto rounded-lg"
                priority
              />
            </div>

            {/* Text Side */}
            <div className="w-full">
              <p className="text-[#102A43] text-base md:text-[17px] leading-relaxed text-justify mt-2">
                LCL (Less than Container Load) freight shipping is an economical international shipping solution for importers and exporters who do not have enough cargo to fill an entire shipping container.
                With LCL shipping, cargo from multiple customers is consolidated into one container. Each customer pays for the space occupied by their own cargo rather than paying for the entire container.
              </p>
            </div>

          </div>
        </div>
      </section>
      
      {/* =========================================
          SECTION 2 (What is LCL Freight)
      ========================================= */}
      {/* Yahan bhi top padding bilkul kam kar di hai (pt-4) */}
      <section className="w-full bg-white pt-4 pb-12 px-4 md:px-10 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start gap-8 lg:gap-12">
          
          {/* LEFT CONTENT */}
          <div className="w-full lg:w-1/2 flex flex-col items-start">
            <div className="w-16 h-1.5 bg-[#1677C8] mb-4 mt-2"></div>
            <h2 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-3">
              What is LCL freight shipment?
            </h2>
            <h3 className="text-lg md:text-xl font-medium text-[#102A43] mb-4">
              LCL stands for Less than Container Load.
            </h3>
            
            <div className="text-black text-base md:text-[17px] leading-relaxed mb-6 text-justify">
              <p className="mb-2">
                It is a sea freight service in which smaller shipments from different exporters or importers are combined into one shared container.
              </p>
              <p className="font-semibold text-[#102A43] mb-1 mt-2">For example:</p>
              <ul className="list-disc pl-5 space-y-1 mb-2">
                <li>Customer A has 3 CBM of cargo.</li>
                <li>Customer B has 4 CBM of cargo.</li>
                <li>Customer C has 5 CBM of cargo.</li>
              </ul>
              <p className="mb-1 mt-2">
                All three shipments can be consolidated into one container, subject to cargo compatibility and loading requirements.
              </p>
              <p>
                This process is called LCL cargo consolidation.
              </p>
            </div>

            <Link 
              href="/contact" 
              className="bg-[#F28C28] hover:bg-[#d87a20] text-white px-8 py-3.5 rounded-sm font-bold text-sm transition-colors duration-300 uppercase tracking-wide shadow-md"
            >
              Contact Us
            </Link>
          </div>

          {/* RIGHT IMAGE WITH ORANGE BOX */}
          <div className="w-full lg:w-1/2 relative flex justify-center lg:justify-end mt-4 lg:mt-0">
            
            <div className="absolute top-0 right-0 w-[95%] h-full bg-[#F28C28] z-0 translate-x-4 -translate-y-4 sm:translate-x-6 sm:-translate-y-6"></div>
            
            <div className="relative z-10 w-full max-w-[600px] h-[400px] sm:h-[500px] bg-white">
              <Image
                src="/meting1.png"
                alt="Business meeting"
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>

        </div>
      </section>

      {/* =========================================
          SECTION 3 (Cards & Workflow)
      ========================================= */}
      <section className="w-full bg-[#FFFFFF] py-8 md:py-12 px-4 md:px-10">
        <div className="max-w-7xl mx-auto text-[#526477] text-base md:text-[17px] leading-relaxed text-left sm:text-justify space-y-12">
          
          {/* --- LCL BLOG CARDS --- */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12">
            
            <div className="bg-white rounded-md shadow-sm overflow-hidden border border-gray-100">
              <div className="relative w-full h-48">
                <Image src="/fclblog.jpeg" alt="Cost-effective shipping" fill className="object-cover" />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-[#102A43] mb-2">1. Cost-effective shipping</h3>
                <p className="text-sm text-[#526477]">Pay only for the space occupied by your cargo instead of booking an entire container.</p>
              </div>
            </div>

            <div className="bg-white rounded-md shadow-sm overflow-hidden border border-gray-100">
              <div className="relative w-full h-48">
                <Image src="/fclblog1.jpeg" alt="Ideal for small shipments" fill className="object-cover" />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-[#102A43] mb-2">2. Ideal for small shipments</h3>
                <p className="text-sm text-[#526477]">Suitable for businesses shipping smaller quantities internationally.</p>
              </div>
            </div>

            <div className="bg-white rounded-md shadow-sm overflow-hidden border border-gray-100">
              <div className="relative w-full h-48">
                <Image src="/fclblog2.jpeg" alt="Flexible shipping" fill className="object-cover" />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-[#102A43] mb-2">3. Flexible shipping</h3>
                <p className="text-sm text-[#526477]">Access international sea freight without requiring a 20-foot or 40-foot container booking.</p>
              </div>
            </div>

            <div className="bg-white rounded-md shadow-sm overflow-hidden border border-gray-100">
              <div className="relative w-full h-48">
                <Image src="/fclblog3.jpeg" alt="International market access" fill className="object-cover" />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-[#102A43] mb-2">4. International market access</h3>
                <p className="text-sm text-[#526477]">Helps small and medium-sized businesses reach overseas suppliers and customers.</p>
              </div>
            </div>

            <div className="bg-white rounded-md shadow-sm overflow-hidden border border-gray-100">
              <div className="relative w-full h-48">
                <Image src="/fclblog4.jpeg" alt="LCL cargo stuffing process" fill className="object-cover" />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-[#102A43] mb-2">LCL Cargo Stuffing Process Chart</h3>
                <p className="text-sm text-[#526477]">The following chart explains the complete LCL export stuffing process handled through a freight forwarder and origin Container Freight Station (CFS).</p>
              </div>
            </div>

            <div className="bg-white rounded-md shadow-sm overflow-hidden border border-gray-100">
              <div className="relative w-full h-48">
                <Image src="/fclblog5.jpeg" alt="LCL Logistics" fill className="object-cover" />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-[#102A43] mb-2">Global Logistics</h3>
                <p className="text-sm text-[#526477]">Seamless supply chain solutions for your business.</p>
              </div>
            </div>
            
          </div>



<div>
  <div className="w-16 h-1.5 bg-[#1677C8] mb-6"></div>
  <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mb-6">LCL stuffing workflow</h2>

  {/* 1. Booking confirmation */}
  <div onClick={() => setActiveStep(1)} className="mb-4 text-black cursor-pointer">
    <span className={`group flex items-center gap-2 font-semibold transition-colors ${activeStep === 1 ? "text-[#1677C8]" : "text-[#102A43] hover:text-[#1677C8]"}`}>
      Booking confirmation
      <svg xmlns="http://www.w3.org/2000/svg" className={`w-4 h-4 transition-opacity ${activeStep === 1 ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
      </svg>
    </span> 
    <p className="text-sm text-[#526477] mt-1">Shipper shares origin, destination, cargo details, dimensions, weight and shipping documents.</p>
  </div>
  
  {/* 2. Cargo pickup / receiving */}
  <div onClick={() => setActiveStep(2)} className="mb-4 text-black cursor-pointer">
    <span className={`group flex items-center gap-2 font-semibold transition-colors ${activeStep === 2 ? "text-[#1677C8]" : "text-[#102A43] hover:text-[#1677C8]"}`}>
      Cargo pickup / receiving
      <svg xmlns="http://www.w3.org/2000/svg" className={`w-4 h-4 transition-opacity ${activeStep === 2 ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
      </svg>
    </span> 
    <p className="text-sm text-black mt-1">Cargo is collected from the shipper or received at the designated CFS warehouse.</p>
  </div>

  {/* 3. Cargo inspection and measurement */}
  <div onClick={() => setActiveStep(3)} className="mb-4 text-black cursor-pointer">
    <span className={`group flex items-center gap-2 font-semibold transition-colors ${activeStep === 3 ? "text-[#1677C8]" : "text-[#102A43] hover:text-[#1677C8]"}`}>
      Cargo inspection and measurement
      <svg xmlns="http://www.w3.org/2000/svg" className={`w-4 h-4 transition-opacity ${activeStep === 3 ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
      </svg>
    </span> 
    <p className="text-sm text-black mt-1">Check package condition, quantity, dimensions, gross weight, markings and shipping documents.</p>
  </div>

  {/* 4. Cargo labelling and segregation */}
  <div onClick={() => setActiveStep(4)} className="mb-4 text-black cursor-pointer">
    <span className={`group flex items-center gap-2 font-semibold transition-colors ${activeStep === 4 ? "text-[#1677C8]" : "text-[#102A43] hover:text-[#1677C8]"}`}>
      Cargo labelling and segregation
      <svg xmlns="http://www.w3.org/2000/svg" className={`w-4 h-4 transition-opacity ${activeStep === 4 ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
      </svg>
    </span> 
    <p className="text-sm text-black mt-1">Identify each shipment and segregate cargo according to destination, handling and compatibility.</p>
  </div>

  {/* 5. Palletization and packing */}
  <div onClick={() => setActiveStep(5)} className="mb-4 text-black cursor-pointer">
    <span className={`group flex items-center gap-2 font-semibold transition-colors ${activeStep === 5 ? "text-[#1677C8]" : "text-[#102A43] hover:text-[#1677C8]"}`}>
      Palletization and packing
      <svg xmlns="http://www.w3.org/2000/svg" className={`w-4 h-4 transition-opacity ${activeStep === 5 ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
      </svg>
    </span> 
    <p className="text-sm text-black mt-1">Secure cargo using pallets, stretch wrapping, strapping and protective packing where required.</p>
  </div>

  {/* 6. Container stuffing */}
  <div onClick={() => setActiveStep(6)} className="mb-4 text-black cursor-pointer">
    <span className={`group flex items-center gap-2 font-semibold transition-colors ${activeStep === 6 ? "text-[#1677C8]" : "text-[#102A43] hover:text-[#1677C8]"}`}>
      Container stuffing
      <svg xmlns="http://www.w3.org/2000/svg" className={`w-4 h-4 transition-opacity ${activeStep === 6 ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
      </svg>
    </span> 
    <p className="text-sm text-black mt-1">Load different customers' shipments into a shared container, optimizing space and securing cargo.</p>
  </div>

  {/* 7. Container sealing and documentation */}
  <div onClick={() => setActiveStep(7)} className="mb-4 text-black cursor-pointer">
    <span className={`group flex items-center gap-2 font-semibold transition-colors ${activeStep === 7 ? "text-[#1677C8]" : "text-[#102A43] hover:text-[#1677C8]"}`}>
      Container sealing and documentation
      <svg xmlns="http://www.w3.org/2000/svg" className={`w-4 h-4 transition-opacity ${activeStep === 7 ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
      </svg>
    </span> 
    <p className="text-sm text-black mt-1">Complete loading checks, record container and seal details, and prepare shipping documentation.</p>
  </div>

  {/* 8. Port movement and vessel loading */}
  <div onClick={() => setActiveStep(8)} className="mb-4 text-black cursor-pointer">
    <span className={`group flex items-center gap-2 font-semibold transition-colors ${activeStep === 8 ? "text-[#1677C8]" : "text-[#102A43] hover:text-[#1677C8]"}`}>
      Port movement and vessel loading
      <svg xmlns="http://www.w3.org/2000/svg" className={`w-4 h-4 transition-opacity ${activeStep === 8 ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
      </svg>
    </span> 
    <p className="text-sm text-black mt-1">Move the container to the port for customs/export formalities and vessel loading.</p>
  </div>

  {/* 9. Destination de-stuffing */}
  <div onClick={() => setActiveStep(9)} className="mb-4 text-black cursor-pointer">
    <span className={`group flex items-center gap-2 font-semibold transition-colors ${activeStep === 9 ? "text-[#1677C8]" : "text-[#102A43] hover:text-[#1677C8]"}`}>
      Destination de-stuffing
      <svg xmlns="http://www.w3.org/2000/svg" className={`w-4 h-4 transition-opacity ${activeStep === 9 ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
      </svg>
    </span> 
    <p className="text-sm text-black mt-1">At destination, the container is opened and individual shipments are separated at the destination CFS.</p>
  </div>

  {/* 10. Customs clearance and final delivery */}
  <div onClick={() => setActiveStep(10)} className="mb-4 text-black cursor-pointer">
    <span className={`group flex items-center gap-2 font-semibold transition-colors ${activeStep === 10 ? "text-[#1677C8]" : "text-[#102A43] hover:text-[#1677C8]"}`}>
      Customs clearance and final delivery
      <svg xmlns="http://www.w3.org/2000/svg" className={`w-4 h-4 transition-opacity ${activeStep === 10 ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
      </svg>
    </span> 
    <p className="text-sm text-black mt-1">Complete import formalities, release the cargo and arrange delivery to the consignee.</p>
  </div>
  
</div>

        </div>
      </section>

    </div>
  );
}






