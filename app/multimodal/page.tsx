"use client";

import React from 'react';
import Image from 'next/image';
import multimodalData from '@/app/multimodalData.json'; // Path check kar lena

export default function MultimodalPage() {
  const data = multimodalData;

  return (
    <div className="min-h-screen bg-white font-sans text-[#102A43]">
      
      {/* 1. HERO BANNER */}
      <section className="relative w-full h-[400px] md:h-[500px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={data.hero.imageSrc}
            alt={data.hero.title}
            fill
            className="object-cover object-top"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        <div className="relative z-10 container mx-auto px-4 md:px-8 max-w-8xl">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white tracking-wide mb-4">
            {data.hero.title}
          </h1>
          <p className="text-lg md:text-xl text-[#F28C28] font-semibold tracking-wide">
            {data.hero.subtitle}
          </p>
        </div>
      </section>

      {/* 2. INTRO SECTION */}
      <section className="w-full pt-10 pb-12 px-4 md:px-8 bg-white">
        <div className="max-w-8xl mx-auto">
          <div className="space-y-4 text-[#526477] text-base md:text-[17px] leading-relaxed text-justify">
            {data.hero.paragraphs.map((para, index) => (
              <p key={index}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      {/* 3. TYPES OF MULTIMODAL TRANSPORTATION */}
      <section className="w-full py-12 bg-slate-50 px-4 md:px-8">
        <div className="max-w-8xl mx-auto">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-8 text-[#102A43]">
            {data.types.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.types.list.map((type, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <h3 className="text-xl font-bold text-[#102A43] mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#F28C28]"></span>
                  {type.title}
                </h3>
                <ul className="space-y-2">
                  {type.points.map((point, i) => (
                    <li key={i} className="flex items-start text-[#526477] text-sm leading-relaxed">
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

      {/* 4. CAPABILITIES */}
      <section className="w-full py-12 bg-white px-4 md:px-8">
        <div className="max-w-8xl mx-auto">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-8 text-[#102A43]">
            {data.capabilities.title}
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.capabilities.items.map((item, index) => (
              <li key={index} className="flex items-start text-[#526477] text-base bg-slate-50 p-4 rounded-lg border border-gray-100">
                <span className="text-[#102A43] mr-2 font-bold mt-0.5">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. BENEFITS */}
      <section className="w-full py-12 bg-slate-50 px-4 md:px-8">
        <div className="max-w-8xl mx-auto">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-8 text-[#102A43]">
            {data.benefits.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.benefits.items.map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-[#102A43]">
                <h3 className="text-lg font-bold text-[#102A43] mb-2">{item.title}</h3>
                <p className="text-[#526477] leading-relaxed text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE US */}
      <section className="w-full py-12 bg-white px-4 md:px-8">
        <div className="max-w-8xl mx-auto">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-8 text-[#102A43]">
            {data.whyChooseUs.title}
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {data.whyChooseUs.points.map((point, index) => (
              <li key={index} className="flex items-start text-[#526477] text-base">
                <span className="text-[#102A43] mr-3 font-bold mt-0.5">✓</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. COMMITMENT & CTA */}
      <section className="w-full py-12 px-4 md:px-8 bg-white">
        <div className="max-w-8xl mx-auto">
          <div className="bg-[#102A43] text-white p-8 md:p-12 rounded-xl text-center shadow-lg">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">{data.commitment.title}</h2>
            <p className="text-white/80 text-base md:text-lg leading-relaxed mb-6 max-w-4xl mx-auto">
              {data.commitment.text}
            </p>
            <p className="text-[#F28C28] text-lg md:text-xl font-bold">
              {data.commitment.tagline}
            </p>
          </div>
        </div>
      </section>

      {/* 8. CONTACT SECTION */}
      <section className="w-full py-12 bg-slate-50 px-4 md:px-8 border-t border-gray-200">
        <div className="max-w-8xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#102A43]">
            {data.contact.title}
          </h2>
          <p className="text-[#102A43] text-xl font-bold mb-2">
            {data.contact.companyName}
          </p>
          <p className="text-[#526477] text-base md:text-lg leading-relaxed mb-4 max-w-2xl mx-auto">
            {data.contact.address}
          </p>
          <p className="text-[#102A43] font-semibold">
            Website: <a href={`https://${data.contact.website}`} target="_blank" rel="noopener noreferrer" className="text-[#F28C28] hover:underline">{data.contact.website}</a>
          </p>
        </div>
      </section>

    </div>
  );
}