// File: app/components/IndustryExperience.tsx

import {
  Factory,
  Smartphone,
  Pill,
  Car,
  Utensils,
  Hammer,
  Ship,
  Briefcase,
  Layers,
  ArrowRight,
} from "lucide-react";

export default function IndustryExperience() {
  // Exact 9 industries data
  const industries = [
    {
      title: "Automobile Industry",
      desc: "Auto components, spare parts and accessories.",
      icon: <Car size={44} strokeWidth={2.2} />,
    },
    {
      title: "Electronics Industry",
      desc: "Electronic components and electrical equipment.",
      icon: <Layers size={44} strokeWidth={2.2} />,
    },
    {
      title: "Mobile Phones & Accessories",
      desc: "Mobile devices and related accessories.",
      icon: <Smartphone size={44} strokeWidth={2.2} />,
    },
    {
      title: "Steel Industry",
      desc: "Movement of Steel products, coils, sheets and industrial materials.",
      icon: <Factory size={44} strokeWidth={2.2} />,
    },
    {
      title: "Food Processing Industry",
      desc: "Food products logistics, processing equipment and packaging materials.",
      icon: <Utensils size={44} strokeWidth={2.2} />,
    },
    {
      title: "Construction & Building Materials",
      desc: "Construction supplies, machinery and project materials.",
      icon: <Hammer size={44} strokeWidth={2.2} />,
    },
    {
      title: "Pharmaceutical Industry",
      desc: "Medicines, medical equipment and healthcare products.",
      icon: <Pill size={44} strokeWidth={2.2} />,
    },
    {
      title: "Other Manufacturing Sectors",
      desc: "Industrial products, machinery and specialized cargo.",
      icon: <Briefcase size={44} strokeWidth={2.2} />,
    },
    {
      title: "Company Acquisitions Projects",
      desc: "Cross border mergers and acquisitions projects.",
      icon: <Ship size={44} strokeWidth={2.2} />,
    },
  ];

  return (
    <section className="w-full bg-[#FFFFFF] py-20 px-6 md:px-16 lg:px-20">
      <div className="max-w-6xl mx-auto">
        
        {/* Top Header Row (Left Title + Right Pill Button — Exact Reference Style) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <p className="text-sm md:text-base font-bold text-[#102A43] mb-2">
              Supply Chain &amp; Logistics Expertise
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#102A43] tracking-tight mb-4">
              Our Industry Experience
            </h2>
            <p className="text-sm md:text-base text-[#526477] leading-relaxed">
              Over the years, our team has developed extensive knowledge and practical understanding of manufacturing industries, trading businesses and their diverse supply chain requirements. Our professionals have successfully handled logistics and procurement requirements across multiple industry sectors, including:
            </p>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              className="inline-flex items-center gap-2 bg-[#F6B426] hover:bg-[#e5a317] text-[#102A43] text-xs font-extrabold uppercase tracking-wider px-6 py-3 rounded-tl-[16px] rounded-br-[16px] shadow-sm transition-all duration-300 cursor-pointer"
            >
              <span>VIEW ALL</span>
              <ArrowRight size={14} strokeWidth={2.5} />
            </button>
          </div>
        </div>

        {/* 9 Industries 3x3 Checkerboard Grid (Exact Reference Card Shape & Colors) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {industries.map((ind, index) => {
            // Even index (0, 2, 4, 6, 8) = Mustard Yellow (#F6B426)
            // Odd index (1, 3, 5, 7) = White (#FFFFFF)
            const isHighlighted = index % 2 === 0;

            return (
              <div
                key={index}
                className={`group flex flex-col items-center justify-center text-center px-8 py-11 rounded-tl-[32px] rounded-br-[32px] transition-all duration-300 hover:-translate-y-1.5 ${
                  isHighlighted
                    ? "bg-[#F6B426] border border-[#102A43]/25 shadow-md"
                    : "bg-[#FFFFFF] border border-[#E5DEC9] shadow-[0_8px_24px_rgba(16,42,67,0.06)] hover:border-[#F6B426]"
                }`}
              >
                {/* Centered Dark Navy Icon */}
                <div className="mb-5 text-[#102A43] transition-transform duration-300 group-hover:scale-110">
                  {ind.icon}
                </div>

                {/* Centered Bold Title */}
                <h3 className="text-lg md:text-[19px] font-extrabold text-[#102A43] mb-3 leading-snug">
                  {ind.title}
                </h3>

                {/* Centered Description */}
                <p
                  className={`text-sm leading-relaxed max-w-[270px] ${
                    isHighlighted ? "text-[#102A43]/85" : "text-[#526477]"
                  }`}
                >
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