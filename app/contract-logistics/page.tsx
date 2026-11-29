"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import contractData from '@/app/contractLogisticsData.json'; // Path check kar lena

export default function ContractLogisticsPage() {
  const data = contractData;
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
            src="/Contract.png" 
            alt="Contract Logistics"
            fill
            className="object-cover object-[center_60%]"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative z-10 container mx-auto px-6 md:px-12 max-w-7xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-wide">
            Contract Logistics
          </h1>
        </div>
      </section>

      {/* 2. UNDERSTANDING SECTION */}
      <section className="py-16 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">{data.understanding.title}</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="relative w-full h-[400px] md:h-[500px] rounded-lg overflow-hidden shadow-lg">
              <Image
                src={data.understanding.imageSrc}
                alt={data.understanding.imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="space-y-6 text-[#526477] text-base md:text-[17px] leading-[1.8] text-justify">
              {data.understanding.paragraphs.map((para, index) => (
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
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* 4. ADVANTAGES (6 Cards) */}
      <section className="py-16 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">{data.advantages.title}</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.advantages.list.map((adv, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col border border-gray-100">
                <div className="relative w-full h-48">
                  <Image
                    src={adv.imageSrc}
                    alt={adv.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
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

      {/* 5. FUTURE SECTION (4 Cards alternating) */}
      <section className="py-16 px-6 md:px-12 bg-[#F3F6FA]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">{data.future.title}</h2>
          <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-12 max-w-4xl mx-auto text-center">
            {data.future.intro}
          </p>

          <div className="space-y-16">
            {data.future.cards.map((card, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={index} className={`flex flex-col lg:flex-row items-center gap-12 ${isEven ? '' : 'lg:flex-row-reverse'}`}>
                  <div className="w-full lg:w-1/2 relative h-[300px] md:h-[400px] rounded-lg overflow-hidden shadow-lg">
                    <Image
                      src={card.imageSrc}
                      alt={card.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                  <div className="w-full lg:w-1/2 space-y-4">
                    <h3 className="text-2xl font-bold text-[#102A43]">{card.title}</h3>
                    <p className="text-[#526477] text-base leading-[1.8] text-justify">
                      {card.paragraph}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. CHALLENGES */}
      <section className="py-16 px-6 md:px-12 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">{data.challenges.title}</h2>
          <p className="text-[#526477] text-base md:text-[17px] leading-[1.8] text-justify">
            {data.challenges.paragraph}
          </p>
        </div>
      </section>

      {/* 7. WHAT IS 3PL */}
      <section className="py-16 px-6 md:px-12 bg-[#F3F6FA]">
        <div className="max-w-4xl mx-auto">
          <div className="w-16 h-1.5 bg-[#1677C8] mb-6"></div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">{data.whatIs3PL.title}</h2>
          <div className="space-y-6 text-[#526477] text-base md:text-[17px] leading-[1.8]">
            {data.whatIs3PL.paragraphs.map((para, index) => (
              <p key={index}>{para}</p>
            ))}
          </div>
          <div className="mt-8 space-y-4">
            {data.whatIs3PL.comparison.map((item, index) => (
              <div key={index} className="flex gap-2">
                <span className="font-bold text-[#102A43] min-w-[180px]">{item.type}:</span>
                <span className="text-[#526477]">{item.description}</span>
              </div>
            ))}
          </div>
          <p className="mt-6 text-[#526477] text-sm italic">{data.whatIs3PL.note}</p>
        </div>
      </section>

      {/* 8. INFRASTRUCTURE */}
      <section className="py-16 px-6 md:px-12 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">{data.infrastructure.title}</h2>
          <p className="text-[#526477] text-base md:text-[17px] leading-[1.8] mb-8">{data.infrastructure.paragraph}</p>
          <ul className="list-disc pl-5 space-y-3 text-[#526477] mb-8">
            {data.infrastructure.features.map((feature, index) => (
              <li key={index} className="leading-relaxed">{feature}</li>
            ))}
          </ul>
          <p className="text-[#526477] text-sm italic">{data.infrastructure.footer}</p>
        </div>
      </section>

      {/* 9. SERVICES */}
      <section className="py-16 px-6 md:px-12 bg-[#F3F6FA]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">{data.services.title}</h2>
          <div className="space-y-6">
            {data.services.list.map((service, index) => (
              <div key={index}>
                <h4 className="text-lg font-bold text-[#102A43] mb-2">{service.title}</h4>
                <p className="text-[#526477] leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. VALUE ADDED SERVICES */}
      <section className="py-16 px-6 md:px-12 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{data.valueAdded.title}</h2>
          <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-8">{data.valueAdded.intro}</p>
          <div className="space-y-6">
            {data.valueAdded.list.map((item, index) => (
              <div key={index}>
                <h4 className="text-lg font-bold text-[#102A43] mb-2">{item.title}</h4>
                <p className="text-[#526477] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. TECHNOLOGY */}
      <section className="py-16 px-6 md:px-12 bg-[#F3F6FA]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">{data.technology.title}</h2>
          <div className="space-y-6">
            {data.technology.list.map((tech, index) => (
              <div key={index}>
                <h4 className="text-lg font-bold text-[#102A43] mb-2">{tech.title}</h4>
                <p className="text-[#526477] leading-relaxed">{tech.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. INDUSTRIES */}
      <section className="py-16 px-6 md:px-12 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{data.industries.title}</h2>
          <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-8">{data.industries.intro}</p>
          <div className="space-y-6">
            {data.industries.list.map((ind, index) => (
              <div key={index}>
                <h4 className="text-lg font-bold text-[#102A43] mb-2">{ind.title}</h4>
                <p className="text-[#526477] leading-relaxed">{ind.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 13. CERTIFICATIONS */}
      <section className="py-16 px-6 md:px-12 bg-[#F3F6FA]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{data.certifications.title}</h2>
          <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-6">{data.certifications.intro}</p>
          <ul className="list-disc pl-5 space-y-2 text-[#526477] mb-6">
            {data.certifications.list.map((cert, index) => (
              <li key={index}>{cert}</li>
            ))}
          </ul>
          <p className="text-[#526477] text-sm italic">{data.certifications.footer}</p>
        </div>
      </section>

      {/* 14. SUSTAINABILITY */}
      <section className="py-16 px-6 md:px-12 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{data.sustainability.title}</h2>
          <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-6">{data.sustainability.intro}</p>
          <div className="space-y-4 text-[#526477] leading-relaxed">
            {data.sustainability.paragraphs.map((para, index) => (
              <p key={index}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      {/* 15. CONCLUSION */}
      <section className="py-16 px-6 md:px-12 bg-[#F3F6FA]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">{data.conclusion.title}</h2>
          <p className="text-[#526477] text-base md:text-[17px] leading-[1.8] text-justify mb-8">
            {data.conclusion.paragraph}
          </p>
          <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded transition duration-300">
            Request a Quote
          </button>
        </div>
      </section>

      {/* 16. FAQ (On-Click) */}
      <section className="py-16 px-6 md:px-12 bg-white">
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