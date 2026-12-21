// File: app/components/About.tsx

"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronUp } from "lucide-react";

export default function About() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      id="about"
      className="relative w-full bg-gradient-to-b from-slate-50/70 via-white to-white overflow-hidden scroll-mt-24 py-8 sm:py-12 lg:py-14"
    >
      <div className="w-full max-w-full mx-auto px-3 sm:px-5 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-3 items-center">
          {/* LEFT SIDE: HEADING + TEXT CONTENT */}
          <div className="order-2 lg:order-1 lg:col-span-6 w-full flex flex-col justify-between px-2 sm:px-4 lg:pl-4 lg:pr-2">
            <div>
           <span className="inline-flex items-center gap-2 text-lg sm:text-xl font-bold uppercase tracking-[0.14em] text-[#102A43] mb-2">
  About Us
</span>

              <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-[#102A43] leading-[1.18] tracking-tight mb-4">
                Global Transport. Local people.
              </h2>

              <div className="text-[#486581] text-base sm:text-[16.5px] space-y-3.5 mb-6 text-left leading-[1.75]">
                <p>
                  Continental Freight India Pvt Ltd. is a logistics, freight forwarding, Custom Clearance and foreign trade solutions company focused on helping businesses manage domestic and international cargo movements. We aim to simplify global trade through coordinated logistics, project cargo management, import-export support, DGFT related consultancy assistance, product sourcing, international procurement and supply chain solutions.
                </p>

                <p>
                  From identifying suppliers and coordinating purchases to arranging freight, supporting trade documentation and managing delivery coordination, our objective is to provide businesses with a dependable, single-window logistics and trade support partner.
                </p>

                <div
                  className={`grid transition-all duration-300 ease-out ${
                    expanded
                      ? "grid-rows-[1fr] opacity-100 pt-1"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pt-3 border-t border-slate-200 space-y-2.5 text-[15px] text-[#334E68]">
                      <p>
                        Our operational coverage spans air and sea freight forwarding, customs brokerage, domestic transportation, vendor sourcing, and end-to-end compliance coordination across key trade hubs.
                      </p>
                      <div>
                        <Link
                          href="/contact"
                          className="inline-flex items-center gap-2 font-semibold text-[#102A43] hover:text-[#F28C28] transition-colors mt-1"
                        >
                          Connect with our team
                          <ArrowRight size={16} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="inline-flex items-center gap-3 px-6 py-3 rounded-md bg-[#102A43] hover:bg-[#F28C28] text-white text-sm sm:text-base font-bold tracking-wide shadow-md hover:shadow-lg transition-all duration-300 group w-fit cursor-pointer"
            >
              <span>{expanded ? "Show Less" : "Read More"}</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                {expanded ? <ChevronUp size={18} /> : <ArrowRight size={18} />}
              </span>
            </button>
          </div>

          {/* RIGHT SIDE: FULL SHOW IMAGE */}
          <div className="order-1 lg:order-2 lg:col-span-6 relative group w-full lg:pl-1">
            <div className="relative w-full aspect-[16/11] sm:aspect-[16/10] lg:aspect-[4/3] rounded-md overflow-hidden shadow-lg border border-slate-200/80 bg-[#102A43]/5">
              <Image
                src="/imahetrack/abutus.jpeg"
                alt="About Continental Freight India Pvt Ltd"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}