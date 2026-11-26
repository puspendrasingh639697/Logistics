// File: app/components/GlobalNetwork.tsx

"use client";

import Image from "next/image";
import { Truck, Users, Headphones, ShieldCheck, Globe } from "lucide-react";

export default function GlobalNetwork() {
  const features = [
    {
      title: "BUIGSAME DIENSBENADERING",
      desc: "Ons is nie beperk tot 'n enkele diensopsie nie. Ons identifiseer en lewer die mees geskikte oplossings deur ons wêreldwye netwerk om aan u logistieke behoeftes te voldoen.",
      icon: <Truck size={24} strokeWidth={2.2} />,
      // Exact positions along the right curve of the large circle
      posClass: "lg:top-[3%] lg:left-[42%]",
    },
    {
      title: "ERVARE SPANONDERSTEUNING",
      desc: "Ons bekwame en ervare span evalueer u logistieke prosesse en beveel die mees effektiewe en koste-effektiewe oplossings aan.",
      icon: <Users size={24} strokeWidth={2.2} />,
      posClass: "lg:top-[24%] lg:left-[48.5%]",
    },
    {
      title: "DIREKTE KOMMUNIKASIE",
      desc: "Kommunikeer direk met die span wat u verskepings hanteer sonder vertragings. Ons senior bestuur is altyd maklik bereikbaar wanneer nodig.",
      icon: <Headphones size={24} strokeWidth={2.2} />,
      posClass: "lg:top-[45%] lg:left-[50.5%]",
    },
    {
      title: "VERTROUDE WERKSMAG",
      desc: "'n Beduidende deel van ons span is al meer as 'n dekade by ons, wat betroubare diens, gerugsteun deur ervaring en betroubaarheid, verseker.",
      icon: <ShieldCheck size={24} strokeWidth={2.2} />,
      posClass: "lg:top-[66%] lg:left-[48.5%]",
    },
    {
      title: "GLOBALE NETWERKVOORDEEL",
      desc: "Met toegang tot 'n sterk wêreldwye netwerk, verseker ons doeltreffende koördinering en naatlose beweging van u verskepings oor internasionale",
      icon: <Globe size={24} strokeWidth={2.2} />,
      posClass: "lg:top-[87%] lg:left-[42%]",
    },
  ];

  return (
    <section className="w-full bg-[#fafafa] py-20 px-6 md:px-16 overflow-hidden relative">
      <style jsx>{`
        @keyframes spinOrbit {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
        .rotating-circle {
          animation: spinOrbit 30s linear infinite;
        }
      `}</style>

      <div className="max-w-7xl mx-auto relative lg:h-[780px] flex flex-col lg:flex-row items-center">
        
        {/* LARGE ROTATING ORBIT CIRCLE (Behind Vehicles, Passing Through All 5 Icons) */}
        <div className="hidden lg:block absolute left-[4%] top-1/2 -translate-y-1/2 w-[620px] h-[620px] pointer-events-none z-0">
          <div className="rotating-circle w-full h-full">
            <svg viewBox="0 0 620 620" className="w-full h-full">
              {/* Main Circular Track */}
              <circle
                cx="310"
                cy="310"
                r="300"
                fill="none"
                stroke="#102A43"
                strokeWidth="2"
                strokeOpacity="0.35"
                strokeDasharray="12 6"
              />
              {/* Moving Dots on the Circle Track */}
              <circle cx="310" cy="10" r="6" fill="#102A43" />
              <circle cx="610" cy="310" r="6" fill="#102A43" />
              <circle cx="310" cy="610" r="6" fill="#102A43" />
              <circle cx="10" cy="310" r="6" fill="#102A43" />
            </svg>
          </div>
        </div>

        {/* LEFT SIDE: Vehicles & Globe Image */}
        <div className="w-full lg:w-[52%] relative z-10 flex justify-center lg:justify-start mb-12 lg:mb-0">
          <Image
            src="/shipimages.png"
            alt="Global Logistics Vehicles"
            width={720}
            height={720}
            className="object-contain w-full max-w-[660px] drop-shadow-2xl"
            priority
          />
        </div>

        {/* RIGHT SIDE: 5 Icons Positioned Directly on the Circle Track + Content */}
        <div className="w-full lg:w-[48%] lg:static relative z-20 flex flex-col gap-6 lg:block">
          {features.map((item, index) => (
            <div
              key={index}
              className={`flex items-start gap-5 lg:absolute ${item.posClass} w-full lg:max-w-[540px] group`}
            >
              {/* Circular Icon Badge sitting directly on the rotating ring */}
              <div className="shrink-0 w-16 h-16 rounded-full bg-[#E6EEF5] border-[5px] border-white shadow-lg flex items-center justify-center text-[#102A43] group-hover:bg-[#102A43] group-hover:text-white transition-all duration-300">
                {item.icon}
              </div>

              {/* Heading & Description */}
              <div className="pt-1">
                <h3 className="text-base md:text-lg font-extrabold text-[#102A43] uppercase tracking-wide mb-1">
                  {item.title}
                </h3>
                <p className="text-[#526477] text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}