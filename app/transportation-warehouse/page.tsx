import React from 'react';
import Image from 'next/image';
import warehouseData from '@/app/warehouseData.json'; // Apna JSON path daalein
import { FaBoxOpen, FaShieldAlt, FaGlobeAsia, FaTruckMoving, FaClipboardList, FaCheckCircle } from 'react-icons/fa';
import Link from 'next/link';

// Icon Mapping
const iconMap = {
  FaBoxOpen: FaBoxOpen,
  FaShieldAlt: FaShieldAlt,
  FaGlobeAsia: FaGlobeAsia,
  FaTruckMoving: FaTruckMoving,
  FaClipboardList: FaClipboardList,
  FaCheckCircle: FaCheckCircle,
};

export default function TransportationWarehousePage() {
  return (
    <div className="w-full bg-white font-sans text-[#102A43]">
      
      {/* 1. BANNER SECTION (Upar wala) */}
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
      {/* <section className="w-full py-16 md:py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-6 text-[#102A43]">
            Continental Freight India Pvt. Ltd. – Warehousing Solutions in India & Overseas
          </h2>
          <div className="space-y-6 text-[#526477] text-base md:text-[17px] leading-relaxed text-justify">
            <p>
              Continental Freight India Pvt. Ltd. provides comprehensive warehousing and distribution solutions across India and international locations through its logistics network and overseas partners. We offer flexible, secure, and cost-effective storage solutions for importers, exporters, manufacturers, traders, and businesses across different industries.
            </p>
            <p>
              Our warehouse services are designed to ensure safe cargo storage, efficient inventory management, timely order processing, and smooth distribution from origin to final destination.
            </p>
          </div>
        </div>
      </section> */}
      <section className="w-full pt-8 pb-16 md:pt-12 md:pb-24 px-4 md:px-8 lg:px-12">
  <div className="max-w-7xl mx-auto text-left">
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

      {/* 3. OUR WAREHOUSE SERVICES */}
      {/* <section className="w-full bg-slate-50 py-16 md:py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#102A43]">
              {warehouseData.warehouseServices.title}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {warehouseData.warehouseServices.items.map((service, index) => (
              <div key={index} className="bg-white rounded-xl shadow-[0_4px_20px_rgb(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 border border-gray-100 overflow-hidden flex flex-col group">
                <div className="relative w-full h-48 bg-gray-50 overflow-hidden">
                  <Image src={service.imageSrc} alt={service.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw" />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-lg font-bold mb-2 text-[#102A43] leading-snug">{service.title}</h3>
                  <p className="text-[#526477] text-sm leading-relaxed flex-1">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      <section className="w-full bg-slate-50 pt-6 pb-16 md:pt-8 md:pb-24 px-4 md:px-8 lg:px-12 overflow-hidden">
  <div className="max-w-7xl mx-auto">
    
    {/* Heading Center Align */}
    <div className="mb-10 w-full text-center flex flex-col items-center">
      <div className="w-16 h-1.5 bg-[#102A43] mb-4"></div>
      <h2 className="text-3xl md:text-4xl font-bold text-[#102A43]">
        {warehouseData.warehouseServices.title}
      </h2>
    </div>

    {/* Cards Grid - Size Optimized */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
      {warehouseData.warehouseServices.items.map((service, index) => (
        <div 
          key={index} 
          className="bg-white rounded-xl shadow-[0_4px_20px_rgb(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 border border-gray-100 overflow-hidden flex flex-col group h-full"
        >
          {/* Image Container (Fixed Height) */}
          <div className="relative w-full h-48 bg-gray-50 overflow-hidden shrink-0">
            <Image 
              src={service.imageSrc} 
              alt={service.title} 
              fill 
              className="object-cover transition-transform duration-500 group-hover:scale-105" 
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" 
            />
          </div>
          
          {/* Content Area (Flexible Height) */}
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

      {/* 4. WAREHOUSING NETWORK (NEW SECTION) */}
      <section className="w-full py-16 md:py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mb-6">{warehouseData.warehouseNetwork.title}</h2>
            <div className="relative w-full h-[250px] md:h-[400px] rounded-xl overflow-hidden shadow-lg border border-gray-100">
              <Image src={warehouseData.warehouseNetwork.bannerImage} alt="Warehousing Network" fill className="object-cover object-center" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* India */}
            <div>
              <h3 className="text-2xl font-bold mb-4 text-[#102A43]">{warehouseData.warehouseNetwork.indiaTitle}</h3>
              <p className="text-[#526477] mb-4 text-justify">{warehouseData.warehouseNetwork.indiaIntro}</p>
              <ul className="space-y-2">
                {warehouseData.warehouseNetwork.indiaLocations.map((loc, i) => (
                  <li key={i} className="flex items-start text-[#526477] text-[15px]">
                    <span className="text-[#1677C8] mr-2 font-bold mt-1">•</span>{loc}
                  </li>
                ))}
              </ul>
            </div>
            {/* Overseas */}
            <div>
              <h3 className="text-2xl font-bold mb-4 text-[#102A43]">{warehouseData.warehouseNetwork.overseasTitle}</h3>
              <p className="text-[#526477] mb-4 text-justify">{warehouseData.warehouseNetwork.overseasIntro}</p>
              <ul className="space-y-2">
                {warehouseData.warehouseNetwork.overseasLocations.map((loc, i) => (
                  <li key={i} className="flex items-start text-[#526477] text-[15px]">
                    <span className="text-[#1677C8] mr-2 font-bold mt-1">•</span>{loc}
                  </li>
                ))}
              </ul>
              <p className="text-slate-500 text-sm italic mt-4">{warehouseData.warehouseNetwork.disclaimer}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. INDUSTRIES WE SERVE */}
      <section className="w-full bg-slate-50 py-16 md:py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-[#102A43]">{warehouseData.industriesWeServe.title}</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {warehouseData.industriesWeServe.items.map((item, i) => (
              <li key={i} className="flex items-start text-[#526477] text-base bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                <span className="text-[#1677C8] mr-3 font-bold mt-0.5">✓</span>{item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. WHY CHOOSE US (With Icons) */}
      <section className="w-full py-16 md:py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-10 text-[#102A43] text-center">{warehouseData.whyChooseUs.title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {warehouseData.whyChooseUs.items.map((item, i) => {
              const Icon = iconMap[item.icon as keyof typeof iconMap];
              return (
                <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-start hover:shadow-md transition-shadow">
                  <div className="text-[#1677C8] text-4xl mb-4">
                    <Icon />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-[#102A43]">{item.title}</h3>
                  <p className="text-[#526477] text-sm leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. COMPLETE LOGISTICS UNDER ONE ROOF */}
      <section className="w-full bg-[#102A43] py-16 md:py-24 px-6 md:px-16 lg:px-24 text-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">{warehouseData.completeLogistics.title}</h2>
          <p className="text-white/80 text-center mb-10 max-w-3xl mx-auto">{warehouseData.completeLogistics.intro}</p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {warehouseData.completeLogistics.items.map((item, i) => (
              <li key={i} className="flex items-start text-white text-base">
                <span className="text-[#F28C28] mr-3 font-bold mt-0.5 text-lg">✓</span>{item}
              </li>
            ))}
          </ul>
        </div>
      </section>

            {/* 8. BANNER & CONTACT SECTION (Niche) */}
      <section className="w-full bg-white">
        
        {/* Banner Image */}
        <div className="relative w-full h-[250px] md:h-[400px]">
          <Image
            src="/warehouse/whabaner2.png"
            alt="Contact for Warehousing Solutions"
            fill
            className="object-cover object-center"
            sizes="100vw"
          />
        </div>

        {/* Contact Details */}
        <div className="w-full bg-slate-50 py-16 md:py-24 px-6 md:px-16 lg:px-24 border-t border-gray-200">
          <div className="max-w-4xl mx-auto text-center">
            
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[#102A43]">
              Contact Us for Warehousing Solutions
            </h2>
            
            <p className="text-[#1677C8] text-xl md:text-2xl font-bold mb-4">
              Continental Freight India Pvt. Ltd.
            </p>
            
            <p className="text-[#526477] text-base md:text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
              Office No. 314, Plot No. 68, Jaipuria Plaza, Second Floor, Block D, Sector 26, Noida, Gautam Buddha Nagar, Uttar Pradesh – 201301, India.
            </p>
            
            <Link 
              href="/contact"
              className="inline-block bg-[#F28C28] hover:bg-[#d87a20] text-white px-10 py-4 rounded-md font-bold text-base transition-colors duration-300 uppercase tracking-wide shadow-md"
            >
              Get in Touch
            </Link>

          </div>
        </div>
      </section>

    </div>
  );
}