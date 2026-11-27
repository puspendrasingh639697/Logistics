

// import Image from "next/image";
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
//       <div className="relative min-h-screen flex flex-col justify-center"> 
        
//         {/* Background Image */}
//         <div className="absolute inset-0 -z-10 w-full h-full">
//           <Image
//             src="/bghomebaner.png" 
//             alt="Cargo Truck Background"
//             fill
//             className="object-cover object-center"
//             priority 
//           />
//           {/* Text padhne ke liye halka sa dark overlay add kiya hai */}
//           {/* <div className="absolute inset-0 bg-black/30"></div> */}
//         </div>

//         {/* Content */}
//         <div className="px-8 md:px-20 relative z-10 pt-20">
          
          
//           {/* Tracking Form */}
//           {/* <div className="flex flex-col sm:flex-row items-stretch max-w-3xl shadow-xl overflow-hidden rounded-sm mb-12">
//             <input 
//               type="text" 
//               placeholder="Tracking Number" 
//               className="w-full sm:w-[350px] px-6 py-4 text-gray-800 bg-white outline-none text-lg font-medium"
//             />
//             <button className="bg-[#F28C28] text-white px-8 py-4 font-bold text-lg hover:bg-red-700 transition whitespace-nowrap">
//               Track Your Shipment
//             </button>
//           </div> */}
//         </div>
//       </div>

//       {/* 2. COMPANY INTRO (PDF ka 23 years wala paragraph) */}
//       <div className="w-full bg-[#FFFFFF] py-16 px-8 md:px-20 relative z-10">
//         <div className="max-w-7xl mx-auto text-center">
//           <h2 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-6">
//             Delivering Intelligent & Integrated Logistics Solutions
//           </h2>
//           <p className="text-lg md:text-xl text-[##526477] leading-relaxed max-w-4xl mx-auto">
//             With over <strong>23 years of industry experience</strong>, our team delivers intelligent and integrated logistics solutions, including Air & Sea Freight Forwarding, Customs Clearance, Transportation, DGFT & Foreign Trade Services, Procurement, and Purchase Management to businesses across India and international markets.
//           </p>
//         </div>
//       </div>

//       {/* 3. QUICK LINKS (E-Quote, Schedules, Offices) */}
//       <Services /> 
      
//       {/* 4. ABOUT US (PDF ka content) */}
//       <About/>

//       {/* 5. VISION, MISSION & CORE VALUES */}
//       <VisionMission />
//       <IndustryExperience />

//       {/* 6. SERVICE CARDS (6 Services) */}
//       <ServiceCards />
//       <WhyChooseUs />
//       <GlobalNetwork/>
     

//     </div>
//   );
// }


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
      <div className="relative min-h-screen flex flex-col justify-center overflow-hidden"> 
        
        {/* Background Video */}
        <div className="absolute inset-0 -z-10 w-full h-full">
          <video
            src="/homevideo.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="w-full h-full object-cover object-center"
          />
          {/* Text padhne ke liye halka sa dark overlay add kiya hai */}
          {/* <div className="absolute inset-0 bg-black/30"></div> */}
        </div>

        {/* Content */}
        <div className="px-8 md:px-20 relative z-10 pt-20 pb-36">
          
          
          {/* Tracking Form */}
          {/* <div className="flex flex-col sm:flex-row items-stretch max-w-3xl shadow-xl overflow-hidden rounded-sm mb-12">
            <input 
              type="text" 
              placeholder="Tracking Number" 
              className="w-full sm:w-[350px] px-6 py-4 text-gray-800 bg-white outline-none text-lg font-medium"
            />
            <button className="bg-[#F28C28] text-white px-8 py-4 font-bold text-lg hover:bg-red-700 transition whitespace-nowrap">
              Track Your Shipment
            </button>
          </div> */}
        </div>

       {/* Bottom Overlapping Image over Video */}
        <div className="absolute bottom-0 left-0 right-0 z-20 px-4 sm:px-8 md:px-20">
          <div className="max-w-8xl mx-auto">
            <img
              src="/overlapimage.png"
              alt="Freight Modes Overview"
              className="w-full h-auto object-contain select-none"
            />
          </div>
        </div>
      </div>

      {/* 3. QUICK LINKS (E-Quote, Schedules, Offices) */}
      {/* <Services />  */}
      
      {/* 4. ABOUT US (PDF ka content) */}

      <GlobalNetwork/>
      <About/>

      {/* 5. VISION, MISSION & CORE VALUES */}
      {/* <VisionMission />/ */}
      <IndustryExperience />

      {/* 6. SERVICE CARDS (6 Services) */}
      <ServiceCards />
      <WhyChooseUs />
      
     

    </div>
  );
}