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
      
      {/* 1. TOP HERO BANNER (Top Image Add Kar Di Hai) */}
      <section className="relative w-full h-[50vh] md:h-[65vh] flex items-center justify-start overflow-hidden bg-[#102A43]">
        
        {/* Background Image */}
        <div className="absolute inset-0 w-full h-full">
          <Image
            src="/clickbnaer.png" // <-- Tumhari top banner image
            alt="International Freight Forwarding Banner"
            fill
            className="object-cover object-center"
            priority
          />
        </div>

        {/* Dark Overlay - Taaki text image ke upar clear dikhe */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#102A43]/95 via-[#102A43]/80 to-transparent"></div>

        {/* Banner Content */}
        <div className="max-w-7xl mx-auto w-full px-6 md:px-20 relative z-10 pt-16">
          <div className="w-full lg:w-3/5 text-white">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 drop-shadow-lg">
              International <br /> Freight Forwarding
            </h1>
            <p className="text-gray-200 text-lg md:text-xl leading-relaxed mb-8 max-w-xl drop-shadow-md">
              Seamless freight solutions for import and export cargo. Subject to route, carrier and service availability, we ensure your cargo navigates global borders safely and efficiently.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="inline-flex items-center gap-2 bg-[#F28C28] hover:bg-[#d87a20] text-white px-8 py-3.5 rounded-tl-[16px] rounded-br-[16px] font-bold transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
                Get a Quote <ArrowRight size={18} />
              </Link>
              <Link href="/tracking" className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white px-8 py-3.5 rounded-tl-[16px] rounded-br-[16px] font-bold transition-all backdrop-blur-sm">
                Track Cargo
              </Link>
            </div>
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