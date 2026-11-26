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
        
        {/* Left Side: Tabs (PDF ke content ke hisaab se) */}
        <div className="w-full lg:w-1/2 flex flex-col space-y-6 cursor-pointer pt-4">
          
          <h2 
            onClick={() => setActiveTab("vision")}
            className={`text-4xl md:text-5xl font-bold transition-colors duration-300 ${
              activeTab === "vision" ? "text-white" : "text-gray-500 hover:text-gray-300"
            }`}
          >
            Our Vision
          </h2>
          
          <h2 
            onClick={() => setActiveTab("mission")}
            className={`text-4xl md:text-5xl font-bold transition-colors duration-300 ${
              activeTab === "mission" ? "text-white" : "text-gray-500 hover:text-gray-300"
            }`}
          >
            Our Mission
          </h2>

          <h2 
            onClick={() => setActiveTab("philosophy")}
            className={`text-4xl md:text-5xl font-bold transition-colors duration-300 ${
              activeTab === "philosophy" ? "text-white" : "text-gray-500 hover:text-gray-300"
            }`}
          >
            Our Philosophy
          </h2>

          <h2 
            onClick={() => setActiveTab("approach")}
            className={`text-4xl md:text-5xl font-bold transition-colors duration-300 ${
              activeTab === "approach" ? "text-white" : "text-gray-500 hover:text-gray-300"
            }`}
          >
            Professional Approach
          </h2>

        </div>

        {/* Right Side: Content */}
        <div className="w-full lg:w-1/2 pt-4">
          
          {/* 1. VISION */}
          {activeTab === "vision" && (
            <div className="animate-fade-in">
              <h3 className="text-xl md:text-2xl font-medium text-white mb-6 leading-relaxed">
                To become a trusted logistics and foreign trade partner, connecting businesses with markets and opportunities in India and around the world.
              </h3>
            </div>
          )}

          {/* 2. MISSION */}
          {activeTab === "mission" && (
            <div className="animate-fade-in">
              <ul className="text-lg text-gray-300 space-y-4 list-disc pl-5 marker:text-[#e5272c]">
                <li>Deliver reliable, responsive and cost-conscious logistics solutions.</li>
                <li>Simplify domestic and international transportation and trade processes.</li>
                <li>Support customers with sourcing, procurement and shipment coordination.</li>
                <li>Build dependable relationships with customers, suppliers and logistics partners.</li>
                <li>Promote transparency, service quality and continuous improvement.</li>
              </ul>
            </div>
          )}

          {/* 3. PHILOSOPHY */}
          {activeTab === "philosophy" && (
            <div className="animate-fade-in space-y-4">
              <h3 className="text-xl font-bold text-white mb-2">We don't believe in one-size-fits-all logistics.</h3>
              <p className="text-lg text-gray-300 leading-relaxed">
                We believe every business deserves a logistics partner who understands its industry, products, operational challenges and specific requirements.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                At Continental Freight India Pvt. Ltd., we combine experienced professionals, industry knowledge and customized solutions to help Indian and overseas businesses move forward with confidence.
              </p>
            </div>
          )}

          {/* 4. PROFESSIONAL APPROACH */}
          {activeTab === "approach" && (
            <div className="animate-fade-in">
              <p className="text-lg text-gray-300 mb-4 leading-relaxed">
                Our team understands that every industry has different logistics, procurement and supply chain challenges. With our practical industry knowledge and professional expertise, we carefully understand each customer's requirements and develop customized logistics and trade solutions.
              </p>
              <h3 className="text-xl font-bold text-white mb-4">We focus on:</h3>
              <ul className="text-lg text-gray-300 space-y-3 list-disc pl-5 marker:text-[#e5272c]">
                <li>Understanding customer and industry requirements.</li>
                <li>Planning efficient domestic and international logistics.</li>
                <li>Managing procurement and supplier coordination.</li>
                <li>Coordinating customs, DGFT and foreign trade requirements.</li>
                <li>Handling project cargo and specialized transportation.</li>
                <li>Providing cost-effective and reliable supply chain solutions.</li>
              </ul>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}