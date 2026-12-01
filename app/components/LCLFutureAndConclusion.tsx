


// "use client";

// import React, { useState } from 'react';
// import Image from 'next/image';

// const LCLFutureAndConclusion = () => {
//   // 4 features ka data (Reference website ke hisaab se exact text)
//   const features = [
//     {
//       id: 1,
//       title: "",
//       description: "We leverage local expertise worldwide to ensure the smooth handling of your shipments.",
//       image: "/fclblog1.png", 
//       alt: "Global network teams"
//     },
//     {
//       id: 2,
//       title: "Fixed schedules and defined lead times",
//       description: "These help you forecast and plan effectively, reducing uncertainty in your supply chain.",
//       image: "/ai.png",
//       alt: "Calendar and hourglass"
//     },
//     {
//       id: 3,
//       title: "End-to-end transparency via Frescon",
//       description: "Monitor and track your shipments in real time from our digital platform, Frescon, enhancing visibility and control.",
//       image: "/ai1.png",
//       alt: "Digital tracking platform"
//     },
//     {
//       id: 4,
//       title: "Dedicated CFS at all major gateways",
//       description: "This infrastructure investment ensures increased reliability in the movement of your goods.",
//       image: "/Advantages.webp",
//       alt: "Shipping containers at port"
//     }
//   ];

//   // --- Calculator ke liye States ---
//   const [cbm, setCbm] = useState(5);
//   const [rate, setRate] = useState(4500);
//   const [originCharges, setOriginCharges] = useState(3000);
//   const [destCharges, setDestCharges] = useState(3500);
//   const [pickup, setPickup] = useState(1500);
//   const [documentation, setDocumentation] = useState(500);
//   const [other, setOther] = useState(0);
//   const [gstRate, setGstRate] = useState(18);

//   // --- Calculator Calculations ---
//   const oceanFreight = cbm * rate;
//   const additionalCharges = originCharges + destCharges + pickup + documentation + other;
//   const subtotal = oceanFreight + additionalCharges;
//   const gstAmount = (subtotal * gstRate) / 100;
//   const totalCost = subtotal + gstAmount;

//   return (
//     <section className="py-16 bg-white">
//       {/* Max width container for proper alignment */}
//       <div className="container mx-auto px-4 md:px-8 max-w-[1200px]">
        
//         {/* Top Section: Heading and Intro */}
//         <div className="mb-14">
//           <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mb-5">
//             Embracing the Future with Freight 
//           </h2>
//           <p className="text-black text-[17px] leading-relaxed mb-4">
//             The logistics industry is ever-evolving, and LCL shipping continues to adapt and thrive. As global trade expands, LCL remains a vital component of door-to-door logistics solutions, offering accessibility, cost-efficiency, and sustainability.
//           </p>
//           <p className="text-black text-[17px] leading-relaxed">
//             Our commitment to excellence in LCL shipping includes:
//           </p>
//         </div>

//         {/* 2x2 Grid for Features */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-14 mb-20">
//           {features.map((feature) => (
//             <div key={feature.id} className="flex flex-col items-center text-center">
              
//               {/* Image Container - Fixed size with rounded corners matching the design */}
//               <div className="relative w-full max-w-[400px] h-[220px] md:h-[250px] mb-5  overflow-hidden">
//                 <Image
//                   src={feature.image}
//                   alt={feature.alt}
//                   fill
//                   className="object-cover"
//                   sizes="(max-width: 768px) 100vw, 50vw"
//                 />
//               </div>

//               {/* Title and Description - Text Center aligned as per reference */}
//               <h3 className="text-[22px] font-bold text-[#102A43] mb-3 leading-tight px-2">
//                 {feature.title}
//               </h3>
//               <p className="text-black text-[15px] leading-relaxed px-4">
//                 {feature.description}
//               </p>
//             </div>
//           ))}
//         </div>

//         {/* =========================================
//             NAYA CONTENT (Cost Calc, Calculator, Table)
//         ========================================= */}
        
//         {/* 5. LCL Freight Cost Calculation */}
//         <div className="mb-16">
//           <h2 className="text-3xl font-bold text-[#102A43] mb-6">5. LCL freight cost calculation</h2>
//           <p className="text-black text-base leading-relaxed mb-4">
//             LCL freight is commonly calculated on a Weight or Measurement (W/M) basis, also called a revenue ton
//           </p>
//           <p className="text-[#102A43] font-semibold mb-2">The chargeable quantity is generally the greater of:</p>
//           <ul className="list-disc pl-6 text-black mb-4 space-y-1">
//             <li>Total cargo volume in CBM.</li>
//             <li>Total gross weight in metric tonnes.</li>
//           </ul>
//           <p className="text-black text-base leading-relaxed mb-6">
//             Minimum chargeable quantities and other tariff conditions depend on the forwarder and carrier.
//           </p>

//           <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 mb-6">
//             <h3 className="text-lg font-bold text-[#102A43] mb-2">CBM calculation formula:</h3>
//             <p className="text-gray-800 font-mono mb-2">CBM = L × W × H × Quantity</p>
//             <p className="text-gray-700 text-sm mb-4">For dimensions in centimetres:</p>
//             <p className="text-gray-800 font-mono">CBM = (L × W × H × Qty) / 1,000,000</p>
//           </div>

//           <div className="bg-blue-50 p-6 rounded-lg border border-blue-100">
//             <h3 className="text-lg font-bold text-[#102A43] mb-2">Example:</h3>
//             <p className="text-gray-700 mb-2">A shipment contains 10 packages, each measuring 100 × 80 × 75 cm.</p>
//             <p className="text-gray-800 font-mono mb-2">CBM = (100 × 80 × 75 × 10) / 1,000,000 = 6.00</p>
//             <p className="text-gray-700 mb-2">If the cargo weighs 4,000 kg:</p>
//             <ul className="list-disc pl-6 text-gray-700">
//               <li>Volume: 6 CBM</li>
//               <li>Weight: 4 metric tonnes</li>
//               <li>Chargeable quantity: <strong>6 revenue tonnes</strong></li>
//             </ul>
//           </div>
//         </div>

//         {/* 6. Interactive LCL Freight Cost Calculator */}
//         <div className="mb-16">
//           <h2 className="text-3xl font-bold text-[#102A43] mb-6">6. Interactive LCL freight cost calculator</h2>
//           <p className="text-black mb-8">Enter your shipment volume and freight charges to calculate an estimated LCL shipping cost in INR.</p>

//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//             {/* Inputs */}
//             <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold text-[#102A43] mb-1">Chargeable volume (CBM)</label>
//                 <input type="number" value={cbm} onChange={(e) => setCbm(Number(e.target.value))} className="w-full border border-gray-300 rounded p-2 focus:ring-2 focus:ring-[#1677C8] outline-none" />
//               </div>
//               <div>
//                 <label className="block text-sm font-semibold text-[#102A43] mb-1">Ocean freight rate (₹ per CBM)</label>
//                 <input type="number" value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-full border border-gray-300 rounded p-2 focus:ring-2 focus:ring-[#1677C8] outline-none" />
//               </div>
              
//               <div className="pt-4 border-t border-gray-200">
//                 <p className="font-bold text-[#102A43] mb-3">Additional shipment charges</p>
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                   <div>
//                     <label className="block text-sm text-gray-600 mb-1">Origin CFS / handling (₹)</label>
//                     <input type="number" value={originCharges} onChange={(e) => setOriginCharges(Number(e.target.value))} className="w-full border border-gray-300 rounded p-2" />
//                   </div>
//                   <div>
//                     <label className="block text-sm text-gray-600 mb-1">Destination CFS / handling (₹)</label>
//                     <input type="number" value={destCharges} onChange={(e) => setDestCharges(Number(e.target.value))} className="w-full border border-gray-300 rounded p-2" />
//                   </div>
//                   <div>
//                     <label className="block text-sm text-gray-600 mb-1">Pickup / transportation (₹)</label>
//                     <input type="number" value={pickup} onChange={(e) => setPickup(Number(e.target.value))} className="w-full border border-gray-300 rounded p-2" />
//                   </div>
//                   <div>
//                     <label className="block text-sm text-gray-600 mb-1">Documentation charges (₹)</label>
//                     <input type="number" value={documentation} onChange={(e) => setDocumentation(Number(e.target.value))} className="w-full border border-gray-300 rounded p-2" />
//                   </div>
//                   <div>
//                     <label className="block text-sm text-gray-600 mb-1">Other charges (₹)</label>
//                     <input type="number" value={other} onChange={(e) => setOther(Number(e.target.value))} className="w-full border border-gray-300 rounded p-2" />
//                   </div>
//                   <div>
//                     <label className="block text-sm text-gray-600 mb-1">Illustrative GST (%)</label>
//                     <input type="number" value={gstRate} onChange={(e) => setGstRate(Number(e.target.value))} className="w-full border border-gray-300 rounded p-2" />
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Outputs */}
//             <div className="bg-[#102A43] text-white p-6 rounded-lg shadow-md flex flex-col justify-between">
//               <div className="space-y-4">
//                 <div className="flex justify-between border-b border-gray-600 pb-2">
//                   <span className="text-gray-300">Ocean freight</span>
//                   <span className="font-semibold">₹{oceanFreight.toLocaleString('en-IN')}</span>
//                 </div>
//                 <div className="flex justify-between border-b border-gray-600 pb-2">
//                   <span className="text-gray-300">Additional charges</span>
//                   <span className="font-semibold">₹{additionalCharges.toLocaleString('en-IN')}</span>
//                 </div>
//                 <div className="flex justify-between border-b border-gray-600 pb-2">
//                   <span className="text-gray-300">Subtotal</span>
//                   <span className="font-semibold">₹{subtotal.toLocaleString('en-IN')}</span>
//                 </div>
//                 <div className="flex justify-between border-b border-gray-600 pb-2">
//                   <span className="text-gray-300">Illustrative GST</span>
//                   <span className="font-semibold">₹{gstAmount.toLocaleString('en-IN')}</span>
//                 </div>
//                 <div className="flex justify-between pt-4">
//                   <span className="text-lg font-bold text-[#F28C28]">Estimated total shipment cost</span>
//                   <span className="text-2xl font-bold text-[#F28C28]">₹{totalCost.toLocaleString('en-IN')}</span>
//                 </div>
//               </div>
              
//               <div className="mt-8">
//                 <p className="text-xs text-gray-400 leading-relaxed">
//                   <strong>Important:</strong> This calculator is an illustrative planning tool, not an official Continental Freight India Pvt Ltd tariff or quotation. Actual charges may include minimum CBM, weight-based rates, fuel surcharges, customs, port charges, insurance and other applicable fees.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* 7. LCL vs FCL Comparison */}
//         <div className="mb-16">
//           <h2 className="text-3xl font-bold text-[#102A43] mb-6">7. LCL vs FCL – comparison</h2>
          
//           <div className="overflow-x-auto">
//             <table className="w-full text-left border-collapse">
//               <thead>
//                 <tr className="bg-gray-100 text-[#102A43]">
//                   <th className="p-4 border border-gray-200 font-bold">Particulars</th>
//                   <th className="p-4 border border-gray-200 font-bold">LCL</th>
//                   <th className="p-4 border border-gray-200 font-bold">FCL</th>
//                 </tr>
//               </thead>
//               <tbody className="text-gray-700">
//                 <tr>
//                   <td className="p-4 border border-gray-200 font-semibold">Full form</td>
//                   <td className="p-4 border border-gray-200">Less than Container Load</td>
//                   <td className="p-4 border border-gray-200">Full Container Load</td>
//                 </tr>
//                 <tr className="bg-gray-50">
//                   <td className="p-4 border border-gray-200 font-semibold">Container space</td>
//                   <td className="p-4 border border-gray-200">Shared</td>
//                   <td className="p-4 border border-gray-200">Dedicated</td>
//                 </tr>
//                 <tr>
//                   <td className="p-4 border border-gray-200 font-semibold">Cost basis</td>
//                   <td className="p-4 border border-gray-200">CBM / W-M</td>
//                   <td className="p-4 border border-gray-200">Container rate</td>
//                 </tr>
//                 <tr className="bg-gray-50">
//                   <td className="p-4 border border-gray-200 font-semibold">Ideal for</td>
//                   <td className="p-4 border border-gray-200">Small shipments</td>
//                   <td className="p-4 border border-gray-200">Large shipments</td>
//                 </tr>
//                 <tr>
//                   <td className="p-4 border border-gray-200 font-semibold">Cargo handling</td>
//                   <td className="p-4 border border-gray-200">More handling</td>
//                   <td className="p-4 border border-gray-200">Generally less handling</td>
//                 </tr>
//                 <tr className="bg-gray-50">
//                   <td className="p-4 border border-gray-200 font-semibold">Consolidation</td>
//                   <td className="p-4 border border-gray-200">Required</td>
//                   <td className="p-4 border border-gray-200">Not required</td>
//                 </tr>
//                 <tr>
//                   <td className="p-4 border border-gray-200 font-semibold">Flexibility</td>
//                   <td className="p-4 border border-gray-200">High for small volumes</td>
//                   <td className="p-4 border border-gray-200">Better for large volumes</td>
//                 </tr>
//               </tbody>
//             </table>
//           </div>

//           <div className="mt-8 bg-gray-50 p-6 rounded-lg border border-gray-200">
//             <h3 className="text-xl font-bold text-[#102A43] mb-4">Which should you choose?</h3>
//             <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
//               <li>Choose <strong>LCL</strong> when your cargo quantity is small and you don't need a complete container.</li>
//               <li>Choose <strong>FCL</strong> when your cargo volume is large enough to justify a dedicated container.</li>
//             </ul>
//             <p className="text-gray-700">
//               LCL can be economical for smaller consignments, but compare the complete door-to-door cost because CFS and handling charges can make a difference.
//             </p>
//           </div>
//         </div>


//         {/* =========================================
//             AAPKA PURANA CONCLUSION (Bottom Section)
//         ========================================= */}
//         <div className="mb-12 border-t pt-10">
//           <h2 className="text-3xl font-bold text-[#102A43] mb-5">
//             Conclusion
//           </h2>
//           {/* Justify text to match the block-like paragraph in reference */}
//           <p className="text-black text-[16px] leading-[1.8] mb-8 text-justify">
//             In conclusion, LCL shipping, with its inherent flexibility and cost advantages, empowers businesses of all sizes to engage in international trade. From understanding the meaning of LCL shipment to appreciating its environmental benefits and role in global expansion, choosing Freight Systems ensures you have a trusted partner in navigating the complexities of international commerce. As the world continues to shrink due to globalization, Freight Systems stands as a beacon of efficiency and accessibility in the realm of international trade.
//           </p>
          
//           {/* Red Button */}
//           <button className="bg-[#102A43] text-white font-medium py-3 px-8 rounded-sm transition duration-300 hover:bg-[#0d2236]">
//             Request a Quote
//           </button>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default LCLFutureAndConclusion;


"use client";

import React, { useState } from 'react';
import Image from 'next/image';

const LCLFutureAndConclusion = () => {
 
  const [cbm, setCbm] = useState(5);
  const [rate, setRate] = useState(4500);
  const [originCharges, setOriginCharges] = useState(3000);
  const [destCharges, setDestCharges] = useState(3500);
  const [pickup, setPickup] = useState(1500);
  const [documentation, setDocumentation] = useState(500);
  const [other, setOther] = useState(0);
  const [gstRate, setGstRate] = useState(18);

  // --- Calculator Calculations ---
  const oceanFreight = cbm * rate;
  const additionalCharges = originCharges + destCharges + pickup + documentation + other;
  const subtotal = oceanFreight + additionalCharges;
  const gstAmount = (subtotal * gstRate) / 100;
  const totalCost = subtotal + gstAmount;

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-8 max-w-[1200px]">
        
        {/* =========================================
            PURANA CONTENT (Top Section)
        ========================================= */}
        <div className="mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mb-5">
            Embracing the Future with Freight 
          </h2>
          <p className="text-black text-[17px] leading-relaxed mb-4">
            The logistics industry is ever-evolving, and LCL shipping continues to adapt and thrive. As global trade expands, LCL remains a vital component of door-to-door logistics solutions, offering accessibility, cost-efficiency, and sustainability.
          </p>
          <p className="text-black text-[17px] leading-relaxed">
            Our commitment to excellence in LCL shipping includes:
          </p>
        </div>

       

        {/* =========================================
            NAYA CONTENT (Cost Calc, Calculator, Table)
        ========================================= */}
        
        {/* 5. LCL Freight Cost Calculation */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-[#102A43] mb-6">5. LCL freight cost calculation</h2>
          <p className="text-black text-base leading-relaxed mb-4">
            LCL freight is commonly calculated on a Weight or Measurement (W/M) basis, also called a revenue ton
          </p>
          <p className="text-[#102A43] font-semibold mb-2">The chargeable quantity is generally the greater of:</p>
          <ul className="list-disc pl-6 text-black mb-4 space-y-1">
            <li>Total cargo volume in CBM.</li>
            <li>Total gross weight in metric tonnes.</li>
          </ul>
          <p className="text-black text-base leading-relaxed mb-6">
            Minimum chargeable quantities and other tariff conditions depend on the forwarder and carrier.
          </p>

          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 mb-6">
            <h3 className="text-lg font-bold text-[#102A43] mb-2">CBM calculation formula:</h3>
            <p className="text-gray-800 font-mono mb-2">CBM = L × W × H × Quantity</p>
            <p className="text-gray-700 text-sm mb-4">For dimensions in centimetres:</p>
            <p className="text-gray-800 font-mono">CBM = (L × W × H × Qty) / 1,000,000</p>
          </div>

          <div className="bg-blue-50 p-6 rounded-lg border border-blue-100">
            <h3 className="text-lg font-bold text-[#102A43] mb-2">Example:</h3>
            <p className="text-gray-700 mb-2">A shipment contains 10 packages, each measuring 100 × 80 × 75 cm.</p>
            <p className="text-gray-800 font-mono mb-2">CBM = (100 × 80 × 75 × 10) / 1,000,000 = 6.00</p>
            <p className="text-gray-700 mb-2">If the cargo weighs 4,000 kg:</p>
            <ul className="list-disc pl-6 text-gray-700">
              <li>Volume: 6 CBM</li>
              <li>Weight: 4 metric tonnes</li>
              <li>Chargeable quantity: <strong>6 revenue tonnes</strong></li>
            </ul>
          </div>
        </div>

        {/* 6. Interactive LCL Freight Cost Calculator */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-[#102A43] mb-6">6. Interactive LCL freight cost calculator</h2>
          <p className="text-black mb-8">Enter your shipment volume and freight charges to calculate an estimated LCL shipping cost in INR.</p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Inputs */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-[#102A43] mb-1">Chargeable volume (CBM)</label>
                <input type="number" value={cbm} onChange={(e) => setCbm(Number(e.target.value))} className="w-full border border-gray-300 rounded p-2 focus:ring-2 focus:ring-[#1677C8] outline-none" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#102A43] mb-1">Ocean freight rate (₹ per CBM)</label>
                <input type="number" value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-full border border-gray-300 rounded p-2 focus:ring-2 focus:ring-[#1677C8] outline-none" />
              </div>
              
              <div className="pt-4 border-t border-gray-200">
                <p className="font-bold text-[#102A43] mb-3">Additional shipment charges</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">Origin CFS / handling (₹)</label>
                    <input type="number" value={originCharges} onChange={(e) => setOriginCharges(Number(e.target.value))} className="w-full border border-gray-300 rounded p-2" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">Destination CFS / handling (₹)</label>
                    <input type="number" value={destCharges} onChange={(e) => setDestCharges(Number(e.target.value))} className="w-full border border-gray-300 rounded p-2" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">Pickup / transportation (₹)</label>
                    <input type="number" value={pickup} onChange={(e) => setPickup(Number(e.target.value))} className="w-full border border-gray-300 rounded p-2" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">Documentation charges (₹)</label>
                    <input type="number" value={documentation} onChange={(e) => setDocumentation(Number(e.target.value))} className="w-full border border-gray-300 rounded p-2" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">Other charges (₹)</label>
                    <input type="number" value={other} onChange={(e) => setOther(Number(e.target.value))} className="w-full border border-gray-300 rounded p-2" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">Illustrative GST (%)</label>
                    <input type="number" value={gstRate} onChange={(e) => setGstRate(Number(e.target.value))} className="w-full border border-gray-300 rounded p-2" />
                  </div>
                </div>
              </div>
            </div>

            {/* Outputs */}
            <div className="bg-[#102A43] text-white p-6 rounded-lg shadow-md flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex justify-between border-b border-gray-600 pb-2">
                  <span className="text-gray-300">Ocean freight</span>
                  <span className="font-semibold">₹{oceanFreight.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between border-b border-gray-600 pb-2">
                  <span className="text-gray-300">Additional charges</span>
                  <span className="font-semibold">₹{additionalCharges.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between border-b border-gray-600 pb-2">
                  <span className="text-gray-300">Subtotal</span>
                  <span className="font-semibold">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between border-b border-gray-600 pb-2">
                  <span className="text-gray-300">Illustrative GST</span>
                  <span className="font-semibold">₹{gstAmount.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between pt-4">
                  <span className="text-lg font-bold text-[#F28C28]">Estimated total shipment cost</span>
                  <span className="text-2xl font-bold text-[#F28C28]">₹{totalCost.toLocaleString('en-IN')}</span>
                </div>
              </div>
              
              <div className="mt-8">
                <p className="text-xs text-gray-400 leading-relaxed">
                  <strong>Important:</strong> This calculator is an illustrative planning tool, not an official Continental Freight India Pvt Ltd tariff or quotation. Actual charges may include minimum CBM, weight-based rates, fuel surcharges, customs, port charges, insurance and other applicable fees.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 7. LCL vs FCL Comparison */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-[#102A43] mb-6">7. LCL vs FCL – comparison</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-100 text-[#102A43]">
                  <th className="p-4 border border-gray-200 font-bold">Particulars</th>
                  <th className="p-4 border border-gray-200 font-bold">LCL</th>
                  <th className="p-4 border border-gray-200 font-bold">FCL</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                <tr>
                  <td className="p-4 border border-gray-200 font-semibold">Full form</td>
                  <td className="p-4 border border-gray-200">Less than Container Load</td>
                  <td className="p-4 border border-gray-200">Full Container Load</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-4 border border-gray-200 font-semibold">Container space</td>
                  <td className="p-4 border border-gray-200">Shared</td>
                  <td className="p-4 border border-gray-200">Dedicated</td>
                </tr>
                <tr>
                  <td className="p-4 border border-gray-200 font-semibold">Cost basis</td>
                  <td className="p-4 border border-gray-200">CBM / W-M</td>
                  <td className="p-4 border border-gray-200">Container rate</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-4 border border-gray-200 font-semibold">Ideal for</td>
                  <td className="p-4 border border-gray-200">Small shipments</td>
                  <td className="p-4 border border-gray-200">Large shipments</td>
                </tr>
                <tr>
                  <td className="p-4 border border-gray-200 font-semibold">Cargo handling</td>
                  <td className="p-4 border border-gray-200">More handling</td>
                  <td className="p-4 border border-gray-200">Generally less handling</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-4 border border-gray-200 font-semibold">Consolidation</td>
                  <td className="p-4 border border-gray-200">Required</td>
                  <td className="p-4 border border-gray-200">Not required</td>
                </tr>
                <tr>
                  <td className="p-4 border border-gray-200 font-semibold">Flexibility</td>
                  <td className="p-4 border border-gray-200">High for small volumes</td>
                  <td className="p-4 border border-gray-200">Better for large volumes</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-8 bg-gray-50 p-6 rounded-lg border border-gray-200">
            <h3 className="text-xl font-bold text-[#102A43] mb-4">Which should you choose?</h3>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
              <li>Choose <strong>LCL</strong> when your cargo quantity is small and you don't need a complete container.</li>
              <li>Choose <strong>FCL</strong> when your cargo volume is large enough to justify a dedicated container.</li>
            </ul>
            <p className="text-gray-700">
              LCL can be economical for smaller consignments, but compare the complete door-to-door cost because CFS and handling charges can make a difference.
            </p>
          </div>
        </div>

        {/* =========================================
            WHY CHOOSE US (Image Left, Content Right)
        ========================================= */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-[#102A43] mb-6">Why choose us</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Left Image */}
            <div className="relative w-full h-[300px] md:h-[400px] rounded-lg overflow-hidden shadow-md">
              <Image 
                src="/fclblog1.jpeg" 
                alt="Why choose us" 
                fill 
                className="object-cover" 
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {/* Right Content */}
            <div className="text-black text-[17px] leading-relaxed">
              <h3 className="text-2xl font-bold text-[#102A43] mb-4">Your Cargo. Our Commitment. Global Connectivity.</h3>
              <p className="mb-4">
                LCL freight shipment solutions can help businesses manage smaller international consignments through cargo consolidation, warehouse handling, container stuffing and coordination of international transportation.
              </p>
              <p className="font-semibold text-[#102A43] mb-2">Suggested company service highlights for your brochure:</p>
              <ul className="list-disc pl-5 space-y-1 mb-4">
                <li>LCL import and export shipment coordination.</li>
                <li>Cargo consolidation and deconsolidation.</li>
                <li>CFS cargo handling and stuffing coordination.</li>
                <li>International ocean freight forwarding.</li>
                <li>Cargo documentation support.</li>
                <li>Shipment tracking and delivery coordination.</li>
                <li>Import and export logistics support.</li>
              </ul>
              <p className="text-sm text-gray-500 italic">
                These are suggested brochure service descriptions, not independently verified company capabilities.
              </p>
            </div>
          </div>
        </div>

        {/* =========================================
            LCL CARGO GALLERY
        ========================================= */}
      

        {/* =========================================
            10. CONTACT AND BUSINESS ENQUIRY
        ========================================= */}
        <div className="mb-16 bg-[#102A43] p-8 rounded-md border border-gray-200">
          <h2 className="text-3xl font-bold text-white mb-4">10. Contact and business enquiry</h2>
          
          <div className="mb-6">
            <h3 className="text-xl font-bold text-white">CONTINENTAL FREIGHT INDIA PVT LTD</h3>
            <p className="text-white font-medium">LCL Freight | FCL Freight | Cargo Consolidation | International Logistics</p>
            <p className="text-white font-semibold mt-1">Your Trusted Partner in Global Cargo Movement</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <p className="font-semibold text-white mb-2">For LCL freight quotations, provide:</p>
              <ul className="list-disc pl-5 space-y-1 text-white">
                <li>Origin and destination port</li>
                <li>Cargo description</li>
                <li>Number of packages</li>
                <li>Dimensions and total CBM</li>
                <li>Gross weight</li>
                <li>Pickup and delivery requirements</li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-white mb-2">Contact details:</p>
              <p className="text-white">
                Add your verified company phone number, email address, website and office address here.
              </p>
            </div>
          </div>
        </div>

        {/* =========================================
            AAPKA PURANA CONCLUSION (Bottom Section)
        ========================================= */}

      </div>
    </section>
  );
};

export default LCLFutureAndConclusion;