// import React from 'react';
// import Image from 'next/image';

// const LCLAdvantages = () => {
//   const advantages = [
//     {
//       id: 1,
//       title: "Cargo receiving",
//       description: "Receiving and counting individual shipments.",
//       image: "/stuffing.jpeg",
//       alt: "Cargo receiving"
//     },
//     {
//       id: 2,
//       title: "Cargo measurement",
//       description: "Measuring CBM and verifying gross weight.",
//       image: "/stuffing2.jpeg",
//       alt: "Cargo measurement"
//     },
//     {
//       id: 3,
//       title: "Palletization",
//       description: "Protecting and securing cargo for transportation.",
//       image: "/stuffing3.jpeg",
//       alt: "Palletization"
//     },
//     {
//       id: 4,
//       title: "Container stuffing",
//       description: "Loading and securing cargo inside the container.",
//       image: "/stuffing1.jpeg",
//       alt: "Container stuffing"
//     }
//   ];

//   return (
//     <section className="py-16 bg-white">
//       <div className="container mx-auto px-4 md:px-8">
        
//         {/* =========================================
//             TOP IMAGES (2 images side-by-side)
//         ========================================= */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-16">
//           <div className="relative w-full h-[300px] md:h-[400px]  overflow-hidden">
//             <Image 
//               src="/lcfpro.jpeg" 
//               alt="LCL Freight 1" 
//               fill 
//               className="object-cover" 
//               sizes="(max-width: 768px) 100vw, 50vw"
//             />
//           </div>
//           <div className="relative w-full h-[300px] md:h-[400px] overflow-hidden ">
//             <Image 
//               src="/lcfpro1.jpeg" 
//               alt="LCL Freight 2" 
//               fill 
//               className="object-cover" 
//               sizes="(max-width: 768px) 100vw, 50vw"
//             />
//           </div>
//         </div>

//         {/* Section Heading */}
//         <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8">
//         LCL cargo stuffing – warehouse activities
//         </h2>

//         {/* Grid Container - 4 Columns */}
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-2 md:gap-4">
          
//           {advantages.map((item) => (
//             <div 
//               key={item.id} 
//               className="flex flex-col bg-[#102A43] rounded-md shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden border border-gray-200"
//             >
              
//               {/* Image Container */}
//               <div className="relative w-full h-[220px] md:h-[250px]">
//                 <Image
//                   src={item.image}
//                   alt={item.alt}
//                   fill
//                   className="object-cover"
//                   sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
//                 />
//               </div>

//               {/* Text Content */}
//               <div className="p-6 flex flex-col gap-3">
//                 <h3 className="text-xl font-bold text-white leading-snug">
//                   {item.title}
//                 </h3>
//                 <p className="text-white text-sm leading-relaxed text-left">
//                   {item.description}
//                 </p>
//               </div>

//             </div>
//           ))}

//         </div>
//       </div>
//     </section>
//   );
// };

// export default LCLAdvantages;




import React from 'react';
import Image from 'next/image';

const LCLAdvantages = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-8">

        {/* =========================================
            TOP IMAGES (2 images side-by-side)
        ========================================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-16">
          <div className="relative w-full h-[300px] md:h-[400px] overflow-hidden">
            <Image
              src="/lcfpro.jpeg"
              alt="LCL Freight 1"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="relative w-full h-[300px] md:h-[400px] overflow-hidden">
            <Image
              src="/lcfpro1.jpeg"
              alt="LCL Freight 2"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>

        {/* Section Heading */}
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8">
          How to calculate the LCL vs FCL break-even point
        </h2>

        {/* =========================================
            EXAMPLE CALCULATION
        ========================================= */}
        <div className="mb-10">
          <h3 className="text-xl md:text-2xl font-bold text-[#102A43] mb-4">
            Example calculation:
          </h3>
          <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-6">
            Assume the following illustrative freight costs:
          </p>

          {/* COST TABLE */}
          <div className="overflow-x-auto rounded-md border border-gray-200 shadow-sm mb-8 max-w-3xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#102A43] text-white">
                  <th className="px-4 md:px-6 py-3 md:py-4 text-sm md:text-base font-semibold">Description</th>
                  <th className="px-4 md:px-6 py-3 md:py-4 text-sm md:text-base font-semibold">Cost</th>
                </tr>
              </thead>
              <tbody className="text-[#526477] text-sm md:text-base">
                <tr className="border-b border-gray-200 bg-white">
                  <td className="px-4 md:px-6 py-3 md:py-4 font-semibold text-[#102A43]">LCL freight rate</td>
                  <td className="px-4 md:px-6 py-3 md:py-4">USD 100 per CBM</td>
                </tr>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <td className="px-4 md:px-6 py-3 md:py-4 font-semibold text-[#102A43]">LCL fixed charges</td>
                  <td className="px-4 md:px-6 py-3 md:py-4">USD 300</td>
                </tr>
                <tr className="bg-white">
                  <td className="px-4 md:px-6 py-3 md:py-4 font-semibold text-[#102A43]">20 FT FCL all-in cost</td>
                  <td className="px-4 md:px-6 py-3 md:py-4">USD 1,800</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* BREAK-EVEN FORMULA - CENTERED & BIG */}
          <div className="flex flex-col items-center justify-center text-center bg-[#F0F7FD] rounded-md p-6 md:p-10 mb-8">
            <p className="text-[#102A43] text-lg md:text-xl font-semibold mb-4">
              Break-even CBM =
            </p>
            <p className="text-[#102A43] text-xl md:text-3xl font-bold mb-6">
              (FCL Cost – LCL Fixed Charges) ÷ (LCL Rate per CBM)
            </p>
            <p className="text-[#1677C8] text-2xl md:text-4xl font-bold">
              = (1800 – 300) / 100 = 15 CBM
            </p>
          </div>
        </div>

        {/* =========================================
            RESULT CARD
        ========================================= */}
        <div className="bg-[#102A43] rounded-md shadow-md p-6 md:p-8 mb-8 max-w-3xl">
          <h3 className="text-white text-lg md:text-xl font-bold mb-2">
            Result of this example
          </h3>
          <p className="text-[#F28C28] text-4xl md:text-5xl font-bold mb-2">
            15 CBM
          </p>
          <p className="text-gray-300 text-sm md:text-base mb-6">
            Illustrative break-even volume
          </p>
          <ul className="text-white text-sm md:text-base space-y-2 list-disc list-inside">
            <li>Below 15 CBM: LCL may be more economical.</li>
            <li>At 15 CBM: Compare both options.</li>
            <li>Above 15 CBM: FCL may offer better value.</li>
          </ul>
        </div>

        {/* FINAL DECISION PARAGRAPH */}
        <div className="text-[#526477] text-base md:text-[17px] leading-relaxed max-w-4xl mb-6">
          <p>
            The final decision should be based on comparable all-in costs, including origin CFS, destination CFS,
            documentation, terminal handling, customs clearance and delivery charges. LCL billing may also be
            based on weight or measurement (W/M), whichever is higher, subject to the applicable tariff.
          </p>
        </div>

        {/* CONTACT REFERENCE */}
        <div className="text-[#1677C8] font-semibold text-base md:text-[17px]">
          Landed-Cost Checker+2
        </div>

      </div>
    </section>
  );
};

export default LCLAdvantages;