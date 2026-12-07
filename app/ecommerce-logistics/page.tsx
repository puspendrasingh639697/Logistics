import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import ecommerceData from '@/app/ecommerceData.json'; // Apna sahi path check karein

export default function ECommerceLogisticsPage() {
  return (
    <div className="w-full bg-white font-sans text-[#102A43]">
      
      {/* 1. HERO BANNER SECTION */}
      <section className="relative w-full h-[500px] md:h-[550px] flex items-center justify-center overflow-hidden bg-[#102A43]">
        <div className="absolute inset-0 z-0">
          <Image
            src={ecommerceData.hero.imageSrc}
            alt={ecommerceData.hero.title}
            fill
            className="object-cover object-center"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight drop-shadow-md">
            {ecommerceData.hero.title}
          </h1>
          <h2 className="text-lg md:text-2xl font-medium mb-8 text-gray-200">
            {ecommerceData.hero.subtitle}
          </h2>
         
        </div>
      </section>

      {/* 2. INTRO SECTION */}
      <section className="w-full pt-16 pb-12 px-6 md:px-12 lg:px-20 bg-white">
        <div className="max-w-7xl mx-auto space-y-4 text-[#526477] text-base md:text-[17px] leading-relaxed text-justify">
          {ecommerceData.hero.paragraphs.map((para, index) => (
            <p key={index}>{para}</p>
          ))}
        </div>
      </section>

      {/* 3. ADDITIONAL PICTURES SECTION (Cards) */}
    

      {/* 4. SERVICES SECTION */}
      <section className="w-full py-16 px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="w-16 h-1.5 bg-[#102A43] mb-4 mx-auto"></div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#102A43]">
              {ecommerceData.services.title}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ecommerceData.services.items.map((service, index) => (
              <div key={index} className="bg-white p-6 rounded-xl border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 flex flex-col h-full">
                <h3 className="text-xl font-bold text-[#102A43] mb-4">{service.title}</h3>
                <ul className="space-y-2 flex-1">
                  {service.points.map((point, pIndex) => (
                    <li key={pIndex} className="flex items-start text-[#526477] text-sm md:text-base leading-relaxed">
                      <span className="text-[#102A43] mr-2 font-bold mt-0.5">✓</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PROCESS SECTION */}
      <section className="w-full py-16 px-6 md:px-12 lg:px-20 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="w-16 h-1.5 bg-[#102A43] mb-4 mx-auto"></div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#102A43]">
              {ecommerceData.process.title}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ecommerceData.process.steps.map((step, index) => (
              <div key={index} className="bg-white p-5 rounded-lg border border-gray-100 shadow-sm relative pt-8">
                <div className="absolute -top-4 left-5 w-8 h-8 bg-[#102A43] text-white flex items-center justify-center rounded-full font-bold shadow-md">
                  {step.step}
                </div>
                <h3 className="text-lg font-bold text-[#102A43] mb-2">{step.title}</h3>
                <p className="text-[#526477] text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. INDUSTRIES & WHY CHOOSE US */}
      <section className="w-full py-16 px-6 md:px-12 lg:px-20 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-6 pb-2 border-b-2 border-[#102A43] inline-block">
              {ecommerceData.industries.title}
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
              {ecommerceData.industries.items.map((item, index) => (
                <li key={index} className="flex items-start text-[#526477] text-sm md:text-base">
                  <span className="text-[#102A43] mr-2 font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-6 pb-2 border-b-2 border-[#102A43] inline-block">
              {ecommerceData.whyChooseUs.title}
            </h2>
            <ul className="space-y-3 mt-4">
              {ecommerceData.whyChooseUs.points.map((point, index) => (
                <li key={index} className="flex items-start text-[#526477] text-sm md:text-base leading-relaxed">
                  <span className="text-[#102A43] mr-2 font-bold mt-0.5">✓</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 7. COMMITMENT & CTA SECTION */}
      <section className="w-full py-16 px-6 md:px-12 lg:px-20 bg-[#102A43] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            {ecommerceData.commitment.title}
          </h2>
          <p className="text-white/80 text-base md:text-lg leading-relaxed mb-8">
            {ecommerceData.commitment.text}
          </p>
          <p className="text-[#F28C28] text-lg md:text-xl font-bold mb-8">
            {ecommerceData.commitment.tagline}
          </p>
          <Link 
            href="/contact"
            className="inline-block bg-[#F28C28] hover:bg-[#d87a20] text-white px-8 py-3.5 rounded-md font-bold text-sm md:text-base transition-colors duration-300 uppercase tracking-wide shadow-md"
          >
            Contact Us
          </Link>
        </div>
      </section>

        <section className="w-full py-16 px-6 md:px-12 lg:px-20 bg-slate-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-[#102A43]">
              {ecommerceData.additionalPictures.title}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ecommerceData.additionalPictures.items.map((item, index) => (
              <div key={index} className="bg-white rounded-xl shadow-[0_4px_20px_rgb(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 border border-gray-100 overflow-hidden flex flex-col group">
                <div className="relative w-full h-56 bg-gray-100 overflow-hidden">
                  <Image
                    src={item.imageSrc}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-lg font-bold text-[#102A43] leading-snug">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CONTACT DETAILS SECTION */}
      <section className="w-full py-16 px-6 md:px-12 lg:px-20 bg-slate-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-8">
            {ecommerceData.contactDetails.title}
          </h2>
          <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-[#102A43] mb-4">
              {ecommerceData.contactDetails.companyName}
            </h3>
            <ul className="space-y-3 text-left text-[#526477] text-base">
              <li>
                <strong className="text-[#102A43]">Website:</strong>{" "}
                <a href={`https://${ecommerceData.contactDetails.website}`} target="_blank" rel="noopener noreferrer" className="hover:text-[#F28C28] transition-colors">
                  {ecommerceData.contactDetails.website}
                </a>
              </li>
              <li>
                <strong className="text-[#102A43]">Email:</strong>{" "}
                <a href={`mailto:${ecommerceData.contactDetails.email}`} className="hover:text-[#F28C28] transition-colors">
                  {ecommerceData.contactDetails.email}
                </a>
              </li>
              <li>
                <strong className="text-[#102A43]">Contact:</strong>{" "}
                <a href={`tel:${ecommerceData.contactDetails.contact}`} className="hover:text-[#F28C28] transition-colors">
                  {ecommerceData.contactDetails.contact}
                </a>
              </li>
              <li>
                <strong className="text-[#102A43]">Address:</strong> {ecommerceData.contactDetails.address}
              </li>
            </ul>
          </div>
        </div>
      </section>

    </div>
  );
}