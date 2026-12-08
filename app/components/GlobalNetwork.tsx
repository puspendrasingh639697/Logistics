// "use client";

// import Image from "next/image";
// import { useState, useEffect } from "react";
// import { Player } from "@lottiefiles/react-lottie-player";

// export default function GlobalNetwork() {
//   const [animationData, setAnimationData] = useState<any>(null);

//   // Lottie JSON load kar rahe hain
//   useEffect(() => {
//     fetch('/ecomars/animation.json')
//       .then((res) => {
//         if (!res.ok) throw new Error("File not found");
//         return res.json();
//       })
//       .then((data) => setAnimationData(data))
//       .catch((err) => console.error("Lottie Load Error:", err));
//   }, []);

//   // Aapka Data
//   const features = [
//     {
//       title: "Our Vision",
//       desc: "To become a trusted logistics and foreign trade partner, connecting businesses with markets and opportunities in India and around the world",
//     },
//     {
//       title: "Our Mission",
//       desc: "Deliver reliable, responsive and cost-conscious logistics solutions.\nSimplify domestic and international transportation and trade processes.\nSupport customers with sourcing, procurement and shipment coordination.\nBuild dependable relationships with customers, suppliers and logistics partners.\nPromote transparency, service quality and continuous improvement.",
//     },
//     {
//       title: "Our Philosophy",
//       desc: "We don't believe in one-size-fits-all logistics.\nWe believe every business deserves a logistics partner who understands its industry, products, operational challenges and specific requirements.\n\nAt Continental Freight India Pvt. Ltd., we combine experienced professionals, industry knowledge and customized solutions to help Indian and overseas businesses move forward with confidence",
//     },
//     {
//       title: "Professional Approach",
//       desc: "Our team understands that every industry has different logistics, procurement and supply chain challenges. With our practical industry knowledge and professional expertise, we carefully understand each customer's requirements and develop customized logistics and trade solutions.",
//     },
//   ];

//   return (
//     // Yahan pt-0 aur -mt-8 laga diya hai taaki top gap khatam ho
//     <section className="w-full bg-white pt-0 pb-16 px-6 md:px-16 overflow-hidden relative -mt-8">
      
//       <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
//         {/* ================= LEFT SIDE: LOTTIE ANIMATION ================= */}
//         <div className="w-full flex justify-center items-center relative min-h-[400px]">
//           {animationData ? (
//             <div className="w-full max-w-[500px]">
//               <Player
//                 autoplay
//                 loop
//                 src={animationData}
//                 style={{ height: '100%', width: '100%' }}
//               />
//             </div>
//           ) : (
//             <div className="text-[#102A43] text-center font-semibold text-lg">
//               <p>Loading Animation...</p>
//             </div>
//           )}
//         </div>

//         {/* ================= RIGHT SIDE: DATA ================= */}
//         <div className="flex flex-col gap-8">
//           {features.map((item: any, index: number) => (
//             <div key={index} className="w-full text-left">
//               <h3 className="text-lg md:text-xl font-extrabold text-[#102A43] uppercase tracking-wide mb-2">
//                 {item.title}
//               </h3>
//               <p className="text-[#526477] text-sm md:text-base leading-relaxed whitespace-pre-line">
//                 {item.desc}
//               </p>
//             </div>
//           ))}
//         </div>

//       </div>
//     </section>
//   );
// }


"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import dynamic from "next/dynamic";

// ===== FIX: Player ko dynamic import kiya taaki SSR error na aaye =====
const Player = dynamic(
  () => import("@lottiefiles/react-lottie-player").then((mod) => mod.Player),
  { ssr: false }
);
// =====================================================================

export default function GlobalNetwork() {
  const [animationData, setAnimationData] = useState<any>(null);

  // Lottie JSON load kar rahe hain
  useEffect(() => {
    fetch('/ecomars/animation.json')
      .then((res) => {
        if (!res.ok) throw new Error("File not found");
        return res.json();
      })
      .then((data) => setAnimationData(data))
      .catch((err) => console.error("Lottie Load Error:", err));
  }, []);

  // Aapka Data
  const features = [
    {
      title: "Our Vision",
      desc: "To become a trusted logistics and foreign trade partner, connecting businesses with markets and opportunities in India and around the world",
    },
    {
      title: "Our Mission",
      desc: "Deliver reliable, responsive and cost-conscious logistics solutions.\nSimplify domestic and international transportation and trade processes.\nSupport customers with sourcing, procurement and shipment coordination.\nBuild dependable relationships with customers, suppliers and logistics partners.\nPromote transparency, service quality and continuous improvement.",
    },
    {
      title: "Our Philosophy",
      desc: "We don't believe in one-size-fits-all logistics.\nWe believe every business deserves a logistics partner who understands its industry, products, operational challenges and specific requirements.\n\nAt Continental Freight India Pvt. Ltd., we combine experienced professionals, industry knowledge and customized solutions to help Indian and overseas businesses move forward with confidence",
    },
    {
      title: "Professional Approach",
      desc: "Our team understands that every industry has different logistics, procurement and supply chain challenges. With our practical industry knowledge and professional expertise, we carefully understand each customer's requirements and develop customized logistics and trade solutions.",
    },
  ];

  return (
    // Yahan pt-0 aur -mt-8 laga diya hai taaki top gap khatam ho
    <section className="w-full bg-white pt-0 pb-16 px-6 md:px-16 overflow-hidden relative -mt-8">
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* ================= LEFT SIDE: LOTTIE ANIMATION ================= */}
        <div className="w-full flex justify-center items-center relative min-h-[400px]">
          {animationData ? (
            <div className="w-full max-w-[500px]">
              <Player
                autoplay
                loop
                src={animationData}
                style={{ height: '100%', width: '100%' }}
              />
            </div>
          ) : (
            <div className="text-[#102A43] text-center font-semibold text-lg">
              <p>Loading Animation...</p>
            </div>
          )}
        </div>

        {/* ================= RIGHT SIDE: DATA ================= */}
        <div className="flex flex-col gap-8">
          {features.map((item: any, index: number) => (
            <div key={index} className="w-full text-left">
              <h3 className="text-lg md:text-xl font-extrabold text-[#102A43] uppercase tracking-wide mb-2">
                {item.title}
              </h3>
              <p className="text-[#526477] text-sm md:text-base leading-relaxed whitespace-pre-line">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}