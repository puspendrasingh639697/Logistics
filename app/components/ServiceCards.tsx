// // File: app/components/ServiceCards.tsx

// "use client";

// import Image from "next/image";

// export default function ServiceCards() {
//   return (
//     <div className="w-full bg-white py-20 px-8 md:px-20 relative z-20">
//       <div className="max-w-7xl mx-auto">
        
//         {/* Heading */}
//         <div className="text-center mb-16">
//           <h2 className="text-4xl md:text-5xl font-extrabold text-[#071537] drop-shadow-md mb-4">
//             Our Specialized Services
//           </h2>
//           <div className="w-24 h-1 bg-blue-800 mx-auto rounded-full"></div>
//         </div>

//         {/* Grid Container */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
//           {/* Card 1: LCL Freight */}
//           <div 
//             className="group bg-white p-8 rounded-md shadow-sm border border-blue-800 transition-all duration-500 hover:shadow-2xl cursor-pointer relative overflow-hidden"
//             onMouseEnter={(e) => e.currentTarget.style.background = 'radial-gradient(at 18% 18%, #071537, transparent 70%), radial-gradient(at 82% 18%, #07127d, transparent 70%), radial-gradient(at 82% 82%, #070947, transparent 70%), radial-gradient(at 18% 82%, #142597, transparent 70%), #071537'}
//             onMouseLeave={(e) => e.currentTarget.style.background = ''}
//           >
//             <div className="relative z-10">
//               <div className="flex items-center gap-4 mb-4">
//                 {/* Icon wrapper without background */}
//                 <div className="transition-transform duration-300 group-hover:scale-110">
//                   <Image 
//                     src="/iconslogo.png" 
//                     alt="LCL Freight" 
//                     width={40} 
//                     height={40} 
//                     className="object-contain"
//                   />
//                 </div>
//                 <h3 className="text-xl font-bold text-gray-800 group-hover:text-white transition-colors duration-300">LCL Freight</h3>
//               </div>
//               <p className="text-black leading-relaxed text-sm md:text-base group-hover:text-blue-100 transition-colors duration-300">
//                 Regardless of commodity, size, weight or configuration, we can offer the best cargo-based solution available.
//               </p>
//             </div>
//           </div>

//           {/* Card 2: FCL Freight */}
//           <div 
//             className="group bg-white p-8 rounded-md shadow-sm border blue-800 transition-all duration-500 hover:shadow-2xl cursor-pointer relative overflow-hidden"
//             onMouseEnter={(e) => e.currentTarget.style.background = 'radial-gradient(at 18% 18%, #071537, transparent 70%), radial-gradient(at 82% 18%, #07127d, transparent 70%), radial-gradient(at 82% 82%, #070947, transparent 70%), radial-gradient(at 18% 82%, #142597, transparent 70%), #071537'}
//             onMouseLeave={(e) => e.currentTarget.style.background = ''}
//           >
//             <div className="relative z-10">
//               <div className="flex items-center gap-4 mb-4">
//                 <div className="transition-transform duration-300 group-hover:scale-110">
//                   <Image 
//                     src="/chain.png" 
//                     alt="FCL Freight" 
//                     width={40} 
//                     height={40} 
//                     className="object-contain"
//                   />
//                 </div>
//                 <h3 className="text-xl font-bold text-gray-800 group-hover:text-white transition-colors duration-300">FCL Freight</h3>
//               </div>
//               <p className="text-black leading-relaxed text-sm md:text-base group-hover:text-blue-100 transition-colors duration-300">
//                 With complete control over shipment with reduced risk of damage learn more about our FCL services across the globe.
//               </p>
//             </div>
//           </div>

//           {/* Card 3: Air Freight */}
//           <div 
//             className="group bg-white p-8 rounded-md shadow-sm border blue-800 transition-all duration-500 hover:shadow-2xl cursor-pointer relative overflow-hidden"
//             onMouseEnter={(e) => e.currentTarget.style.background = 'radial-gradient(at 18% 18%, #071537, transparent 70%), radial-gradient(at 82% 18%, #07127d, transparent 70%), radial-gradient(at 82% 82%, #070947, transparent 70%), radial-gradient(at 18% 82%, #142597, transparent 70%), #071537'}
//             onMouseLeave={(e) => e.currentTarget.style.background = ''}
//           >
//             <div className="relative z-10">
//               <div className="flex items-center gap-4 mb-4">
//                 <div className="transition-transform duration-300 group-hover:scale-110">
//                   <Image 
//                     src="/air-freight.png" 
//                     alt="Air Freight" 
//                     width={40} 
//                     height={40} 
//                     className="object-contain"
//                   />
//                 </div>
//                 <h3 className="text-xl font-bold text-gray-800 group-hover:text-white transition-colors duration-300">Air Freight</h3>
//               </div>
//               <p className="text-black leading-relaxed text-sm md:text-base group-hover:text-blue-100 transition-colors duration-300">
//                 We offer a wide range of international and customized air services to meet ever-changing customer needs and faster delivery requirements.
//               </p>
//             </div>
//           </div>

//           {/* Card 4: Contract Logistics */}
//           <div 
//             className="group bg-white p-8 rounded-md shadow-sm border blue-800 transition-all duration-500 hover:shadow-2xl cursor-pointer relative overflow-hidden"
//             onMouseEnter={(e) => e.currentTarget.style.background = 'radial-gradient(at 18% 18%, #071537, transparent 70%), radial-gradient(at 82% 18%, #07127d, transparent 70%), radial-gradient(at 82% 82%, #070947, transparent 70%), radial-gradient(at 18% 82%, #142597, transparent 70%), #071537'}
//             onMouseLeave={(e) => e.currentTarget.style.background = ''}
//           >
//             <div className="relative z-10">
//               <div className="flex items-center gap-4 mb-4">
//                 <div className="transition-transform duration-300 group-hover:scale-110">
//                   <Image 
//                     src="/optimization-analysis.png" 
//                     alt="Contract Logistics" 
//                     width={40} 
//                     height={40} 
//                     className="object-contain"
//                   />
//                 </div>
//                 <h3 className="text-xl font-bold text-gray-800 group-hover:text-white transition-colors duration-300">Contract Logistics</h3>
//               </div>
//               <p className="text-black leading-relaxed text-sm md:text-base group-hover:text-blue-100 transition-colors duration-300">
//                 More than 3 million square feet of space at strategic locations with sustainable and customized warehousing solutions.
//               </p>
//             </div>
//           </div>

//           {/* Card 5: Customs & Compliance */}
//           <div 
//             className="group bg-white p-8 rounded-md shadow-sm border blue-800 transition-all duration-500 hover:shadow-2xl cursor-pointer relative overflow-hidden"
//             onMouseEnter={(e) => e.currentTarget.style.background = 'radial-gradient(at 18% 18%, #071537, transparent 70%), radial-gradient(at 82% 18%, #07127d, transparent 70%), radial-gradient(at 82% 82%, #070947, transparent 70%), radial-gradient(at 18% 82%, #142597, transparent 70%), #071537'}
//             onMouseLeave={(e) => e.currentTarget.style.background = ''}
//           >
//             <div className="relative z-10">
//               <div className="flex items-center gap-4 mb-4">
//                 <div className="transition-transform duration-300 group-hover:scale-110">
//                   <Image 
//                     src="/pen.png" 
//                     alt="Customs & Compliance" 
//                     width={40} 
//                     height={40} 
//                     className="object-contain"
//                   />
//                 </div>
//                 <h3 className="text-xl font-bold text-gray-800 group-hover:text-white transition-colors duration-300">Customs & Compliance</h3>
//               </div>
//               <p className="text-black leading-relaxed text-sm md:text-base group-hover:text-blue-100 transition-colors duration-300">
//                 Our customs brokers and specialists are well versed in local rules & regulations to ensure smooth and easy customs clearance.
//               </p>
//             </div>
//           </div>

//           {/* Card 6: E-Commerce Solutions */}
//           <div 
//             className="group bg-white p-8 rounded-md shadow-sm border blue-800 transition-all duration-500 hover:shadow-2xl cursor-pointer relative overflow-hidden"
//             onMouseEnter={(e) => e.currentTarget.style.background = 'radial-gradient(at 18% 18%, #071537, transparent 70%), radial-gradient(at 82% 18%, #07127d, transparent 70%), radial-gradient(at 82% 82%, #070947, transparent 70%), radial-gradient(at 18% 82%, #142597, transparent 70%), #071537'}
//             onMouseLeave={(e) => e.currentTarget.style.background = ''}
//           >
//             <div className="relative z-10">
//               <div className="flex items-center gap-4 mb-4">
//                 <div className="transition-transform duration-300 group-hover:scale-110">
//                   <Image 
//                     src="/ecommerce.png" 
//                     alt="E-Commerce Solutions" 
//                     width={40} 
//                     height={40} 
//                     className="object-contain"
//                   />
//                 </div>
//                 <h3 className="text-xl font-bold text-gray-800 group-hover:text-white transition-colors duration-300">E-Commerce Solutions</h3>
//               </div>
//               <p className="text-black leading-relaxed text-sm md:text-base group-hover:text-blue-100 transition-colors duration-300">
//                 We strive to provide efficient cross-border logistics solutions to empower global e-commerce success.
//               </p>
//             </div>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// }


// File: app/components/ServiceCards.tsx

"use client";

import Image from "next/image";

export default function ServiceCards() {
  return (
    <div className="w-full bg-white py-20 px-8 md:px-20 relative z-20">
      <div className="max-w-7xl mx-auto">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#071537] drop-shadow-md mb-4 uppercase">
            Our Services
          </h2>
          <div className="w-24 h-1 bg-blue-800 mx-auto rounded-full"></div>
        </div>

        {/* Grid Container (8 Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Card 1: International Freight Forwarding */}
          <div 
            className="group bg-white p-6 rounded-md shadow-sm border border-blue-800 transition-all duration-500 hover:shadow-2xl cursor-pointer relative overflow-hidden flex flex-col"
            onMouseEnter={(e) => e.currentTarget.style.background = 'radial-gradient(at 18% 18%, #071537, transparent 70%), radial-gradient(at 82% 18%, #07127d, transparent 70%), radial-gradient(at 82% 82%, #070947, transparent 70%), radial-gradient(at 18% 82%, #142597, transparent 70%), #071537'}
            onMouseLeave={(e) => e.currentTarget.style.background = ''}
          >
            <div className="relative z-10 flex-grow">
              <div className="flex items-center gap-3 mb-3">
                <div className="transition-transform duration-300 group-hover:scale-110 shrink-0">
                  <Image src="/air-freight.png" alt="International Freight" width={36} height={36} className="object-contain" />
                </div>
                <h3 className="text-lg font-bold text-gray-800 group-hover:text-white transition-colors duration-300">International Freight</h3>
              </div>
              <p className="text-xs text-gray-500 mb-3 group-hover:text-blue-200">Freight solutions for import and export cargo, subject to route, carrier and service availability.</p>
              <ul className="text-black leading-snug text-xs group-hover:text-blue-100 transition-colors duration-300 list-disc pl-4 space-y-1.5">
                <li>Ocean freight – FCL and LCL</li>
                <li>Air freight and priority air cargo</li>
                <li>Import and export shipment coordination</li>
                <li>Door-to-door and multimodal transportation coordination</li>
                <li>International courier and express cargo</li>
                <li>Cargo movement by rail across the border services (Bangladesh & Nepal)</li>
              </ul>
            </div>
          </div>

          {/* Card 2: Project Logistics & Heavy ODC Cargo */}
          <div 
            className="group bg-white p-6 rounded-md shadow-sm border border-blue-800 transition-all duration-500 hover:shadow-2xl cursor-pointer relative overflow-hidden flex flex-col"
            onMouseEnter={(e) => e.currentTarget.style.background = 'radial-gradient(at 18% 18%, #071537, transparent 70%), radial-gradient(at 82% 18%, #07127d, transparent 70%), radial-gradient(at 82% 82%, #070947, transparent 70%), radial-gradient(at 18% 82%, #142597, transparent 70%), #071537'}
            onMouseLeave={(e) => e.currentTarget.style.background = ''}
          >
            <div className="relative z-10 flex-grow">
              <div className="flex items-center gap-3 mb-3">
                <div className="transition-transform duration-300 group-hover:scale-110 shrink-0">
                  <Image src="/chain.png" alt="Project Logistics" width={36} height={36} className="object-contain" />
                </div>
                <h3 className="text-lg font-bold text-gray-800 group-hover:text-white transition-colors duration-300">Project & ODC Cargo</h3>
              </div>
              <p className="text-xs text-gray-500 mb-3 group-hover:text-blue-200">Planning and coordination for complex, oversized and project-related cargo movements.</p>
              <ul className="text-black leading-snug text-xs group-hover:text-blue-100 transition-colors duration-300 list-disc pl-4 space-y-1.5">
                <li>Project cargo planning and logistics coordination</li>
                <li>Heavy-lift and oversized / ODC cargo coordination</li>
                <li>Break-bulk cargo arrangements</li>
                <li>Industrial machinery and equipment transportation</li>
                <li>Special equipment and route coordination</li>
                <li>Port-to-site and site-to-site delivery coordination</li>
                <li>Special services for cross border shipment by Road and Train</li>
              </ul>
            </div>
          </div>

          {/* Card 3: DGFT & Foreign Trade Consultancy */}
          <div 
            className="group bg-white p-6 rounded-md shadow-sm border border-blue-800 transition-all duration-500 hover:shadow-2xl cursor-pointer relative overflow-hidden flex flex-col"
            onMouseEnter={(e) => e.currentTarget.style.background = 'radial-gradient(at 18% 18%, #071537, transparent 70%), radial-gradient(at 82% 18%, #07127d, transparent 70%), radial-gradient(at 82% 82%, #070947, transparent 70%), radial-gradient(at 18% 82%, #142597, transparent 70%), #071537'}
            onMouseLeave={(e) => e.currentTarget.style.background = ''}
          >
            <div className="relative z-10 flex-grow">
              <div className="flex items-center gap-3 mb-3">
                <div className="transition-transform duration-300 group-hover:scale-110 shrink-0">
                  <Image src="/pen.png" alt="DGFT" width={36} height={36} className="object-contain" />
                </div>
                <h3 className="text-lg font-bold text-gray-800 group-hover:text-white transition-colors duration-300">DGFT & Foreign Trade</h3>
              </div>
              <p className="text-xs text-gray-500 mb-3 group-hover:text-blue-200">Assistance with foreign trade processes and applications, subject to applicable regulations and approvals.</p>
              <ul className="text-black leading-snug text-xs group-hover:text-blue-100 transition-colors duration-300 list-disc pl-4 space-y-1.5">
                <li>AEO, FSSAI, IEC, MOEF application, modification and related assistance</li>
                <li>Advance Authorisation scheme guidance</li>
                <li>EPCG scheme guidance</li>
                <li>RoDTEP, RoSCTL and export incentive guidance</li>
                <li>Foreign Trade Policy consultancy</li>
                <li>Export promotion scheme guidance</li>
                <li>Import-export documentation and application support</li>
              </ul>
            </div>
          </div>

          {/* Card 4: Global Product Sourcing & Buying Services */}
          <div 
            className="group bg-white p-6 rounded-md shadow-sm border border-blue-800 transition-all duration-500 hover:shadow-2xl cursor-pointer relative overflow-hidden flex flex-col"
            onMouseEnter={(e) => e.currentTarget.style.background = 'radial-gradient(at 18% 18%, #071537, transparent 70%), radial-gradient(at 82% 18%, #07127d, transparent 70%), radial-gradient(at 82% 82%, #070947, transparent 70%), radial-gradient(at 18% 82%, #142597, transparent 70%), #071537'}
            onMouseLeave={(e) => e.currentTarget.style.background = ''}
          >
            <div className="relative z-10 flex-grow">
              <div className="flex items-center gap-3 mb-3">
                <div className="transition-transform duration-300 group-hover:scale-110 shrink-0">
                  <Image src="/ecommerce.png" alt="Global Sourcing" width={36} height={36} className="object-contain" />
                </div>
                <h3 className="text-lg font-bold text-gray-800 group-hover:text-white transition-colors duration-300">Global Sourcing</h3>
              </div>
              <p className="text-xs text-gray-500 mb-3 group-hover:text-blue-200">Support for businesses seeking products, manufacturers and suppliers in domestic and international markets.</p>
              <ul className="text-black leading-snug text-xs group-hover:text-blue-100 transition-colors duration-300 list-disc pl-4 space-y-1.5">
                <li>Product and supplier sourcing</li>
                <li>Manufacturer and vendor identification</li>
                <li>Global buying and procurement coordination</li>
                <li>Price negotiation support</li>
                <li>Product sample coordination</li>
                <li>Quality inspection coordination through suitable providers</li>
                <li>Purchase order and shipment coordination</li>
              </ul>
            </div>
          </div>

          {/* Card 5: Customs Clearance & EXIM Support */}
          <div 
            className="group bg-white p-6 rounded-md shadow-sm border border-blue-800 transition-all duration-500 hover:shadow-2xl cursor-pointer relative overflow-hidden flex flex-col"
            onMouseEnter={(e) => e.currentTarget.style.background = 'radial-gradient(at 18% 18%, #071537, transparent 70%), radial-gradient(at 82% 18%, #07127d, transparent 70%), radial-gradient(at 82% 82%, #070947, transparent 70%), radial-gradient(at 18% 82%, #142597, transparent 70%), #071537'}
            onMouseLeave={(e) => e.currentTarget.style.background = ''}
          >
            <div className="relative z-10 flex-grow">
              <div className="flex items-center gap-3 mb-3">
                <div className="transition-transform duration-300 group-hover:scale-110 shrink-0">
                  <Image src="/iconslogo.png" alt="Customs Clearance" width={36} height={36} className="object-contain" />
                </div>
                <h3 className="text-lg font-bold text-gray-800 group-hover:text-white transition-colors duration-300">Customs & EXIM</h3>
              </div>
              <p className="text-xs text-gray-500 mb-3 group-hover:text-blue-200">Documentation and coordination support for import and export shipments. Subject to licensed providers and statutory requirements.</p>
              <ul className="text-black leading-snug text-xs group-hover:text-blue-100 transition-colors duration-300 list-disc pl-4 space-y-1.5">
                <li>Import and export clearance coordination</li>
                <li>Shipping bill and bill of entry documentation support</li>
                <li>Port and airport handling coordination</li>
                <li>Cargo examination coordination</li>
                <li>CHA and customs broker coordination</li>
                <li>Trade document coordination</li>
              </ul>
            </div>
          </div>

          {/* Card 6: Domestic Logistics & Transportation */}
          <div 
            className="group bg-white p-6 rounded-md shadow-sm border border-blue-800 transition-all duration-500 hover:shadow-2xl cursor-pointer relative overflow-hidden flex flex-col"
            onMouseEnter={(e) => e.currentTarget.style.background = 'radial-gradient(at 18% 18%, #071537, transparent 70%), radial-gradient(at 82% 18%, #07127d, transparent 70%), radial-gradient(at 82% 82%, #070947, transparent 70%), radial-gradient(at 18% 82%, #142597, transparent 70%), #071537'}
            onMouseLeave={(e) => e.currentTarget.style.background = ''}
          >
            <div className="relative z-10 flex-grow">
              <div className="flex items-center gap-3 mb-3">
                <div className="transition-transform duration-300 group-hover:scale-110 shrink-0">
                  <Image src="/optimization-analysis.png" alt="Domestic Logistics" width={36} height={36} className="object-contain" />
                </div>
                <h3 className="text-lg font-bold text-gray-800 group-hover:text-white transition-colors duration-300">Domestic Logistics</h3>
              </div>
              <p className="text-xs text-gray-500 mb-3 group-hover:text-blue-200">Domestic cargo movement and distribution support across available service lanes.</p>
              <ul className="text-black leading-snug text-xs group-hover:text-blue-100 transition-colors duration-300 list-disc pl-4 space-y-1.5">
                <li>Full Truck Load (FTL) and Part Truck Load (PTL)</li>
                <li>Surface transportation</li>
                <li>Factory-to-port transportation</li>
                <li>Warehousing and distribution coordination</li>
                <li>Cargo handling and last-mile delivery</li>
                <li>Local and regional cargo movement</li>
              </ul>
            </div>
          </div>

          {/* Card 7: Special Express Delivery Services */}
          <div 
            className="group bg-white p-6 rounded-md shadow-sm border border-blue-800 transition-all duration-500 hover:shadow-2xl cursor-pointer relative overflow-hidden flex flex-col"
            onMouseEnter={(e) => e.currentTarget.style.background = 'radial-gradient(at 18% 18%, #071537, transparent 70%), radial-gradient(at 82% 18%, #07127d, transparent 70%), radial-gradient(at 82% 82%, #070947, transparent 70%), radial-gradient(at 18% 82%, #142597, transparent 70%), #071537'}
            onMouseLeave={(e) => e.currentTarget.style.background = ''}
          >
            <div className="relative z-10 flex-grow">
              <div className="flex items-center gap-3 mb-3">
                <div className="transition-transform duration-300 group-hover:scale-110 shrink-0">
                  <Image src="/air-freight.png" alt="Express Delivery" width={36} height={36} className="object-contain" />
                </div>
                <h3 className="text-lg font-bold text-gray-800 group-hover:text-white transition-colors duration-300">Express Delivery</h3>
              </div>
              <p className="text-xs text-gray-500 mb-3 group-hover:text-blue-200">Time-sensitive shipments require priority planning and close coordination. Express delivery options for eligible local, domestic and international shipments.</p>
              <ul className="text-black leading-snug text-xs group-hover:text-blue-100 transition-colors duration-300 list-disc pl-4 space-y-1.5">
                <li>Same-day local delivery</li>
                <li>Next-day delivery</li>
                <li>Local express</li>
                <li>Airport express</li>
                <li>Export express</li>
                <li>Import express</li>
                <li>International air express</li>
              </ul>
              <p className="text-[10px] text-gray-400 mt-3 group-hover:text-blue-200 italic">Note: Delivery commitments and transit times are confirmed at the time of booking.</p>
            </div>
          </div>

          {/* Card 8: Import & Export Business Solutions */}
          <div 
            className="group bg-white p-6 rounded-md shadow-sm border border-blue-800 transition-all duration-500 hover:shadow-2xl cursor-pointer relative overflow-hidden flex flex-col"
            onMouseEnter={(e) => e.currentTarget.style.background = 'radial-gradient(at 18% 18%, #071537, transparent 70%), radial-gradient(at 82% 18%, #07127d, transparent 70%), radial-gradient(at 82% 82%, #070947, transparent 70%), radial-gradient(at 18% 82%, #142597, transparent 70%), #071537'}
            onMouseLeave={(e) => e.currentTarget.style.background = ''}
          >
            <div className="relative z-10 flex-grow">
              <div className="flex items-center gap-3 mb-3">
                <div className="transition-transform duration-300 group-hover:scale-110 shrink-0">
                  <Image src="/chain.png" alt="Import Export" width={36} height={36} className="object-contain" />
                </div>
                <h3 className="text-lg font-bold text-gray-800 group-hover:text-white transition-colors duration-300">Import & Export</h3>
              </div>
              <p className="text-xs text-gray-500 mb-3 group-hover:text-blue-200">We support businesses at different stages of the international trade process, including:</p>
              <ul className="text-black leading-snug text-xs group-hover:text-blue-100 transition-colors duration-300 list-disc pl-4 space-y-1.5">
                <li>International supplier and product sourcing</li>
                <li>Product selection and buying assistance</li>
                <li>Import purchase and procurement coordination</li>
                <li>Export sales and shipment coordination</li>
                <li>Trade documentation assistance</li>
                <li>Freight and logistics management</li>
                <li>Customs broker and clearance coordination</li>
                <li>Final-mile and destination delivery coordination</li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}