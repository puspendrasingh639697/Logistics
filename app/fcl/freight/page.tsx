

"use client"; // <-- Ye line sabse upar add karni hai

import Link from 'next/link';
import Image from 'next/image';
import fclData from "@/app/fclData.json";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { Suspense } from "react";
import 'swiper/css';
import 'swiper/css/navigation';

export default function FCLFreightPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#102A43]">

      {/* 1. TOP BANNER */}
      <div
        className="relative flex items-center justify-center h-[450px] md:h-[500px] w-full"
        style={{
          backgroundImage: "url('/fclcontainer.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <h1 className="relative z-10 text-4xl md:text-5xl lg:text-6xl font-bold text-white text-center px-4 drop-shadow-md">
          FCL Sea Freight Services
        </h1>
      </div>

      {/* 2. ABOUT US / WEBSITE CONTENT */}
      <section className="w-full pt-16 pb-12 px-6 md:px-12 lg:px-20 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] tracking-tight mb-3">
            FCL Sea Freight Services
          </h2>
          <h3 className="text-xl md:text-2xl font-semibold text-slate-700 tracking-tight mb-5">
            Continental Freight India Pvt. Ltd.
          </h3>
          <div className="w-20 h-1.5 bg-[#F28C28] mx-auto rounded-full mb-8"></div>
          
          <p className="text-slate-700 text-base md:text-[17px] leading-[1.8] text-justify md:text-center max-w-5xl mx-auto">
            {fclData.understanding.paragraph}
          </p>
        </div>
      </section>

      {/* 3. WELCOME / IMAGE BANNER SECTION */}
     <section className="w-full bg-white pb-16 md:pb-24 overflow-hidden">
  {/* Full-Width Image Banner */}
  <div className="w-full relative mb-12">
    <div className="relative w-full h-[300px] md:h-[450px] lg:h-[500px] bg-slate-100 overflow-hidden">
      <Image
        src={fclData.welcome.imageSrc}
        alt={fclData.welcome.imageAlt}
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
    </div>
  </div>

  {/* Bottom Content Area (Ekdum Left Aligned) */}
  {/* max-w-7xl hata diya, aur padding px-4/px-8 kar di taaki screen ke kinare se start ho */}
  <div className="w-full px-4 md:px-8 lg:px-12">
    <div className="w-full flex flex-col justify-start items-start text-left">
      
      <h3 className="text-xl md:text-2xl font-semibold mb-4 text-[#102A43] w-full">
        {fclData.welcome.subtitle}
      </h3>
      
      <p className="text-slate-700 text-base md:text-[17px] leading-[1.8] mb-8 text-left w-full">
        {fclData.welcome.paragraph}
      </p>

      <p className="text-[#102A43] font-bold text-base md:text-[17px] leading-relaxed mb-5 text-left w-full">
        Our services cover the complete shipping process, including:
      </p>

      {/* List grid */}
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-x-8 gap-y-4 text-slate-700 text-[15px] md:text-base leading-relaxed mb-8 text-left w-full">
        <li className="flex items-start gap-2.5">
          <span className="text-[#102A43] font-bold mt-0.5">✓</span> 
          <span>Factory and warehouse pickup.</span>
        </li>
        <li className="flex items-start gap-2.5">
          <span className="text-[#102A43] font-bold mt-0.5">✓</span> 
          <span>Export documentation & customs.</span>
        </li>
        <li className="flex items-start gap-2.5">
          <span className="text-[#102A43] font-bold mt-0.5">✓</span> 
          <span>Container booking and allocation.</span>
        </li>
        <li className="flex items-start gap-2.5">
          <span className="text-[#102A43] font-bold mt-0.5">✓</span> 
          <span>Container stuffing and loading.</span>
        </li>
        <li className="flex items-start gap-2.5">
          <span className="text-[#102A43] font-bold mt-0.5">✓</span> 
          <span>Port handling and terminal operations.</span>
        </li>
        <li className="flex items-start gap-2.5">
          <span className="text-[#102A43] font-bold mt-0.5">✓</span> 
          <span>International ocean freight.</span>
        </li>
        <li className="flex items-start gap-2.5">
          <span className="text-[#102A43] font-bold mt-0.5">✓</span> 
          <span>Destination port handling.</span>
        </li>
        <li className="flex items-start gap-2.5">
          <span className="text-[#102A43] font-bold mt-0.5">✓</span> 
          <span>Import customs clearance.</span>
        </li>
        <li className="flex items-start gap-2.5 lg:col-span-1 sm:col-span-2">
          <span className="text-[#102A43] font-bold mt-0.5">✓</span> 
          <span>Final-mile transportation and door delivery.</span>
        </li>
      </ul>

      {/* Highlight Box */}
      <div className="w-full bg-[#102A43] border-l-4 border-[#F28C28] p-5 rounded-r-lg mb-8 shadow-sm">
        <p className="font-medium text-white text-[15px] md:text-base leading-relaxed">
          From pickup to final delivery, we manage your FCL shipment with professional coordination and global reach.
        </p>
      </div>

     

    </div>
  </div>
</section>    

    <section className="w-full pt-0 pb-14 md:pb-20 px-4 md:px-8 lg:px-12 bg-white -mt-6 md:-mt-8">
  <div className="w-full">
    {/* Heading Center Align */}
    <div className="mb-8 text-center w-full">
      <h2 className="text-2xl md:text-4xl font-bold mb-3 text-[#0F172A] tracking-tight">
        Types of FCL Shipping Containers We Offer
      </h2>
      <p className="text-slate-600 text-sm md:text-base leading-relaxed max-w-4xl mx-auto">
        We arrange different types of shipping containers according to cargo size, weight, volume, handling requirements and transportation conditions.
      </p>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 w-full">
      {fclData.advantages.map((adv, index) => (
        <article
          key={index}
          className="group bg-white rounded-xl shadow-xs hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 overflow-hidden border border-slate-200/90 hover:border-[#F28C28]/40 flex flex-col"
        >
          <div className="relative w-full h-52 bg-slate-100 overflow-hidden shrink-0">
            <Image
              src={adv.imageSrc}
              alt={adv.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>

          <div className="p-4 sm:p-5 flex-1 flex flex-col">
            <h3 className="text-lg font-bold mb-2 text-[#0F172A] leading-snug line-clamp-1">
              {adv.title}
            </h3>

            <p className="text-slate-600 text-sm leading-relaxed mb-4 line-clamp-3">
              {adv.paragraph}
            </p>

            {adv.specs && adv.specs.length > 0 && (
              <div className="mt-auto pt-3 border-t border-slate-100">
                <ul className="space-y-1.5 text-slate-700 text-xs sm:text-[13px]">
                  {adv.specs.map((spec, specIndex) => (
                    <li key={specIndex} className="flex items-start gap-2">
                      <span className="text-[#F28C28] mt-0.5 font-bold shrink-0">
                        ▪
                      </span>
                      <span className="leading-snug line-clamp-2">{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </article>
      ))}
    </div>
  </div>
</section>

    <section className="w-full pt-0 pb-16 md:pb-24 px-6 md:px-12 lg:px-20 bg-white -mt-6 md:-mt-8">
  <div className="max-w-8xl mx-auto">
    <h2 className="text-3xl md:text-4xl font-bold mb-3 text-[#102A43]">
      {fclData.containerTypes.title}
    </h2>
    <p className="text-slate-700 text-base md:text-[17px] leading-relaxed mb-6">
      {fclData.containerTypes.intro}
    </p>

    <div className="overflow-x-auto bg-white rounded-lg shadow-md border border-gray-200">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-[#102A43] text-white text-sm md:text-base">
            <th className="py-4 px-6 font-semibold">Container type</th>
            <th className="py-4 px-6 font-semibold">Internal dimensions (L × W × H)</th>
            <th className="py-4 px-6 font-semibold">Volume</th>
            <th className="py-4 px-6 font-semibold">Approx. payload</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 text-slate-800 text-sm md:text-base">
          {fclData.containerTypes.table.map((row, index) => (
            <tr key={index} className="hover:bg-slate-50 transition-colors">
              <td className="py-3.5 px-6 font-semibold text-[#102A43]">{row.type}</td>
              <td className="py-3.5 px-6">{row.dimensions}</td>
              <td className="py-3.5 px-6">{row.volume}</td>
              <td className="py-3.5 px-6">{row.payload}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <p className="text-slate-600 text-sm leading-relaxed mt-4">
      {fclData.containerTypes.note}
    </p>
  </div>
</section>

    {/* 6. INDUSTRIES SECTION */}
<section className="w-full pb-16 md:pb-24 pt-0 -mt-6 md:-mt-10 px-4 md:px-8 lg:px-12">
  <div className="w-full text-left">
    {/* Heading */}
    <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mb-6">
      FCL Shipping Services for All Industries
    </h2>

    {/* Images Grid */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 w-full">
      {fclData.expertise.slice(0, 3).map((item, index) => (
        <div
          key={index}
          className="relative w-full h-56 md:h-64 rounded-sm overflow-hidden shadow-md border border-gray-200"
        >
          <Image
            src={item.imageSrc}
            alt={item.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover object-center"
          />
        </div>
      ))}
    </div>

    {/* Text Content */}
    <div className="space-y-4 w-full text-left">
      <p className="text-[#102A43] font-semibold text-lg md:text-xl leading-relaxed">
        {fclData.industriesHeading}
      </p>
      <ol className="list-decimal pl-6 space-y-2 text-slate-800 text-base md:text-[17px] leading-relaxed">
        {fclData.industries.map((industry, index) => (
          <li key={index}>{industry}</li>
        ))}
      </ol>
    </div>
  </div>
</section>

<section className="w-full bg-white pt-0 pb-16 md:pb-24 -mt-10 md:-mt-16">
  <div className="w-full">
    
    {/* Intro Heading & Text - Center aligned with padding so text doesn't touch edges */}
    <div className="text-center mb-12 px-4 md:px-12">
      <h2 className="text-3xl md:text-5xl font-bold mb-4 text-[#102A43]">
        {fclData.future.title}
      </h2>
      <p className="text-slate-700 text-base md:text-[17px] leading-relaxed max-w-4xl mx-auto">
        {fclData.future.intro}
      </p>
    </div>

    {/* Slider Section - Full width, images bigger height */}
    <div className="mb-16 relative w-full">
      <Suspense fallback={<div className="w-full h-64 rounded-md bg-slate-100" />}>
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={10} // Space between slides thoda kam kiya taaki images badi lage
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          breakpoints={{
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
          className="pb-12 w-full"
        >
          {fclData.future.images.map((img, index) => (
            <SwiperSlide key={index}>
              {/* Image height badhayi (h-72 md:h-[400px]) taaki badi dikhe */}
              <div className="relative w-full h-64 sm:h-72 md:h-[400px] overflow-hidden shadow-md group">
                <Image
                  src={img}
                  alt={`FCL Door-to-Door Shipping ${index + 1}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </Suspense>
    </div>

    {/* Process Section - Padding added here so text doesn't touch edges */}
    <div className="text-center mb-10 px-4 md:px-12">
      <h3 className="text-2xl md:text-4xl font-bold text-[#102A43]">
        {fclData.future.processHeading}
      </h3>
    </div>

   {/* Flexbox use kiya taaki 7th card ke baad wala gap center mein aaye */}
<div className="flex flex-wrap justify-center gap-6 w-full px-4 md:px-12">
  {[
    { 
      img: "/ecomars/export.png", 
      title: "Export", 
      paragraph: "Comprehensive export logistics and documentation solutions." 
    },
    { 
      img: "/ecomars/journey.png", 
      title: "Journey", 
      paragraph: "End-to-end tracking and management of your cargo's journey." 
    },
    { 
      img: "/ecomars/loading.png", 
      title: "Loading", 
      paragraph: "Efficient and secure loading processes for all cargo types." 
    },
    { 
      img: "/ecomars/pickup-truck.png", 
      title: "Pickup Truck", 
      paragraph: "Reliable first-mile pickup services right from your doorstep." 
    },
    { 
      img: "/ecomars/ports.png", 
      title: "Ports", 
      paragraph: "Seamless port handling and customs clearance procedures." 
    }, 
    { 
      img: "/ecomars/prioritization.png", 
      title: "Prioritization", 
      paragraph: "Strategic prioritization to meet your critical delivery timelines." 
    },
    { 
      img: "/ecomars/targeting.png", 
      title: "Targeting", 
      paragraph: "Precision targeting for optimized routing and reduced transit times." 
    }
  ].map((step, index) => (
    <div
      key={index}
      // 1. Background color ko dark navy (#102A43) kar diya
      // 2. Border ko hata kar shadow thoda dark kiya
      className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)] bg-[#102A43] rounded-sm shadow-lg shadow-[#102A43]/20 flex flex-col items-start overflow-hidden group border border-slate-700"
    >
      {/* Image Container */}
      {/* Image ka background bhi thoda dark kiya taaki icons blend ho */}
      <div className="relative w-full h-48 md:h-56 overflow-hidden bg-slate-800/50"> 
        <Image
          src={step.img}
          alt={step.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          // Icons ko white dikhane ke liye filter use kiya (agar aapke icons black hain toh)
          // Agar aapke icons pehle se white hain toh 'invert' hata dein
          className="object-contain p-4 transition-transform duration-500 group-hover:scale-110 invert opacity-80 group-hover:opacity-100" 
        />
       
      </div>

      {/* Text Content */}
      {/* Text Color ko White aur border-top ko light slate kar diya */}
      <div className="p-6 flex flex-col items-start border-t border-slate-700 w-full">
        <h4 className="text-xl font-bold mb-2 text-white">{step.title}</h4>
        <p className="text-slate-300 text-[15px] leading-relaxed">
          {step.paragraph}
        </p>
      </div>
    </div>
  ))}
</div>
  </div>
</section>


      {/* 8. WORLDWIDE NETWORK SECTION */}
<section className="w-full bg-white border-t border-gray-100">
  {/* Banner Image */}
  <div className="relative w-full h-64 md:h-96">
    <Image
      src={fclData.worldwide.bannerImage}
      alt={fclData.worldwide.title}
      fill
      sizes="100vw"
      className="object-cover"
    />
    <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
      <h2 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold text-center px-6">
        {fclData.worldwide.title}
      </h2>
    </div>
  </div>

  <div className="py-16 md:py-24 px-4 md:px-8 lg:px-12 bg-white">
  <div className="w-full text-left">
    {/* Intro Paragraph */}
    <p className="text-slate-600 text-base md:text-[17px] leading-[1.8] mb-8">
      {fclData.worldwide.intro}
    </p>

    {/* Support Text */}
   <p className="text-slate-600 text-base md:text-[17px] leading-[1.7] mb-5 font-semibold line-clamp-2">
  {fclData.worldwide.supportText}
</p>
    {/* Regions List - Single Column */}
    <ul className="grid grid-cols-1 gap-y-3 mb-10 text-slate-600 text-base md:text-[17px] leading-[1.8]">
      {fclData.worldwide.regions.map((region, index) => (
        <li key={index} className="flex items-center gap-2.5">
          <span className="text-[#102A43] font-bold">▪</span>
          <span>{region}</span>
        </li>
      ))}
    </ul>

    {/* Focus Text */}
    <p className="text-slate-600 text-base md:text-[17px] leading-[1.8] mb-12">
      {fclData.worldwide.focusText}
    </p>

    {/* Why Choose Section */}
    <div className="border-t border-slate-200 pt-10">
      <h3 className="text-2xl md:text-3xl font-bold mb-8 text-slate-700">
        {fclData.worldwide.whyChooseHeading}
      </h3>

      <ul className="grid grid-cols-1 gap-y-4">
        {fclData.worldwide.whyChoosePoints.map((point, index) => (
          <li
            key={index}
            className="flex items-start gap-3 text-slate-600 text-base md:text-[17px] leading-relaxed"
          >
            <span className="text-[#102A43] font-bold mt-1 shrink-0">✓</span>
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </div>
  </div>
</div>
</section>

<section className="w-full bg-white pt-0 pb-16 md:pb-24 -mt-8 md:-mt-12">
  
  <div className="w-full mx-auto">
    
    {/* Text Heading & Intro */}
    <div className="text-center mb-10 px-2 md:px-10">
      <h2 className="text-3xl md:text-4xl font-bold mb-3 text-[#102A43]">
        {fclData.operationsGallery.heading}
      </h2>
      <p className="text-slate-600 text-base md:text-[17px] leading-relaxed max-w-3xl mx-auto">
        {fclData.operationsGallery.intro}
      </p>
    </div>

    {/* Grid Section - Padding badha di hai (px-6 md:px-12) taaki screen ke kinaron se gap aaye */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 w-full px-6 md:px-14 lg:px-10">
      {fclData.operationsGallery.images.map((item, index) => (
        <div
          key={index}
          className="group w-full rounded-sm overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300"
        >
          {/* Image wrapper - Height aur badha di (h-80) taaki images badi dikhein */}
          <div className="relative w-full h-64 md:h-80 overflow-hidden">
            <Image
              src={item.src}
              alt={item.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          {/* Title BELOW image */}
          <div className="px-5 py-4 bg-[#102A43] ">
            <h3 className="text-white text-lg font-semibold">
              {item.title}
            </h3>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

   <section className="w-full bg-white pt-0 pb-16 md:pb-24 px-4 md:px-8 lg:px-10 -mt-8 md:-mt-12">
  <div className="w-full text-left">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full">
      
      {/* Left Side: Image */}
      <div className="relative w-full h-64 md:h-[380px] rounded-md overflow-hidden shadow-sm border border-slate-200/90">
        <Image
          src={fclData.requestQuote.bannerImage}
          alt={fclData.requestQuote.heading}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover object-center"
        />
      </div>

      {/* Right Side: Content */}
      <div className="w-full text-left">
        <h2 className="text-2xl md:text-4xl font-bold mb-3 text-slate-700 tracking-tight">
          {fclData.requestQuote.heading}
        </h2>

        <h3 className="text-lg md:text-xl font-semibold mb-4 text-slate-600">
          {fclData.requestQuote.subheading}
        </h3>

        <p className="text-slate-600 text-base md:text-[17px] leading-[1.75] mb-4">
          {fclData.requestQuote.paragraph}
        </p>

        <p className="text-slate-600 text-base md:text-[17px] leading-[1.75] mb-6">
          {fclData.requestQuote.ctaText}
        </p>


        
      </div>
    </div>
  </div>
</section>

    </div>
  );
}


