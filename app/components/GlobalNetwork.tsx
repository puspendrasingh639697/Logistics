// "use client";

// import { useState, useEffect, useRef } from "react";
// import lottie, { AnimationItem } from "lottie-web";

// function hexToLottieRgb(hex: string): [number, number, number] {
//   const clean = hex.replace("#", "").trim();
//   const fullHex =
//     clean.length === 3
//       ? clean
//           .split("")
//           .map((ch) => ch + ch)
//           .join("")
//       : clean;

//   const num = parseInt(fullHex, 16);
//   return [
//     ((num >> 16) & 255) / 255,
//     ((num >> 8) & 255) / 255,
//     (num & 255) / 255,
//   ];
// }

// function recolorLottie(node: any, targetHex: string): any {
//   const [r, g, b] = hexToLottieRgb(targetHex);

//   function walk(current: any): any {
//     if (Array.isArray(current)) {
//       return current.map((item) => walk(item));
//     }

//     if (current && typeof current === "object") {
//       const next: Record<string, any> = {};

//       for (const [key, value] of Object.entries(current)) {
//         if (key === "c" && value && typeof value === "object") {
//           const colorObj = value as any;

//           if (
//             Array.isArray(colorObj.k) &&
//             colorObj.k.length >= 3 &&
//             typeof colorObj.k[0] === "number"
//           ) {
//             const alpha = colorObj.k.length >= 4 ? colorObj.k[3] : 1;
//             next[key] = {
//               ...colorObj,
//               k: [r, g, b, alpha],
//             };
//             continue;
//           }

//           if (Array.isArray(colorObj.k)) {
//             next[key] = {
//               ...colorObj,
//               k: colorObj.k.map((kf: any) => {
//                 if (!kf || typeof kf !== "object") return kf;
//                 const updatedKf = { ...kf };
//                 if (Array.isArray(kf.s) && kf.s.length >= 3) {
//                   updatedKf.s = [r, g, b, kf.s[3] ?? 1];
//                 }
//                 if (Array.isArray(kf.e) && kf.e.length >= 3) {
//                   updatedKf.e = [r, g, b, kf.e[3] ?? 1];
//                 }
//                 return updatedKf;
//               }),
//             };
//             continue;
//           }
//         }

//         next[key] = walk(value);
//       }

//       return next;
//     }

//     return current;
//   }

//   return walk(node);
// }

// interface FeatureItem {
//   id: string;
//   title: string;
//   desc: string;
// }

// export default function GlobalNetwork() {
//   const containerRef = useRef<HTMLDivElement | null>(null);
//   const animInstanceRef = useRef<AnimationItem | null>(null);
//   const [animationData, setAnimationData] = useState<any>(null);
//   const [errorMsg, setErrorMsg] = useState<string>("");
//   const [activeId, setActiveId] = useState<string>("vision");

//   const DARK_NAVY = "#102A43";

//   useEffect(() => {
//     let active = true;

//     fetch("/ecomars/animation.json")
//       .then((res) => {
//         if (!res.ok) {
//           throw new Error(`HTTP ${res.status}`);
//         }
//         return res.json();
//       })
//       .then((data) => {
//         if (!active) return;
//         const navyAnimation = recolorLottie(data, DARK_NAVY);
//         setAnimationData(navyAnimation);
//       })
//       .catch((err) => {
//         if (!active) return;
//         console.error("Lottie Load Error:", err);
//         setErrorMsg("Animation load nahi ho payi");
//       });

//     return () => {
//       active = false;
//     };
//   }, []);

//   useEffect(() => {
//     if (!animationData || !containerRef.current) return;

//     if (animInstanceRef.current) {
//       animInstanceRef.current.destroy();
//       animInstanceRef.current = null;
//     }

//     containerRef.current.innerHTML = "";

//     const anim = lottie.loadAnimation({
//       container: containerRef.current,
//       renderer: "svg",
//       loop: true,
//       autoplay: true,
//       animationData,
//       rendererSettings: {
//         preserveAspectRatio: "xMidYMid meet",
//       },
//     });

//     animInstanceRef.current = anim;

//     return () => {
//       if (animInstanceRef.current) {
//         animInstanceRef.current.destroy();
//         animInstanceRef.current = null;
//       }
//     };
//   }, [animationData]);

//   const topFeatures: FeatureItem[] = [
//     {
//       id: "vision",
//       title: "Our Vision",
//       desc: "To become a trusted logistics and foreign trade partner, connecting businesses with markets and opportunities in India and around the world",
//     },
//     {
//       id: "mission",
//       title: "Our Mission",
//       desc: "Deliver reliable, responsive and cost-conscious logistics solutions.\nSimplify domestic and international transportation and trade processes.\nSupport customers with sourcing, procurement and shipment coordination.\nBuild dependable relationships with customers, suppliers and logistics partners.\nPromote transparency, service quality and continuous improvement.",
//     },
//     {
//       id: "philosophy",
//       title: "Our Philosophy",
//       desc: "We don't believe in one-size-fits-all logistics.\nWe believe every business deserves a logistics partner who understands its industry, products, operational challenges and specific requirements.\n\nAt Continental Freight India Pvt. Ltd., we combine experienced professionals, industry knowledge and customized solutions to help Indian and overseas businesses move forward with confidence",
//     },
//   ];

//   const bottomFeature: FeatureItem = {
//     id: "approach",
//     title: "Professional Approach",
//     desc: "Our team understands that every industry has different logistics, procurement and supply chain challenges. With our practical industry knowledge and professional expertise, we carefully understand each customer's requirements and develop customized logistics and trade solutions.",
//   };

//   return (
//     <section className="w-full max-w-none bg-white pt-0 pb-0 px-0 overflow-hidden relative -mt-8">
//       <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-0 items-center">
//         {/* LEFT SIDE: LOTTIE ANIMATION */}
//         <div className="w-full flex justify-center items-center relative h-[360px] md:h-[440px] px-4 md:px-8">
//           {errorMsg ? (
//             <div className="text-[#102A43] text-center font-medium text-sm">
//               <p>{errorMsg}</p>
//             </div>
//           ) : (
//             <div
//               ref={containerRef}
//               className="w-full max-w-[500px] h-full"
//             />
//           )}
//           {!animationData && !errorMsg && (
//             <div className="text-[#102A43] text-center font-semibold text-lg absolute">
//               <p>Loading Animation...</p>
//             </div>
//           )}
//         </div>

//         {/* RIGHT SIDE: CLEAN FLAT ACTIVE LIST (NO HOVER, ONLY DARK NAVY) */}
//         <div className="w-full flex flex-col divide-y divide-[#102A43]/15 border-t border-b border-[#102A43]/15 lg:border-t-0 lg:border-b-0">
//           {topFeatures.map((item) => {
//             const isActive = activeId === item.id;
//             return (
//               <div
//                 key={item.id}
//                 onClick={() => setActiveId(item.id)}
//                 role="button"
//                 tabIndex={0}
//                 onKeyDown={(e) => {
//                   if (e.key === "Enter" || e.key === " ") {
//                     setActiveId(item.id);
//                   }
//                 }}
//                 className={`w-full text-left px-6 md:px-10 py-4 cursor-pointer border-l-4 ${
//                   isActive
//                     ? "border-l-[#102A43] bg-[#102A43]/5"
//                     : "border-l-transparent"
//                 }`}
//               >
//                 <h3 className="text-base md:text-lg font-extrabold uppercase tracking-wide mb-1 text-[#102A43]">
//                   {item.title}
//                 </h3>
//                 <p className="text-[#102A43]/80 text-sm leading-relaxed whitespace-pre-line">
//                   {item.desc}
//                 </p>
//               </div>
//             );
//           })}
//         </div>
//       </div>

//       {/* BOTTOM: PROFESSIONAL APPROACH (ONLY DARK NAVY) */}
//       <div
//         onClick={() => setActiveId(bottomFeature.id)}
//         role="button"
//         tabIndex={0}
//         onKeyDown={(e) => {
//           if (e.key === "Enter" || e.key === " ") {
//             setActiveId(bottomFeature.id);
//           }
//         }}
//         className={`w-full text-left px-6 md:px-12 py-6 mt-4 cursor-pointer border-t border-[#102A43]/15 ${
//           activeId === bottomFeature.id
//             ? "bg-[#102A43] text-white"
//             : "bg-[#102A43]/5 text-[#102A43]"
//         }`}
//       >
//         <div className="flex items-center gap-2.5 mb-1.5">
//           <span
//             className={`h-5 w-1 ${
//               activeId === bottomFeature.id ? "bg-white" : "bg-[#102A43]"
//             }`}
//           />
//           <h3
//             className={`text-lg md:text-xl font-extrabold uppercase tracking-wide ${
//               activeId === bottomFeature.id ? "text-white" : "text-[#102A43]"
//             }`}
//           >
//             {bottomFeature.title}
//           </h3>
//         </div>
//         <p
//           className={`text-sm md:text-base leading-relaxed pl-3.5 ${
//             activeId === bottomFeature.id
//               ? "text-white/90"
//               : "text-[#102A43]/80"
//           }`}
//         >
//           {bottomFeature.desc}
//         </p>
//       </div>
//     </section>
//   );
// }


"use client";

import { useState, useEffect, useRef } from "react";
import lottie, { AnimationItem } from "lottie-web";

function hexToLottieRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "").trim();
  const fullHex =
    clean.length === 3
      ? clean
          .split("")
          .map((ch) => ch + ch)
          .join("")
      : clean;

  const num = parseInt(fullHex, 16);
  return [
    ((num >> 16) & 255) / 255,
    ((num >> 8) & 255) / 255,
    (num & 255) / 255,
  ];
}

function recolorLottie(node: any, targetHex: string): any {
  const [r, g, b] = hexToLottieRgb(targetHex);

  function walk(current: any): any {
    if (Array.isArray(current)) {
      return current.map((item) => walk(item));
    }

    if (current && typeof current === "object") {
      const next: Record<string, any> = {};

      for (const [key, value] of Object.entries(current)) {
        if (key === "c" && value && typeof value === "object") {
          const colorObj = value as any;

          if (
            Array.isArray(colorObj.k) &&
            colorObj.k.length >= 3 &&
            typeof colorObj.k[0] === "number"
          ) {
            const alpha = colorObj.k.length >= 4 ? colorObj.k[3] : 1;
            next[key] = {
              ...colorObj,
              k: [r, g, b, alpha],
            };
            continue;
          }

          if (Array.isArray(colorObj.k)) {
            next[key] = {
              ...colorObj,
              k: colorObj.k.map((kf: any) => {
                if (!kf || typeof kf !== "object") return kf;
                const updatedKf = { ...kf };
                if (Array.isArray(kf.s) && kf.s.length >= 3) {
                  updatedKf.s = [r, g, b, kf.s[3] ?? 1];
                }
                if (Array.isArray(kf.e) && kf.e.length >= 3) {
                  updatedKf.e = [r, g, b, kf.e[3] ?? 1];
                }
                return updatedKf;
              }),
            };
            continue;
          }
        }

        next[key] = walk(value);
      }

      return next;
    }

    return current;
  }

  return walk(node);
}

interface FeatureItem {
  id: string;
  title: string;
  desc: string;
}

export default function GlobalNetwork() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const animInstanceRef = useRef<AnimationItem | null>(null);
  const [animationData, setAnimationData] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState<string>("");

  const DARK_NAVY = "#102A43";

  useEffect(() => {
    let active = true;

    fetch("/ecomars/animation.json")
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        if (!active) return;
        const navyAnimation = recolorLottie(data, DARK_NAVY);
        setAnimationData(navyAnimation);
      })
      .catch((err) => {
        if (!active) return;
        console.error("Lottie Load Error:", err);
        setErrorMsg("Animation load nahi ho payi");
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!animationData || !containerRef.current) return;

    if (animInstanceRef.current) {
      animInstanceRef.current.destroy();
      animInstanceRef.current = null;
    }

    containerRef.current.innerHTML = "";

    const anim = lottie.loadAnimation({
      container: containerRef.current,
      renderer: "svg",
      loop: true,
      autoplay: true,
      animationData,
      rendererSettings: {
        preserveAspectRatio: "xMinYMid meet",
      },
    });

    animInstanceRef.current = anim;

    return () => {
      if (animInstanceRef.current) {
        animInstanceRef.current.destroy();
        animInstanceRef.current = null;
      }
    };
  }, [animationData]);

  const topFeatures: FeatureItem[] = [
    {
      id: "vision",
      title: "Our Vision",
      desc: "To become a trusted logistics and foreign trade partner, connecting businesses with markets and opportunities in India and around the world",
    },
    {
      id: "mission",
      title: "Our Mission",
      desc: "Deliver reliable, responsive and cost-conscious logistics solutions.\nSimplify domestic and international transportation and trade processes.\nSupport customers with sourcing, procurement and shipment coordination.\nBuild dependable relationships with customers, suppliers and logistics partners.\nPromote transparency, service quality and continuous improvement.",
    },
    {
      id: "philosophy",
      title: "Our Philosophy",
      desc: "We don't believe in one-size-fits-all logistics.\nWe believe every business deserves a logistics partner who understands its industry, products, operational challenges and specific requirements.\n\nAt Continental Freight India Pvt. Ltd., we combine experienced professionals, industry knowledge and customized solutions to help Indian and overseas businesses move forward with confidence",
    },
  ];

  const bottomFeature: FeatureItem = {
    id: "approach",
    title: "Professional Approach",
    desc: "Our team understands that every industry has different logistics, procurement and supply chain challenges. With our practical industry knowledge and professional expertise, we carefully understand each customer's requirements and develop customized logistics and trade solutions.",
  };

  return (
    <section className="w-full max-w-none bg-white pt-0 pb-0 px-0 overflow-hidden relative -mt-8">
      <div className="w-full max-w-none grid grid-cols-1 lg:grid-cols-2 gap-0 items-center">
        {/* LEFT SIDE: LOTTIE ANIMATION */}
        <div className="w-full max-w-none flex justify-start items-center relative h-[360px] md:h-[440px] px-0">
          {errorMsg ? (
            <div className="text-[#102A43] text-left font-medium text-sm px-2">
              <p>{errorMsg}</p>
            </div>
          ) : (
            <div
              ref={containerRef}
              className="w-full max-w-none h-full"
            />
          )}
          {!animationData && !errorMsg && (
            <div className="text-[#102A43] text-left font-semibold text-lg absolute px-2">
              <p>Loading Animation...</p>
            </div>
          )}
        </div>

        {/* RIGHT SIDE: CLEAN LIST (NO BORDER, NO HOVER, ONLY DARK NAVY) */}
        <div className="w-full max-w-none flex flex-col">
          {topFeatures.map((item) => (
            <div
              key={item.id}
              className="w-full max-w-none text-left px-2 py-3.5"
            >
              <h3 className="w-full max-w-none text-base md:text-lg font-extrabold uppercase tracking-wide mb-1 text-[#102A43]">
                {item.title}
              </h3>
              <p className="w-full max-w-none text-[#102A43]/80 text-sm leading-relaxed whitespace-pre-line">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* BOTTOM: PROFESSIONAL APPROACH (DARK NAVY STRIP, NO BORDER, NO HOVER) */}
      <div className="w-full max-w-none text-left px-3 md:px-5 py-5 mt-2 bg-[#102A43] text-white">
        <div className="flex items-center gap-2 mb-1">
          <span className="h-4 w-1 bg-white" />
          <h3 className="text-lg md:text-xl font-extrabold uppercase tracking-wide text-white">
            {bottomFeature.title}
          </h3>
        </div>
        <p className="w-full max-w-none text-sm md:text-base leading-relaxed pl-3 text-white/90">
          {bottomFeature.desc}
        </p>
      </div>
    </section>
  );
}