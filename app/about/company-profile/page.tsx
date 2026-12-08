import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function CompanyProfile() {
  return (
    <div className="w-full bg-white font-sans text-[#102A43]">
      
      {/* 1. HERO BANNER SECTION */}
      {/* Navbar ke peeche white gap na aaye, isliye padding (pt-20) use ki hai */}
      <section className="relative w-full h-[400px] md:h-[500px] overflow-hidden pt-20 md:pt-24">
        <div className="absolute inset-0 z-0">
          <Image
            src="/ecomars/aboutbaner.png"
            alt="About Continental Freight Banner"
            fill
            className="object-cover object-center"
            priority
          />
          {/* Dark Overlay for text readability */}
          <div className="absolute inset-0 bg-[#102A43]/60"></div>
        </div>
        
        {/* Text Content */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4 max-w-4xl mx-auto pb-10">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">
            About Continental Freight India Pvt. Ltd.
          </h1>
          <p className="text-lg md:text-xl text-[#F28C28] font-semibold tracking-wide drop-shadow-md">
            Your Trusted Partner in International Trade & Business Solutions
          </p>
        </div>
      </section>

    <section className="w-full pt-8 pb-12 px-6 md:px-12 lg:px-20">
  <div className="w-full text-left">
    
    {/* Text Content */}
    <div className="max-w-5xl">
      <div className="space-y-4 text-[#526477] text-base md:text-[17px] leading-relaxed text-justify">
        <p>
          <strong className="text-[#102A43]">Continental Freight India Pvt. Ltd.</strong> is a logistics and international trade solutions provider committed to delivering reliable, efficient, and cost-effective services to businesses across the globe.
        </p>
        <p>
          With over <strong className="text-[#102A43]">23 years of experience</strong> in international business, we support companies in import, export, freight forwarding, customs clearance, DGFT consultancy, warehousing and end-to-end supply chain management.
        </p>
        <p>
          Our objective is to simplify international trade by providing seamless logistics solutions, professional documentation support and a dependable worldwide network.
        </p>
      </div>
    </div>
    
  </div>
</section>

<section className="w-full pt-10 pb-16 bg-[#102A43]">
  <div className="w-full px-6 md:px-12 lg:px-20"> {/* max-w-7xl mx-auto hata diya */}
    
    {/* Heading Left Align & White */}
    <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 text-left">
      Our Core Services
    </h2>

    {/* Cards Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {[
        "International Sea Freight – FCL & LCL",
        "International Air Freight",
        "Road Freight & Transportation",
        "Multimodal Transportation",
        "Customs Clearance & DGFT Services",
        "Import & Export Consultancy",
        "Warehousing & Distribution",
        "E-Commerce Logistics & Fulfilment",
        "Project Cargo & Specialised Logistics"
      ].map((service, index) => (
        <div 
          key={index} 
          className="bg-white/5 p-4 rounded-lg border border-white/10 flex items-center gap-3 cursor-pointer hover:bg-white/10 hover:border-[#F28C28] transition-all duration-300 group"
        >
          {/* Icon White */}
          <span className="text-white font-bold text-lg group-hover:scale-110 transition-transform">✓</span>
          
          {/* Text White */}
          <span className="text-white font-medium text-sm md:text-base group-hover:text-[#F28C28] transition-colors">
            {service}
          </span>
        </div>
      ))}
    </div>
  </div>
</section>
<section className="w-full py-14 md:py-20 px-6 md:px-12 lg:px-20 bg-white">
  <div className="w-full max-w-7xl mx-auto">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
      
      {/* ================= VISION CARD ================= */}
      <div className="group bg-white p-8 md:p-10 rounded-xl shadow-[0_4px_20px_rgb(0,0,0,0.05)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-gray-100 hover:border-[#102A43]/30 transition-all duration-300 hover:-translate-y-1 relative overflow-hidden flex flex-col">
        
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#102A43]/5 rounded-bl-full -mr-16 -mt-16 transition-transform duration-500 group-hover:scale-150"></div>

        <div className="relative z-10 flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-[#E6EEF5] flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300 overflow-hidden shrink-0">
            <Image
              src="/ecomars/targeting.png"
              alt="Vision Icon"
              width={36}
              height={36}
              className="object-contain"
            />
          </div>
          <h3 className="text-2xl md:text-3xl font-bold text-[#102A43]">
            Our Vision
          </h3>
        </div>

        <p className="text-[#526477] leading-relaxed text-left md:text-justify relative z-10 text-base md:text-lg">
          To become a trusted global logistics partner by connecting businesses with international markets through innovative, reliable and customer-focused solutions.
        </p>
      </div>

      {/* ================= MISSION CARD ================= */}
      <div className="group bg-white p-8 md:p-10 rounded-xl shadow-[0_4px_20px_rgb(0,0,0,0.05)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-gray-100 hover:border-[#102A43]/30 transition-all duration-300 hover:-translate-y-1 relative overflow-hidden flex flex-col">
        
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#102A43]/5 rounded-bl-full -mr-16 -mt-16 transition-transform duration-500 group-hover:scale-150"></div>

        <div className="relative z-10 flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-[#E6EEF5] flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300 overflow-hidden shrink-0">
            <Image
              src="/ecomars/mission.png"
              alt="Mission Icon"
              width={36}
              height={36}
              className="object-contain"
            />
          </div>
          <h3 className="text-2xl md:text-3xl font-bold text-[#102A43]">
            Our Mission
          </h3>
        </div>

        <p className="text-[#526477] leading-relaxed text-left md:text-justify relative z-10 text-base md:text-lg">
          To provide integrated logistics and international trade services that help our customers reduce costs, improve efficiency and expand their business worldwide.
        </p>
      </div>

    </div>
  </div>
</section>
<section className="w-full py-16 bg-white text-[#102A43] px-6 md:px-12 lg:px-20 relative overflow-hidden">
  <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
    
    {/* Why Choose Us */}
    <div>
      <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#102A43] border-b border-gray-200 pb-3 inline-block">
        Why Choose Continental Freight?
      </h2>
      <ul className="space-y-3 mt-4">
        {[
          "23+ years of international business experience",
          "Worldwide logistics network",
          "Professional import-export support",
          "Competitive freight solutions",
          "Dedicated customer service",
          "End-to-end shipment coordination",
          "Reliable and timely delivery"
        ].map((point, index) => (
          <li key={index} className="flex items-start text-gray-600 text-base hover:text-[#102A43] transition-colors group">
            <span className="text-[#102A43] mr-3 font-bold mt-0.5 group-hover:scale-110 transition-transform">✓</span>
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </div>

    {/* Contact Details */}
    <div className="bg-slate-50 p-8 rounded-sm border border-gray-200 hover:bg-slate-100 transition-colors duration-300">
      <h2 className="text-2xl font-bold mb-4 text-[#102A43]">
        Contact Us
      </h2>
      <p className="text-[#102A43] text-lg mb-4 font-semibold">
        Our Commitment: Your Success Is Our Priority.
      </p>
      <h3 className="text-xl mb-4 text-[#102A43] font-bold">Continental Freight India Pvt. Ltd.</h3>
      <p className="text-gray-600 mb-4 leading-relaxed">
        <strong className="text-[#102A43]">Address:</strong> Office No. 314, Plot No. 68, Jaipuria Plaza, Second Floor, Block D, Sector 26, Noida, District: Gautam Buddha Nagar (U.P) – 201301.
      </p>
      <p className="text-gray-600">
        <strong className="text-[#102A43]">Website:</strong>{" "}
        <a 
          href="https://www.continentalfreightindia.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="hover:text-[#F28C28] transition-colors underline decoration-gray-300 hover:decoration-[#F28C28]"
        >
          www.continentalfreightindia.com
        </a>
      </p>
    </div>

  </div>
</section>

    </div>
  );
}