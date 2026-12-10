// // File: app/components/About.tsx

// "use client";

// import { useState } from "react";
// import Image from "next/image";
// import Link from "next/link";
// import { ArrowRight, ChevronUp } from "lucide-react";

// export default function About() {
//   const [expanded, setExpanded] = useState(false);

//   return (
//     <section
//       id="about"
//       className="relative w-full overflow-hidden scroll-mt-24 py-16 sm:py-20 lg:py-28"
//     >
//       {/* 1. BACKGROUND IMAGE */}
//       <div className="absolute inset-0 -z-20 w-full h-full">
//         <Image
//           src="/bgabout1.png" 
//           alt="About Us Background"
//           fill
//           sizes="100vw"
//           className="object-cover object-center"
//           priority
//         />
//       </div>

//       {/* 2. LIGHT OVERLAY */}
//       <div className="absolute inset-0 -z-10 bg-white/80 sm:bg-white/70"></div>

//       {/* 3. MAIN CONTENT CONTAINER */}
//       <div className="relative z-10 max-w-8xl mx-auto px-5 sm:px-8 md:px-14 lg:px-20">
//         <div className="flex flex-col lg:flex-row items-center lg:items-start gap-10 lg:gap-12">
          
//           {/* LEFT SIDE: TEXT CONTENT */}
//           <div className="w-full lg:w-1/2 flex flex-col bg-white/90 lg:bg-transparent p-6 lg:p-0 rounded-2xl shadow-lg lg:shadow-none">
            
//             <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#102A43] mb-4 sm:mb-6 tracking-tight">
//               About Us
//             </h2>
            
//             <h3 className="text-lg sm:text-xl lg:text-3xl font-bold text-[#102A43] mb-4 sm:mb-5">
//               Global Transport. Local people.
//             </h3>
            
//             {/* GAP KAM KAR DIYA HAI YAHAN */}
//             <div className="text-[#526477] text-base sm:text-[17px] space-y-3 mb-6 text-left sm:text-justify leading-[1.7]">
//               <p>
//                 Continental Freight India Pvt Ltd. is a logistics, freight forwarding, Custom Clearance and foreign trade solutions company focused on helping businesses manage domestic and international cargo movements. We aim to simplify global trade through coordinated logistics, project cargo management, import-export support, DGFT related consultancy assistance, product sourcing, international procurement and supply chain solutions.
//               </p>
              
//               <p>
//                 From identifying suppliers and coordinating purchases to arranging freight, supporting trade documentation and managing delivery coordination, our objective is to provide businesses with a dependable, single-window logistics and trade support partner.
//               </p>

//               {expanded && (
//                 <div className="pt-3 mt-2 border-t border-slate-300 space-y-2 text-[15px] text-[#334E68]">
//                   <p>
//                     Our operational coverage spans air and sea freight forwarding, customs brokerage, domestic transportation, vendor sourcing, and end-to-end compliance coordination across key trade hubs.
//                   </p>
//                   <div>
//                     <Link
//                       href="/contact"
//                       className="inline-flex items-center gap-2 font-semibold text-[#102A43] hover:text-[#F28C28] transition-colors mt-1"
//                     >
//                       Connect with our team
//                       <ArrowRight size={16} />
//                     </Link>
//                   </div>
//                 </div>
//               )}
//             </div>

//             {/* READ MORE BUTTON */}
//             <button
//               type="button"
//               onClick={() => setExpanded((prev) => !prev)}
//               aria-expanded={expanded}
//               className="flex items-center gap-3 text-base sm:text-lg font-bold text-[#102A43] hover:text-[#F28C28] group w-fit cursor-pointer transition-colors"
//             >
//               <span>{expanded ? "Show Less" : "Read More"}</span>
//               <span className="bg-[#102A43] text-white p-2 rounded-full transition-all duration-300 group-hover:bg-[#F28C28] group-hover:translate-x-0.5">
//                 {expanded ? <ChevronUp size={20} /> : <ArrowRight size={20} />}
//               </span>
//             </button>

//           </div>

//           {/* RIGHT SIDE: EMPTY SPACER */}
//           <div className="hidden lg:block w-full lg:w-1/2"></div>

//         </div>
//       </div>
//     </section>
//   );
// }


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
      className="relative w-full overflow-hidden scroll-mt-24 pt-0 pb-12 sm:pb-16 -mt-1"
    >
      {/* 1. BACKGROUND IMAGE */}
      <div className="absolute inset-0 -z-20 w-full h-full">
        <Image
          src="/bgabout1.png"
          alt="About Us Background"
          fill
          sizes="100vw"
          className="object-cover object-center"
          priority
        />
      </div>

      {/* 2. LIGHT OVERLAY */}
      <div className="absolute inset-0 -z-10 bg-white/40 sm:bg-white/40"></div>

      {/* 3. MAIN CONTENT CONTAINER */}
      <div className="relative z-10 w-full px-5 sm:px-8 md:px-14 lg:px-20 pt-10 sm:pt-14 lg:pt-16">
        <div className="flex flex-col lg:flex-row items-start">
          {/* LEFT SIDE: HEADING + TEXT CONTENT */}
          <div className="w-full lg:w-1/2 flex flex-col bg-white/90 lg:bg-transparent p-6 lg:p-0 rounded-2xl shadow-lg lg:shadow-none">
            <h2 className="text-left text-3xl sm:text-2xl lg:text-4xl font-bold text-[#102A43] mb-3 sm:mb-4 tracking-tight">
              About Us
            </h2>

            <h3 className="text-lg sm:text-xl lg:text-3xl font-bold text-[#102A43] mb-4 sm:mb-5">
              Global Transport. Local people.
            </h3>

            <div className="text-[#526477] text-base sm:text-[17px] space-y-3 mb-6 text-left leading-[1.7]">
              <p>
                Continental Freight India Pvt Ltd. is a logistics, freight forwarding, Custom Clearance and foreign trade solutions company focused on helping businesses manage domestic and international cargo movements. We aim to simplify global trade through coordinated logistics, project cargo management, import-export support, DGFT related consultancy assistance, product sourcing, international procurement and supply chain solutions.
              </p>

              <p>
                From identifying suppliers and coordinating purchases to arranging freight, supporting trade documentation and managing delivery coordination, our objective is to provide businesses with a dependable, single-window logistics and trade support partner.
              </p>

              {expanded && (
                <div className="pt-3 mt-2 border-t border-slate-300 space-y-2 text-[15px] text-[#334E68]">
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
              )}
            </div>

            {/* READ MORE BUTTON */}
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="flex items-center gap-3 text-base sm:text-lg font-bold text-[#102A43] hover:text-[#F28C28] group w-fit cursor-pointer transition-colors"
            >
              <span>{expanded ? "Show Less" : "Read More"}</span>
              <span className="bg-[#102A43] text-white p-2 rounded-full transition-all duration-300 group-hover:bg-[#F28C28] group-hover:translate-x-0.5">
                {expanded ? <ChevronUp size={20} /> : <ArrowRight size={20} />}
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}