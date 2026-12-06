import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import projectData from '@/app/domesticData.json'; 

export default function DomesticInternationalPage() {
  return (
    <div className="w-full bg-white font-sans text-[#102A43]">
      
      {/* 1. HERO BANNER */}
      <section className="w-full relative pt-20 md:pt-24 bg-[#102A43]">
        <div className="relative w-full flex justify-center">
          <Image
            src="/domestic/domesticbaner.png"
            alt="Domestic and International Project Logistics Services"
            width={1920}
            height={800}
            className="w-full h-auto object-contain" 
            priority
          />
        </div>
      </section>

      {/* 2. INTRO */}
      <section className="w-full py-16 md:py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-[#102A43]">
            {projectData.projectLogistics.pageTitle}
          </h1>
          <h2 className="text-xl md:text-2xl font-semibold text-slate-600 mb-8">
            {projectData.projectLogistics.companyName}
          </h2>
          <div className="space-y-6 text-[#526477] text-base md:text-[17px] leading-relaxed text-justify">
            {projectData.projectLogistics.introParagraphs.map((para, index) => (
              <p key={index}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SERVICES */}
      <section className="w-full bg-slate-50 py-16 md:py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-10 text-[#102A43] text-center">
            {projectData.projectLogistics.sectionTitle}
          </h2>
          <div className="relative w-full h-[200px] md:h-[350px] lg:h-[450px] rounded-xl overflow-hidden mb-12 shadow-lg border border-gray-200">
            <Image
              src={projectData.projectLogistics.sectionBanner}
              alt="Project Logistics Services"
              fill
              className="object-cover object-center"
              sizes="100vw"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {projectData.projectLogistics.services.map((service, index) => (
              <div key={index} className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-100 flex flex-col hover:shadow-md transition-shadow">
                <div className="flex items-center gap-4 mb-4">
                  <span className="bg-[#102A43] text-white font-bold w-8 h-8 flex items-center justify-center rounded-full shrink-0">
                    {index + 1}
                  </span>
                  <h3 className="text-lg md:text-xl font-bold text-[#102A43] leading-snug">
                    {service.title}
                  </h3>
                </div>
                <p className="text-[#526477] text-sm md:text-[15px] leading-relaxed flex-1">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PHOTO GALLERY (NEW) */}
      <section className="w-full py-16 md:py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-10 text-[#102A43]">
            {projectData.projectLogistics.photoGallery.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectData.projectLogistics.photoGallery.items.map((photo, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden flex flex-col group">
                <div className="relative w-full h-64 overflow-hidden">
                  <Image src={photo.imageSrc} alt={photo.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 33vw" />
                </div>
                <div className="p-5 text-center bg-white border-t border-gray-50">
                  <h3 className="text-lg font-bold text-[#102A43]">{photo.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INDUSTRIES */}
      <section className="w-full bg-slate-50 py-16 md:py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-[#102A43] text-center">
            {projectData.projectLogistics.industries.title}
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {projectData.projectLogistics.industries.items.map((item, i) => (
              <li key={i} className="flex items-start text-[#526477] text-base bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                <span className="text-[#1677C8] mr-3 font-bold mt-0.5">✓</span>{item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. PROCESS */}
      <section className="w-full py-16 md:py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-10 text-[#102A43] text-center">
            {projectData.projectLogistics.process.title}
          </h2>
          <div className="space-y-6">
            {projectData.projectLogistics.process.steps.map((step, index) => (
              <div key={index} className="flex gap-4 items-start bg-white p-5 rounded-lg border border-gray-100 shadow-sm">
                <span className="bg-[#1677C8] text-white font-bold w-8 h-8 flex items-center justify-center rounded-full shrink-0 mt-1">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-xl font-bold text-[#102A43] mb-1">{step.title}</h3>
                  <p className="text-[#526477] text-base leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE US & COMMITMENT */}
      <section className="w-full bg-[#102A43] py-16 md:py-24 px-6 md:px-16 lg:px-24 text-white">
        <div className="max-w-5xl mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">{projectData.projectLogistics.whyChooseUs.title}</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {projectData.projectLogistics.whyChooseUs.items.map((item, i) => (
                <li key={i} className="flex items-start text-white text-base">
                  <span className="text-[#F28C28] mr-3 font-bold mt-0.5 text-lg">✓</span>{item}
                </li>
              ))}
            </ul>
          </div>
          <div className="border-t border-white/20 pt-10 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4 text-[#F28C28]">{projectData.projectLogistics.commitment.title}</h2>
            <p className="text-white/80 text-base md:text-lg leading-relaxed max-w-3xl mx-auto">{projectData.projectLogistics.commitment.text}</p>
          </div>
        </div>
      </section>

      {/* 8. CONTACT US */}
      <section className="w-full bg-white py-16 md:py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-4xl mx-auto text-center border-t border-gray-200 pt-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[#102A43] uppercase tracking-wide">
            {projectData.projectLogistics.contact.title}
          </h2>
          <p className="text-[#1677C8] text-xl md:text-2xl font-bold mb-4">
            {projectData.projectLogistics.contact.companyName}
          </p>
          <p className="text-[#526477] text-base md:text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
            {projectData.projectLogistics.contact.address}
          </p>
          <Link 
            href="/contact"
            className="inline-block bg-[#F28C28] hover:bg-[#d87a20] text-white px-10 py-4 rounded-md font-bold text-base transition-colors duration-300 uppercase tracking-wide shadow-md"
          >
            Get in Touch
          </Link>
        </div>
      </section>

    </div>
  );
}