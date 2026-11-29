// // File: app/components/IndustryExperience.tsx

// "use client";

// import { useEffect, useRef, useState } from "react";
// import {
//   Factory,
//   Smartphone,
//   Pill,
//   Car,
//   Utensils,
//   Hammer,
//   Ship,
//   Briefcase,
//   Layers,
// } from "lucide-react";

// export default function IndustryExperience() {
//   const [isVisible, setIsVisible] = useState(false);
//   const sectionRef = useRef<HTMLDivElement>(null);

//   // Scroll par blur hatane ka logic
//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setIsVisible(true);
//           observer.unobserve(entry.target);
//         }
//       },
//       { threshold: 0.15 }
//     );

//     if (sectionRef.current) {
//       observer.observe(sectionRef.current);
//     }

//     return () => {
//       if (sectionRef.current) {
//         observer.unobserve(sectionRef.current);
//       }
//     };
//   }, []);

//   // 9 Industries Data
//   const industries = [
//     {
//       title: "Automobile Industry",
//       desc: "Auto components, spare parts and accessories.",
//       icon: <Car size={44} strokeWidth={1.8} />,
//     },
//     {
//       title: "Electronics Industry",
//       desc: "Electronic components and electrical equipment.",
//       icon: <Layers size={44} strokeWidth={1.8} />,
//     },
//     {
//       title: "Mobile Phones & Accessories",
//       desc: "Mobile devices and related accessories.",
//       icon: <Smartphone size={44} strokeWidth={1.8} />,
//     },
//     {
//       title: "Steel Industry",
//       desc: "Movement of Steel products, coils, sheets and industrial materials.",
//       icon: <Factory size={44} strokeWidth={1.8} />,
//     },
//     {
//       title: "Food Processing Industry",
//       desc: "Food products logistics, processing equipment and packaging materials.",
//       icon: <Utensils size={44} strokeWidth={1.8} />,
//     },
//     {
//       title: "Construction & Building Materials",
//       desc: "Construction supplies, machinery and project materials.",
//       icon: <Hammer size={44} strokeWidth={1.8} />,
//     },
//     {
//       title: "Pharmaceutical Industry",
//       desc: "Medicines, medical equipment and healthcare products.",
//       icon: <Pill size={44} strokeWidth={1.8} />,
//     },
//     {
//       title: "Other Manufacturing Sectors",
//       desc: "Industrial products, machinery and specialized cargo.",
//       icon: <Briefcase size={44} strokeWidth={1.8} />,
//     },
//     {
//       title: "Company Acquisitions Projects",
//       desc: "Cross border mergers and acquisitions projects.",
//       icon: <Ship size={44} strokeWidth={1.8} />,
//     },
//   ];

//   return (
//     <section ref={sectionRef} className="w-full bg-[#FFFFFF] py-20 px-6 md:px-16 lg:px-20">
//       <div className="max-w-6xl mx-auto">
        
//         {/* Top Header Row (Text Center me kar diya hai) */}
//         <div className="flex flex-col items-center text-center mb-14">
//           <p className="text-sm md:text-base font-bold text-[#102A43] uppercase tracking-widest mb-2">
//             Supply Chain &amp; Logistics Expertise
//           </p>
//           <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#102A43] tracking-tight mb-4">
//             Our Industry Experience
//           </h2>
//           <p className="text-sm md:text-base text-[#526477] leading-relaxed max-w-4xl mx-auto">
//             Over the years, our team has developed extensive knowledge and practical understanding of manufacturing industries, trading businesses and their diverse supply chain requirements. Our professionals have successfully handled logistics and procurement requirements across multiple industry sectors, including:
//           </p>
//         </div>

//         {/* 9 Industries Grid (Cards are now Navy Blue) */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
//           {industries.map((ind, index) => {
//             return (
//               <div
//                 key={index}
//                 style={{ transitionDelay: `${index * 100}ms` }}
//                 // Card background changed to #102A43, text to white, hover effect to Orange
//                 className={`group flex flex-col items-center justify-center text-center px-8 py-12 rounded-tl-[32px] rounded-br-[32px] transition-all duration-700 ease-out hover:-translate-y-2 bg-[#102A43] border border-[#102A43] shadow-[0_10px_30px_rgba(16,42,67,0.2)] hover:shadow-[0_15px_40px_rgba(242,140,40,0.3)] hover:border-[#F28C28] ${
//                   isVisible
//                     ? "opacity-100 blur-0 translate-y-0"
//                     : "opacity-0 blur-md translate-y-8"
//                 }`}
//               >
//                 {/* Icon (White by default, Orange on hover) */}
//                 <div className="mb-6 text-white transition-all duration-300 group-hover:scale-110 group-hover:text-[#F28C28]">
//                   {ind.icon}
//                 </div>

//                 {/* Title (White) */}
//                 <h3 className="text-lg md:text-[20px] font-extrabold text-white mb-3 leading-snug">
//                   {ind.title}
//                 </h3>

//                 {/* Description (Light Gray/White) */}
//                 <p className="text-sm leading-relaxed max-w-[280px] text-gray-300 group-hover:text-white transition-colors duration-300">
//                   {ind.desc}
//                 </p>
//               </div>
//             );
//           })}
//         </div>

//       </div>
//     </section>
//   );
// }


// File: app/components/IndustryExperience.tsx

"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function IndustryExperience() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Scroll par blur hatane ka logic
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  // 9 Industries Data (Icons ki jagah ab Images hain)
  const industries = [
    {
      title: "Automobile Industry",
      desc: "Auto components, spare parts and accessories.",
      imageSrc: "/car1.png",
    },
    {
      title: "Electronics Industry",
      desc: "Electronic components and electrical equipment.",
      imageSrc: "/venture.png",
    },
    {
      title: "Mobile Phones & Accessories",
      desc: "Mobile devices and related accessories.",
      imageSrc: "/vision.png",
    },
    {
      title: "Steel Industry",
      desc: "Movement of Steel products, coils, sheets and industrial materials.",
      imageSrc: "/steel-bar.png",
    },
    {
      title: "Food Processing Industry",
      desc: "Food products logistics, processing equipment and packaging materials.",
      imageSrc: "/manufacturing.png",
    },
    {
      title: "Construction & Building Materials",
      desc: "Construction supplies, machinery and project materials.",
      imageSrc: "/worker.png",
    },
    {
      title: "Pharmaceutical Industry",
      desc: "Medicines, medical equipment and healthcare products.",
      imageSrc: "/pharmaceutical-industry.png",
    },
    {
      title: "Other Manufacturing Sectors",
      desc: "Industrial products, machinery and specialized cargo.",
      imageSrc: "/professional-development.png",
    },
    {
      title: "Company Acquisitions Projects",
      desc: "Cross border mergers and acquisitions projects.",
      imageSrc: "/oil-industry.png",
    },
  ];

  return (
    <section ref={sectionRef} className="w-full bg-[#FFFFFF] py-20 px-6 md:px-16 lg:px-20">
      <div className="max-w-6xl mx-auto">
        
        {/* Top Header Row */}
        <div className="flex flex-col items-center text-center mb-14">
          <p className="text-sm md:text-base font-bold text-[#102A43] uppercase tracking-widest mb-2">
            Supply Chain &amp; Logistics Expertise
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#102A43] tracking-tight mb-4">
            Our Industry Experience
          </h2>
          <p className="text-sm md:text-base text-[#526477] leading-relaxed max-w-4xl mx-auto">
            Over the years, our team has developed extensive knowledge and practical understanding of manufacturing industries, trading businesses and their diverse supply chain requirements. Our professionals have successfully handled logistics and procurement requirements across multiple industry sectors, including:
          </p>
        </div>

        {/* 9 Industries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {industries.map((ind, index) => {
            return (
              <div
                key={index}
                style={{ transitionDelay: `${index * 100}ms` }}
                className={`group flex flex-col items-center justify-center text-center px-8 py-12 rounded-tl-[32px] rounded-br-[32px] transition-all duration-700 ease-out hover:-translate-y-2 bg-[#102A43] border border-[#102A43] shadow-[0_10px_30px_rgba(16,42,67,0.2)] hover:shadow-[0_15px_40px_rgba(242,140,40,0.3)] hover:border-[#F28C28] ${
                  isVisible
                    ? "opacity-100 blur-0 translate-y-0"
                    : "opacity-0 blur-md translate-y-8"
                }`}
              >
                {/* Image Icon (White by default, Orange on hover) */}
                <div className="mb-6 w-20 h-20 relative transition-all duration-300 group-hover:scale-110">
                  <Image
                    src={ind.imageSrc}
                    alt={ind.title}
                    fill
                    className="object-contain brightness-0 invert group-hover:brightness-100 group-hover:invert-0 transition-all duration-300"
                  />
                </div>

                {/* Title (White) */}
                <h3 className="text-lg md:text-[20px] font-extrabold text-white mb-3 leading-snug">
                  {ind.title}
                </h3>

                {/* Description (Light Gray/White) */}
                <p className="text-sm leading-relaxed max-w-[280px] text-gray-300 group-hover:text-white transition-colors duration-300">
                  {ind.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}