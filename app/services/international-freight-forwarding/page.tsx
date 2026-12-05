// File: app/services/international-freight-forwarding/page.tsx

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import WelcomeSection from "@/app/components/WelcomeSection";
import LCLContent from "@/app/components/LCLContent";
import LCLAdvantages from "@/app/components/LCLAdvantages";
import LCLFutureAndConclusion from "@/app/components/LCLFutureAndConclusion";
import LCLFAQ from "@/app/components/LCLFAQ";

export default function InternationalFreightForwarding() {
  return (
    <div className="w-full min-h-screen bg-white">
      
     <section className="relative w-full h-[65vh] md:h-[75vh] flex items-center justify-start overflow-hidden bg-[#102A43]">
  
  {/* Background Image */}
  <div className="absolute inset-0 w-full h-full">
    <Image
      src="/fclimages1.png" // Aapki banner image
      alt="International Freight Forwarding Banner"
      fill
      className="object-cover object-center"
      priority
    />
    {/* Dark Overlay (Yeh add kiya hai) */}
    <div className="absolute inset-0 bg-black/60"></div>
  </div>

  {/* Banner Content */}
  <div className="max-w-7xl mx-auto w-full px-6 md:px-20 relative z-10">
  <div className="w-full lg:w-3/5 text-white">
  {/* Heading (Ek line mein aane ke liye font size aur nowrap set kiya) */}
  <h1 className="text-xl md:text-2xl lg:text-3xl xl:text-4xl font-extrabold leading-tight mb-4 whitespace-nowrap">
    LCL Shipping & Consolidation
  </h1>
</div>
  </div>
</section>

     
      {/* <WelcomeSection/> */}
      <LCLContent/>
      <LCLAdvantages/>

      <LCLFutureAndConclusion/>
      <LCLFAQ/>

    </div>
  );
}