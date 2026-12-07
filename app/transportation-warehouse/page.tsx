


import React from 'react';
import Image from 'next/image';
import warehouseData from '@/app/warehouseData.json'; // Apna JSON path daalein
import { FaBoxOpen, FaShieldAlt, FaGlobeAsia, FaTruckMoving, FaClipboardList, FaCheckCircle } from 'react-icons/fa';
import Link from 'next/link';



export default function TransportationWarehousePage() {
  return (
    <div className="w-full bg-white font-sans text-[#102A43]">
      
      {/* 1. BANNER SECTION */}
      <section className="w-full relative pt-20 md:pt-24 bg-[#102A43]">
        <div className="relative w-full h-[300px] md:h-[500px] lg:h-[600px]">
          <Image
            src="/warehouse/whabaner.png"
            alt="Warehouse and Distribution Services"
            fill
            className="object-cover object-center"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute inset-0 flex items-center justify-center px-4 md:px-8">
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white tracking-wide text-center uppercase drop-shadow-lg">
              Warehouse & Distribution Services
            </h1>
          </div>
        </div>
      </section>

      {/* 2. INTRO SECTION */}
      <section className="w-full pt-8 pb-0 md:pt-12 md:pb-0 px-4 md:px-8 lg:px-12">
        <div className="max-w-8xl mx-auto text-left">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-5 text-[#102A43] leading-snug">
            Continental Freight India Pvt. Ltd. – Warehousing Solutions in India & Overseas
          </h2>
          <div className="space-y-4 text-[#526477] text-base md:text-[17px] leading-relaxed text-justify">
            <p>
              Continental Freight India Pvt. Ltd. provides comprehensive warehousing and distribution solutions across India and international locations through its logistics network and overseas partners. We offer flexible, secure, and cost-effective storage solutions for importers, exporters, manufacturers, traders, and businesses across different industries.
            </p>
            <p>
              Our warehouse services are designed to ensure safe cargo storage, efficient inventory management, timely order processing, and smooth distribution from origin to final destination.
            </p>
          </div>
        </div>
      </section>

      {/* 3. OUR WAREHOUSE SERVICES (CARDS) */}
      <section className="w-full pt-10 pb-16 md:pb-24 px-4 md:px-8 lg:px-12 bg-white overflow-hidden">
        <div className="max-w-8xl mx-auto">
          <div className="mb-10 text-center flex flex-col items-center">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#102A43]">
              Our Warehouse Services
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {[
              { title: "General Warehousing", img: "/ecomars/ecoimage1.jpg" }, 
              { title: "Customs Bonded", img: "/ecomars/ecoimage3.jpg" }, 
              { title: "Temperature Controlled", img: "/ecomars/ecoimage.jpg" }, 
              { title: "Packing, Re-packing & Distribution", img: "/ecomars/ecoimage5.jpg" } 
            ].map((item, index) => (
              <div 
                key={index} 
                className="bg-white rounded-sm shadow-[0_4px_20px_rgb(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 border border-gray-100 overflow-hidden flex flex-col group h-full"
              >
                <div className="relative w-full h-48 md:h-52 bg-gray-50 overflow-hidden shrink-0">
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                </div>
                <div className="p-5 flex flex-col flex-1 justify-center">
                  <h3 className="text-lg font-bold text-[#102A43] leading-snug">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WAREHOUSE SERVICES FROM DATA */}
      <section className="w-full bg-white pt-4 pb-16 md:pb-24 px-4 md:px-8 lg:px-12 overflow-hidden">
        <div className="max-w-8xl mx-auto">
          <div className="mb-8 w-full text-center flex flex-col items-center">
            <h2 className="text-3xl md:text-4xl font-bold text-[#102A43]">
              {warehouseData.warehouseServices.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {warehouseData.warehouseServices.items.map((service, index) => (
              <div 
                key={index} 
                className="bg-white rounded-sm shadow-[0_4px_20px_rgb(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 border border-gray-100 overflow-hidden flex flex-col group h-full"
              >
                <div className="relative w-full h-48 bg-gray-50 overflow-hidden shrink-0">
                  <Image 
                    src={service.imageSrc} 
                    alt={service.title} 
                    fill 
                    className="object-cover transition-transform duration-500 group-hover:scale-105" 
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" 
                  />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-lg font-bold mb-2 text-[#102A43] leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-[#526477] text-sm leading-relaxed flex-1">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WAREHOUSING NETWORK */}
      <section className="w-full pt-4 pb-16 md:pb-24 bg-white overflow-hidden">
        <div className="max-w-8xl mx-auto px-4 md:px-8 lg:px-12">
          <div className="mb-8 text-center">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#102A43]">
              {warehouseData.warehouseNetwork.title}
            </h2>
          </div>
        </div>

        {/* Full Width Banner */}
        <div className="relative w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] mb-12 shadow-lg">
          <div className="relative w-full h-[250px] sm:h-[350px] md:h-[450px]">
            <Image 
              src={warehouseData.warehouseNetwork.bannerImage} 
              alt="Warehousing Network" 
              fill 
              className="object-cover object-center" 
              sizes="100vw" 
            />
          </div>
        </div>

        <div className="max-w-8xl mx-auto px-4 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-4">
            
            <div>
              <h3 className="text-2xl font-bold mb-4 text-[#102A43]">{warehouseData.warehouseNetwork.indiaTitle}</h3>
              <p className="text-[#526477] mb-4 text-justify">{warehouseData.warehouseNetwork.indiaIntro}</p>
              <ul className="space-y-2">
                {warehouseData.warehouseNetwork.indiaLocations.map((loc, i) => (
                  <li key={i} className="flex items-start text-[#526477] text-[15px]">
                    <span className="text-[#102A43] mr-2 font-bold mt-1">•</span>{loc}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-4 text-[#102A43]">{warehouseData.warehouseNetwork.overseasTitle}</h3>
              <p className="text-[#526477] mb-4 text-justify">{warehouseData.warehouseNetwork.overseasIntro}</p>
              <ul className="space-y-2">
                {warehouseData.warehouseNetwork.overseasLocations.map((loc, i) => (
                  <li key={i} className="flex items-start text-[#526477] text-[15px]">
                    <span className="text-[#102A43] mr-2 font-bold mt-1">•</span>{loc}
                  </li>
                ))}
              </ul>
              <p className="text-slate-500 text-sm italic mt-4">{warehouseData.warehouseNetwork.disclaimer}</p>
            </div>

          </div>
        </div>
      </section>

      {/* 6. INDUSTRIES WE SERVE */}
      <section className="w-full bg-white pt-4 pb-16 md:pb-24 px-4 md:px-8 lg:px-12">
        <div className="max-w-8xl mx-auto">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-8 text-[#102A43]">
            {warehouseData.industriesWeServe.title}
          </h2>

          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {warehouseData.industriesWeServe.items.map((item, i) => (
              <li 
                key={i} 
                className="flex items-start text-[#526477] text-base bg-white p-4 rounded-lg border border-gray-200 shadow-[0_2px_10px_rgb(0,0,0,0.04)] hover:shadow-md hover:border-[#102A43]/30 transition-all duration-300"
              >
                <span className="text-[#102A43] mr-3 font-bold mt-0.5">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. WHY CHOOSE US */}
      <section className="w-full pt-4 pb-16 md:pb-24 px-4 md:px-8 lg:px-12 bg-white overflow-hidden">
        <div className="max-w-8xl mx-auto">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-8 text-[#102A43] text-center">
            {warehouseData.whyChooseUs.title}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {warehouseData.whyChooseUs.items.map((item, i) => {
              const iconMap: Record<number, string> = {
                0: "/ecomars/elastic.png",
                1: "/ecomars/insurance.png",
                2: "/ecomars/internet.png",
                3: "/ecomars/inventory-management.png",
                4: "/ecomars/minibus.png",
                5: "/ecomars/successful.png",
              };
              const imgSrc = iconMap[i] || "/ecomars/elastic.png";

              return (
                <div 
                  key={i} 
                  className="group bg-[#102A43] p-6 md:p-8 rounded-sm shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-start cursor-pointer"
                >
                  <div className="mb-5 relative w-12 h-12">
                    <Image
                      src={imgSrc}
                      alt={item.title}
                      fill
                      className="object-contain brightness-0 invert group-hover:scale-110 transition-transform duration-300" 
                      sizes="48px"
                    />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-white">
                    {item.title}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. BANNER & DATA SECTION */}
      <section className="w-full bg-white overflow-hidden">
        <div className="w-full bg-white pt-4 pb-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#102A43]">
            Complete Logistics
          </h2>
        </div>

        <div className="relative w-full h-[250px] md:h-[400px]">
          <Image
            src="/warehouse/whabaner2.png"
            alt="Contact for Warehousing Solutions"
            fill
            className="object-cover object-center"
            sizes="100vw"
          />
        </div>

        <div className="w-full bg-white pt-10 pb-16 px-4 md:px-8 lg:px-12">
          <div className="max-w-8xl mx-auto">
            
            <div className="mb-12 w-full">
              <h2 className="text-2xl md:text-3xl font-bold mb-4 text-left text-[#102A43]">
                {warehouseData.completeLogistics.title}
              </h2>
              <p className="text-[#526477] text-left mb-8 max-w-4xl">
                {warehouseData.completeLogistics.intro}
              </p>
              
              <ul className="grid grid-cols-1 gap-4 text-left">
                {warehouseData.completeLogistics.items.map((item, i) => (
                  <li key={i} className="flex items-start text-[#526477] text-base">
                    <span className="text-[#102A43] mr-3 font-bold mt-0.5 text-lg">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Details - Full Width Box */}
            <div className="w-full bg-[#102A43] py-10 px-6 rounded-lg shadow-lg mt-10">
              <div className="text-center">
                <h2 className="text-2xl md:text-3xl font-bold mb-4 text-white">
                  Contact Us for Warehousing Solutions
                </h2>
                
                <p className="text-[#F28C28] text-xl md:text-2xl font-bold mb-4">
                  Continental Freight India Pvt. Ltd.
                </p>
                
                <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-6 max-w-3xl mx-auto">
                  Office No. 314, Plot No. 68, Jaipuria Plaza, Second Floor, Block D, Sector 26, Noida, Gautam Buddha Nagar, Uttar Pradesh – 201301, India.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}