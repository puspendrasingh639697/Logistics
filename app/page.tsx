

// import Image from "next/image";
// import Services from "./components/Services";
// import About from "./components/About";
// import VisionMission from "./components/VisionMission";
// import ServiceCards from "./components/ServiceCards";

// export default function Home() {
//   return (
//     <div className="w-full flex flex-col">
      
//       {/* 1. HERO SECTION */}
//       {/* Yahan se pt-32 hata diya taki image Navbar ke peeche full cover ho */}
//       <div className="relative min-h-screen flex flex-col justify-center"> 
        
//         <div className="absolute inset-0 -z-10 w-full h-full">
//           <Image
//             src="/homebaner.png" 
//             alt="Cargo Truck Background"
//             fill
//             className="object-cover object-center"
//             priority 
//           />
//         </div>

//         {/* Content padding zaroori hai taki text Navbar ke niche se start ho */}
//         <div className="px-8 md:px-20 relative z-10 pt-20">
//           <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight drop-shadow-2xl">
//             Simplifying <br /> Logistics
//           </h1>
//           <p className="text-xl md:text-2xl text-white mb-8 font-medium drop-shadow-lg">
//             Integrated Logistics Solutions across 6 continents.
//           </p>
          
//           <div className="flex flex-col sm:flex-row items-stretch max-w-3xl shadow-xl overflow-hidden rounded-sm mb-12">
//             <input 
//               type="text" 
//               placeholder="Tracking Number" 
//               className="w-full sm:w-[350px] px-6 py-4 text-gray-800 bg-white outline-none text-lg font-medium"
//             />
//             <button className="bg-[#e5272c] text-white px-8 py-4 font-bold text-lg hover:bg-red-700 transition whitespace-nowrap">
//               Track Your Shipment
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* 2. SERVICES SECTION */}
//       <Services /> 
//       <About/>
//       <VisionMission />
//       <ServiceCards />

//     </div>
//   );
// }

// File: app/page.tsx

import Image from "next/image";
import Services from "./components/Services";
import About from "./components/About";
import VisionMission from "./components/VisionMission";
import ServiceCards from "./components/ServiceCards";
import IndustryExperience from "./components/Experience";
import WhyChooseUs from "./components/WhyChooseUs";
import ContactSection from "./components/ContactSection";

export default function Home() {
  return (
    <div className="w-full flex flex-col">
      
      {/* 1. HERO SECTION */}
      <div className="relative min-h-screen flex flex-col justify-center"> 
        
        {/* Background Image */}
        <div className="absolute inset-0 -z-10 w-full h-full">
          <Image
            src="/homebaner.png" 
            alt="Cargo Truck Background"
            fill
            className="object-cover object-center"
            priority 
          />
          {/* Text padhne ke liye halka sa dark overlay add kiya hai */}
          <div className="absolute inset-0 bg-black/30"></div>
        </div>

        {/* Content */}
        <div className="px-8 md:px-20 relative z-10 pt-20">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight drop-shadow-2xl">
            Your Global Trade & <br /> Logistics Partner
          </h1>
          <p className="text-xl md:text-2xl text-white mb-8 font-medium drop-shadow-lg">
            Beyond Logistics. Connecting Global Trade.
          </p>
          
          {/* Tracking Form */}
          <div className="flex flex-col sm:flex-row items-stretch max-w-3xl shadow-xl overflow-hidden rounded-sm mb-12">
            <input 
              type="text" 
              placeholder="Tracking Number" 
              className="w-full sm:w-[350px] px-6 py-4 text-gray-800 bg-white outline-none text-lg font-medium"
            />
            <button className="bg-[#e5272c] text-white px-8 py-4 font-bold text-lg hover:bg-red-700 transition whitespace-nowrap">
              Track Your Shipment
            </button>
          </div>
        </div>
      </div>

      {/* 2. COMPANY INTRO (PDF ka 23 years wala paragraph) */}
      <div className="w-full bg-blue-50 py-16 px-8 md:px-20 relative z-10">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-6">
            Delivering Intelligent & Integrated Logistics Solutions
          </h2>
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-4xl mx-auto">
            With over <strong>23 years of industry experience</strong>, our team delivers intelligent and integrated logistics solutions, including Air & Sea Freight Forwarding, Customs Clearance, Transportation, DGFT & Foreign Trade Services, Procurement, and Purchase Management to businesses across India and international markets.
          </p>
        </div>
      </div>

      {/* 3. QUICK LINKS (E-Quote, Schedules, Offices) */}
      <Services /> 
      
      {/* 4. ABOUT US (PDF ka content) */}
      <About/>

      {/* 5. VISION, MISSION & CORE VALUES */}
      <VisionMission />
      <IndustryExperience />

      {/* 6. SERVICE CARDS (6 Services) */}
      <ServiceCards />
      <WhyChooseUs />
       <ContactSection />

    </div>
  );
}