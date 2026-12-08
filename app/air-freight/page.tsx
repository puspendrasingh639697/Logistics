// "use client";

// import { useRef, useState } from "react";
// import Link from "next/link";
// import Image from "next/image";
// import airData from "@/app/air-freightData.json";

// export default function AirFreightPage() {
//   // Slider 1 (Shipment Handling Process)
//   const sliderRef = useRef<HTMLDivElement>(null);
//   const scrollRight = () => sliderRef.current?.scrollBy({ left: 350, behavior: "smooth" });
//   const scrollLeft = () => sliderRef.current?.scrollBy({ left: -350, behavior: "smooth" });

//   // Slider 2 (International Air Freight)
//   const sliderRef2 = useRef<HTMLDivElement>(null);
//   const scrollRight2 = () => sliderRef2.current?.scrollBy({ left: 350, behavior: "smooth" });
//   const scrollLeft2 = () => sliderRef2.current?.scrollBy({ left: -350, behavior: "smooth" });

//   // Slider 3 (Our Air Freight Network)
//   const sliderRef3 = useRef<HTMLDivElement>(null);
//   const scrollRight3 = () => sliderRef3.current?.scrollBy({ left: 350, behavior: "smooth" });
//   const scrollLeft3 = () => sliderRef3.current?.scrollBy({ left: -350, behavior: "smooth" });

//   // ===== INTERACTIVE CALCULATOR STATE =====
//   const [length, setLength] = useState<number | ''>(60);
//   const [width, setWidth] = useState<number | ''>(50);
//   const [height, setHeight] = useState<number | ''>(40);
//   const [cartons, setCartons] = useState<number | ''>(10);
//   const [grossWeight, setGrossWeight] = useState<number | ''>(15);
//   const [rate, setRate] = useState<number | ''>(250);
//   const [divisor, setDivisor] = useState<number>(6000);

//   // ===== CALCULATOR LOGIC =====
//   const numLength = Number(length) || 0;
//   const numWidth = Number(width) || 0;
//   const numHeight = Number(height) || 0;
//   const numCartons = Number(cartons) || 0;
//   const numGrossWeight = Number(grossWeight) || 0;
//   const numRate = Number(rate) || 0;

//   const totalActualWeight = numCartons * numGrossWeight;
//   const totalVolume = numLength * numWidth * numHeight * numCartons;
//   const totalVolumetricWeight = divisor > 0 ? (totalVolume / divisor) : 0;
  
//   const chargeableWeight = Math.max(totalActualWeight, totalVolumetricWeight);
//   const basicFreightEstimate = chargeableWeight * numRate;

//   return (
//     <div className="min-h-screen bg-white font-sans text-[#102A43]">
      
//       {/* ========== 1. TOP BANNER ========== */}
//       <div 
//         className="relative flex items-center justify-center h-[450px] md:h-[500px] w-full"
//         style={{
//           backgroundImage: "url('/airplan.jpg')",
//           backgroundSize: 'cover',
//           backgroundPosition: 'center',
//         }}
//       >
//         <div className="absolute inset-0 bg-black/40"></div>
//         <h1 className="relative z-10 text-2xl md:text-3xl lg:text-4xl font-bold text-white text-center px-4 drop-shadow-md">
//           Continental Freight India Pvt. Ltd
          
//         </h1>
//       </div>

//       {/* ========== 2. UNDERSTANDING ========== */}
//       <section className="w-full py-12 md:py-16 px-6 md:px-16 lg:px-24 bg-white">
//         <div className="max-w-7xl mx-auto text-left">
//           <div className="w-full">
//             <h2 className="text-2xl md:text-4xl font-bold text-[#102A43] mb-5 leading-snug">
//               {airData.understanding.title}
//             </h2>
//             <p className="text-slate-700 text-base md:text-[17px] leading-[1.8] whitespace-pre-line text-left">
//               {airData.understanding.paragraph}
//             </p>
//           </div>
//         </div>
//       </section>
//       <section className="w-full bg-white pt-0 pb-4 px-4 md:px-10 lg:px-16">
//   <div className="max-w-[1400px] mx-auto">
//     <div className="flex flex-col items-center text-center mb-10">
//       <div className="w-16 h-1.5 bg-[#1677C8] mb-6"></div>
//       <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mb-3">
//         {airData.services.title}
//       </h2>
//       <h3 className="text-lg md:text-xl font-medium text-slate-600">
//         {airData.services.subtitle}
//       </h3>
//     </div>

//     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full text-left">
//       {airData.services.items.map((service, index) => (
//         <div
//           key={index}
//           className="group bg-white rounded-md overflow-hidden border border-slate-200 transition-all duration-300 hover:shadow-lg flex flex-col justify-between"
//         >
//           <div>
//             <div className="relative w-full h-44 bg-slate-100 overflow-hidden">
//               <Image
//                 src={service.imageSrc}
//                 alt={service.imageAlt}
//                 fill
//                 className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
//                 sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
//               />
//             </div>
//             <div className="p-5">
//               <div className="w-8 h-1 bg-[#102A43] mb-3"></div>
//               <h4 className="text-base font-bold text-[#102A43] mb-2 leading-snug">
//                 {service.title}
//               </h4>
//               <p className="text-slate-600 text-sm leading-relaxed text-left">
//                 {service.description}
//               </p>
//             </div>
//           </div>
//         </div>
//       ))}
//     </div>
//   </div>
// </section>
// <section className="w-full pt-4 pb-16 md:pb-20 px-6 md:px-16 lg:px-24 bg-white">
//   <div className="max-w-8xl mx-auto">
   






   

//   </div>
// </section>

//       {/* ========== 5. SERVICE TYPES – SHIPMENT HANDLING PROCESS (SLIDER 1) ========== */}
//       <section className="w-full bg-white pt-0 pb-12 px-6 md:px-16 lg:px-24 -mt-6">
//         <div className="max-w-8xl mx-auto">
          
//           <h2 className="text-3xl md:text-4xl font-bold mb-3">
//             {airData.serviceTypes.title}
//           </h2>
//           <p className="text-black text-base md:text-[17px] leading-relaxed mb-8">
//             {airData.serviceTypes.intro}
//           </p>

//           <div className="relative">
//             <div
//               ref={sliderRef}
//               className="flex gap-6 overflow-x-auto scroll-smooth pb-4 snap-x snap-mandatory scrollbar-hide"
//               style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
//             >
//               {airData.serviceTypes.images.map((img, index) => (
//                 <div
//                   key={index}
//                   className="relative flex-shrink-0 w-[85%] sm:w-[60%] md:w-[45%] lg:w-[32%] h-64 md:h-80 overflow-hidden shadow-md snap-start rounded-sm"
//                 >
//                   <Image
//                     src={img.src}
//                     alt={img.alt}
//                     fill
//                     className="object-cover object-center"
//                     sizes="(max-width: 768px) 85vw, (max-width: 1200px) 45vw, 32vw"
//                   />
//                 </div>
//               ))}
//             </div>

//             <button
//               onClick={scrollRight}
//               aria-label="Next slide"
//               className="absolute top-1/2 -translate-y-1/2 right-2 md:right-4 z-10 bg-[#1677C8] hover:bg-[#F28C28] text-white rounded-full w-11 h-11 md:w-12 md:h-12 flex items-center justify-center shadow-lg transition-colors duration-300"
//             >
//               <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
//               </svg>
//             </button>

//             <button
//               onClick={scrollLeft}
//               aria-label="Previous slide"
//               className="absolute top-1/2 -translate-y-1/2 left-2 md:left-4 z-10 bg-[#1677C8] hover:bg-[#F28C28] text-white rounded-full w-11 h-11 md:w-12 md:h-12 flex items-center justify-center shadow-lg transition-colors duration-300"
//             >
//               <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
//               </svg>
//             </button>
//           </div>
//         </div>
//       </section>


//       <section className="w-full pt-0 pb-8 px-6 md:px-8 lg:px-24 bg-white -mt-8 md:-mt-12">
//   <div className="max-w-7xl mx-auto">
    
//     {/* Blue Line */}
//     <div className="w-16 h-1.5 bg-[#1677C8] mb-3"></div>

//     <div className="mt-0">
//       {/* Heading with minimal gap */}
//       <h3 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-4">
//         {airData.airFreightProcess.title}
//       </h3>
      
//       <ul className="space-y-1">
//         {airData.airFreightProcess.items.map((item, i) => (
//           <li key={i} className="flex gap-3">
//             <span className="text-[#102A43] font-bold">•</span>
//             <p className="text-[#526477] text-base leading-relaxed">
//               <strong className="text-[#102A43]">{item.label}</strong>{" "}
//               {item.text}
//             </p>
//           </li>
//         ))}
//       </ul>
//     </div>

//     <div className="mt-6">
//       <h3 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-3">
//         {airData.whyChooseUs.title}
//       </h3>
//       <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-1">
//         {airData.whyChooseUs.points.map((point, i) => (
//           <li key={i} className="flex items-start gap-3">
//             <span className="text-[#102A43] font-bold">✓</span>
//             <p className="text-[#102A43] text-base leading-relaxed">{point}</p>
//           </li>
//         ))}
//       </ul>
//     </div>
//   </div>
// </section>

  

//       {/* ========== 6. PROCESS + COMPLETE PROCESS + WHY CHOOSE US ========== */}
    

//       {/* ========== 6.5 INTERACTIVE AIR FREIGHT CALCULATOR ========== */}
     

//       {/* ========== 7. AIR FREIGHT – EXPORT & IMPORT OPERATIONS ========== */}
//     <section className="w-full bg-white pt-6 pb-12 px-6 md:px-16 lg:px-24">
//   <div className="max-w-8xl mx-auto">
    
//     {/* Heading Center */}
//     <div className="text-center mb-8">
//       <h2 className="text-3xl md:text-4xl font-bold text-[#102A43]">
//         {airData.exportImport.title}
//       </h2>
//     </div>

//     {/* Images Wrapper */}
//     <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-8">
//       <div className="relative w-full md:w-1/2 h-64 md:h-80 rounded-md overflow-hidden shadow-md">
//         <Image
//           src={airData.exportImport.images[1].src}
//           alt={airData.exportImport.images[1].alt}
//           fill
//           className="object-cover object-center"
//           sizes="(max-width: 768px) 100vw, 50vw"
//         />
//       </div>

//       <div className="hidden md:flex items-center justify-center text-[#1677C8] flex-shrink-0">
//         <svg className="w-10 h-10" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
//         </svg>
//       </div>

//       <div className="relative w-full md:w-1/2 h-64 md:h-80 rounded-md overflow-hidden shadow-md">
//         <Image
//           src={airData.exportImport.images[0].src}
//           alt={airData.exportImport.images[0].alt}
//           fill
//           className="object-cover object-center"
//           sizes="(max-width: 768px) 100vw, 50vw"
//         />
//       </div>
//     </div>

//     {/* Text Content (Left/Right) */}
//     <div className="flex flex-col md:flex-row gap-6 mb-8">
//       <div className="w-full md:w-1/2 text-center md:text-left">
//         <h3 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-2">
//           {airData.exportImport.exportTitle}
//         </h3>
//         <p className="text-[#526477] text-base md:text-[17px] leading-relaxed text-justify md:text-left">
//           {airData.exportImport.exportText}
//         </p>
//       </div>
      
//       <div className="hidden md:block w-10 flex-shrink-0"></div>

//       <div className="w-full md:w-1/2 text-center md:text-left">
//         <h3 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-2">
//           {airData.exportImport.importTitle}
//         </h3>
//         <p className="text-[#526477] text-base md:text-[17px] leading-relaxed text-justify md:text-left">
//           {airData.exportImport.importText}
//         </p>
//       </div>
//     </div>

//     {/* Bottom CTA Section */}
//     <div className="max-w-8xl mx-auto text-center mt-6">
//       <h3 className="text-xl md:text-2xl font-bold text-[#102A43] mb-3">
//         {airData.exportImport.ctaTitle}
//       </h3>
//       <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-2 text-justify md:text-center">
//         {airData.exportImport.ctaText}
//       </p>
//       <p className="text-[#526477] text-base leading-relaxed mb-2 text-justify md:text-center">
//         {airData.exportImport.ctaSubtext}
//       </p>
//       <p className="text-[#526477] text-base leading-relaxed mb-4 text-justify md:text-center">
//         {airData.exportImport.ctaQuote}
//       </p>

//     </div>
//   </div>
// </section>

// <section className="w-full pt-4 pb-12 px-6 md:px-16 lg:px-24 bg-white">
//   <div className="max-w-8xl mx-auto">
    
//     <h2 className="text-3xl md:text-4xl font-bold mb-2">
//       {airData.internationalAirFreight.title}
//     </h2>
//     <h3 className="text-lg md:text-xl font-medium text-slate-600 mb-8">
//       {airData.internationalAirFreight.subtitle}
//     </h3>

//     <div className="relative mb-8">
//       <div
//         ref={sliderRef2}
//         className="flex gap-6 overflow-x-auto scroll-smooth pb-4 snap-x snap-mandatory scrollbar-hide"
//         style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
//       >
//         {airData.internationalAirFreight.images.map((img, index) => (
//           <div
//             key={index}
//             className="group relative flex-shrink-0 w-[85%] sm:w-[60%] md:w-[45%] lg:w-[32%] h-64 md:h-80 rounded-sm overflow-hidden shadow-md snap-start cursor-pointer border-2 border-transparent hover:border-[#1677C8] transition-all duration-300"
//           >
//             <Image
//               src={img.src}
//               alt={img.alt}
//               fill
//               className="object-cover object-center group-hover:scale-110 transition-transform duration-500 ease-in-out"
//               sizes="(max-width: 768px) 85vw, (max-width: 1200px) 45vw, 32vw"
//             />
//             {/* Optional: Ek dark overlay effect active hone par */}
//             <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
//           </div>
//         ))}
//       </div>

//       <button
//         onClick={scrollRight2}
//         aria-label="Next slide"
//         className="absolute top-1/2 -translate-y-1/2 right-2 md:right-4 z-10 bg-[#102A43] hover:bg-[#F28C28] text-white rounded-full w-11 h-11 md:w-12 md:h-12 flex items-center justify-center shadow-lg transition-colors duration-300"
//       >
//         <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
//         </svg>
//       </button>

//       <button
//         onClick={scrollLeft2}
//         aria-label="Previous slide"
//         className="absolute top-1/2 -translate-y-1/2 left-2 md:left-4 z-10 bg-[#102A43] hover:bg-[#F28C28] text-white rounded-full w-11 h-11 md:w-12 md:h-12 flex items-center justify-center shadow-lg transition-colors duration-300"
//       >
//         <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
//         </svg>
//       </button>
//     </div>

//     <div className="max-w-4xl">
//       <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-4 text-justify">
//         {airData.internationalAirFreight.paragraph1}
//       </p>
//       <p className="text-[#526477] text-base md:text-[17px] leading-relaxed text-justify">
//         {airData.internationalAirFreight.paragraph2}
//       </p>
//     </div>
//   </div>
// </section>

//       {/* ========== 4.5 DETAILED AIR FREIGHT CALCULATION EXAMPLE + INTERACTIVE CALCULATOR ========== */}
//            {/* ========== 4.5 DETAILED AIR FREIGHT CALCULATION EXAMPLE + INTERACTIVE CALCULATOR ========== */}
//       <section className="w-full pt-0 pb-16 md:pb-24 bg-white">
//         {/* Container full width with padding */}
//         <div className="w-full px-4 md:px-8 lg:px-12 max-w-[1600px] mx-auto">
          
//           {/* Heading Center & Top Par */}
//           <div className="w-full text-center mb-6 pt-4">
//             <h2 className="text-3xl md:text-4xl font-bold text-[#102A43]">
//               {airData.detailedCalculation?.title || "Detailed air freight calculation example"}
//             </h2>
//           </div>

//           {/* Banner Image - Size Adjusted like a Card */}
//                    {/* Banner Image - Full Image Show */}
//           <div className="relative w-full mb-8 bg-white flex justify-center">
//             <Image
//               src={airData.detailedCalculation?.bannerImage || "/internastionbaner.png"}
//               alt="Detailed Air Freight Calculation Example"
//               width={1600} // Original width (Next.js ko width/height chahiye hoti hai)
//               height={900} // Original height (Aap apni image ke hisaab se change kar sakte hain)
//               className="w-full h-auto object-contain rounded-xl shadow-sm border border-gray-100"
//               sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 80vw"
//             />
//           </div>

         


//           {/* ========================================== */}
//           {/* INTERACTIVE AIR FREIGHT CALCULATOR START */}
//           {/* ========================================== */}
//           <div className="w-full mt-12 bg-[#F4F7FA] p-6 md:p-10 rounded-xl">
//             <div className="w-full mb-8 text-center">
//               <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mb-2">
//                 Calculate your air freight charge
//               </h2>
//               <p className="text-[#102A43] font-semibold tracking-wider uppercase text-sm">
//                 INTERACTIVE AIR FREIGHT CALCULATOR
//               </p>
//             </div>

//             <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
              
//               {/* Left Side: Inputs */}
//               <div className="w-full lg:w-1/2 bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-100">
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">Length (cm)</label>
//                     <input type="number" value={length} onChange={(e) => setLength(e.target.value ? Number(e.target.value) : '')} className="w-full border border-gray-300 rounded-md p-2.5 focus:ring-[#1677C8] focus:border-[#1677C8] outline-none" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">Width (cm)</label>
//                     <input type="number" value={width} onChange={(e) => setWidth(e.target.value ? Number(e.target.value) : '')} className="w-full border border-gray-300 rounded-md p-2.5 focus:ring-[#1677C8] focus:border-[#1677C8] outline-none" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">Height (cm)</label>
//                     <input type="number" value={height} onChange={(e) => setHeight(e.target.value ? Number(e.target.value) : '')} className="w-full border border-gray-300 rounded-md p-2.5 focus:ring-[#1677C8] focus:border-[#1677C8] outline-none" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">Number of cartons</label>
//                     <input type="number" value={cartons} onChange={(e) => setCartons(e.target.value ? Number(e.target.value) : '')} className="w-full border border-gray-300 rounded-md p-2.5 focus:ring-[#1677C8] focus:border-[#1677C8] outline-none" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">Gross weight per carton (kg)</label>
//                     <input type="number" value={grossWeight} onChange={(e) => setGrossWeight(e.target.value ? Number(e.target.value) : '')} className="w-full border border-gray-300 rounded-md p-2.5 focus:ring-[#1677C8] focus:border-[#1677C8] outline-none" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">Air freight rate (₹/kg)</label>
//                     <input type="number" value={rate} onChange={(e) => setRate(e.target.value ? Number(e.target.value) : '')} className="w-full border border-gray-300 rounded-md p-2.5 focus:ring-[#1677C8] focus:border-[#1677C8] outline-none" />
//                   </div>
//                 </div>

//                 <div className="mt-4">
//                   <label className="block text-sm font-medium text-gray-700 mb-2">Volumetric divisor</label>
//                   <div className="flex gap-4">
//                     <label className="flex items-center gap-2 cursor-pointer">
//                       <input type="radio" name="divisor" checked={divisor === 6000} onChange={() => setDivisor(6000)} className="w-4 h-4 text-[#1677C8] focus:ring-[#1677C8]" />
//                       <span className="text-gray-700">6000</span>
//                     </label>
//                     <label className="flex items-center gap-2 cursor-pointer">
//                       <input type="radio" name="divisor" checked={divisor === 5000} onChange={() => setDivisor(5000)} className="w-4 h-4 text-[#1677C8] focus:ring-[#1677C8]" />
//                       <span className="text-gray-700">5000</span>
//                     </label>
//                   </div>
//                 </div>
//               </div>

//               {/* Right Side: Results */}
//               <div className="w-full lg:w-1/2 flex flex-col">
//                 <div className="bg-[#102A43] rounded-xl p-6 md:p-8 text-white mb-4 shadow-md flex-1 flex flex-col justify-center">
//                   <div className="flex justify-between items-center border-b border-white/20 pb-4 mb-4">
//                     <span className="text-gray-300">Actual weight</span>
//                     <span className="font-semibold">{totalActualWeight.toFixed(2)} kg</span>
//                   </div>
//                   <div className="flex justify-between items-center border-b border-white/20 pb-4 mb-4">
//                     <span className="text-gray-300">Volumetric weight</span>
//                     <span className="font-semibold">{totalVolumetricWeight.toFixed(2)} kg</span>
//                   </div>
//                   <div className="flex justify-between items-center border-b border-white/20 pb-4 mb-4">
//                     <span className="text-[#F28C28] font-bold text-lg">Chargeable weight</span>
//                     <span className="font-bold text-[#F28C28] text-xl">{chargeableWeight.toFixed(2)} kg</span>
//                   </div>
//                   <div className="flex justify-between items-center mt-2">
//                     <span className="text-[#1677C8] font-bold text-lg">Basic freight estimate</span>
//                     <span className="font-bold text-2xl text-white">₹{basicFreightEstimate.toLocaleString('en-IN')}</span>
//                   </div>
//                 </div>
//                 <p className="text-sm text-gray-500 leading-relaxed italic">
//                   Excludes applicable surcharges, handling, customs, documentation and delivery charges. Actual carrier rounding and divisor rules apply.
//                 </p>
//               </div>

//             </div>
//           </div>
//           {/* ========================================== */}
//           {/* INTERACTIVE AIR FREIGHT CALCULATOR END */}
//           {/* ========================================== */}
          
//         </div>
//       </section>

//            {/* ========== 8.5 OUR AIR FREIGHT NETWORK (SLIDER 3) ========== */}
//       <section className="w-full pt-0 pb-8 px-6 md:px-16 lg:px-24 bg-white -mt-12 md:-mt-16 relative z-10">
//         <div className="max-w-7xl mx-auto">
          
//           <h2 className="text-3xl md:text-4xl font-bold mb-6">
//             Our air freight network
//           </h2>

//           <div className="relative">
//             <div
//               ref={sliderRef3}
//               className="flex gap-4 overflow-x-auto scroll-smooth pb-4 snap-x snap-mandatory scrollbar-hide"
//               style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
//             >
//               {[1, 2, 3, 4, 5, 6].map((num, index) => (
//                 <div
//                   key={index}
//                   className="group relative flex-shrink-0 w-[85%] sm:w-[45%] md:w-[30%] lg:w-[23.5%] h-48 md:h-56 rounded-sm overflow-hidden shadow-md snap-start cursor-pointer border-2 border-transparent hover:border-[#1677C8] transition-all duration-300"
//                 >
//                   <Image
//                     src={`/freightnetwork${num}.jpg`}
//                     alt={`Air Freight Network ${num}`}
//                     fill
//                     className="object-cover object-center group-hover:scale-110 transition-transform duration-500 ease-in-out"
//                     sizes="(max-width: 768px) 85vw, (max-width: 1200px) 45vw, 23vw"
//                   />
                  
//                   <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
//                 </div>
//               ))}
//             </div>

//             <button
//               onClick={scrollRight3}
//               aria-label="Next slide"
//               className="absolute top-1/2 -translate-y-1/2 right-0 md:-right-4 z-10 bg-[#102A43] hover:bg-[#F28C28] text-white rounded-full w-10 h-10 md:w-12 md:h-12 flex items-center justify-center shadow-lg transition-colors duration-300"
//             >
//               <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
//               </svg>
//             </button>

//             <button
//               onClick={scrollLeft3}
//               aria-label="Previous slide"
//               className="absolute top-1/2 -translate-y-1/2 left-0 md:-left-4 z-10 bg-[#102A43] hover:bg-[#F28C28] text-white rounded-full w-10 h-10 md:w-12 md:h-12 flex items-center justify-center shadow-lg transition-colors duration-300"
//             >
//               <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
//               </svg>
//             </button>
//           </div>
//         </div>
//       </section>

//       {/* ========== 9. WEBSITE CONTACT SECTION ========== */}
//       <section className="w-full bg-[#102A43] py-12 md:py-16 px-6 md:px-16 lg:px-24 text-white">
//         <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
//           <div>
//             <h2 className="text-2xl md:text-3xl font-bold mb-4 text-white">
//               Continental Freight India Pvt. Ltd. – Your Trusted International Logistics Partner
//             </h2>
//             <div className="flex items-start gap-3 mt-4">
//               <svg className="w-6 h-6 text-[#F28C28] flex-shrink-0 mt-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
//                 <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
//               </svg>
//               <p className="text-gray-300 leading-relaxed text-sm md:text-base">
//                 <strong className="text-white">Office Address:</strong> Office No. 314, Plot No. 68, Jaipuria Plaza, Second Floor, Block D, Sector 26, Noida, Uttar Pradesh – 201301, India.
//               </p>
//             </div>
//           </div>
          
//           <Link
//             href="/contact"
//             className="bg-[#F28C28] hover:bg-[#d87a20] text-white px-8 py-3.5 rounded-sm font-bold text-sm transition-colors duration-300 uppercase tracking-wide shadow-md whitespace-nowrap"
//           >
//             Contact Us
//           </Link>
//         </div>
//       </section>

      

   

  


//     </div>
//   );
// }


"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import airData from "@/app/air-freightData.json";

export default function AirFreightPage() {
  // Slider 1 (Shipment Handling Process)
  const sliderRef = useRef<HTMLDivElement>(null);
  const scrollRight = () => sliderRef.current?.scrollBy({ left: 350, behavior: "smooth" });
  const scrollLeft = () => sliderRef.current?.scrollBy({ left: -350, behavior: "smooth" });

  // Slider 2 (International Air Freight)
  const sliderRef2 = useRef<HTMLDivElement>(null);
  const scrollRight2 = () => sliderRef2.current?.scrollBy({ left: 350, behavior: "smooth" });
  const scrollLeft2 = () => sliderRef2.current?.scrollBy({ left: -350, behavior: "smooth" });

  // Slider 3 (Our Air Freight Network)
  const sliderRef3 = useRef<HTMLDivElement>(null);
  const scrollRight3 = () => sliderRef3.current?.scrollBy({ left: 350, behavior: "smooth" });
  const scrollLeft3 = () => sliderRef3.current?.scrollBy({ left: -350, behavior: "smooth" });

  // ===== INTERACTIVE CALCULATOR STATE =====
  const [length, setLength] = useState<number | ''>(60);
  const [width, setWidth] = useState<number | ''>(50);
  const [height, setHeight] = useState<number | ''>(40);
  const [cartons, setCartons] = useState<number | ''>(10);
  const [grossWeight, setGrossWeight] = useState<number | ''>(15);
  const [rate, setRate] = useState<number | ''>(250);
  const [divisor, setDivisor] = useState<number>(6000);

  // ===== CALCULATOR LOGIC =====
  const numLength = Number(length) || 0;
  const numWidth = Number(width) || 0;
  const numHeight = Number(height) || 0;
  const numCartons = Number(cartons) || 0;
  const numGrossWeight = Number(grossWeight) || 0;
  const numRate = Number(rate) || 0;

  const totalActualWeight = numCartons * numGrossWeight;
  const totalVolume = numLength * numWidth * numHeight * numCartons;
  const totalVolumetricWeight = divisor > 0 ? (totalVolume / divisor) : 0;
  
  const chargeableWeight = Math.max(totalActualWeight, totalVolumetricWeight);
  const basicFreightEstimate = chargeableWeight * numRate;

  return (
    <div className="min-h-screen bg-white font-sans text-[#102A43]">
      
      {/* ========== 1. TOP BANNER ========== */}
      <div 
        className="relative flex items-center justify-center h-[450px] md:h-[500px] w-full"
        style={{
          backgroundImage: "url('/airplan.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <h1 className="relative z-10 text-2xl md:text-3xl lg:text-4xl font-bold text-white text-center px-4 drop-shadow-md">
          Continental Freight India Pvt. Ltd
        </h1>
      </div>

      {/* ========== 2. UNDERSTANDING ========== */}
      <section className="w-full py-12 md:py-16 bg-white">
        <div className="w-full">
          <div className="w-full px-6 md:px-12">
            <h2 className="text-2xl md:text-4xl font-bold text-[#102A43] mb-5 leading-snug">
              {airData.understanding.title}
            </h2>
            <p className="text-slate-700 text-base md:text-[17px] leading-[1.8] whitespace-pre-line text-left">
              {airData.understanding.paragraph}
            </p>
          </div>
        </div>
      </section>

      <section className="w-full bg-white pt-0 pb-4">
        <div className="w-full">
          <div className="flex flex-col items-center text-center mb-10 px-6 md:px-12">
            <div className="w-16 h-1.5 bg-[#1677C8] mb-6"></div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mb-3">
              {airData.services.title}
            </h2>
            <h3 className="text-lg md:text-xl font-medium text-slate-600">
              {airData.services.subtitle}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full text-left px-6 md:px-12">
            {airData.services.items.map((service, index) => (
              <div
                key={index}
                className="group bg-white rounded-md overflow-hidden border border-slate-200 transition-all duration-300 hover:shadow-lg flex flex-col justify-between"
              >
                <div>
                  <div className="relative w-full h-44 bg-slate-100 overflow-hidden">
                    <Image
                      src={service.imageSrc}
                      alt={service.imageAlt}
                      fill
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-5">
                    <div className="w-8 h-1 bg-[#102A43] mb-3"></div>
                    <h4 className="text-base font-bold text-[#102A43] mb-2 leading-snug">
                      {service.title}
                    </h4>
                    <p className="text-slate-600 text-sm leading-relaxed text-left">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full pt-4 pb-16 md:pb-20 bg-white">
        <div className="w-full">
        </div>
      </section>

      {/* ========== 5. SERVICE TYPES – SHIPMENT HANDLING PROCESS (SLIDER 1) ========== */}
      <section className="w-full bg-white pt-0 pb-12 -mt-6">
        <div className="w-full">
          
          <h2 className="text-3xl md:text-4xl font-bold mb-3 px-6 md:px-12">
            {airData.serviceTypes.title}
          </h2>
          <p className="text-black text-base md:text-[17px] leading-relaxed mb-8 px-6 md:px-12">
            {airData.serviceTypes.intro}
          </p>

          <div className="relative w-full px-6 md:px-12">
            <div
              ref={sliderRef}
              className="flex gap-6 overflow-x-auto scroll-smooth pb-4 snap-x snap-mandatory scrollbar-hide"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {airData.serviceTypes.images.map((img, index) => (
                <div
                  key={index}
                  className="relative flex-shrink-0 w-[85%] sm:w-[60%] md:w-[45%] lg:w-[32%] h-64 md:h-80 overflow-hidden shadow-md snap-start rounded-sm"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 768px) 85vw, (max-width: 1200px) 45vw, 32vw"
                  />
                </div>
              ))}
            </div>

            <button
              onClick={scrollRight}
              aria-label="Next slide"
              className="absolute top-1/2 -translate-y-1/2 right-2 md:right-4 z-10 bg-[#1677C8] hover:bg-[#F28C28] text-white rounded-full w-11 h-11 md:w-12 md:h-12 flex items-center justify-center shadow-lg transition-colors duration-300"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>

            <button
              onClick={scrollLeft}
              aria-label="Previous slide"
              className="absolute top-1/2 -translate-y-1/2 left-2 md:left-4 z-10 bg-[#1677C8] hover:bg-[#F28C28] text-white rounded-full w-11 h-11 md:w-12 md:h-12 flex items-center justify-center shadow-lg transition-colors duration-300"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          </div>
        </div>
      </section>


      <section className="w-full pt-0 pb-8 bg-white -mt-8 md:-mt-12">
        <div className="w-full px-6 md:px-12">
          
          {/* Blue Line */}
          <div className="w-16 h-1.5 bg-[#1677C8] mb-3"></div>

          <div className="mt-0">
            {/* Heading with minimal gap */}
            <h3 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-4">
              {airData.airFreightProcess.title}
            </h3>
            
            <ul className="space-y-1">
              {airData.airFreightProcess.items.map((item, i) => (
                <li key={i} className="flex gap-3">
                  <span className="text-[#102A43] font-bold">•</span>
                  <p className="text-[#526477] text-base leading-relaxed">
                    <strong className="text-[#102A43]">{item.label}</strong>{" "}
                    {item.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6">
            <h3 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-3">
              {airData.whyChooseUs.title}
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-1">
              {airData.whyChooseUs.points.map((point, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-[#102A43] font-bold">✓</span>
                  <p className="text-[#102A43] text-base leading-relaxed">{point}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ========== 7. AIR FREIGHT – EXPORT & IMPORT OPERATIONS ========== */}
      <section className="w-full bg-white pt-6 pb-12">
        <div className="w-full px-6 md:px-12">
          
          {/* Heading Center */}
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-[#102A43]">
              {airData.exportImport.title}
            </h2>
          </div>

          {/* Images Wrapper */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-8">
            <div className="relative w-full md:w-1/2 h-64 md:h-80 rounded-md overflow-hidden shadow-md">
              <Image
                src={airData.exportImport.images[1].src}
                alt={airData.exportImport.images[1].alt}
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            <div className="hidden md:flex items-center justify-center text-[#1677C8] flex-shrink-0">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </div>

            <div className="relative w-full md:w-1/2 h-64 md:h-80 rounded-md overflow-hidden shadow-md">
              <Image
                src={airData.exportImport.images[0].src}
                alt={airData.exportImport.images[0].alt}
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>

          {/* Text Content (Left/Right) */}
          <div className="flex flex-col md:flex-row gap-6 mb-8">
            <div className="w-full md:w-1/2 text-center md:text-left">
              <h3 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-2">
                {airData.exportImport.exportTitle}
              </h3>
              <p className="text-[#526477] text-base md:text-[17px] leading-relaxed text-justify md:text-left">
                {airData.exportImport.exportText}
              </p>
            </div>
            
            <div className="hidden md:block w-10 flex-shrink-0"></div>

            <div className="w-full md:w-1/2 text-center md:text-left">
              <h3 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-2">
                {airData.exportImport.importTitle}
              </h3>
              <p className="text-[#526477] text-base md:text-[17px] leading-relaxed text-justify md:text-left">
                {airData.exportImport.importText}
              </p>
            </div>
          </div>

          {/* Bottom CTA Section */}
          <div className="w-full text-center mt-6">
            <h3 className="text-xl md:text-2xl font-bold text-[#102A43] mb-3">
              {airData.exportImport.ctaTitle}
            </h3>
            <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-2 text-justify md:text-center">
              {airData.exportImport.ctaText}
            </p>
            <p className="text-[#526477] text-base leading-relaxed mb-2 text-justify md:text-center">
              {airData.exportImport.ctaSubtext}
            </p>
            <p className="text-[#526477] text-base leading-relaxed mb-4 text-justify md:text-center">
              {airData.exportImport.ctaQuote}
            </p>
          </div>
        </div>
      </section>

      <section className="w-full pt-4 pb-12 bg-white">
        <div className="w-full px-6 md:px-12">
          
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            {airData.internationalAirFreight.title}
          </h2>
          <h3 className="text-lg md:text-xl font-medium text-slate-600 mb-8">
            {airData.internationalAirFreight.subtitle}
          </h3>

          <div className="relative mb-8">
            <div
              ref={sliderRef2}
              className="flex gap-6 overflow-x-auto scroll-smooth pb-4 snap-x snap-mandatory scrollbar-hide"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {airData.internationalAirFreight.images.map((img, index) => (
                <div
                  key={index}
                  className="group relative flex-shrink-0 w-[85%] sm:w-[60%] md:w-[45%] lg:w-[32%] h-64 md:h-80 rounded-sm overflow-hidden shadow-md snap-start cursor-pointer border-2 border-transparent hover:border-[#1677C8] transition-all duration-300"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover object-center group-hover:scale-110 transition-transform duration-500 ease-in-out"
                    sizes="(max-width: 768px) 85vw, (max-width: 1200px) 45vw, 32vw"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
                </div>
              ))}
            </div>

            <button
              onClick={scrollRight2}
              aria-label="Next slide"
              className="absolute top-1/2 -translate-y-1/2 right-2 md:right-4 z-10 bg-[#102A43] hover:bg-[#F28C28] text-white rounded-full w-11 h-11 md:w-12 md:h-12 flex items-center justify-center shadow-lg transition-colors duration-300"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>

            <button
              onClick={scrollLeft2}
              aria-label="Previous slide"
              className="absolute top-1/2 -translate-y-1/2 left-2 md:left-4 z-10 bg-[#102A43] hover:bg-[#F28C28] text-white rounded-full w-11 h-11 md:w-12 md:h-12 flex items-center justify-center shadow-lg transition-colors duration-300"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          </div>

          <div className="w-full">
            <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-4 text-justify">
              {airData.internationalAirFreight.paragraph1}
            </p>
            <p className="text-[#526477] text-base md:text-[17px] leading-relaxed text-justify">
              {airData.internationalAirFreight.paragraph2}
            </p>
          </div>
        </div>
      </section>

      {/* ========== 4.5 DETAILED AIR FREIGHT CALCULATION EXAMPLE + INTERACTIVE CALCULATOR ========== */}
      <section className="w-full pt-0 pb-16 md:pb-24 bg-white">
        <div className="w-full px-4 md:px-6">
          
          <div className="w-full text-center mb-6 pt-4">
            <h2 className="text-3xl md:text-4xl font-bold text-[#102A43]">
              {airData.detailedCalculation?.title || "Detailed air freight calculation example"}
            </h2>
          </div>

          <div className="relative w-full mb-8 bg-white flex justify-center">
            <Image
              src={airData.detailedCalculation?.bannerImage || "/internastionbaner.png"}
              alt="Detailed Air Freight Calculation Example"
              width={1600}
              height={900}
              className="w-full h-auto object-contain rounded-xl shadow-sm border border-gray-100"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 80vw"
            />
          </div>

          <div className="w-full mt-12 bg-[#F4F7FA] p-6 md:p-10 rounded-xl">
            <div className="w-full mb-8 text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mb-2">
                Calculate your air freight charge
              </h2>
              <p className="text-[#102A43] font-semibold tracking-wider uppercase text-sm">
                INTERACTIVE AIR FREIGHT CALCULATOR
              </p>
            </div>

            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
              <div className="w-full lg:w-1/2 bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-100">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Length (cm)</label>
                    <input type="number" value={length} onChange={(e) => setLength(e.target.value ? Number(e.target.value) : '')} className="w-full border border-gray-300 rounded-md p-2.5 focus:ring-[#1677C8] focus:border-[#1677C8] outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Width (cm)</label>
                    <input type="number" value={width} onChange={(e) => setWidth(e.target.value ? Number(e.target.value) : '')} className="w-full border border-gray-300 rounded-md p-2.5 focus:ring-[#1677C8] focus:border-[#1677C8] outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Height (cm)</label>
                    <input type="number" value={height} onChange={(e) => setHeight(e.target.value ? Number(e.target.value) : '')} className="w-full border border-gray-300 rounded-md p-2.5 focus:ring-[#1677C8] focus:border-[#1677C8] outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Number of cartons</label>
                    <input type="number" value={cartons} onChange={(e) => setCartons(e.target.value ? Number(e.target.value) : '')} className="w-full border border-gray-300 rounded-md p-2.5 focus:ring-[#1677C8] focus:border-[#1677C8] outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Gross weight per carton (kg)</label>
                    <input type="number" value={grossWeight} onChange={(e) => setGrossWeight(e.target.value ? Number(e.target.value) : '')} className="w-full border border-gray-300 rounded-md p-2.5 focus:ring-[#1677C8] focus:border-[#1677C8] outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Air freight rate (₹/kg)</label>
                    <input type="number" value={rate} onChange={(e) => setRate(e.target.value ? Number(e.target.value) : '')} className="w-full border border-gray-300 rounded-md p-2.5 focus:ring-[#1677C8] focus:border-[#1677C8] outline-none" />
                  </div>
                </div>

                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Volumetric divisor</label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="divisor" checked={divisor === 6000} onChange={() => setDivisor(6000)} className="w-4 h-4 text-[#1677C8] focus:ring-[#1677C8]" />
                      <span className="text-gray-700">6000</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="divisor" checked={divisor === 5000} onChange={() => setDivisor(5000)} className="w-4 h-4 text-[#1677C8] focus:ring-[#1677C8]" />
                      <span className="text-gray-700">5000</span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/2 flex flex-col">
                <div className="bg-[#102A43] rounded-xl p-6 md:p-8 text-white mb-4 shadow-md flex-1 flex flex-col justify-center">
                  <div className="flex justify-between items-center border-b border-white/20 pb-4 mb-4">
                    <span className="text-gray-300">Actual weight</span>
                    <span className="font-semibold">{totalActualWeight.toFixed(2)} kg</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-white/20 pb-4 mb-4">
                    <span className="text-gray-300">Volumetric weight</span>
                    <span className="font-semibold">{totalVolumetricWeight.toFixed(2)} kg</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-white/20 pb-4 mb-4">
                    <span className="text-[#F28C28] font-bold text-lg">Chargeable weight</span>
                    <span className="font-bold text-[#F28C28] text-xl">{chargeableWeight.toFixed(2)} kg</span>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-[#1677C8] font-bold text-lg">Basic freight estimate</span>
                    <span className="font-bold text-2xl text-white">₹{basicFreightEstimate.toLocaleString('en-IN')}</span>
                  </div>
                </div>
                <p className="text-sm text-gray-500 leading-relaxed italic">
                  Excludes applicable surcharges, handling, customs, documentation and delivery charges. Actual carrier rounding and divisor rules apply.
                </p>
              </div>

            </div>
          </div>
          
        </div>
      </section>

      {/* ========== 8.5 OUR AIR FREIGHT NETWORK (SLIDER 3) ========== */}
      <section className="w-full pt-0 pb-8 bg-white -mt-12 md:-mt-16 relative z-10">
        <div className="w-full px-6 md:px-12">
          
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Our air freight network
          </h2>

          <div className="relative">
            <div
              ref={sliderRef3}
              className="flex gap-4 overflow-x-auto scroll-smooth pb-4 snap-x snap-mandatory scrollbar-hide"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {[1, 2, 3, 4, 5, 6].map((num, index) => (
                <div
                  key={index}
                  className="group relative flex-shrink-0 w-[85%] sm:w-[45%] md:w-[30%] lg:w-[23.5%] h-48 md:h-56 rounded-sm overflow-hidden shadow-md snap-start cursor-pointer border-2 border-transparent hover:border-[#1677C8] transition-all duration-300"
                >
                  <Image
                    src={`/freightnetwork${num}.jpg`}
                    alt={`Air Freight Network ${num}`}
                    fill
                    className="object-cover object-center group-hover:scale-110 transition-transform duration-500 ease-in-out"
                    sizes="(max-width: 768px) 85vw, (max-width: 1200px) 45vw, 23vw"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
                </div>
              ))}
            </div>

            <button
              onClick={scrollRight3}
              aria-label="Next slide"
              className="absolute top-1/2 -translate-y-1/2 right-0 md:-right-4 z-10 bg-[#102A43] hover:bg-[#F28C28] text-white rounded-full w-10 h-10 md:w-12 md:h-12 flex items-center justify-center shadow-lg transition-colors duration-300"
            >
              <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>

            <button
              onClick={scrollLeft3}
              aria-label="Previous slide"
              className="absolute top-1/2 -translate-y-1/2 left-0 md:-left-4 z-10 bg-[#102A43] hover:bg-[#F28C28] text-white rounded-full w-10 h-10 md:w-12 md:h-12 flex items-center justify-center shadow-lg transition-colors duration-300"
            >
              <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* ========== 9. WEBSITE CONTACT SECTION ========== */}
      <section className="w-full bg-[#102A43] py-12 md:py-16 text-white">
        <div className="w-full px-6 md:px-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-4 text-white">
              Continental Freight India Pvt. Ltd. – Your Trusted International Logistics Partner
            </h2>
            <div className="flex items-start gap-3 mt-4">
              <svg className="w-6 h-6 text-[#F28C28] flex-shrink-0 mt-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                <strong className="text-white">Office Address:</strong> Office No. 314, Plot No. 68, Jaipuria Plaza, Second Floor, Block D, Sector 26, Noida, Uttar Pradesh – 201301, India.
              </p>
            </div>
          </div>
          
          <Link
            href="/contact"
            className="bg-[#F28C28] hover:bg-[#d87a20] text-white px-8 py-3.5 rounded-sm font-bold text-sm transition-colors duration-300 uppercase tracking-wide shadow-md whitespace-nowrap"
          >
            Contact Us
          </Link>
        </div>
      </section>

    </div>
  );
}


