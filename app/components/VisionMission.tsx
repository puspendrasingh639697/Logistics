// File: app/components/VisionMission.tsx

"use client";

import { useState } from "react";
import Image from "next/image";

export default function VisionMission() {
  const [activeTab, setActiveTab] = useState("vision");

  return (
    <div className="relative w-full py-24 px-8 md:px-20 overflow-hidden">
      
      {/* Background Image Container */}
      <div className="absolute inset-0 -z-10 w-full h-full">
        <Image
          src="/servies1.png" 
          alt="Services Background"
          fill
          className="object-cover object-center"
        />
        {/* Dark Overlay taki text padhne mein aaye */}
        <div className="absolute inset-0 bg-[#0a0f12]/80"></div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-start">
        
        {/* Left Side: Tabs */}
        <div className="w-full lg:w-1/2 flex flex-col space-y-8 cursor-pointer pt-4">
          <h2 
            onClick={() => setActiveTab("vision")}
            className={`text-5xl md:text-6xl font-bold transition-colors duration-300 ${
              activeTab === "vision" ? "text-white" : "text-gray-500 hover:text-gray-300"
            }`}
          >
            Vision
          </h2>
          <h2 
            onClick={() => setActiveTab("mission")}
            className={`text-5xl md:text-6xl font-bold transition-colors duration-300 ${
              activeTab === "mission" ? "text-white" : "text-gray-500 hover:text-gray-300"
            }`}
          >
            Mission
          </h2>
          <h2 
            onClick={() => setActiveTab("values")}
            className={`text-5xl md:text-6xl font-bold transition-colors duration-300 ${
              activeTab === "values" ? "text-white" : "text-gray-500 hover:text-gray-300"
            }`}
          >
            Core Values
          </h2>
        </div>

        {/* Right Side: Content */}
        <div className="w-full lg:w-1/2 pt-4">
          {activeTab === "vision" && (
            <div className="animate-fade-in">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-6 leading-snug">
                Freight Systems will constantly exceed customer expectations by providing innovative logistics solutions
              </h3>
            </div>
          )}

          {activeTab === "mission" && (
            <div className="animate-fade-in">
              <h3 className="text-2xl font-bold text-white mb-6">
                Freight Systems is committed to:
              </h3>
              <ul className="text-lg text-gray-300 space-y-4 list-disc pl-5 marker:text-[#e5272c]">
                <li>Creating customized solutions</li>
                <li>Investing in people and technology</li>
                <li>Maintaining 100% statutory and regulatory compliance</li>
                <li>Delivering results</li>
                <li>Providing end-to-end supply chain solutions through an efficient global network</li>
              </ul>
            </div>
          )}

          {activeTab === "values" && (
            <div className="animate-fade-in">
              <h3 className="text-2xl font-bold text-white mb-6">
                Our Core Values are:
              </h3>
              <ul className="text-lg text-gray-300 space-y-4 list-disc pl-5 marker:text-[#e5272c]">
                <li>Outcome Focused</li>
                <li>Respect and Integrity</li>
                <li>Innovation</li>
                <li>Customer Experience</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}