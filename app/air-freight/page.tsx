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
        <h1 className="relative z-10 text-4xl md:text-5xl lg:text-6xl font-bold text-white text-center px-4 drop-shadow-md">
          Continental Freight India Pvt. Ltd. – Air Freight Services
          <p className="text-lg md:text-xl font-normal text-white/80 mt-4">
            WEBSITE CONTENT | AIR CARGO | INTERNATIONAL AIR LOGISTICS
          </p>
        </h1>
      </div>

      {/* ========== 2. UNDERSTANDING ========== */}
      <section className="w-full py-12 md:py-16 px-6 md:px-16 lg:px-24 bg-white">
        <div className="max-w-7xl mx-auto text-left">
          <div className="w-full">
            <h2 className="text-2xl md:text-4xl font-bold text-[#102A43] mb-5 leading-snug">
              {airData.understanding.title}
            </h2>
            <p className="text-slate-700 text-base md:text-[17px] leading-[1.8] whitespace-pre-line text-left">
              {airData.understanding.paragraph}
            </p>
          </div>
        </div>
      </section>

     <section className="w-full bg-white py-16 md:py-20 px-4 md:px-10 lg:px-16">
  {/* Container ki max-width badha di (max-w-[1400px]) taaki cards ko zyada jagah mile */}
  <div className="max-w-[1400px] mx-auto">
    
    {/* Heading aur Subtitle Center Align */}
    <div className="flex flex-col items-center text-center mb-10">
      <div className="w-16 h-1.5 bg-[#1677C8] mb-6"></div>
      <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mb-3">
        {airData.services.title}
      </h2>
      <h3 className="text-lg md:text-xl font-medium text-slate-600">
        {airData.services.subtitle}
      </h3>
    </div>

    {/* Cards Grid: Gap kam kiya (gap-4), aur hover border dark nahi kiya */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full text-left">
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

      {/* ========== 4. ADVANTAGES / CHARGES CALCULATION ========== */}
      <section className="w-full py-16 md:py-24 px-6 md:px-16 lg:px-24 bg-white">
        <div className="max-w-8xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[#102A43]">
            {airData.advantages.title}
          </h2>
          <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-6 text-justify">
            {airData.advantages.intro}
          </p>

          <ul className="space-y-3 mb-12">
            {airData.advantages.points.map((point, i) => (
              <li key={i} className="flex gap-2 text-[#526477] text-base leading-relaxed">
                <span className="text-[#102A43] font-bold mt-1">•</span>
                <span>
                  <strong className="text-[#102A43]">{point.label}</strong> {point.text}
                </span>
              </li>
            ))}
          </ul>

          <div className="bg-white rounded-md p-6 md:p-8 mb-12">
            <h3 className="text-xl md:text-2xl font-bold text-[#102A43] mb-2">
              {airData.advantages.formulaTitle}
            </h3>
            <p className="text-[#526477] text-sm md:text-base leading-relaxed mb-6">
              {airData.advantages.formulaText}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[#102A43] rounded-md p-5 border border-gray-200 text-center">
                <p className="text-sm font-semibold text-white mb-3 uppercase tracking-wide">
                  {airData.advantages.formulaVolumetricLabel}
                </p>
                <p className="text-lg md:text-xl font-bold text-white">
                  {airData.advantages.formulaVolumetric}
                </p>
              </div>
              <div className="bg-[#102A43] rounded-md p-5 border border-gray-200 text-center">
                <p className="text-sm font-semibold text-white mb-3 uppercase tracking-wide">
                  {airData.advantages.formulaChargeableLabel}
                </p>
                <p className="text-lg md:text-xl font-bold text-white">
                  {airData.advantages.formulaChargeable}
                </p>
              </div>
            </div>
          </div>

          <h3 className="text-xl md:text-2xl font-bold text-[#102A43] mb-4">
            {airData.advantages.exampleTitle}
          </h3>
          <p className="text-[#526477] text-base leading-relaxed mb-6">
            {airData.advantages.exampleIntro}
          </p>

          <div className="overflow-x-auto mb-8">
            <table className="w-full border-collapse text-sm md:text-base">
              <thead>
                <tr className="bg-[#102A43] text-white">
                  <th className="text-left px-4 py-3 font-semibold">Particulars</th>
                  <th className="text-left px-4 py-3 font-semibold">Details</th>
                </tr>
              </thead>
              <tbody>
                {airData.advantages.exampleTable.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-[#F4F7FA]"}>
                    <td className="px-4 py-3 text-[#102A43] font-medium border-b border-gray-100">
                      {row.particulars}
                    </td>
                    <td className="px-4 py-3 text-[#526477] border-b border-gray-100">
                      {row.details}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="text-lg md:text-xl font-bold text-[#102A43] mb-3">
            {airData.advantages.step1Title}
          </h3>
          <div className="bg-[#F4F7FA] rounded-md p-5 mb-8 text-center">
            <p className="text-lg md:text-xl font-bold text-[#102A43]">
              {airData.advantages.step1Formula}
            </p>
          </div>

          <h3 className="text-lg md:text-xl font-bold text-[#102A43] mb-3">
            {airData.advantages.step2Title}
          </h3>
          <div className="space-y-2 mb-4">
            <p className="text-[#526477] text-base">{airData.advantages.step2Actual}</p>
            <p className="text-[#526477] text-base">{airData.advantages.step2Volumetric}</p>
            <p className="text-lg font-bold text-white bg-red-500 inline-block px-4 py-2 rounded-md">
              {airData.advantages.step2Chargeable}
            </p>
          </div>
          <p className="text-[#526477] text-sm italic mb-12">
            {airData.advantages.step2Note}
          </p>

          <h3 className="text-xl md:text-2xl font-bold text-[#102A43] mb-4">
            {airData.advantages.costTitle}
          </h3>
          <p className="text-[#526477] text-base leading-relaxed mb-4">
            {airData.advantages.costIntro}
          </p>
          <div className="bg-[#102A43] rounded-md p-5 mb-6 text-center">
            <p className="text-lg md:text-xl font-bold text-white">
              {airData.advantages.costFormula}
            </p>
          </div>

          <div className="overflow-x-auto mb-6">
            <table className="w-full border-collapse text-sm md:text-base">
              <thead>
                <tr className="bg-[#102A43] text-white">
                  <th className="text-left px-4 py-3 font-semibold">Particulars</th>
                  <th className="text-left px-4 py-3 font-semibold">Amount</th>
                </tr>
              </thead>
              <tbody>
                {airData.advantages.costTable.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-[#F4F7FA]"}>
                    <td className="px-4 py-3 text-[#102A43] font-medium border-b border-gray-100">
                      {row.particulars}
                    </td>
                    <td className="px-4 py-3 text-[#526477] border-b border-gray-100">
                      {row.amount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-[#526477] text-sm md:text-base leading-relaxed mb-3 text-justify">
            {airData.advantages.otherChargesNote}
          </p>
          <p className="text-[#526477] text-sm md:text-base leading-relaxed text-justify">
            <strong className="text-[#102A43]">Important:</strong>{" "}
            {airData.advantages.importantNote}
          </p>
        </div>
      </section>

          {/* ========== 4.5 DETAILED AIR FREIGHT CALCULATION EXAMPLE ========== */}
      <section className="w-full py-16 md:py-24 bg-white">
        {/* Container ko full width aur padding di (max-w-[1600px] ki jagah full width) */}
        <div className="w-full px-4 md:px-8 lg:px-12 max-w-[1600px] mx-auto">
          
          {/* Heading Section */}
          
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-[#102A43]">
            {airData.detailedCalculation?.title || "Detailed air freight calculation example"}
          </h2>

          {/* Banner Image - Full Width */}
          <div className="relative w-full h-64 md:h-96 lg:h-[450px] overflow-hidden shadow-lg mb-10 bg-white">
            <Image
              src={airData.detailedCalculation?.bannerImage || "/internastionbaner.png"}
              alt="Detailed Air Freight Calculation Example"
              fill
              className="object-cover object-center"
              sizes="100vw"
            />
          </div>

          {/* Table 1 */}
          <div className="overflow-x-auto mb-10 bg-white rounded-md shadow-sm w-full">
            <table className="w-full border-collapse text-sm md:text-base">
              <thead>
                <tr className="bg-[#102A43] text-white">
                  <th className="text-left px-4 md:px-6 py-3 md:py-4 font-semibold w-1/2">Particulars</th>
                  <th className="text-left px-4 md:px-6 py-3 md:py-4 font-semibold w-1/2">Details</th>
                </tr>
              </thead>
              <tbody>
                {airData.detailedCalculation?.table1?.map((row: any, i: number) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-[#F4F7FA]"}>
                    <td className="px-4 md:px-6 py-3 md:py-4 text-[#102A43] font-medium border-b border-gray-100">
                      {row.particulars}
                    </td>
                    <td className="px-4 md:px-6 py-3 md:py-4 text-[#526477] border-b border-gray-100">
                      {row.details}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Volumetric Weight Formula */}
          <div className="mb-10 w-full">
            <h3 className="text-lg md:text-xl font-bold text-[#102A43] mb-3">
              {airData.detailedCalculation?.volumetricFormulaTitle || "Volumetric weight:"}
            </h3>
            <div className="bg-[#102A43] rounded-md p-6 md:p-8 text-center border border-gray-200 shadow-sm w-full">
              <p className="text-xl md:text-2xl font-bold text-white">
                {airData.detailedCalculation?.volumetricFormula || "(60 × 50 × 40 × 10) ÷ 6000 = 200 kg"}
              </p>
            </div>
          </div>

          {/* Table 2 (Weight Comparison) */}
          <div className="overflow-x-auto bg-white rounded-lg shadow-sm w-full mb-4">
            <table className="w-full border-collapse text-sm md:text-base">
              <thead>
                <tr className="bg-[#102A43] text-white">
                  <th className="text-left px-4 md:px-6 py-3 md:py-4 font-semibold w-1/2">Weight comparison</th>
                  <th className="text-left px-4 md:px-6 py-3 md:py-4 font-semibold w-1/2">Result</th>
                </tr>
              </thead>
              <tbody>
                {airData.detailedCalculation?.comparisonTable?.map((row: any, i: number) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-[#F4F7FA]"}>
                    <td className="px-4 md:px-6 py-3 md:py-4 text-[#102A43] font-medium border-b border-gray-100">
                      {row.particulars}
                    </td>
                    <td className="px-4 md:px-6 py-3 md:py-4 text-[#526477] border-b border-gray-100">
                      {row.result}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
        </div>
      </section>

      {/* ========== 5. SERVICE TYPES – SHIPMENT HANDLING PROCESS (SLIDER 1) ========== */}
      <section className="w-full bg-white py-16 md:py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-8xl mx-auto">
          
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {airData.serviceTypes.title}
          </h2>
          <p className="text-black text-base md:text-[17px] leading-relaxed mb-10">
            {airData.serviceTypes.intro}
          </p>

          <div className="relative">
            <div
              ref={sliderRef}
              className="flex gap-6 overflow-x-auto scroll-smooth pb-4 snap-x snap-mandatory scrollbar-hide"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {airData.serviceTypes.images.map((img, index) => (
                <div
                  key={index}
                  className="relative flex-shrink-0 w-[85%] sm:w-[60%] md:w-[45%] lg:w-[32%] h-64 md:h-80  overflow-hidden shadow-md snap-start"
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

      {/* ========== 6. PROCESS + COMPLETE PROCESS + WHY CHOOSE US ========== */}
      <section className="w-full py-4 md:py-6 px-6 md:px-8 lg:px-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="w-16 h-1.5 bg-[#1677C8] mb-6"></div>

          <div className="mt-4">
            <h3 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-6">
              {airData.airFreightProcess.title}
            </h3>
            <ul className="space-y-4">
              {airData.airFreightProcess.items.map((item, i) => (
                <li key={i} className="flex gap-3  p-2">
                  <span className="text-[#102A43] font-bold">•</span>
                  <p className="text-[#526477] text-base leading-relaxed">
                    <strong className="text-[#102A43]">{item.label}</strong>{" "}
                    {item.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-16">
            <h3 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-6">
              {airData.whyChooseUs.title}
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4">
              {airData.whyChooseUs.points.map((point, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 "
                >
                  <span className="text-[#102A43]font-bold">✓</span>
                  <p className="text-[#102A43] text-base leading-relaxed">{point}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ========== 6.5 INTERACTIVE AIR FREIGHT CALCULATOR ========== */}
      <section className="w-full py-16 md:py-24 px-6 md:px-16 lg:px-24 bg-[#F4F7FA]">
        <div className="max-w-7xl mx-auto">
          
          
          <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mb-2">
            Calculate your air freight charge
          </h2>
          <p className="text-[#102A43] font-semibold tracking-wider uppercase text-sm mb-10">
            INTERACTIVE AIR FREIGHT CALCULATOR
          </p>

          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
            
            {/* Left Side: Inputs */}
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

            {/* Right Side: Results */}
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
      </section>

      {/* ========== 7. AIR FREIGHT – EXPORT & IMPORT OPERATIONS ========== */}
      <section className="w-full bg-white py-16 md:py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-8xl mx-auto">
          
          <h2 className="text-3xl md:text-4xl font-bold mb-10 text-[#102A43]">
            {airData.exportImport.title}
          </h2>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-10">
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

          <div className="flex flex-col md:flex-row gap-4 mb-10">
            <div className="w-full md:w-1/2">
              <h3 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-3">
                {airData.exportImport.exportTitle}
              </h3>
              <p className="text-[#526477] text-base md:text-[17px] leading-relaxed text-justify">
                {airData.exportImport.exportText}
              </p>
            </div>
            
            <div className="hidden md:block w-10 flex-shrink-0"></div>

            <div className="w-full md:w-1/2">
              <h3 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-3">
                {airData.exportImport.importTitle}
              </h3>
              <p className="text-[#526477] text-base md:text-[17px] leading-relaxed text-justify">
                {airData.exportImport.importText}
              </p>
            </div>
          </div>

         

          <div className="max-w-8xl mx-auto text-center">
            <h3 className="text-xl md:text-1xl font-bold text-[#102A43] mb-4">
              {airData.exportImport.ctaTitle}
            </h3>
            <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-3 text-justify">
              {airData.exportImport.ctaText}
            </p>
            <p className="text-[#526477] text-base leading-relaxed mb-3 text-justify">
              {airData.exportImport.ctaSubtext}
            </p>
            <p className="text-[#526477] text-base leading-relaxed mb-6 text-justify">
              {airData.exportImport.ctaQuote}
            </p>

            <Link
              href="/contact"
              className="bg-[#F28C28] hover:bg-[#d87a20] text-white px-8 py-3.5 rounded-sm font-bold text-sm transition-colors duration-300 uppercase tracking-wide shadow-md inline-block"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* ========== 8. INTERNATIONAL AIR FREIGHT SERVICES (SLIDER 2) ========== */}
      <section className="w-full py-16 md:py-24 px-6 md:px-16 lg:px-24 bg-white">
        <div className="max-w-8xl mx-auto">
         
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {airData.internationalAirFreight.title}
          </h2>
          <h3 className="text-lg md:text-xl font-medium text-slate-600 mb-10">
            {airData.internationalAirFreight.subtitle}
          </h3>

          <div className="relative mb-12">
            <div
              ref={sliderRef2}
              className="flex gap-6 overflow-x-auto scroll-smooth pb-4 snap-x snap-mandatory scrollbar-hide"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {airData.internationalAirFreight.images.map((img, index) => (
                <div
                  key={index}
                  className="relative flex-shrink-0 w-[85%] sm:w-[60%] md:w-[45%] lg:w-[32%] h-64 md:h-80 rounded-sm overflow-hidden shadow-md snap-start"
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

          <div className="max-w-4xl">
            <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-6 text-justify">
              {airData.internationalAirFreight.paragraph1}
            </p>
            <p className="text-[#526477] text-base md:text-[17px] leading-relaxed text-justify">
              {airData.internationalAirFreight.paragraph2}
            </p>
          </div>
        </div>
      </section>

      {/* ========== 8.5 OUR AIR FREIGHT NETWORK (SLIDER 3) ========== */}
      <section className="w-full py-16 md:py-24 px-6 md:px-16 lg:px-24 bg-white">
        <div className="max-w-7xl mx-auto">
         
          <h2 className="text-3xl md:text-4xl font-bold mb-10">
            Our air freight network
          </h2>

          <div className="relative">
            <div
              ref={sliderRef3}
              className="flex gap-6 overflow-x-auto scroll-smooth pb-4 snap-x snap-mandatory scrollbar-hide"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {[1, 2, 3, 4, 5, 6].map((num, index) => (
                <div
                  key={index}
                  className="relative flex-shrink-0 w-[85%] sm:w-[60%] md:w-[45%] lg:w-[32%] h-64 md:h-80 rounded-sm overflow-hidden shadow-md snap-start"
                >
                  <Image
                    src={`/freightnetwork${num === 1 ? '' : num}.jpg`}
                    alt={`Air Freight Network ${num}`}
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 768px) 85vw, (max-width: 1200px) 45vw, 32vw"
                  />
                </div>
              ))}
            </div>

            <button
              onClick={scrollRight3}
              aria-label="Next slide"
              className="absolute top-1/2 -translate-y-1/2 right-2 md:right-4 z-10 bg-[#102A43] hover:bg-[#F28C28] text-white rounded-full w-11 h-11 md:w-12 md:h-12 flex items-center justify-center shadow-lg transition-colors duration-300"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>

            <button
              onClick={scrollLeft3}
              aria-label="Previous slide"
              className="absolute top-1/2 -translate-y-1/2 left-2 md:left-4 z-10 bg-[#102A43] hover:bg-[#F28C28] text-white rounded-full w-11 h-11 md:w-12 md:h-12 flex items-center justify-center shadow-lg transition-colors duration-300"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* ========== 9. DOCUMENTATION CHECKLIST ========== */}
      <section className="w-full bg-white py-16 md:py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="w-16 h-1.5 bg-[#1677C8] mb-6"></div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{airData.documentation.title}</h2>
          <p className="text-black text-base md:text-[17px] leading-relaxed mb-8">{airData.documentation.intro}</p>
          
          <h4 className="text-xl font-bold text-[#102A43] mb-4">{airData.documentation.coreTitle}</h4>
          <ul className="space-y-4 mb-8">
            {airData.documentation.coreDocs.map((doc, index) => (
              <li key={index} className="bg-[#102A43] p-4 rounded shadow-sm border border-gray-100">
                <strong className="text-red-500">{doc.title}</strong> <span className="text-white">{doc.description}</span>
              </li>
            ))}
          </ul>

          <h4 className="text-xl font-bold text-[#102A43] mb-4">{airData.documentation.additionalTitle}</h4>
          <ul className="list-disc pl-6 space-y-2 mb-8 text-black">
            {airData.documentation.additionalDocs.map((doc, index) => (
              <li key={index}>{doc}</li>
            ))}
          </ul>
          
          <p className="text-[#102A43] italic">{airData.documentation.note}</p>
        </div>
      </section>

      {/* ========== 10. COMPARISON TABLE ========== */}
      <section className="w-full py-16 md:py-24 px-6 md:px-16 lg:px-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="w-16 h-1.5 bg-[#1677C8] mb-6"></div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{airData.comparison.title}</h2>
          <p className="text-[#102A43] text-base md:text-[17px] leading-relaxed mb-10">{airData.comparison.intro}</p>
          
          <div className="overflow-x-auto shadow-md rounded-lg border border-gray-200 mb-10">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#102A43] text-white">
                  <th className="p-4 border-b font-semibold">Factor</th>
                  <th className="p-4 border-b font-semibold">Air Freight</th>
                  <th className="p-4 border-b font-semibold">Sea Freight</th>
                </tr>
              </thead>
              <tbody>
                {airData.comparison.table.map((row, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition-colors">
                    <td className="p-4 border-b font-medium text-[#102A43]">{row.factor}</td>
                    <td className="p-4 border-b text-[#526477]">{row.air}</td>
                    <td className="p-4 border-b text-[#526477]">{row.sea}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-white p-6">
            <h4 className="text-xl font-bold text-[#102A43] mb-4">{airData.chooseSea.title}</h4>
            <ul className="list-disc pl-6 space-y-2 mb-4 text-black">
              {airData.chooseSea.points.map((point, index) => (
                <li key={index}>{point}</li>
              ))}
            </ul>
            <p className="text-black font-medium">{airData.chooseSea.note}</p>
          </div>
        </div>
      </section>

  
      {/* ========== 15. FAQ ========== */}
      <section className="w-full bg-white py-16 md:py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">FAQs</h2>
          
          <div className="space-y-4">
            {airData.faqs.map((faq, index) => (
              <details key={index} className="group bg-white border border-gray-100 p-5 [&_summary::-webkit-details-marker]:hidden cursor-pointer">
                <summary className="flex items-center justify-between font-semibold text-[#102A43]">
                  {faq.question}
                  <span className="transition group-open:rotate-180">
                    <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                  </span>
                </summary>
                <p className="text-black mt-4 leading-relaxed">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ========== 16. WEBSITE CONTACT SECTION ========== */}
      <section className="w-full bg-[#102A43] py-16 md:py-20 px-6 md:px-16 lg:px-24 text-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-4 text-white">
              Continental Freight India Pvt. Ltd. – Your Trusted International Logistics Partner
            </h2>
            <div className="flex items-start gap-3 mt-6">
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