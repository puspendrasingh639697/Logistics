// // File: app/components/Services.tsx

// import { ArrowRight } from "lucide-react";

// export default function Services() {
//   return (
//     <div className="w-full bg-white flex justify-center">
//       {/* Container for the 3 columns */}
//       <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-3">
        
//         {/* Column 1: E-Quote */}
//         <div className="bg-white p-16 flex flex-col items-center text-center transition-all duration-300 group/box hover:bg-blue-800">
//           <h2 className="text-4xl font-bold mb-6 text-[#0a0f12] group-hover/box:text-white transition-colors">E-Quote</h2>
//           <p className="text-lg text-gray-700 mb-8 leading-relaxed group-hover/box:text-gray-100 transition-colors">
//             No need to wait, get a freight quote in a matter of minutes.
//           </p>
//           <button className="flex items-center gap-3 text-lg font-bold text-[#0a0f12] group-hover/box:text-white transition-colors group">
//             Get a Quote
//             <span className="bg-[#e5272c] text-white p-2 rounded-full transition-colors group-hover:bg-white group-hover:text-blue-800">
//               <ArrowRight size={20} />
//             </span>
//           </button>
//         </div>

//         {/* Column 2: Schedules */}
//         <div className="bg-white p-16 flex flex-col items-center text-center transition-all duration-300 group/box hover:bg-blue-800">
//           <h2 className="text-4xl font-bold mb-6 text-[#0a0f12] group-hover/box:text-white transition-colors">Schedules</h2>
//           <p className="text-lg text-gray-700 mb-8 leading-relaxed group-hover/box:text-gray-100 transition-colors">
//             Stay ahead. Prepare and plan your next shipment and delivery.
//           </p>
//           <button className="flex items-center gap-3 text-lg font-bold text-[#0a0f12] group-hover/box:text-white transition-colors group">
//             View Schedules
//             <span className="bg-[#e5272c] text-white p-2 rounded-full transition-colors group-hover:bg-white group-hover:text-blue-800">
//               <ArrowRight size={20} />
//             </span>
//           </button>
//         </div>

//         {/* Column 3: Offices */}
//         <div className="bg-white p-16 flex flex-col items-center text-center transition-all duration-300 group/box hover:bg-blue-800">
//           <h2 className="text-4xl font-bold mb-6 text-[#0a0f12] group-hover/box:text-white transition-colors">Offices</h2>
//           <p className="text-lg text-gray-700 mb-8 leading-relaxed group-hover/box:text-gray-100 transition-colors">
//             With more than 43 offices across 13 countries, we're ready to support you.
//           </p>
//           <button className="flex items-center gap-3 text-lg font-bold text-[#0a0f12] group-hover/box:text-white transition-colors group">
//             Our Offices
//             <span className="bg-[#e5272c] text-white p-2 rounded-full transition-colors group-hover:bg-white group-hover:text-blue-800">
//               <ArrowRight size={20} />
//             </span>
//           </button>
//         </div>

//       </div>
//     </div>
//   );
// }


// File: app/components/Services.tsx

import { ArrowRight, Ship, Truck, Box } from "lucide-react";
import Link from "next/link";

export default function Services() {
  return (
    <div className="w-full bg-white flex justify-center">
      {/* Container for the 3 columns */}
      <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-3">
        
        {/* Column 1: International Freight */}
        <div className="bg-white p-12 flex flex-col items-center text-center transition-all duration-300 group/box hover:bg-blue-800 border-r border-gray-100">
          <div className="bg-blue-50 p-4 rounded-full mb-6 group-hover/box:bg-white/10 transition-colors">
            <Ship size={32} className="text-blue-800 group-hover/box:text-white transition-colors" />
          </div>
          <h2 className="text-2xl font-bold mb-4 text-[#0a0f12] group-hover/box:text-white transition-colors">International Freight</h2>
          <p className="text-gray-600 mb-8 leading-relaxed group-hover/box:text-gray-200 transition-colors text-sm">
            Ocean freight (FCL/LCL), Air freight, and cross-border rail services (Bangladesh & Nepal). Import & export shipment coordination.
          </p>
          <Link href="/services" className="flex items-center gap-3 text-sm font-bold text-[#0a0f12] group-hover/box:text-white transition-colors group">
            Explore Service
            <span className="bg-[#e5272c] text-white p-1.5 rounded-full transition-colors group-hover:bg-white group-hover:text-blue-800">
              <ArrowRight size={16} />
            </span>
          </Link>
        </div>

        {/* Column 2: Project & ODC Cargo */}
        <div className="bg-white p-12 flex flex-col items-center text-center transition-all duration-300 group/box hover:bg-blue-800 border-r border-gray-100">
          <div className="bg-blue-50 p-4 rounded-full mb-6 group-hover/box:bg-white/10 transition-colors">
            <Box size={32} className="text-blue-800 group-hover/box:text-white transition-colors" />
          </div>
          <h2 className="text-2xl font-bold mb-4 text-[#0a0f12] group-hover/box:text-white transition-colors">Project & ODC Cargo</h2>
          <p className="text-gray-600 mb-8 leading-relaxed group-hover/box:text-gray-200 transition-colors text-sm">
            Planning and coordination for complex, oversized and project-related cargo movements. Heavy-lift and industrial machinery transportation.
          </p>
          <Link href="/services" className="flex items-center gap-3 text-sm font-bold text-[#0a0f12] group-hover/box:text-white transition-colors group">
            Explore Service
            <span className="bg-[#e5272c] text-white p-1.5 rounded-full transition-colors group-hover:bg-white group-hover:text-blue-800">
              <ArrowRight size={16} />
            </span>
          </Link>
        </div>

        {/* Column 3: Domestic Logistics */}
        <div className="bg-white p-12 flex flex-col items-center text-center transition-all duration-300 group/box hover:bg-blue-800">
          <div className="bg-blue-50 p-4 rounded-full mb-6 group-hover/box:bg-white/10 transition-colors">
            <Truck size={32} className="text-blue-800 group-hover/box:text-white transition-colors" />
          </div>
          <h2 className="text-2xl font-bold mb-4 text-[#0a0f12] group-hover/box:text-white transition-colors">Domestic Logistics</h2>
          <p className="text-gray-600 mb-8 leading-relaxed group-hover/box:text-gray-200 transition-colors text-sm">
            Full Truck Load (FTL) and Part Truck Load (PTL), surface transportation, factory-to-port movement, and warehousing support.
          </p>
          <Link href="/services" className="flex items-center gap-3 text-sm font-bold text-[#0a0f12] group-hover/box:text-white transition-colors group">
            Explore Service
            <span className="bg-[#e5272c] text-white p-1.5 rounded-full transition-colors group-hover:bg-white group-hover:text-blue-800">
              <ArrowRight size={16} />
            </span>
          </Link>
        </div>

      </div>
    </div>
  );
}