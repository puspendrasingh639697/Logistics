

"use client"

import Link from 'next/link';
import Image from 'next/image';
import roadData from '@/app/road-freightData.json';
import { Suspense } from 'react'; // Suspense import kiya

// Swiper imports
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function RoadFreightPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#102A43]">
      
      {/* 1. HERO SECTION */}
      <section className="relative w-full h-[450px] md:h-[550px] bg-[#1a1a1a] overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/mater.png"
            alt="Road Freight Truck"
            fill
            className="object-cover object-top"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
        </div>
      </section>

      {/* 2. INTRO SECTION (Fixed) */}
      <section className="w-full pb-10 px-6 md:px-16 lg:px-24 bg-white flex items-center">
        <div className="max-w-8xl mx-auto w-full">
          <div className="w-full">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-2 mt-6 text-[#102A43] leading-tight">
              Reliable, Efficient & Cost-Effective Road Transportation Solutions
            </h2>

            <div className="space-y-4 text-[#526477] text-base md:text-[17px] leading-relaxed text-justify">
              <p>
                Continental Freight India Pvt. Ltd. provides comprehensive road freight and transportation services for domestic and international logistics requirements. We handle all types of cargo, including commercial goods, industrial machinery, raw materials, containers, palletized cargo, heavy equipment and project cargo.
              </p>
              <p>
                With our extensive transportation network and logistics partners, we provide customized road freight solutions from pickup to final delivery.
              </p>
              <p>
                Our services cover full truckload, part truckload, container transportation, express delivery, temperature-controlled transportation, oversized cargo and door-to-door logistics.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ROAD SERVICES SECTION (Fixed) */}
      <section className="w-full bg-white pt-4 pb-20 px-4 md:px-8 lg:px-12 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          
          {/* Blue Line & Heading - Center mein set kiya */}
          <div className="flex flex-col items-center mb-12">
            <div className="w-16 h-1.5 bg-blue-800 mb-6"></div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] text-center">
              {roadData.roadServices.title}
            </h2>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {roadData.roadServices.items.map((service, index) => (
              <div 
                key={index} 
                className="bg-white rounded-sm shadow-lg border border-gray-100 overflow-hidden flex flex-col group transition-all duration-300 hover:shadow-xl"
              >
                <div className="relative w-full h-56 md:h-64 overflow-hidden">
                  <Image
                    src={service.imageSrc}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold mb-3 text-[#102A43] leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-[#526477] text-[15px] leading-relaxed flex-grow">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

         <div className="mt-12 bg-[#102A43] rounded-sm p-8 md:p-10 border border-gray-200">
          <h3 className="text-2xl md:text-3xl font-bold mb-4 text-white">
            {roadData.roadServices.calculationTitle}
          </h3>
          <p className="text-white text-base md:text-[17px] leading-relaxed">
            {roadData.roadServices.calculationText}
          </p>
        </div>
          
        </div>
      </section>

      {/* 5. VEHICLES SECTION */}
      <section className="w-full pt-4 pb-16 md:pb-24 px-4 md:px-8 lg:px-12 bg-white">
        <div className="max-w-[1500px] mx-auto">
          
          {/* Heading Center Mein */}
          <div className="mb-10 text-center flex flex-col items-center">
            <div className="w-16 h-1.5 bg-[#1677C8] mb-4"></div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#102A43]">
              Types of vehicles used in road transportation
            </h2>
          </div>
          
          {/* Cards Grid (5 Columns) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
            {roadData.vehicles.items.map((item, index) => (
              <div 
                key={index} 
                className="bg-white rounded-xl shadow-[0_4px_20px_rgb(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 border border-gray-100 flex flex-col overflow-hidden group"
              >
                {/* Image Area */}
                {item.imageSrc && (
                  <div className="relative w-full h-40 bg-white flex items-center justify-center p-3 border-b border-gray-50">
                    <Image
                      src={item.imageSrc} 
                      alt={item.title}
                      fill
                      className="object-contain transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 25vw, 15vw"
                    />
                  </div>
                )}
                
                {/* Text Content */}
                <div className="p-4 flex flex-col flex-1">
                  <h3 className="text-[15px] font-bold mb-2 text-[#102A43] leading-tight text-center">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="text-slate-500 text-[13px] leading-snug text-center">
                      {item.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. ROAD FREIGHT LOGISTICS (SINGLE IMAGE & LISTS) */}
      <section className="w-full pt-6 pb-16 md:pb-24 px-4 md:px-8 bg-white">
        <div className="max-w-[1400px] mx-auto">
          
          {/* Heading Center */}
          <div className="mb-8 text-center flex flex-col items-center">
            <div className="w-16 h-1.5 bg-[#1677C8] mb-4"></div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#102A43]">
              {roadData.roadLogistics.title}
            </h2>
          </div>

          {/* Single Image (Full Width) */}
          <div className="mb-12 relative w-full h-[300px] md:h-[500px] rounded-sm overflow-hidden shadow-lg border border-gray-100">
            <Image
              src={roadData.roadLogistics.sliderImages[0]}
              alt="Road Freight Logistics Operations"
              fill
              className="object-cover object-center"
              priority
              sizes="100vw"
            />
          </div>

          {/* Lists - Left Side */}
          <div className="w-full max-w-3xl space-y-12">
            
            {/* Left: Management List */}
            <div>
              <h3 className="text-2xl font-bold mb-6 text-[#102A43]">
                We provide complete transportation management:
              </h3>
              <ul className="space-y-3">
                {roadData.roadLogistics.managementList.map((item, index) => (
                  <li key={index} className="flex items-start text-[#526477] text-base md:text-[17px]">
                    <span className="text-[#1677C8] mr-3 font-bold mt-0.5">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Why Choose Us (Ab Left ke niche) */}
            <div>
              <h3 className="text-2xl font-bold mb-6 text-[#102A43]">
                Why choose Continental Freight India Pvt. Ltd.?
              </h3>
              <ul className="space-y-3">
                {roadData.roadLogistics.whyChooseUs.map((item, index) => (
                  <li key={index} className="flex items-start text-[#526477] text-base md:text-[17px]">
                    <span className="text-[#1677C8] mr-3 font-bold mt-0.5">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </div>
      </section>

      {/* 12. INDIAN VEHICLES SECTION */}
      <section className="w-full bg-white pt-0 pb-16 md:pb-24 px-4 md:px-8 lg:px-12">
        <div className="max-w-[1500px] mx-auto">
          
          {/* Heading & Intro - Center Aligned */}
          <div className="mb-12 text-center flex flex-col items-center">
            <div className="w-6 h-1 bg-[#102A43] mb-4"></div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mb-6">
              {roadData.indianVehicles.title}
            </h2>
            <div className="max-w-4xl mx-auto space-y-3">
              <p className="text-[#526477] text-base md:text-[17px] leading-relaxed">
                {roadData.indianVehicles.intro}
              </p>
              <p className="text-[#526477] text-base md:text-[17px] leading-relaxed">
                {roadData.indianVehicles.intro2}
              </p>
            </div>
          </div>

          <div className="space-y-16 mt-10">
            {roadData.indianVehicles.categories.map((category, catIndex) => (
              <div key={catIndex}>
                
                {/* Category Heading */}
                <div className="flex items-center gap-4 mb-4 pb-4">
                
                  <h3 className="text-2xl font-bold text-[#102A43]">
                    {category.heading}
                  </h3>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {category.items.map((item, index) => (
                    <div 
                      key={index} 
                      className="bg-white rounded-sm shadow-[0_4px_20px_rgb(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 border border-gray-100 overflow-hidden flex flex-col group"
                    >
                      {/* Image Area */}
                      <div className="relative w-full h-56 bg-white flex items-center justify-center p-4 border-b border-gray-50">
                        <Image
                          src={item.imageSrc}
                          alt={item.title}
                          fill
                          className="object-contain transition-transform duration-300 group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
                        />
                      </div>
                      
                      {/* Content Area */}
                      <div className="p-5 flex flex-col flex-1">
                        <h4 className="text-lg font-bold mb-2 text-[#102A43] leading-snug">
                          {item.title}
                        </h4>
                        
                        {item.payload && (
                          <p className="text-[13px] font-semibold text-[#1677C8] mb-2">
                            {item.payload}
                          </p>
                        )}
                        
                        <p className="text-slate-600 text-sm leading-relaxed flex-1">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
        </div>
      </section>

      {/* Yahan overflow-hidden add kiya hai scrollbar hatane ke liye */}
      <section className="w-full bg-white pt-0 pb-16 md:pb-24 px-4 md:px-8 lg:px-12 -mt-8 md:-mt-12 overflow-hidden">
        <div className="max-w-8xl mx-auto">
          
          {/* Heading Center Align */}
          <div className="w-full text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-[#102A43]">
              {roadData.vehicleGuide.tableTitle}
            </h2>
          </div>

          {/* Table Left Align */}
          <div className="w-full text-left">
            <div className="overflow-x-auto shadow-md rounded-sm border border-gray-200 mb-6">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="text-white bg-[#102A43]">
                    <th className="p-4 border-b font-semibold w-1/3">Vehicle type</th>
                    <th className="p-4 border-b font-semibold w-2/3">Suitable cargo</th>
                  </tr>
                </thead>
                <tbody>
                  {roadData.vehicleGuide.tableData.map((row, index) => (
                    <tr key={index} className="hover:bg-gray-50 transition-colors">
                      <td className="p-4 border-b font-medium text-[#102A43]">{row.type}</td>
                      <td className="p-4 border-b text-[#526477]">{row.cargo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

         {/* Table aur Note wala hissa pehle jaisa hi rahega */}
        <div className="overflow-x-auto shadow-md rounded-lg border border-gray-200 mb-6">
          <table className="w-full text-left border-collapse">
            {/* Table Content */}
          </table>
        </div>
        <div className="mb-8">
          <p className="text-sm md:text-base text-slate-600 italic leading-relaxed">
            {roadData.vehicleGuide.importantNote}
          </p>
        </div>

        {/* FULL WIDTH IMAGE - Screen ke ek kone se doosre kone tak */}
        <div className="relative w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] h-[300px] md:h-[450px] overflow-hidden mb-16 shadow-lg">
          <Image
            src={roadData.vehicleGuide.bannerImage}
            alt="Commercial Vehicle Solutions"
            fill
            className="object-cover"
            sizes="100vw"
          />
        </div>

        <div className="flex flex-col w-full text-left">
          
          {/* Heading (Size kam ki gayi hai) */}
          <h3 className="text-xl md:text-2xl font-bold text-[#102A43] leading-snug mb-6">
            {roadData.vehicleGuide.solutionsTitle}
          </h3>

          {/* List (Heading ke theek niche) */}
          <ul className="space-y-4 w-full">
            {roadData.vehicleGuide.solutionsList.map((item, index) => (
              <li key={index} className="flex items-start text-[#526477] text-base md:text-[17px]">
                {/* Checkmark color Navy */}
                <span className="text-[#102A43] mr-3 font-bold mt-0.5 text-lg">✓</span>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>

        </div>

          </div>
        </section>

      {/* Yahan bhi overflow-hidden add kiya hai scrollbar hatane ke liye */}
      <section className="w-full bg-white pt-0 pb-16 md:pb-24 px-4 md:px-8 lg:px-12 -mt-8 md:-mt-12 overflow-hidden">
        <div className="max-w-8xl mx-auto">
          
          <div className="mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-[#102A43]">
              {roadData.weightCapacity.title}
            </h2>
          </div>

          <div className="relative w-full h-[250px] md:h-[400px] rounded-sm overflow-hidden mb-12 shadow-lg border border-gray-100">
            <Image
              src={roadData.weightCapacity.bannerImage}
              alt="Vehicle Weight and Size Capacity"
              fill
              className="object-cover"
              sizes="100vw"
              priority
            />
          </div>

          <div className="space-y-5 mb-8 max-w-5xl">
            <p className="text-[#526477] text-base md:text-[17px] leading-relaxed">
              {roadData.weightCapacity.intro1}
            </p>
            <p className="text-[#526477] text-base md:text-[17px] leading-relaxed">
              {roadData.weightCapacity.intro2}
            </p>
          </div>

          <div className="bg-slate-50 border-l-4 border-[#102A43] p-6 rounded-r-lg max-w-5xl mb-16">
            <p className="text-slate-700 text-sm md:text-base italic leading-relaxed">
              {roadData.weightCapacity.importantNote}
            </p>
          </div>

          <div className="space-y-20">
            {roadData.weightCapacity.categories.map((category, catIndex) => (
              <div key={catIndex}>
                
                <div className="flex items-center gap-4 mb-8  pb-4">
                  <div className="w-1 h-4 bg-[#1677C8] rounded-sm"></div>
                  <h3 className="text-2xl md:text-3xl font-bold text-[#102A43]">
                    {category.heading}
                  </h3>
                </div>
<div className={`grid grid-cols-1 sm:grid-cols-1 ${category.items.length === 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-4'} gap-6`}>
  {category.items.map((item, index) => (
    <div 
      key={index} 
      className="bg-white rounded-sm shadow-[0_4px_20px_rgb(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 border border-gray-100 overflow-hidden flex flex-col group"
    >
      {/* Image Container - Added bg-white, p-2 and object-contain */}
      <div className="relative w-full h-48 bg-white p-2 border-b border-gray-100">
        <Image
          src={item.imageSrc}
          alt={item.title}
          fill
          className="object-contain transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        />
      </div>
      
      <div className="p-5 flex flex-col flex-1">
        <h4 className="text-lg font-bold mb-3 text-[#102A43] leading-snug">
          {item.title}
        </h4>
        
        <div className="space-y-1.5 flex-1">
          {item.size && (
            <p className="text-sm text-slate-600">
              <span className="font-semibold text-slate-700">Size:</span> {item.size}
            </p>
          )}
          {item.payload && (
            <p className="text-sm text-slate-600">
              <span className="font-semibold text-slate-700">Payload:</span> {item.payload}
            </p>
          )}
          {item.volume && (
            <p className="text-sm text-slate-600">
              <span className="font-semibold text-slate-700">Volume:</span> {item.volume}
            </p>
          )}
          {item.use && (
            <p className="text-sm text-slate-600">
              <span className="font-semibold text-slate-700">Use:</span> {item.use}
            </p>
          )}
        </div>
      </div>
    </div>
  ))}
</div>
              </div>
            ))}
          </div>

        </div>
      </section>

      <section className="w-full bg-white pt-0 pb-16 md:pb-24 px-6 md:px-16 lg:px-24 -mt-8 md:-mt-12 overflow-hidden">
  <div className="max-w-8xl mx-auto">
    
    {/* Heading Center Align */}
    <div className="w-full text-center mb-8">
      <h2 className="text-3xl md:text-4xl font-bold text-[#102A43]">
        {roadData.containerTrailers.title}
      </h2>
    </div>

    {/* Full Width Banner Image (No left/right gap) */}
    <div className="w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] mb-12 shadow-lg">
      <div className="relative w-full h-[200px] md:h-[350px]">
        <Image
          src={roadData.containerTrailers.bannerImage}
          alt="Container Trailers"
          fill
          className="object-cover"
          sizes="100vw"
        />
      </div>
    </div>

    <div className="overflow-x-auto shadow-md rounded-sm border border-gray-200 mb-6">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="text-white bg-[#102A43]">
            <th className="p-4 border-b font-semibold w-1/3">Vehicle type</th>
            <th className="p-4 border-b font-semibold w-1/3">Approx. cargo space (L × W × H)</th>
            <th className="p-4 border-b font-semibold w-1/3">Indicative road payload</th>
          </tr>
        </thead>
        <tbody>
          {roadData.containerTrailers.tableData.map((row, index) => (
            <tr key={index} className="hover:bg-gray-50 transition-colors">
              <td className="p-4 border-b font-medium text-[#102A43]">{row.type}</td>
              <td className="p-4 border-b text-[#526477]">{row.space}</td>
              <td className="p-4 border-b text-[#526477]">{row.payload}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <div className="bg-slate-50 border-l-4 border-[#102A43] p-6 rounded-r-lg mb-12">
      <p className="text-slate-700 text-sm md:text-base italic leading-relaxed">
        {roadData.containerTrailers.importantNote}
      </p>
    </div>

    <div className="text-center">
      <Link 
        href={roadData.containerTrailers.contactLink}
        className="inline-block bg-[#F28C28] hover:bg-[#d87a20] text-white px-8 py-3.5 rounded-md font-bold text-sm md:text-base transition-colors duration-300 uppercase tracking-wide shadow-md"
      >
        {roadData.containerTrailers.contactText}
      </Link>
    </div>

  </div>
</section>

    </div>
  );
}