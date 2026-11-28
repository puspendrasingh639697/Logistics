"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import multimodalData from '@/app/multimodalData.json'; // Path check kar lena

export default function MultimodalPage() {
  const data = multimodalData;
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
            priority
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <div className="relative z-10 container mx-auto px-6 md:px-12 max-w-7xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-wide">
            {data.hero.title}
          </h1>
        </div>
      </section>

      {/* 2. WHAT IS MULTIMODAL */}
      <section className="py-16 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">{data.whatIs.title}</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="relative w-full h-[400px] md:h-[500px] rounded-lg overflow-hidden shadow-lg">
              <Image
                src={data.whatIs.imageSrc}
                alt={data.whatIs.imageAlt}
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-6 text-[#526477] text-base md:text-[17px] leading-[1.8] text-justify">
              {data.whatIs.paragraphs.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. WELCOME SECTION */}
      <section className="py-16 px-6 md:px-12 bg-[#F3F6FA]">
        <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center gap-12">
          <div className="w-full lg:w-1/2 space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">{data.welcome.title}</h2>
            <h3 className="text-xl text-[#1677C8] font-semibold">{data.welcome.subtitle}</h3>
            <div className="text-[#526477] text-base md:text-[17px] leading-[1.8] text-justify space-y-4">
              {data.welcome.paragraphs.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
            </div>
          </div>
          <div className="w-full lg:w-1/2 relative h-[350px] md:h-[450px] rounded-lg overflow-hidden shadow-xl">
            <Image
              src={data.welcome.imageSrc}
              alt={data.welcome.imageAlt}
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* 4. COMPARISON TABLE */}
      <section className="py-16 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">{data.comparison.title}</h2>
          <p className="text-[#526477] text-lg mb-8">{data.comparison.intro}</p>
          
          <div className="space-y-4 mb-10 text-[#526477] text-base md:text-[17px] leading-[1.8]">
            {data.comparison.paragraphs.map((para, index) => (
              <p key={index}>{para}</p>
            ))}
          </div>

          <div className="overflow-x-auto shadow-md rounded-lg border border-gray-200 mb-8">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-100 text-[#102A43]">
                  <th className="p-4 border-b font-semibold w-1/4"></th>
                  <th className="p-4 border-b font-semibold w-3/8 text-center">Multimodal</th>
                  <th className="p-4 border-b font-semibold w-3/8 text-center">Intermodal</th>
                </tr>
              </thead>
              <tbody>
                {data.comparison.table.map((row, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="p-4 border-b font-semibold text-[#102A43]">{row.feature}</td>
                    <td className="p-4 border-b text-[#526477] text-center">{row.multimodal}</td>
                    <td className="p-4 border-b text-[#526477] text-center">{row.intermodal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[#526477] text-base leading-relaxed italic">{data.comparison.conclusion}</p>
        </div>
      </section>

      {/* 5. HOW IT WORKS */}
      <section className="py-16 px-6 md:px-12 bg-[#F3F6FA]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{data.howItWorks.title}</h2>
          <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-10">{data.howItWorks.intro}</p>

          <div className="space-y-6">
            {data.howItWorks.steps.map((step, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-[#1677C8]">
                <h4 className="text-lg font-bold text-[#102A43] mb-2">{step.title}</h4>
                <p className="text-[#526477] leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-[#526477] text-sm italic">{data.howItWorks.footer}</p>
        </div>
      </section>

      {/* 6. COMBINATIONS */}
      <section className="py-16 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{data.combinations.title}</h2>
          <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-10">{data.combinations.intro}</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.combinations.list.map((item, index) => (
              <div key={index} className="bg-[#F3F6FA] p-6 rounded-lg border border-gray-100">
                <h4 className="text-xl font-bold text-[#102A43] mb-2">{item.title}</h4>
                <p className="text-[#526477] text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. DOCUMENTATION */}
      <section className="py-16 px-6 md:px-12 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{data.documentation.title}</h2>
          <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-8">{data.documentation.intro}</p>

          <div className="space-y-6 mb-10">
            {data.documentation.mainDocs.map((doc, index) => (
              <div key={index}>
                <h4 className="text-lg font-bold text-[#102A43] mb-2">{doc.title}</h4>
                <p className="text-[#526477] leading-relaxed">{doc.description}</p>
              </div>
            ))}
          </div>

          <h4 className="text-xl font-bold text-[#102A43] mb-4">{data.documentation.supportingTitle}</h4>
          <ul className="list-disc pl-5 space-y-2 text-[#526477] mb-8">
            {data.documentation.supportingDocs.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          <p className="text-[#526477] text-sm leading-relaxed italic">{data.documentation.footer}</p>
        </div>
      </section>

      {/* 8. ADVANTAGES (3 per row) */}
      <section className="py-16 px-6 md:px-12 bg-[#F3F6FA]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">{data.advantages.title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.advantages.list.map((adv, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
                <div className="relative w-full h-48">
                  <Image
                    src={adv.imageSrc}
                    alt={adv.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold mb-3 text-[#102A43]">{adv.title}</h3>
                  <p className="text-[#526477] text-sm leading-relaxed flex-1">
                    {adv.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. KEY INDUSTRIES */}
      <section className="py-16 px-6 md:px-12 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{data.keyIndustries.title}</h2>
          <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-10">{data.keyIndustries.intro}</p>
          
          <div className="space-y-6">
            {data.keyIndustries.industries.map((industry, index) => (
              <div key={index}>
                <p className="text-[#526477] leading-relaxed">
                  <span className="font-bold text-[#102A43]">{industry.name}</span> — {industry.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. WHY FREIGHT SYSTEMS */}
      <section className="py-16 px-6 md:px-12 bg-[#F3F6FA]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">{data.whyFreightSystems.title}</h2>
          <div className="space-y-6 text-[#526477] text-base md:text-[17px] leading-relaxed">
            {data.whyFreightSystems.points.map((point, index) => (
              <p key={index}>
                <span className="font-bold text-[#102A43]">{point.title}:</span> {point.description}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* 11. CONCLUSION */}
      <section className="py-16 px-6 md:px-12 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">{data.conclusion.title}</h2>
          <p className="text-[#526477] text-base md:text-[17px] leading-[1.8] text-justify mb-8">
            {data.conclusion.paragraph}
          </p>
          <button className="bg-[#FF6B00] hover:bg-[#e65c00] text-white font-bold py-3 px-8 rounded transition duration-300">
            Get an Instant Quote
          </button>
        </div>
      </section>

      {/* 12. FAQ SECTION (On-Click) */}
      <section className="py-16 px-6 md:px-12 bg-[#F3F6FA]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">FAQs</h2>
          
          <div className="space-y-4">
            {data.faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={index} className="border border-gray-200 bg-white rounded-lg overflow-hidden">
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

    </div>
  );
}