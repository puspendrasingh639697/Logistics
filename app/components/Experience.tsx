
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function IndustryExperience() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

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

  const industries = [
    { title: "Automobile Industry", desc: "Auto components & spare parts.", imageSrc: "/car1.png" },
    { title: "Electronics Industry", desc: "Electronic components & equipment.", imageSrc: "/venture.png" },
    { title: "Mobile Phones & Accessories", desc: "Mobile devices & related accessories.", imageSrc: "/vision.png" },
    { title: "Steel Industry", desc: "Steel products, coils & sheets.", imageSrc: "/steel-bar.png" },
    { title: "Food Processing", desc: "Logistics & packaging materials.", imageSrc: "/manufacturing.png" },
    { title: "Construction Materials", desc: "Machinery & project materials.", imageSrc: "/worker.png" },
    { title: "Pharmaceutical Industry", desc: "Medicines & healthcare products.", imageSrc: "/pharmaceutical-industry.png" },
    { title: "Other Manufacturing", desc: "Industrial products & cargo.", imageSrc: "/professional-development.png" },
    { title: "Company Acquisitions", desc: "Cross border M&A projects.", imageSrc: "/oil-industry.png" },
  ];

  return (
    <section ref={sectionRef} className="w-full bg-[#F8F9FA] py-20 px-6 md:px-16 lg:px-20">
      <div className="max-w-7xl mx-auto">
        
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

        {/* 9 Industries Grid (Horizontal Layout + Dark Navy Cut Corner Style) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((ind, index) => {
            return (
              <div
                key={index}
                style={{ 
                  transitionDelay: `${index * 100}ms`,
                  // Ye clip-path card ke bottom-right corner ko kata hua (diagonal) banata hai
                  clipPath: "polygon(0 0, 100% 0, 100% 85%, 85% 100%, 0 100%)" 
                }}
                className={`group flex items-center justify-between bg-[#102A43] transition-all duration-500 hover:-translate-y-1 p-5 pb-8 pr-8 ${
                  isVisible ? "opacity-100 blur-0 translate-y-0" : "opacity-0 blur-md translate-y-8"
                }`}
              >
             <div className="w-20 h-20 shrink-0 relative overflow-hidden flex items-center justify-center p-2">
  <Image
    src={ind.imageSrc}
    alt={ind.title}
    fill
    className="object-contain p-1 transition-transform duration-500 group-hover:scale-110 [filter:brightness(0)_saturate(100%)_invert(60%)_sepia(65%)_saturate(1000%)_hue-rotate(330deg)_brightness(95%)_contrast(95%)]"
  />
</div>

                {/* Middle: Content */}
                <div className="flex flex-col justify-center pl-4 flex-grow pr-2">
                  <h3 className="text-[15px] md:text-[17px] font-bold text-white leading-tight mb-2 group-hover:text-[#F28C28] transition-colors">
                    {ind.title}
                  </h3>
                  <p className="text-[13px] text-gray-300 leading-tight line-clamp-2">
                    {ind.desc}
                  </p>
                </div>

                {/* Far Right: Arrow Button (Adjusted for cut corner) */}
                <div className="shrink-0 ml-2 mb-2">
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center transition-all duration-300 group-hover:bg-[#F28C28] group-hover:scale-110 cursor-pointer">
                    <svg className="w-4 h-4 text-[#102A43] group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                    </svg>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}



