"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import servicesData from '@/app/servicesData.json'; // Path check kar lena

// TypeScript Types define karein
type ServiceDetail = {
  title: string;
  image: string;
  paragraphs: string[];
  ourServices: string[];
  ourAdvantage: string[];
};

type ServicesDataType = {
  sidebarItems: string[];
  services: {
    [key: string]: ServiceDetail;
  };
};

export default function ServicesPage() {
  // Data ko type cast karein
  const data = servicesData as ServicesDataType;
  
  // Sidebar ka state
  const [activeTab, setActiveTab] = useState<string>(data.sidebarItems[0]);

  const currentData = data.services[activeTab];

  // Agar data na mile toh error se bachne ke liye check
  if (!currentData) {
    return <div className="text-center py-20 text-red-600">Service data not found.</div>;
  }

  return (
    <div className="min-h-screen bg-white font-sans text-[#102A43]">
      
      {/* 1. TOP HERO BANNER */}
      <section className="relative w-full h-[400px] md:h-[500px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/blog2.webp"
            alt="Our Services Banner"
            fill
            className="object-cover object-center"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        <div className="relative z-10 container mx-auto px-6 md:px-12 max-w-7xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-wide mb-4">
            Our Services
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-3xl">
            Explore our comprehensive suite of freight forwarding services, meticulously designed to handle logistics complexities
          </p>
        </div>
      </section>

      {/* 2. MAIN CONTENT (Sidebar + JSON Data) */}
      <div className="pt-10 pb-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="flex flex-col lg:flex-row gap-8">
            
            {/* LEFT SIDEBAR */}
            <div className="w-full lg:w-1/4">
              <div className="bg-white rounded shadow-sm border border-gray-200 p-6 sticky top-10">
                <h3 className="text-xl font-semibold mb-4 text-gray-600">Services</h3>
                <div className="w-12 h-0.5 bg-gray-400 mb-6"></div>
                <ul className="space-y-1">
                  {data.sidebarItems.map((item: string) => (
                    <li key={item}>
                      <button
                        onClick={() => setActiveTab(item)}
                        className={`w-full text-left px-2 py-2.5 rounded text-[15px] font-medium transition-colors ${
                          activeTab === item 
                            ? 'text-[#102A43] font-bold bg-gray-50' 
                            : 'text-gray-500 hover:text-[#102A43] hover:bg-gray-50'
                        }`}
                      >
                        {item}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* RIGHT CONTENT AREA (JSON Data) */}
            <div className="w-full lg:w-3/4">
              <div className="bg-white rounded shadow-sm border border-gray-200 p-6 md:p-10">
                
                <div className="relative w-full h-[300px] md:h-[400px] mb-8 rounded-lg overflow-hidden">
                  <Image
                    src={currentData.image}
                    alt={currentData.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 75vw"
                  />
                </div>

                <h1 className="text-3xl md:text-4xl font-bold mb-6">{currentData.title}</h1>

                <div className="space-y-4 text-gray-600 text-[15px] md:text-[16px] leading-relaxed mb-10">
                  {currentData.paragraphs.map((para: string, index: number) => (
                    <p key={index}>{para}</p>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
                  
                  <div>
                    <h2 className="text-2xl font-bold mb-6">Our Services</h2>
                    <ul className="space-y-3">
                      {currentData.ourServices.map((service: string, index: number) => (
                        <li key={index} className="flex items-start gap-3">
                          <div className="mt-0.5 flex-shrink-0 w-5 h-5 bg-[#ea2b33] rounded-full flex items-center justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="white" className="w-3 h-3">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                            </svg>
                          </div>
                          <span className="text-gray-700 text-[15px]">{service}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold mb-6">Our Advantage</h2>
                    <ul className="space-y-3">
                      {currentData.ourAdvantage.map((adv: string, index: number) => (
                        <li key={index} className="flex items-start gap-3">
                          <div className="mt-0.5 flex-shrink-0 w-5 h-5 bg-[#ea2b33] rounded-full flex items-center justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="white" className="w-3 h-3">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                            </svg>
                          </div>
                          <span className="text-gray-700 text-[15px]">{adv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

                <Link href="/contact" className="inline-block bg-[#ea2b33] hover:bg-red-700 text-white font-semibold py-3 px-8 rounded transition duration-300">
                  Learn More &gt;&gt;
                </Link>

              </div>
            </div>

          </div>
        </div>
      </div>

      {/* 3. INDUSTRY & TECHNOLOGY SOLUTIONS (Neeche ke 2 Boxes) */}
      <section className="w-full flex flex-col md:flex-row h-auto md:h-[400px]">
        
        {/* Industry Solutions Box */}
        <div className="w-full md:w-1/2 bg-[#111111] flex flex-col justify-center px-10 md:px-20 py-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Industry<br />Solutions
          </h2>
          <Link href="/industries" className="bg-[#ea2b33] hover:bg-red-700 text-white font-medium py-3 px-8 w-max transition-colors">
            Learn More
          </Link>
        </div>

        {/* Technology Solutions Box */}
        <div className="w-full md:w-1/2 bg-[#444444] flex flex-col justify-center px-10 md:px-20 py-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Technology<br />Solutions
          </h2>
          <Link href="/technology" className="bg-[#ea2b33] hover:bg-red-700 text-white font-medium py-3 px-8 w-max transition-colors">
            Learn More
          </Link>
        </div>

      </section>

    </div>
  );
}