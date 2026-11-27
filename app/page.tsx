// File: app/page.tsx

import Services from "./components/Services";
import About from "./components/About";
import VisionMission from "./components/VisionMission";
import ServiceCards from "./components/ServiceCards";
import IndustryExperience from "./components/Experience";
import WhyChooseUs from "./components/WhyChooseUs";
import ContactSection from "./components/ContactSection";
import GlobalNetwork from "./components/GlobalNetwork";

export default function Home() {
  return (
    <div className="w-full flex flex-col">
      
      {/* 1. HERO SECTION */}
      {/* Yahan 'relative z-30' add kiya hai taaki Hero section sabse upar rahe */}
      <div className="relative w-full flex flex-col justify-center overflow-visible z-30 pb-20 md:pb-28"> 
        
        {/* Background Video */}
        <div className="absolute inset-0 -z-10 w-full h-full overflow-hidden">
          <video
            src="/homevideo.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        {/* Content Above Video */}
        <div className="relative z-10 px-6 sm:px-12 md:px-20 pt-32 pb-16 md:pt-40 md:pb-24 min-h-[70vh] flex flex-col justify-center">
          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight mb-6 drop-shadow-lg">
              Your Global Trade &amp; <br className="hidden sm:block" /> Logistics Partner
            </h1>
            
            {/* Tracking Form */}
            <div className="flex flex-col sm:flex-row items-stretch max-w-2xl shadow-2xl overflow-hidden rounded-tl-[16px] rounded-br-[16px] bg-white/10 backdrop-blur-md border border-white/20 p-2 gap-2">
              <input 
                type="text" 
                placeholder="Enter Tracking Number" 
                className="w-full sm:w-[350px] px-5 py-3 text-white placeholder-gray-300 bg-transparent outline-none text-base font-medium"
              />
              <button className="bg-[#F28C28] text-white px-8 py-3 font-bold text-base hover:bg-[#d87a20] transition-colors whitespace-nowrap rounded-tl-[12px] rounded-br-[12px]">
                Track Shipment
              </button>
            </div>
          </div>
        </div>

        {/* 2. BOTTOM OVERLAPPING IMAGE (Overlap + Shadow + Z-Index Fix) */}
        {/* 'absolute' ki jagah relative wrapper diya hai taaki height adjust ho, aur z-50 se upar aaye */}
        <div className="absolute -bottom-16 sm:-bottom-24 left-0 right-0 w-full z-50 px-4 sm:px-8 md:px-20">
          <div className="max-w-7xl mx-auto">
            {/* Shadow add karne ke liye 'drop-shadow-2xl' use kiya hai jo exact image shape pe shadow daalta hai */}
            <img
              src="/overlapimage.png"
              alt="Freight Modes Overview"
              className="w-full h-auto object-contain select-none drop-shadow-[0_20px_30px_rgba(0,0,0,0.4)]"
            />
          </div>
        </div>
      </div>

      {/* Baki ka content jo image ke overlap hone ke baad aayega */}
      {/* Isme 'relative z-10' aur top padding 'pt-24' diya hai taaki image ke liye jagah bane */}
      <div className="relative z-10 pt-24 sm:pt-32 bg-white">
        <GlobalNetwork />
        <About />
        <IndustryExperience />
        <ServiceCards />
        <VisionMission />
        <WhyChooseUs />
      </div>

    </div>
  );
}