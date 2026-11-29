"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import ecommerceData from '@/app/ecommerceData.json'; // Path check kar lena

export default function EcommerceLogisticsPage() {
  const data = ecommerceData;
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-[#102A43]">
      
      {/* 1. HERO BANNER */}
      <section className="relative w-full h-[400px] md:h-[500px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={data.hero.imageSrc}
            alt={data.hero.title}
            fill
            className="object-cover object-center"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        <div className="relative z-10 container mx-auto px-6 md:px-12 max-w-7xl">
          <div className="bg-white p-3 inline-block mb-6 shadow-lg">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-red-600 text-white flex items-center justify-center font-bold text-xs rounded-sm">FS</div>
              <span className="text-black font-bold text-lg tracking-tight">SHOP EASY</span>
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-wide mb-4">
            {data.hero.title}
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-3xl">
            {data.hero.subtitle}
          </p>
        </div>
      </section>

      {/* 2. ABOUT SECTION */}
      <section className="py-16 px-6 md:px-12 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">{data.about.title}</h2>
          <div className="space-y-6 text-[#526477] text-base md:text-[17px] leading-[1.8] text-justify mb-10">
            {data.about.paragraphs.map((para, index) => (
              <p key={index}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      {/* 3. KEY ADVANTAGES */}
      <section className="py-10 px-6 md:px-12 bg-[#F3F6FA]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-6">{data.keyAdvantages.title}</h2>
          <ul className="space-y-3">
            {data.keyAdvantages.list.map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <div className="mt-1.5 flex-shrink-0 w-2 h-2 bg-[#ea2b33] rounded-full"></div>
                <span className="text-gray-700 text-[15px] leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. SERVICES SECTION */}
      <section className="py-16 px-6 md:px-12 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{data.services.title}</h2>
          <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-10">{data.services.intro}</p>

          <div className="space-y-12">
            {data.services.list.map((service, index) => (
              <div key={index} className="bg-white rounded-lg p-6 border border-gray-100 shadow-sm">
                <h3 className="text-xl font-bold text-[#102A43] mb-3">{service.title}</h3>
                <p className="text-[#526477] text-[15px] leading-relaxed mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.subPoints.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-[#526477] text-sm">
                      <span className="text-[#ea2b33] mt-1 font-bold">›</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY FSL SECTION */}
      <section className="py-16 px-6 md:px-12 bg-[#F3F6FA]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-4">{data.whyFSL.title}</h2>
          <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-8">{data.whyFSL.intro}</p>
          <ul className="space-y-4">
            {data.whyFSL.points.map((point, index) => (
              <li key={index} className="flex items-start gap-3">
                <div className="mt-1.5 flex-shrink-0 w-2 h-2 bg-[#ea2b33] rounded-full"></div>
                <span className="text-gray-700 text-[15px] leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. WHO WE SERVE */}
      <section className="py-16 px-6 md:px-12 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-4">{data.whoWeServe.title}</h2>
          <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-8">{data.whoWeServe.intro}</p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {data.whoWeServe.list.map((item, index) => (
              <div key={index} className="bg-[#F3F6FA] p-4 rounded text-center text-[#102A43] font-medium text-sm">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. NETWORK SECTION */}
      <section className="py-16 px-6 md:px-12 bg-[#F3F6FA]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-4">{data.network.title}</h2>
          <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-6">{data.network.intro}</p>
          <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-8">{data.network.paragraph}</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.network.regions.map((region, index) => (
              <div key={index} className="bg-white p-5 rounded-lg shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-[#102A43] mb-2">{region.region}</h3>
                <p className="text-[#526477] text-sm leading-relaxed">{region.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. TECHNOLOGY SECTION */}
      <section className="py-16 px-6 md:px-12 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-4">{data.technology.title}</h2>
          <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-8">{data.technology.intro}</p>
          <ul className="space-y-3">
            {data.technology.list.map((tech, index) => (
              <li key={index} className="flex items-start gap-3">
                <div className="mt-1.5 flex-shrink-0 w-2 h-2 bg-[#ea2b33] rounded-full"></div>
                <span className="text-gray-700 text-[15px] leading-relaxed">{tech}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 9. FAQ SECTION (On-Click) */}
      <section className="py-16 px-6 md:px-12 bg-[#F3F6FA]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">FAQs</h2>
          
          <div className="space-y-4">
            {data.faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={index} className="border border-gray-200 bg-white rounded-lg overflow-hidden shadow-sm">
                  <button
                    onClick={() => toggleFaq(index)}
                    className="flex items-center justify-between w-full p-5 text-left cursor-pointer bg-white hover:bg-gray-50 transition-colors focus:outline-none"
                  >
                    <span className="text-[16px] font-semibold text-[#102A43] leading-snug">{faq.question}</span>
                    <span className="text-gray-500 flex-shrink-0 transition-transform duration-300">
                       {isOpen ? (
                         <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                           <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15" />
                         </svg>
                       ) : (
                         <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                           <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                         </svg>
                       )}
                    </span>
                  </button>
                  <div className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                    <div className="overflow-hidden">
                      <div className="px-5 pb-5 pt-1 text-[#526477] text-[15px] leading-relaxed">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. CTA / CONTACT SECTION */}
      <section className="py-16 px-6 md:px-12 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Expand Your E-Commerce Business Globally?</h2>
          <p className="text-[#526477] text-lg mb-8">
            Speak with our e-commerce specialists to build a customized solution.
          </p>
          <Link href="/contact" className="inline-block bg-[#ea2b33] hover:bg-red-700 text-white font-bold py-3 px-8 rounded transition duration-300">
            Contact Us
          </Link>
        </div>
      </section>

    </div>
  );
}