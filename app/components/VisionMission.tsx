// // File: app/components/VisionMission.tsx

// "use client";

// import Image from "next/image";

// export default function VisionMission() {
//   return (
//     // Yahan se max-width aur padding hata di hai taaki image full-width ho jaye
//     <section className="w-full relative bg-[#F3F6FA] overflow-hidden">
      
//       {/* Image Container (Ab ye poori screen ki width lega) */}
//       <div className="relative w-full">
        
//         {/* Background Image (Full Width) */}
//         <Image
//           src="/bgbanerhome.png"
//           alt="Continental Freight Banner"
//           width={1920}
//           height={1080}
//           className="w-full h-auto object-contain block"
//           priority
//         />

//         {/* Text Overlay - Center me */}
//         <div className="absolute inset-0 flex items-center justify-center p-4">
          
//           {/* Glass Box */}
//           <div className="flex flex-col items-center justify-center text-center px-6 py-8 md:px-12 md:py-10   max-w-2xl w-full">
            
//             <h1 className="text-2xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-wide mb-3 md:mb-4 leading-tight">
//               CONTINENTAL FREIGHT INDIA PVT. LTD.
//             </h1>
            
//             <p className="text-[#F28C28] text-base md:text-xl font-bold italic mb-4 md:mb-5">
//               Beyond your expectation
//             </p>
            
//             <h2 className="text-sm md:text-lg lg:text-xl font-semibold text-gray-100 mb-2 md:mb-3">
//               Your Global Trade &amp; Logistics Partner
//             </h2>
            
//             <p className="text-gray-300 text-[11px] md:text-sm lg:text-base leading-relaxed">
//               Beyond Logistics. Connecting Global Trade. | Connecting Industries. Moving Businesses Forward.
//             </p>

//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }


// File: app/components/VisionMission.tsx

"use client";

import Image from "next/image";

export default function VisionMission() {
  return (
    <section className="w-full relative bg-[#F3F6FA] overflow-hidden">
      <div className="relative w-full">
        {/* Background Image (Full Width) */}
        <Image
          src="/bgbanerhome.png"
          alt="Continental Freight Banner"
          width={1920}
          height={1080}
          className="w-full h-auto object-contain block"
          priority
        />

        {/* Text Overlay - Center me */}
        <div className="absolute inset-0 flex items-center justify-center p-2 sm:p-4 md:p-6">
          {/* Glass Box */}
          <div className="flex flex-col items-center justify-center text-center px-2.5 py-2 sm:px-6 sm:py-8 md:px-12 md:py-10 rounded-md bg-[#071537]/65 sm:bg-transparent max-w-[92%] sm:max-w-2xl w-full">
            <h1 className="text-[11px] sm:text-2xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-wide mb-0.5 sm:mb-3 md:mb-4 leading-tight">
              CONTINENTAL FREIGHT INDIA PVT. LTD.
            </h1>

            <p className="text-[#F28C28] text-[9px] sm:text-base md:text-xl font-bold italic mb-0.5 sm:mb-4 md:mb-5 leading-tight">
              Beyond your expectation
            </p>

            <h2 className="text-[9px] sm:text-sm md:text-lg lg:text-xl font-semibold text-gray-100 mb-0.5 sm:mb-2 md:mb-3 leading-tight">
              Your Global Trade &amp; Logistics Partner
            </h2>

            <p className="text-gray-200 text-[6.5px] sm:text-xs md:text-sm lg:text-base leading-none sm:leading-relaxed truncate sm:whitespace-normal max-w-full">
              Beyond Logistics. Connecting Global Trade. | Connecting Industries.
              Moving Businesses Forward.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}