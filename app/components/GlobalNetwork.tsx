// // File: app/components/GlobalNetwork.tsx

// "use client";

// import Image from "next/image";
// import { Truck, Users, Headphones, ShieldCheck, Globe } from "lucide-react";

// export default function GlobalNetwork() {
//   const features = [
//     {
//       title: "Our Vision",
//       desc: "To become a trusted logistics and foreign trade partner, connecting businesses with markets and opportunities in India and around the world",
//       icon: <Truck size={24} strokeWidth={2.2} />,
//       // Exact positions along the right curve of the large circle
//       posClass: "lg:top-[3%] lg:left-[42%]",
//     },
//     {
//       title: "Our Mission",
//       desc: "Deliver reliable, responsive and cost-conscious logistics solutions.
// Simplify domestic and international transportation and trade processes.
// Support customers with sourcing, procurement and shipment coordination.
// Build dependable relationships with customers, suppliers and logistics partners.
// Promote transparency, service quality and continuous improvement.",
//       icon: <Users size={24} strokeWidth={2.2} />,
//       posClass: "lg:top-[24%] lg:left-[48.5%]",
//     },
//     {
//       title: "Our Philosophy",
//       desc: "We don't believe in one-size-fits-all logistics.
// We believe every business deserves a logistics partner who understands its industry, products, operational challenges and specific requirements.

// At Continental Freight India Pvt. Ltd., we combine experienced professionals, industry knowledge and customized solutions to help Indian and overseas businesses move forward with confidence",
//       icon: <Headphones size={24} strokeWidth={2.2} />,
//       posClass: "lg:top-[45%] lg:left-[50.5%]",
//     },
//     {
//       title: "Professional Approach",
//       desc: "Our team understands that every industry has different logistics, procurement and supply chain challenges. With our practical industry knowledge and professional expertise, we carefully understand each customer's requirements and develop customized logistics and trade solutions.

// We focus on:
// Understanding customer and industry requirements.
// Planning efficient domestic and international logistics.
// Managing procurement and supplier coordination.
// Coordinating customs, DGFT and foreign trade requirements.
// Handling project cargo and specialized transportation.
// Providing cost-effective and reliable supply chain solutions.",
//       icon: <ShieldCheck size={24} strokeWidth={2.2} />,
//       posClass: "lg:top-[66%] lg:left-[48.5%]",
//     },
    
//   ];

//   return (
//     <section className="w-full bg-[#fafafa] py-20 px-6 md:px-16 overflow-hidden relative">
//       <style jsx>{`
//         @keyframes spinOrbit {
//           0% {
//             transform: rotate(0deg);
//           }
//           100% {
//             transform: rotate(360deg);
//           }
//         }
//         .rotating-circle {
//           animation: spinOrbit 30s linear infinite;
//         }
//       `}</style>

//       <div className="max-w-7xl mx-auto relative lg:h-[780px] flex flex-col lg:flex-row items-center">
        
//         {/* LARGE ROTATING ORBIT CIRCLE (Behind Vehicles, Passing Through All 5 Icons) */}
//         <div className="hidden lg:block absolute left-[4%] top-1/2 -translate-y-1/2 w-[620px] h-[620px] pointer-events-none z-0">
//           <div className="rotating-circle w-full h-full">
//             <svg viewBox="0 0 620 620" className="w-full h-full">
//               {/* Main Circular Track */}
//               <circle
//                 cx="310"
//                 cy="310"
//                 r="300"
//                 fill="none"
//                 stroke="#102A43"
//                 strokeWidth="2"
//                 strokeOpacity="0.35"
//                 strokeDasharray="12 6"
//               />
//               {/* Moving Dots on the Circle Track */}
//               <circle cx="310" cy="10" r="6" fill="#102A43" />
//               <circle cx="610" cy="310" r="6" fill="#102A43" />
//               <circle cx="310" cy="610" r="6" fill="#102A43" />
//               <circle cx="10" cy="310" r="6" fill="#102A43" />
//             </svg>
//           </div>
//         </div>

//         {/* LEFT SIDE: Vehicles & Globe Image */}
//         <div className="w-full lg:w-[52%] relative z-10 flex justify-center lg:justify-start mb-12 lg:mb-0">
//           <Image
//             src="/shipimages.png"
//             alt="Global Logistics Vehicles"
//             width={720}
//             height={720}
//             className="object-contain w-full max-w-[660px] drop-shadow-2xl"
//             priority
//           />
//         </div>

//         {/* RIGHT SIDE: 5 Icons Positioned Directly on the Circle Track + Content */}
//         <div className="w-full lg:w-[48%] lg:static relative z-20 flex flex-col gap-6 lg:block">
//           {features.map((item, index) => (
//             <div
//               key={index}
//               className={`flex items-start gap-5 lg:absolute ${item.posClass} w-full lg:max-w-[540px] group`}
//             >
//               {/* Circular Icon Badge sitting directly on the rotating ring */}
//               <div className="shrink-0 w-16 h-16 rounded-full bg-[#E6EEF5] border-[5px] border-white shadow-lg flex items-center justify-center text-[#102A43] group-hover:bg-[#102A43] group-hover:text-white transition-all duration-300">
//                 {item.icon}
//               </div>

//               {/* Heading & Description */}
//               <div className="pt-1">
//                 <h3 className="text-base md:text-lg font-extrabold text-[#102A43] uppercase tracking-wide mb-1">
//                   {item.title}
//                 </h3>
//                 <p className="text-[#526477] text-sm leading-relaxed">
//                   {item.desc}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>

//       </div>
//     </section>
//   );
// }



// File: app/components/GlobalNetwork.tsx

"use client";

import Image from "next/image";
import { Truck, Users, Headphones, ShieldCheck } from "lucide-react";

export default function GlobalNetwork() {
  const features = [
    {
      title: "Our Vision",
      desc: "To become a trusted logistics and foreign trade partner, connecting businesses with markets and opportunities in India and around the world",
      icon: <Truck size={24} strokeWidth={2.2} />,
      posClass: "lg:top-[2%] lg:left-[40%]",
    },
    {
      title: "Our Mission",
      desc: "Deliver reliable, responsive and cost-conscious logistics solutions.\nSimplify domestic and international transportation and trade processes.\nSupport customers with sourcing, procurement and shipment coordination.\nBuild dependable relationships with customers, suppliers and logistics partners.\nPromote transparency, service quality and continuous improvement.",
      icon: <Users size={24} strokeWidth={2.2} />,
      posClass: "lg:top-[18%] lg:left-[47.5%]",
    },
    {
      title: "Our Philosophy",
      desc: "We don't believe in one-size-fits-all logistics.\nWe believe every business deserves a logistics partner who understands its industry, products, operational challenges and specific requirements.\n\nAt Continental Freight India Pvt. Ltd., we combine experienced professionals, industry knowledge and customized solutions to help Indian and overseas businesses move forward with confidence",
      icon: <Headphones size={24} strokeWidth={2.2} />,
      posClass: "lg:top-[41%] lg:left-[49.5%]",
    },
    {
      title: "Professional Approach",
      desc: "Our team understands that every industry has different logistics, procurement and supply chain challenges. With our practical industry knowledge and professional expertise, we carefully understand each customer's requirements and develop customized logistics and trade solutions.\n\nWe focus on:\nUnderstanding customer and industry requirements.\nPlanning efficient domestic and international logistics.\nManaging procurement and supplier coordination.\nCoordinating customs, DGFT and foreign trade requirements.\nHandling project cargo and specialized transportation.\nProviding cost-effective and reliable supply chain solutions.",
      icon: <ShieldCheck size={24} strokeWidth={2.2} />,
      posClass: "lg:top-[67%] lg:left-[47.5%]",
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

      <div className="max-w-7xl mx-auto relative lg:min-h-[920px] flex flex-col lg:flex-row items-center">
        
        {/* LARGE ROTATING ORBIT CIRCLE (Behind Vehicles, Passing Through Icons) */}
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
        <div className="w-full lg:w-[46%] relative z-10 flex justify-center lg:justify-start mb-12 lg:mb-0">
          <Image
            src="/shipimages.png"
            alt="Global Logistics Vehicles"
            width={720}
            height={720}
            className="object-contain w-full max-w-[600px] drop-shadow-2xl"
            priority
          />
        </div>

        {/* RIGHT SIDE: Icons Positioned on the Circle Track + Content */}
        <div className="w-full lg:w-[54%] lg:static relative z-20 flex flex-col gap-6 lg:block">
          {features.map((item, index) => (
            <div
              key={index}
              className={`flex items-start gap-5 lg:absolute ${item.posClass} w-full lg:max-w-[540px] group`}
            >
              {/* Circular Icon Badge sitting on the rotating ring */}
              <div className="shrink-0 w-16 h-16 rounded-full bg-[#E6EEF5] border-[5px] border-white shadow-lg flex items-center justify-center text-[#102A43] group-hover:bg-[#102A43] group-hover:text-white transition-all duration-300">
                {item.icon}
              </div>

              {/* Heading & Description */}
              <div className="pt-1">
                <h3 className="text-base md:text-lg font-extrabold text-[#102A43] uppercase tracking-wide mb-1">
                  {item.title}
                </h3>
                <p className="text-[#526477] text-sm leading-relaxed whitespace-pre-line">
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