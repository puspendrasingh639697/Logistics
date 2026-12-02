// import Image from "next/image";

// export default function TemperatureControlledCargo() {
//   return (
//     <div className="w-full bg-white min-h-screen">
//       {/* =========================================
//           TOP BANNER IMAGE (FULL WIDTH)
//       ========================================= */}
//       <section className="w-full">
//         <div className="relative w-full h-[220px] sm:h-[320px] md:h-[420px] overflow-hidden">
//           <Image
//             src="/cargo7.jpg"
//             alt="Hazardous Cargo"
//             fill
//             className="object-cover object-center"
//             sizes="100vw"
//             priority
//           />
//         </div>
//       </section>

//       {/* =========================================
//           INTRO CONTENT
//       ========================================= */}
//       <section className="w-full px-4 md:px-10 py-10 md:py-14">
//         <div className="max-w-5xl mx-auto">
//           <div className="w-16 h-1.5 bg-[#1677C8] mb-4"></div>

//           <h1 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-2">
//             Hazardous Cargo (DG Cargo) Freight Services
//           </h1>

//           <h2 className="text-lg md:text-xl font-medium text-[#102A43] mb-4">
//             Continental Freight India Pvt. Ltd.
//           </h2>

//           <div className="text-[#526477] text-base md:text-[17px] leading-relaxed space-y-4">
//             <p>
//               Hazardous Cargo, also known as Dangerous Goods (DG), refers to goods
//               or materials that may pose risks to people, property, vehicles,
//               vessels, aircraft, or the environment during transportation.
//             </p>

//             <p>
//               Continental Freight India Pvt. Ltd. provides specialized hazardous
//               cargo transportation and freight forwarding solutions for Import and
//               Export shipments by Sea, Air and Road, subject to applicable
//               regulations and carrier acceptance.
//             </p>

//             <p>
//               Our services focus on safe cargo handling, proper documentation,
//               regulatory compliance, packaging coordination and timely delivery
//               through our worldwide logistics network.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* =========================================
//           9 DG CLASSES – HEADING + FULL BANNER
//       ========================================= */}
//       <section className="w-full px-4 md:px-10 pb-4">
//         <div className="max-w-5xl mx-auto">
//           <h2 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-6">
//             Types of Hazardous Cargo – 9 DG Classes
//           </h2>
//         </div>
//       </section>

//       {/* FULL-WIDTH BANNER IMAGE */}
//       <section className="w-full mb-8">
//         <div className="relative w-full h-[200px] sm:h-[300px] md:h-[380px] overflow-hidden">
//           <Image
//             src="/cardgobaner.jpg"
//             alt="DG Classes Banner"
//             fill
//             className="object-cover object-center"
//             sizes="100vw"
//           />
//         </div>
//       </section>

//       {/* =========================================
//           DG CLASSES TABLE
//       ========================================= */}
//       <section className="w-full px-4 md:px-10 pb-12">
//         <div className="max-w-5xl mx-auto">
//           <div className="overflow-x-auto rounded-md border border-gray-200 shadow-sm mb-6">
//             <table className="w-full text-left border-collapse">
//               <thead>
//                 <tr className="bg-[#102A43] text-white">
//                   <th className="px-4 md:px-6 py-3 md:py-4 text-sm md:text-base font-semibold">
//                     DG Class
//                   </th>
//                   <th className="px-4 md:px-6 py-3 md:py-4 text-sm md:text-base font-semibold">
//                     Hazardous cargo type
//                   </th>
//                   <th className="px-4 md:px-6 py-3 md:py-4 text-sm md:text-base font-semibold">
//                     Examples
//                   </th>
//                 </tr>
//               </thead>
//               <tbody className="text-[#526477] text-sm md:text-base">
//                 <tr className="border-b border-gray-200 bg-white">
//                   <td className="px-4 md:px-6 py-3 md:py-4 font-semibold text-[#102A43]">Class 1</td>
//                   <td className="px-4 md:px-6 py-3 md:py-4">Explosives</td>
//                   <td className="px-4 md:px-6 py-3 md:py-4">Fireworks, ammunition</td>
//                 </tr>
//                 <tr className="border-b border-gray-200 bg-gray-50">
//                   <td className="px-4 md:px-6 py-3 md:py-4 font-semibold text-[#102A43]">Class 2</td>
//                   <td className="px-4 md:px-6 py-3 md:py-4">Gases</td>
//                   <td className="px-4 md:px-6 py-3 md:py-4">LPG, oxygen, industrial gases</td>
//                 </tr>
//                 <tr className="border-b border-gray-200 bg-white">
//                   <td className="px-4 md:px-6 py-3 md:py-4 font-semibold text-[#102A43]">Class 3</td>
//                   <td className="px-4 md:px-6 py-3 md:py-4">Flammable liquids</td>
//                   <td className="px-4 md:px-6 py-3 md:py-4">Paint, thinner, solvents, fuel</td>
//                 </tr>
//                 <tr className="border-b border-gray-200 bg-gray-50">
//                   <td className="px-4 md:px-6 py-3 md:py-4 font-semibold text-[#102A43]">Class 4</td>
//                   <td className="px-4 md:px-6 py-3 md:py-4">Flammable solids</td>
//                   <td className="px-4 md:px-6 py-3 md:py-4">Matches, certain chemicals</td>
//                 </tr>
//                 <tr className="border-b border-gray-200 bg-white">
//                   <td className="px-4 md:px-6 py-3 md:py-4 font-semibold text-[#102A43]">Class 5</td>
//                   <td className="px-4 md:px-6 py-3 md:py-4">Oxidizing substances and organic peroxides</td>
//                   <td className="px-4 md:px-6 py-3 md:py-4">Hydrogen peroxide, oxidizers</td>
//                 </tr>
//                 <tr className="border-b border-gray-200 bg-gray-50">
//                   <td className="px-4 md:px-6 py-3 md:py-4 font-semibold text-[#102A43]">Class 6</td>
//                   <td className="px-4 md:px-6 py-3 md:py-4">Toxic and infectious substances</td>
//                   <td className="px-4 md:px-6 py-3 md:py-4">Toxic chemicals, infectious materials</td>
//                 </tr>
//                 <tr className="border-b border-gray-200 bg-white">
//                   <td className="px-4 md:px-6 py-3 md:py-4 font-semibold text-[#102A43]">Class 7</td>
//                   <td className="px-4 md:px-6 py-3 md:py-4">Radioactive materials</td>
//                   <td className="px-4 md:px-6 py-3 md:py-4">Radioactive isotopes</td>
//                 </tr>
//                 <tr className="border-b border-gray-200 bg-gray-50">
//                   <td className="px-4 md:px-6 py-3 md:py-4 font-semibold text-[#102A43]">Class 8</td>
//                   <td className="px-4 md:px-6 py-3 md:py-4">Corrosive substances</td>
//                   <td className="px-4 md:px-6 py-3 md:py-4">Acids, caustic soda, batteries</td>
//                 </tr>
//                 <tr className="bg-white">
//                   <td className="px-4 md:px-6 py-3 md:py-4 font-semibold text-[#102A43]">Class 9</td>
//                   <td className="px-4 md:px-6 py-3 md:py-4">Miscellaneous dangerous goods</td>
//                   <td className="px-4 md:px-6 py-3 md:py-4">Lithium batteries, environmentally hazardous substances</td>
//                 </tr>
//               </tbody>
//             </table>
//           </div>

//           <p className="text-[#526477] text-sm md:text-base italic">
//             These are the nine UN dangerous goods classes.
//           </p>
//         </div>
//       </section>

//       {/* =========================================
//           DIFFERENT TYPES OF HAZARDOUS CARGO WE HANDLE
//       ========================================= */}
//       <section className="w-full px-4 md:px-10 pb-12 md:pb-16">
//         <div className="max-w-5xl mx-auto">
//           <div className="w-16 h-1.5 bg-[#1677C8] mb-6"></div>
//           <h2 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-8">
//             Different Types of Hazardous Cargo We Handle
//           </h2>

//           {/* 3-COLUMN CARD GRID */}
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
//             {/* CARD 1 – CHEMICAL CARGO */}
//             <div className="bg-white rounded-md shadow-sm overflow-hidden border border-gray-100">
//               <div className="relative w-full h-48">
//                 <Image
//                   src="/cargo1.jpg"
//                   alt="Chemical Cargo"
//                   fill
//                   className="object-cover"
//                   sizes="(max-width: 768px) 100vw, 33vw"
//                 />
//               </div>
//               <div className="p-5">
//                 <h3 className="text-lg font-bold text-[#102A43] mb-2">
//                   Chemical Cargo
//                 </h3>
//                 <p className="text-sm text-[#526477]">
//                   Industrial chemicals, solvents, acids and chemical products.
//                 </p>
//               </div>
//             </div>

//             {/* CARD 2 – GAS CARGO */}
//             <div className="bg-white rounded-md shadow-sm overflow-hidden border border-gray-100">
//               <div className="relative w-full h-48">
//                 <Image
//                   src="/cargo2.jpg"
//                   alt="Gas Cargo"
//                   fill
//                   className="object-cover"
//                   sizes="(max-width: 768px) 100vw, 33vw"
//                 />
//               </div>
//               <div className="p-5">
//                 <h3 className="text-lg font-bold text-[#102A43] mb-2">
//                   Gas Cargo
//                 </h3>
//                 <p className="text-sm text-[#526477]">
//                   Industrial gases and compressed gas cylinders.
//                 </p>
//               </div>
//             </div>

//             {/* CARD 3 – BATTERY CARGO */}
//             <div className="bg-white rounded-md shadow-sm overflow-hidden border border-gray-100">
//               <div className="relative w-full h-48">
//                 <Image
//                   src="/cargo3.jpg"
//                   alt="Battery Cargo"
//                   fill
//                   className="object-cover"
//                   sizes="(max-width: 768px) 100vw, 33vw"
//                 />
//               </div>
//               <div className="p-5">
//                 <h3 className="text-lg font-bold text-[#102A43] mb-2">
//                   Battery Cargo
//                 </h3>
//                 <p className="text-sm text-[#526477]">
//                   Lithium-ion batteries and battery-powered equipment.
//                 </p>
//               </div>
//             </div>

//             {/* CARD 4 – FLAMMABLE CARGO */}
//             <div className="bg-white rounded-md shadow-sm overflow-hidden border border-gray-100">
//               <div className="relative w-full h-48">
//                 <Image
//                   src="/cargo4.jpg"
//                   alt="Flammable Cargo"
//                   fill
//                   className="object-cover"
//                   sizes="(max-width: 768px) 100vw, 33vw"
//                 />
//               </div>
//               <div className="p-5">
//                 <h3 className="text-lg font-bold text-[#102A43] mb-2">
//                   Flammable Cargo
//                 </h3>
//                 <p className="text-sm text-[#526477]">
//                   Paints, coatings, thinners and flammable liquids.
//                 </p>
//               </div>
//             </div>

//             {/* CARD 5 – CORROSIVE CARGO */}
//             <div className="bg-white rounded-md shadow-sm overflow-hidden border border-gray-100">
//               <div className="relative w-full h-48">
//                 <Image
//                   src="/card5.jpg"
//                   alt="Corrosive Cargo"
//                   fill
//                   className="object-cover"
//                   sizes="(max-width: 768px) 100vw, 33vw"
//                 />
//               </div>
//               <div className="p-5">
//                 <h3 className="text-lg font-bold text-[#102A43] mb-2">
//                   Corrosive Cargo
//                 </h3>
//                 <p className="text-sm text-[#526477]">
//                   Acids, alkalis and corrosive industrial products.
//                 </p>
//               </div>
//             </div>

//             {/* CARD 6 – OXIDIZING CARGO */}
//             <div className="bg-white rounded-md shadow-sm overflow-hidden border border-gray-100">
//               <div className="relative w-full h-48">
//                 <Image
//                   src="/cardgo6.jpg"
//                   alt="Oxidizing Cargo"
//                   fill
//                   className="object-cover"
//                   sizes="(max-width: 768px) 100vw, 33vw"
//                 />
//               </div>
//               <div className="p-5">
//                 <h3 className="text-lg font-bold text-[#102A43] mb-2">
//                   Oxidizing Cargo
//                 </h3>
//                 <p className="text-sm text-[#526477]">
//                   Oxidizing agents and organic peroxides.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }




import Image from "next/image";

export default function TemperatureControlledCargo() {
  return (
    <div className="w-full bg-white min-h-screen">
      {/* =========================================
          1. TOP BANNER IMAGE (FULL WIDTH) - cargo7.jpg
      ========================================= */}
      <section className="w-full">
        <div className="relative w-full h-[220px] sm:h-[320px] md:h-[420px] overflow-hidden">
          <Image
            src="/cargo7.jpg"
            alt="Hazardous Cargo"
            fill
            className="object-cover object-center"
            sizes="100vw"
            priority
          />
        </div>
      </section>

      {/* =========================================
          2. INTRO CONTENT
      ========================================= */}
      <section className="w-full px-4 md:px-10 py-10 md:py-14">
        <div className="max-w-5xl mx-auto">
          <div className="w-16 h-1.5 bg-[#1677C8] mb-4"></div>

          <h1 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-2">
            Hazardous Cargo (DG Cargo) Freight Services
          </h1>

          <h2 className="text-lg md:text-xl font-medium text-[#102A43] mb-4">
            Continental Freight India Pvt. Ltd.
          </h2>

          <div className="text-[#526477] text-base md:text-[17px] leading-relaxed space-y-4">
            <p>
              Hazardous Cargo, also known as Dangerous Goods (DG), refers to goods
              or materials that may pose risks to people, property, vehicles,
              vessels, aircraft, or the environment during transportation.
            </p>
            <p>
              Continental Freight India Pvt. Ltd. provides specialized hazardous
              cargo transportation and freight forwarding solutions for Import and
              Export shipments by Sea, Air and Road, subject to applicable
              regulations and carrier acceptance.
            </p>
            <p>
              Our services focus on safe cargo handling, proper documentation,
              regulatory compliance, packaging coordination and timely delivery
              through our worldwide logistics network.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================
          3. OUR HAZARDOUS CARGO FREIGHT SERVICES
          (Top heading + Left services / Right documents)
      ========================================= */}
      <section className="w-full px-4 md:px-10 pb-12 md:pb-16">
        <div className="max-w-6xl mx-auto">
          <div className="w-16 h-1.5 bg-[#1677C8] mb-6"></div>
          <h2 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-8">
            Our Hazardous Cargo Freight Services
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
            {/* LEFT: SERVICES OFFERED */}
            <div className="bg-white rounded-md border border-gray-100 shadow-sm p-6 md:p-8">
              <h3 className="text-lg md:text-xl font-bold text-[#102A43] mb-4">
                Continental Freight India Pvt. Ltd. offers:
              </h3>
              <ul className="space-y-3 text-[#526477] text-sm md:text-base">
                <li className="flex gap-3">
                  <span className="text-[#F28C28] font-bold">•</span>
                  <span>
                    <strong className="text-[#102A43]">DG Sea Freight</strong> – FCL and eligible LCL shipments.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#F28C28] font-bold">•</span>
                  <span>
                    <strong className="text-[#102A43]">DG Air Freight</strong> – Subject to airline and regulatory acceptance.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#F28C28] font-bold">•</span>
                  <span>DG Import and Export Services.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#F28C28] font-bold">•</span>
                  <span>Dangerous Goods Documentation and Declaration Coordination.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#F28C28] font-bold">•</span>
                  <span>UN-approved packaging coordination.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#F28C28] font-bold">•</span>
                  <span>Hazard labels and cargo marking coordination.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#F28C28] font-bold">•</span>
                  <span>Port-to-port and door-to-door transportation.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#F28C28] font-bold">•</span>
                  <span>Customs clearance coordination.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#F28C28] font-bold">•</span>
                  <span>Worldwide freight forwarding network.</span>
                </li>
              </ul>
            </div>

            {/* RIGHT: IMPORTANT DOCUMENTS */}
            <div className="bg-[#F0F7FD] rounded-md border-l-4 border-[#1677C8] p-6 md:p-8">
              <h3 className="text-lg md:text-xl font-bold text-[#102A43] mb-4">
                Important Documents Required for DG Shipments
              </h3>
              <ol className="space-y-3 text-[#526477] text-sm md:text-base list-decimal list-inside marker:text-[#1677C8] marker:font-bold">
                <li>Material Safety Data Sheet (MSDS/SDS).</li>
                <li>Dangerous Goods Declaration (DGD), where required.</li>
                <li>UN Number and Proper Shipping Name.</li>
                <li>Dangerous Goods Classification.</li>
                <li>Packing Group, where applicable.</li>
                <li>Commercial Invoice.</li>
                <li>Packing List.</li>
                <li>Shipping Bill or Bill of Entry, as applicable.</li>
                <li>Special permits or approvals, wherever required.</li>
              </ol>
              <p className="mt-5 text-[#102A43] text-sm md:text-base font-medium">
                Correct classification, packaging, marking and labeling are essential
                for dangerous goods transportation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          4. 9 DG CLASSES – HEADING + FULL BANNER
      ========================================= */}
      <section className="w-full px-4 md:px-10 pb-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-6">
            Types of Hazardous Cargo – 9 DG Classes
          </h2>
        </div>
      </section>

      <section className="w-full mb-8">
        <div className="relative w-full h-[200px] sm:h-[300px] md:h-[380px] overflow-hidden">
          <Image
            src="/cardgobaner.jpg"
            alt="DG Classes Banner"
            fill
            className="object-cover object-center"
            sizes="100vw"
          />
        </div>
      </section>

      {/* =========================================
          5. DG CLASSES TABLE
      ========================================= */}
      <section className="w-full px-4 md:px-10 pb-12">
        <div className="max-w-5xl mx-auto">
          <div className="overflow-x-auto rounded-md border border-gray-200 shadow-sm mb-6">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#102A43] text-white">
                  <th className="px-4 md:px-6 py-3 md:py-4 text-sm md:text-base font-semibold">DG Class</th>
                  <th className="px-4 md:px-6 py-3 md:py-4 text-sm md:text-base font-semibold">Hazardous cargo type</th>
                  <th className="px-4 md:px-6 py-3 md:py-4 text-sm md:text-base font-semibold">Examples</th>
                </tr>
              </thead>
              <tbody className="text-[#526477] text-sm md:text-base">
                <tr className="border-b border-gray-200 bg-white">
                  <td className="px-4 md:px-6 py-3 md:py-4 font-semibold text-[#102A43]">Class 1</td>
                  <td className="px-4 md:px-6 py-3 md:py-4">Explosives</td>
                  <td className="px-4 md:px-6 py-3 md:py-4">Fireworks, ammunition</td>
                </tr>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <td className="px-4 md:px-6 py-3 md:py-4 font-semibold text-[#102A43]">Class 2</td>
                  <td className="px-4 md:px-6 py-3 md:py-4">Gases</td>
                  <td className="px-4 md:px-6 py-3 md:py-4">LPG, oxygen, industrial gases</td>
                </tr>
                <tr className="border-b border-gray-200 bg-white">
                  <td className="px-4 md:px-6 py-3 md:py-4 font-semibold text-[#102A43]">Class 3</td>
                  <td className="px-4 md:px-6 py-3 md:py-4">Flammable liquids</td>
                  <td className="px-4 md:px-6 py-3 md:py-4">Paint, thinner, solvents, fuel</td>
                </tr>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <td className="px-4 md:px-6 py-3 md:py-4 font-semibold text-[#102A43]">Class 4</td>
                  <td className="px-4 md:px-6 py-3 md:py-4">Flammable solids</td>
                  <td className="px-4 md:px-6 py-3 md:py-4">Matches, certain chemicals</td>
                </tr>
                <tr className="border-b border-gray-200 bg-white">
                  <td className="px-4 md:px-6 py-3 md:py-4 font-semibold text-[#102A43]">Class 5</td>
                  <td className="px-4 md:px-6 py-3 md:py-4">Oxidizing substances and organic peroxides</td>
                  <td className="px-4 md:px-6 py-3 md:py-4">Hydrogen peroxide, oxidizers</td>
                </tr>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <td className="px-4 md:px-6 py-3 md:py-4 font-semibold text-[#102A43]">Class 6</td>
                  <td className="px-4 md:px-6 py-3 md:py-4">Toxic and infectious substances</td>
                  <td className="px-4 md:px-6 py-3 md:py-4">Toxic chemicals, infectious materials</td>
                </tr>
                <tr className="border-b border-gray-200 bg-white">
                  <td className="px-4 md:px-6 py-3 md:py-4 font-semibold text-[#102A43]">Class 7</td>
                  <td className="px-4 md:px-6 py-3 md:py-4">Radioactive materials</td>
                  <td className="px-4 md:px-6 py-3 md:py-4">Radioactive isotopes</td>
                </tr>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <td className="px-4 md:px-6 py-3 md:py-4 font-semibold text-[#102A43]">Class 8</td>
                  <td className="px-4 md:px-6 py-3 md:py-4">Corrosive substances</td>
                  <td className="px-4 md:px-6 py-3 md:py-4">Acids, caustic soda, batteries</td>
                </tr>
                <tr className="bg-white">
                  <td className="px-4 md:px-6 py-3 md:py-4 font-semibold text-[#102A43]">Class 9</td>
                  <td className="px-4 md:px-6 py-3 md:py-4">Miscellaneous dangerous goods</td>
                  <td className="px-4 md:px-6 py-3 md:py-4">Lithium batteries, environmentally hazardous substances</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-[#526477] text-sm md:text-base italic">
            These are the nine UN dangerous goods classes.
          </p>
        </div>
      </section>

      {/* =========================================
          6. DIFFERENT TYPES OF HAZARDOUS CARGO
      ========================================= */}
      <section className="w-full px-4 md:px-10 pb-12 md:pb-16">
        <div className="max-w-5xl mx-auto">
          <div className="w-16 h-1.5 bg-[#1677C8] mb-6"></div>
          <h2 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-8">
            Different Types of Hazardous Cargo We Handle
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {/* CARD 1 */}
            <div className="bg-white rounded-md shadow-sm overflow-hidden border border-gray-100">
              <div className="relative w-full h-48">
                <Image src="/cargo1.jpg" alt="Chemical Cargo" fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-[#102A43] mb-2">Chemical Cargo</h3>
                <p className="text-sm text-[#526477]">Industrial chemicals, solvents, acids and chemical products.</p>
              </div>
            </div>

            {/* CARD 2 */}
            <div className="bg-white rounded-md shadow-sm overflow-hidden border border-gray-100">
              <div className="relative w-full h-48">
                <Image src="/cargo2.jpg" alt="Gas Cargo" fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-[#102A43] mb-2">Gas Cargo</h3>
                <p className="text-sm text-[#526477]">Industrial gases and compressed gas cylinders.</p>
              </div>
            </div>

            {/* CARD 3 */}
            <div className="bg-white rounded-md shadow-sm overflow-hidden border border-gray-100">
              <div className="relative w-full h-48">
                <Image src="/cargo3.jpg" alt="Battery Cargo" fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-[#102A43] mb-2">Battery Cargo</h3>
                <p className="text-sm text-[#526477]">Lithium-ion batteries and battery-powered equipment.</p>
              </div>
            </div>

            {/* CARD 4 */}
            <div className="bg-white rounded-md shadow-sm overflow-hidden border border-gray-100">
              <div className="relative w-full h-48">
                <Image src="/cargo4.jpg" alt="Flammable Cargo" fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-[#102A43] mb-2">Flammable Cargo</h3>
                <p className="text-sm text-[#526477]">Paints, coatings, thinners and flammable liquids.</p>
              </div>
            </div>

            {/* CARD 5 */}
            <div className="bg-white rounded-md shadow-sm overflow-hidden border border-gray-100">
              <div className="relative w-full h-48">
                <Image src="/card5.jpg" alt="Corrosive Cargo" fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-[#102A43] mb-2">Corrosive Cargo</h3>
                <p className="text-sm text-[#526477]">Acids, alkalis and corrosive industrial products.</p>
              </div>
            </div>

            {/* CARD 6 */}
            <div className="bg-white rounded-md shadow-sm overflow-hidden border border-gray-100">
              <div className="relative w-full h-48">
                <Image src="/cardgo6.jpg" alt="Oxidizing Cargo" fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-[#102A43] mb-2">Oxidizing Cargo</h3>
                <p className="text-sm text-[#526477]">Oxidizing agents and organic peroxides.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          7. WHY CHOOSE US – BANNER + POINTS
      ========================================= */}
      <section className="w-full px-4 md:px-10 pb-12 md:pb-16">
        <div className="max-w-6xl mx-auto">
          <div className="w-16 h-1.5 bg-[#1677C8] mb-6"></div>
          <h2 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-6">
            Why Choose Continental Freight India Pvt. Ltd.?
          </h2>

          {/* WHY CHOOSE BANNER - cargo.jpg */}
          <div className="relative w-full h-[200px] sm:h-[300px] md:h-[380px] rounded-md overflow-hidden shadow-sm mb-8">
            <Image
              src="/cargo.jpg"
              alt="Why Choose Us"
              fill
              className="object-cover object-center"
              sizes="100vw"
            />
          </div>

          {/* POINTS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-[#526477] text-sm md:text-base">
            <div className="flex gap-3">
              <span className="text-[#1677C8] font-bold">✓</span>
              <span>Professional freight forwarding support.</span>
            </div>
            <div className="flex gap-3">
              <span className="text-[#1677C8] font-bold">✓</span>
              <span>Competitive freight rates.</span>
            </div>
            <div className="flex gap-3">
              <span className="text-[#1677C8] font-bold">✓</span>
              <span>Worldwide shipping network.</span>
            </div>
            <div className="flex gap-3">
              <span className="text-[#1677C8] font-bold">✓</span>
              <span>Import and export expertise.</span>
            </div>
            <div className="flex gap-3">
              <span className="text-[#1677C8] font-bold">✓</span>
              <span>Documentation coordination.</span>
            </div>
            <div className="flex gap-3">
              <span className="text-[#1677C8] font-bold">✓</span>
              <span>Safe cargo handling arrangements.</span>
            </div>
            <div className="flex gap-3">
              <span className="text-[#1677C8] font-bold">✓</span>
              <span>Sea, air and multimodal transportation solutions.</span>
            </div>
            <div className="flex gap-3">
              <span className="text-[#1677C8] font-bold">✓</span>
              <span>Pickup-to-delivery logistics coordination.</span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          8. BOTTOM 2-COLUMN: BANNER + CONTENT
      ========================================= */}
      <section className="w-full px-4 md:px-10 pb-12 md:pb-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 items-stretch">
          {/* LEFT – BANNER IMAGE */}
          <div className="relative w-full h-[260px] sm:h-[340px] lg:h-full min-h-[300px] rounded-md overflow-hidden shadow-sm">
            <Image
              src="/cargo7.jpg"
              alt="Hazardous Cargo Banner"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          {/* RIGHT – CONTENT BOX */}
          <div className="bg-[#F0F7FD] rounded-md border-l-4 border-[#1677C8] p-6 md:p-8 flex flex-col justify-center">
            <h2 className="text-xl md:text-2xl font-bold text-[#102A43] mb-4">
              Safe & Compliant Hazardous Cargo Handling
            </h2>
            <p className="text-[#526477] text-sm md:text-base leading-relaxed mb-4">
              Every DG shipment is handled with strict adherence to IMDG Code, IATA
              Dangerous Goods Regulations and applicable government approvals. Our
              team coordinates packaging, labeling, documentation and carrier
              acceptance to ensure smooth and compliant transportation.
            </p>
            <p className="text-[#526477] text-sm md:text-base leading-relaxed">
              From pickup to final delivery, we manage the complete logistics chain
              so your dangerous goods reach their destination safely and on time.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================
          9. CONTACT US
      ========================================= */}
      <section className="w-full px-4 md:px-10 pb-12 md:pb-16">
        <div className="max-w-5xl mx-auto bg-[#F0F7FD] rounded-md border-l-4 border-[#1677C8] p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-3">
            Contact Us for Hazardous Cargo Shipments
          </h2>
          <h3 className="text-lg md:text-xl font-semibold text-[#102A43] mb-4">
            Continental Freight India Pvt. Ltd.
          </h3>
          <p className="text-[#526477] text-sm md:text-base leading-relaxed mb-3">
            Office No. 314, Plot No. 68, Jaipuria Plaza, Second Floor, Block D,
            Sector 26, Noida, Uttar Pradesh – 201301, India.
          </p>
          <p className="text-[#526477] text-sm md:text-base leading-relaxed mb-6">
            <strong className="text-[#102A43]">Email:</strong> Contact our freight
            forwarding team for DG cargo quotations.
          </p>

          {/* DISCLAIMER */}
          <div className="bg-white rounded-md border border-gray-200 p-4 md:p-5">
            <p className="text-[#526477] text-xs md:text-sm leading-relaxed italic">
              <strong className="text-[#102A43] not-italic">Important website disclaimer:</strong> All
              hazardous cargo shipments are subject to applicable IMDG Code, IATA
              Dangerous Goods Regulations, carrier acceptance, packaging
              requirements and relevant government approvals. Not all DG classes
              are accepted by every airline, shipping line or transport operator.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}