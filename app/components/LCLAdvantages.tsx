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
{/* ========================================= */}
<div className="mb-16 w-full">
  <div className="relative w-full h-[300px] md:h-[400px] overflow-hidden">
    <Image
      src="/lcfpro1.png"
      alt="LCL Freight Banner"
      fill
      className="object-cover"
      sizes="100vw"
    />
  </div>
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
        

      </div>
    </section>
  );
};

export default LCLAdvantages;