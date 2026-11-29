// // File: app/page.tsx

// import Services from "./components/Services";
// import About from "./components/About";
// import VisionMission from "./components/VisionMission";
// import ServiceCards from "./components/ServiceCards";
// import IndustryExperience from "./components/Experience";
// import WhyChooseUs from "./components/WhyChooseUs";
// import ContactSection from "./components/ContactSection";
// import GlobalNetwork from "./components/GlobalNetwork";

// export default function Home() {
//   return (
//     <div className="w-full flex flex-col">
      
//       {/* 1. HERO SECTION */}
//       {/* Yahan 'relative z-30' add kiya hai taaki Hero section sabse upar rahe */}
//       <div className="relative w-full flex flex-col justify-center overflow-visible z-30 pb-20 md:pb-28"> 
        
//         {/* Background Video */}
//         <div className="absolute inset-0 -z-10 w-full h-full overflow-hidden">
//           <video
//             src="/homevideo.mp4"
//             autoPlay
//             loop
//             muted
//             playsInline
//             preload="auto"
//             className="w-full h-full object-cover object-center"
//           />
//           <div className="absolute inset-0 bg-black/40"></div>
//         </div>

//         {/* Content Above Video */}
//         <div className="relative z-10 px-6 sm:px-12 md:px-20 pt-32 pb-16 md:pt-40 md:pb-24 min-h-[70vh] flex flex-col justify-center">
//           <div className="max-w-3xl">
//             <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight mb-6 drop-shadow-lg">
//               Your Global Trade &amp; <br className="hidden sm:block" /> Logistics Partner
//             </h1>
            
//             {/* Tracking Form */}
//             <div className="flex flex-col sm:flex-row items-stretch max-w-2xl shadow-2xl overflow-hidden rounded-tl-[16px] rounded-br-[16px] bg-white/10 backdrop-blur-md border border-white/20 p-2 gap-2">
//               <input 
//                 type="text" 
//                 placeholder="Enter Tracking Number" 
//                 className="w-full sm:w-[350px] px-5 py-3 text-white placeholder-gray-300 bg-transparent outline-none text-base font-medium"
//               />
//               <button className="bg-[#F28C28] text-white px-8 py-3 font-bold text-base hover:bg-[#d87a20] transition-colors whitespace-nowrap rounded-tl-[12px] rounded-br-[12px]">
//                 Track Shipment
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* 2. BOTTOM OVERLAPPING IMAGE (Overlap + Shadow + Z-Index Fix) */}
//         {/* 'absolute' ki jagah relative wrapper diya hai taaki height adjust ho, aur z-50 se upar aaye */}
//         <div className="absolute -bottom-16 sm:-bottom-24 left-0 right-0 w-full z-50 px-4 sm:px-8 md:px-20">
//           <div className="max-w-7xl mx-auto">
//             {/* Shadow add karne ke liye 'drop-shadow-2xl' use kiya hai jo exact image shape pe shadow daalta hai */}
//             <img
//               src="/overlapimage.png"
//               alt="Freight Modes Overview"
//               className="w-full h-auto object-contain select-none drop-shadow-[0_20px_30px_rgba(0,0,0,0.4)]"
//             />
//           </div>
//         </div>
//       </div>

//       {/* Baki ka content jo image ke overlap hone ke baad aayega */}
//       {/* Isme 'relative z-10' aur top padding 'pt-24' diya hai taaki image ke liye jagah bane */}
//       <div className="relative z-10 pt-24 sm:pt-32 bg-white">
//         <GlobalNetwork />
//         <About />
//         <IndustryExperience />
//         <ServiceCards />
//         <VisionMission />
//         <WhyChooseUs />
//       </div>

//     </div>
//   );
// }


// File: app/page.tsx

import Services from "./components/Services";
import About from "./components/About";
import VisionMission from "./components/VisionMission";
import ServiceCards from "./components/ServiceCards";
import IndustryExperience from "./components/Experience";
import WhyChooseUs from "./components/WhyChooseUs";
import ContactSection from "./components/ContactSection";
import GlobalNetwork from "./components/GlobalNetwork";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="w-full flex flex-col">
      
      {/* 1. HERO SECTION */}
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

        {/* 2. BOTTOM OVERLAPPING CARDS (REPLACED IMAGE WITH CARDS) */}
        <div className="absolute -bottom-16 sm:-bottom-24 left-0 right-0 w-full z-50 px-4 sm:px-8 md:px-20">
          <div className="max-w-8xl mx-auto">
            
            {/* 4 Card Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              
              {/* Card 1: Air Freight */}
              <Link href="/air-freight" className="bg-white rounded-md shadow-2xl p-4 flex items-center gap-4 hover:scale-105 transition-transform duration-300 group">
                <div className="w-1/2 h-24 relative rounded-lg overflow-hidden">
                  <Image src="/overlap1.png" alt="Air Freight" fill className="object-cover" sizes="(max-width: 768px) 100vw, 25vw" />
                </div>
                <div className="w-1/2 flex flex-col justify-center">
                  <h3 className="font-bold text-lg text-black">Air Freight</h3>
                  <p className="text-xs text-black mt-1">Fast. Reliable. Global.</p>
                  <div className="mt-2 w-6 h-6 bg-blue-800 rounded-full flex items-center justify-center group-hover:bg-[#F28C28] transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3 h-3 text-white group-hover:text-white"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                  </div>
                </div>
              </Link>

              {/* Card 2: Sea Freight */}
              <Link href="/sea-air" className="bg-white rounded-md shadow-2xl p-4 flex items-center gap-4 hover:scale-105 transition-transform duration-300 group">
                <div className="w-1/2 h-24 relative rounded-lg overflow-hidden">
                  <Image src="/connt1.webp" alt="Sea Freight" fill className="object-cover" sizes="(max-width: 768px) 100vw, 25vw" />
                </div>
                <div className="w-1/2 flex flex-col justify-center">
                  <h3 className="font-bold text-lg text-black">Sea Freight</h3>
                  <p className="text-xs text-black mt-1">Cost-Effective. Scalable.</p>
                  <div className="mt-2 w-6 h-6 bg-blue-800 rounded-full flex items-center justify-center group-hover:bg-[#F28C28] transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3 h-3 text-white group-hover:text-white"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                  </div>
                </div>
              </Link>

              {/* Card 3: Road Freight */}
              <Link href="/road-freight" className="bg-white rounded-md shadow-2xl p-4 flex items-center gap-4 hover:scale-105 transition-transform duration-300 group">
                <div className="w-1/2 h-24 relative rounded-lg overflow-hidden">
                  <Image src="/pala.webp" alt="Road Freight" fill className="object-cover" sizes="(max-width: 768px) 100vw, 25vw" />
                </div>
                <div className="w-1/2 flex flex-col justify-center">
                  <h3 className="font-bold text-lg text-black">Road Freight</h3>
                  <p className="text-xs text-black mt-1">On Time. Every Time.</p>
                  <div className="mt-2 w-6 h-6 bg-blue-800 rounded-full flex items-center justify-center group-hover:bg-[#F28C28] transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3 h-3 text-white group-hover:text-white"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                  </div>
                </div>
              </Link>

              {/* Card 4: Multimodal */}
              <Link href="/multimodal" className="bg-white rounded-md shadow-2xl p-4 flex items-center gap-4 hover:scale-105 transition-transform duration-300 group">
                <div className="w-1/2 h-24 relative rounded-lg overflow-hidden">
                  <Image src="/Contract.png" alt="Multimodal" fill className="object-cover" sizes="(max-width: 768px) 100vw, 25vw" />
                </div>
                <div className="w-1/2 flex flex-col justify-center">
                  <h3 className="font-bold text-lg text-black">Multimodal</h3>
                  <p className="text-xs text-black mt-1">Integrated Logistics.</p>
                  <div className="mt-2 w-6 h-6 bg-blue-800 rounded-full flex items-center justify-center group-hover:bg-[#F28C28] transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3 h-3 text-white group-hover:text-white"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                  </div>
                </div>
              </Link>

            </div>
          </div>
        </div>
      </div>

      {/* Baki ka content jo cards ke overlap hone ke baad aayega */}
      <div className="relative z-10 pt-32 sm:pt-40 bg-white">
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