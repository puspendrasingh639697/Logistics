// File: app/page.tsx

import Image from "next/image";
import { Truck, Ship, Plane } from "lucide-react"; 
import Services from "./components/Services"; // <-- Yahan Services import kiya
import About from "./components/About";
import VisionMission from "./components/VisionMission";
import ServiceCards from "./components/ServiceCards";
// import ServiceCards from "./components/ServiceCards";

export default function Home() {
  return (
    <div className="w-full flex flex-col">
      
      {/* 1. HERO SECTION */}
      <div className="relative min-h-[95vh] flex flex-col justify-center pt-32">
        <div className="absolute inset-0 -z-10 w-full h-full">
          <Image
            src="/homebaner.png" 
            alt="Cargo Ship Background"
            fill
            className="object-cover object-center"
            priority 
          />
        </div>

        <div className="px-8 md:px-20 relative z-10">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight drop-shadow-2xl">
            Simplifying <br /> Logistics
          </h1>
          <p className="text-xl md:text-2xl text-white mb-8 font-medium drop-shadow-lg">
            Integrated Logistics Solutions across 6 continents.
          </p>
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

      {/* 2. SERVICES SECTION (Aapke screenshot wala part) */}
      <Services /> 
      
      <About/>
      <VisionMission />
      <ServiceCards />{/* <--- Yahan render kar diya */}

     

    </div>
  );
}