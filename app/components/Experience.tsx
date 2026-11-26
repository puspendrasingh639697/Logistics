// // File: app/components/IndustryExperience.tsx

// import { Factory, Smartphone, Pill, Car, Utensils, Hammer, Ship, Briefcase, Layers } from "lucide-react";

// export default function IndustryExperience() {
//   // PDF se exact 9 industries ka data
//   const industries = [
//     { 
//       title: "Automobile Industry", 
//       desc: "Auto components, spare parts and accessories.", 
//       icon: <Car size={28} /> 
//     },
//     { 
//       title: "Electronics Industry", 
//       desc: "Electronic components and electrical equipment.", 
//       icon: <Layers size={28} /> 
//     },
//     { 
//       title: "Mobile Phones & Accessories", 
//       desc: "Mobile devices and related accessories.", 
//       icon: <Smartphone size={28} /> 
//     },
//     { 
//       title: "Steel Industry", 
//       desc: "Movement of Steel products, coils, sheets and industrial materials.", 
//       icon: <Factory size={28} /> 
//     },
//     { 
//       title: "Food Processing Industry", 
//       desc: "Food products logistics, processing equipment and packaging materials.", 
//       icon: <Utensils size={28} /> 
//     },
//     { 
//       title: "Construction & Building Materials", 
//       desc: "Construction supplies, machinery and project materials.", 
//       icon: <Hammer size={28} /> 
//     },
//     { 
//       title: "Pharmaceutical Industry", 
//       desc: "Medicines, medical equipment and healthcare products.", 
//       icon: <Pill size={28} /> 
//     },
//     { 
//       title: "Other Manufacturing Sectors", 
//       desc: "Industrial products, machinery and specialized cargo.", 
//       icon: <Briefcase size={28} /> 
//     },
//     { 
//       title: "Company Acquisitions Projects", 
//       desc: "Cross border mergers and acquisitions projects.", 
//       icon: <Ship size={28} /> 
//     }
//   ];

//   return (
//     <div className="w-full bg-[#FFFFFF] py-20 px-8 md:px-20">
//       <div className="max-w-7xl mx-auto">
        
//         {/* Heading & Intro */}
//         <div className="text-center mb-16">
//           <h2 className="text-3xl md:text-5xl font-bold text-[#102A43] mb-6 uppercase tracking-wide">
//             Our Industry Experience
//           </h2>
//           <p className="text-lg text-[#526477] max-w-4xl mx-auto leading-relaxed">
//             Over the years, our team has developed extensive knowledge and practical understanding of manufacturing industries, trading businesses and their diverse supply chain requirements. Our professionals have successfully handled logistics and procurement requirements across multiple industry sectors, including:
//           </p>
//         </div>

//         {/* 9 Industries Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {industries.map((ind, index) => (
//             <div 
//               key={index} 
//               className="flex items-start gap-5 p-6 rounded-xl border border-gray-100 bg-white shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-300"
//             >
//               <div className="bg-blue-50 p-3 rounded-lg text-blue-800 shrink-0">
//                 {ind.icon}
//               </div>
//               <div>
//                 <h3 className="text-lg font-bold text-gray-800 mb-2">{ind.title}</h3>
//                 <p className="text-gray-600 text-sm leading-relaxed">{ind.desc}</p>
//               </div>
//             </div>
//           ))}
//         </div>

//       </div>
//     </div>
//   );
// }




// File: app/components/IndustryExperience.tsx

import Image from "next/image";

export default function IndustryExperience() {
  // PDF se exact 9 industries ka data (Icons ki jagah aapki images)
  const industries = [
    { 
      title: "Automobile Industry", 
      desc: "Auto components, spare parts and accessories.", 
      img: "/touch.png" 
    },
    { 
      title: "Electronics Industry", 
      desc: "Electronic components and electrical equipment.", 
      img: "/technology.png" 
    },
    { 
      title: "Mobile Phones & Accessories", 
      desc: "Mobile devices and related accessories.", 
      img: "/manufacturing.png" 
    },
    { 
      title: "Steel Industry", 
      desc: "Movement of Steel products, coils, sheets and industrial materials.", 
      img: "/crane.png" 
    },
    { 
      title: "Food Processing Industry", 
      desc: "Food products logistics, processing equipment and packaging materials.", 
      img: "/processed-food.png" 
    },
    { 
      title: "Construction & Building Materials", 
      desc: "Construction supplies, machinery and project materials.", 
      img: "/construction.png" 
    },
    { 
      title: "Pharmaceutical Industry", 
      desc: "Medicines, medical equipment and healthcare products.", 
      img: "/pharmaceutical.png" 
    },
    { 
      title: "Other Manufacturing Sectors", 
      desc: "Industrial products, machinery and specialized cargo.", 
      img: "/manufacturing.png" 
    },
    { 
      title: "Company Acquisitions Projects", 
      desc: "Cross border mergers and acquisitions projects.", 
      img: "/breakdown.png" 
    }
  ];

  return (
    <div className="w-full bg-[#FFFFFF] py-20 px-8 md:px-20">
      <div className="max-w-7xl mx-auto">
        
        {/* Heading & Intro */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-[#102A43] mb-6 uppercase tracking-wide">
            Our Industry Experience
          </h2>
          <p className="text-lg text-[#526477] max-w-4xl mx-auto leading-relaxed">
            Over the years, our team has developed extensive knowledge and practical understanding of manufacturing industries, trading businesses and their diverse supply chain requirements. Our professionals have successfully handled logistics and procurement requirements across multiple industry sectors, including:
          </p>
        </div>

        {/* 9 Industries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((ind, index) => (
            <div 
              key={index} 
              className="flex items-start gap-5 p-6 rounded-xl border border-gray-100 bg-white shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-300"
            >
              {/* Image Container */}
              <div className="bg-blue-50 p-3 rounded-lg shrink-0 flex items-center justify-center w-14 h-14">
                <Image 
                  src={ind.img} 
                  alt={ind.title} 
                  width={32} 
                  height={32} 
                  className="object-contain"
                />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">{ind.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{ind.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}