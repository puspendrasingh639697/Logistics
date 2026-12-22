// // import React from 'react';
// // import Image from 'next/image';
// // import Link from 'next/link';

// // export default function CompanyProfile() {
// //   return (
// //     <div className="w-full bg-white font-sans text-[#102A43]">
// //  <section className="relative w-full h-[460px] md:h-[560px] bg-[#102A43] pt-16 md:pt-20 overflow-hidden">
// //   {/* Image sirf navbar ke niche wale hisse mein rahegi */}
// //   <div className="relative w-full h-full">
// //     <Image
// //       src="/ecomars/aboutbaner.png"
// //       alt="About Continental Freight Banner"
// //       fill
// //       className="object-cover object-[center_20%]"
// //       priority
// //     />
// //     {/* Subtle left-top gradient taaki image full clear dikhe aur text readable rahe */}
    

// //     {/* Text Content - Left Top Aligned */}
// //     <div className="relative z-10 h-full w-full flex flex-col items-start justify-start text-left pl-3 md:pl-5 pr-4 pt-3 md:pt-4">
 
 
// // </div>
// //   </div>
// // </section>

// //    <section className="w-full pt-8 pb-12 px-6 md:px-12 lg:px-20">
// //   <div className="mx-auto max-w-5xl">
// //     <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#F28C28] md:text-base">
// //       About Us – Continental Freight India Pvt. Ltd.
// //     </p>
// //     <h2 className="mt-2.5 text-xl font-extrabold leading-tight tracking-tight text-[#0a1a3a] sm:text-2xl md:text-3xl">
// //       Your Logistics Partner in India and Worldwide
// //     </h2>

// //     <div className="mt-6 space-y-4 text-base leading-relaxed text-gray-700 md:text-lg">
// //       <p>
// //       With 23 years of experience in freight forwarding and logistics, Continental Freight India Pvt. Ltd. provides customized domestic and international logistics solutions for manufacturers, importers, exporters and businesses across industries
// //       </p>
// //       <p>
// //         Our team of logistics professionals and industry experts understands the challenges manufacturers face every day—from coordinating raw material deliveries and managing inventory to meeting production schedules and shipping finished goods to global markets. We work closely with our customers to understand their operations and develop practical logistics solutions that help keep their supply chains running smoothly
// //       </p>
// //     </div>
// //   </div>
// // </section>

// // <section className="w-full pt-10 pb-16 bg-[#102A43] px-6 md:px-12 lg:px-20 text-white">
// //   <div className="mx-auto max-w-6xl space-y-12">
// //     {/* Intro Paragraph */}
// //     <p className="text-base leading-relaxed text-slate-200 md:text-lg max-w-4xl">
// //      Through our network of logistics partners in India and overseas, we coordinate shipments from pickup at the origin to final delivery at the destination. Whether you need to move a single urgent shipment or manage regular freight across multiple locations, we help you plan the right route, transport mode and handling arrangements for your cargo.
// //     </p>

// //     {/* Our Logistics Services */}
// //     <div>
// //       <h2 className="text-2xl font-extrabold tracking-tight text-white md:text-3xl mb-6">
// //         Our Logistics Services
// //       </h2>
// //       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
// //         {[
// //           "International air and sea freight forwarding",
// //           "FCL and LCL container shipments",
// //           "Domestic road and rail freight",
// //           "Multimodal transportation",
// //           "Import and export customs clearance",
// //           "Warehousing and distribution",
// //           "Domestic and international project logistics",
// //           "E-commerce logistics and fulfilment",
// //           "Door-to-door cargo delivery",
// //         ].map((service, index) => (
// //           <div
// //             key={index}
// //             className="flex items-start gap-3 rounded-md border border-white/10 bg-white/5 p-4 text-sm font-medium text-slate-100 md:text-base"
// //           >
// //             <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#102A43]" />
// //             <span>{service}</span>
// //           </div>
// //         ))}
// //       </div>
// //     </div>

// //     {/* Understanding the Manufacturing Industry */}
// //     <div className="rounded-lg border border-white/10 bg-white/5 p-6 md:p-8">
// //       <h2 className="text-2xl font-extrabold tracking-tight text-white md:text-3xl mb-4">
// //         Understanding the Manufacturing Industry
// //       </h2>
// //       <div className="space-y-4 text-base leading-relaxed text-slate-200 md:text-lg">
// //         <p>
// //           Every manufacturing business has different requirements. A delay in receiving raw materials or spare parts can interrupt production, while a missed delivery can affect customer commitments
// //         </p>
// //         <p>
// //          We take the time to understand your cargo, production schedules, delivery deadlines and budget. Our team helps you evaluate transport options, coordinate shipments and manage logistics costs without compromising the handling requirements of your good
// //         </p>
// //       </div>
// //     </div>

// //     {/* Why Choose Continental Freight? */}
// //     <div>
// //       <h2 className="text-2xl font-extrabold tracking-tight text-white md:text-3xl mb-6">
// //         Why Choose Continental Freight?
// //       </h2>
// //       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
// //         {[
// //           {
// //             title: "23 years of industry experience:",
// //             desc: "Practical knowledge of domestic and international freight operations.",
// //           },
// //           {
// //             title: "Industry expertise:",
// //             desc: "A team that understands the logistics needs of manufacturers and trading companies.",
// //           },
// //           {
// //             title: "Global reach:",
// //             desc: "Logistics coordination across India and overseas through our partner network.",
// //           },
// //           {
// //             title: "Customized solutions:",
// //             desc: "Shipment plans based on your cargo, schedule and budget.",
// //           },
// //           {
// //             title: "Dedicated support:",
// //             desc: "A single point of contact to coordinate your shipment from pickup to delivery.",
// //           },
// //         ].map((item, index) => (
// //           <div
// //             key={index}
// //             className="rounded-md border border-white/10 bg-white/5 p-5"
// //           >
// //             <h3 className="text-base font-bold text-[#F28C28] mb-1.5 md:text-lg">
// //               {item.title}
// //             </h3>
// //             <p className="text-sm leading-relaxed text-slate-200 md:text-base">
// //               {item.desc}
// //             </p>
// //           </div>
// //         ))}
// //       </div>
// //     </div>

// //     {/* Our Commitment */}
// //     <div className="border-t border-white/15 pt-10">
// //       <h2 className="text-2xl font-extrabold tracking-tight text-white md:text-3xl mb-4">
// //         Our Commitment
// //       </h2>
// //       <p className="text-base leading-relaxed text-slate-200 md:text-lg max-w-4xl">
// //         Our goal is to simplify logistics, reduce avoidable delays and help our
// //         customers keep their operations running smoothly. We believe in
// //         long-term partnerships built on clear communication, reliable service
// //         and a thorough understanding of each customer&apos;s business.
// //       </p>

// //       <p className="mt-8 text-lg font-extrabold tracking-wide text-[#F28C28] md:text-2xl">
// //         Continental Freight India Pvt. Ltd. — Connecting India to the World.
// //       </p>
// //     </div>
// //   </div>
// // </section>



// //     </div>
// //   );
// // }


// import React from 'react';
// import Image from 'next/image';
// import Link from 'next/link';

// export default function CompanyProfile() {
//   return (
//     <div className="w-full bg-white font-sans text-[#102A43]">
//       {/* Hero Banner */}
//       <section className="relative w-full h-[460px] md:h-[560px] bg-white pt-16 md:pt-20 overflow-hidden">
//         <div className="relative w-full h-full">
//           <Image
//             src="/ecomars/aboutbaner.png"
//             alt="About Continental Freight Banner"
//             fill
//             className="object-cover object-[center_20%]"
//             priority
//           />
//           <div className="relative z-10 h-full w-full flex flex-col items-start justify-start text-left pl-3 md:pl-5 pr-4 pt-3 md:pt-4" />
//         </div>
//       </section>

//       {/* About Us Section */}
//       <section className="w-full bg-white pt-12 pb-12 px-6 md:px-12 lg:px-20">
//         <div className="mx-auto max-w-6xl">
//           <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#F28C28] md:text-base">
//             About Us – Continental Freight India Pvt. Ltd.
//           </p>
//           <h2 className="mt-2.5 text-2xl font-extrabold leading-tight tracking-tight text-[#102A43] sm:text-3xl md:text-4xl">
//             Your Logistics Partner in India and Worldwide
//           </h2>
//           <div className="w-16 h-1 bg-[#102A43] mt-4 rounded-full" />

//           <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-700 md:text-lg max-w-4xl">
//             <p>
//               With 23 years of experience in freight forwarding and logistics, Continental Freight India Pvt. Ltd. provides customized domestic and international logistics solutions for manufacturers, importers, exporters and businesses across industries
//             </p>
//             <p>
//               Our team of logistics professionals and industry experts understands the challenges manufacturers face every day—from coordinating raw material deliveries and managing inventory to meeting production schedules and shipping finished goods to global markets. We work closely with our customers to understand their operations and develop practical logistics solutions that help keep their supply chains running smoothly
//             </p>
//               <p className="text-base leading-relaxed text-slate-700 md:text-lg max-w-4xl">
//               Through our network of logistics partners in India and overseas, we coordinate shipments from pickup at the origin to final delivery at the destination. Whether you need to move a single urgent shipment or manage regular freight across multiple locations, we help you plan the right route, transport mode and handling arrangements for your cargo.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Main Content Section (White Theme) */}
//       <section className="w-full bg-white pt-4 pb-16 px-6 md:px-12 lg:px-20 text-[#102A43]">
//         <div className="mx-auto max-w-6xl space-y-14">
      

//           {/* Our Logistics Services */}
//           <div>
//             <h2 className="text-2xl font-extrabold tracking-tight text-[#102A43] md:text-3xl">
//               Our Logistics Services
//             </h2>
//             <div className="w-16 h-1 bg-[#102A43] mt-2 mb-6 rounded-full" />

//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
//               {[
//                 "International air and sea freight forwarding",
//                 "FCL and LCL container shipments",
//                 "Domestic road and rail freight",
//                 "Multimodal transportation",
//                 "Import and export customs clearance",
//                 "Warehousing and distribution",
//                 "Domestic and international project logistics",
//                 "E-commerce logistics and fulfilment",
//                 "Door-to-door cargo delivery",
//               ].map((service, index) => (
//                 <div
//                   key={index}
//                   className="flex items-start gap-3 rounded-md border border-slate-200 bg-slate-50/70 p-4 text-sm font-semibold text-[#102A43] shadow-sm transition hover:border-[#F28C28] hover:bg-white md:text-base"
//                 >
//                   <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#102A43]" />
//                   <span>{service}</span>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Understanding the Manufacturing Industry */}
//           <div className="rounded-lg border border-slate-200 border-l-4 border-l-[#F28C28] bg-slate-50 p-6 md:p-8 shadow-sm">
//             <h2 className="text-2xl font-extrabold tracking-tight text-[#102A43] md:text-3xl mb-4">
//               Understanding the Manufacturing Industry
//             </h2>
//             <div className="space-y-4 text-base leading-relaxed text-slate-700 md:text-lg">
//               <p>
//                 Every manufacturing business has different requirements. A delay in receiving raw materials or spare parts can interrupt production, while a missed delivery can affect customer commitments
//               </p>
//               <p>
//                 We take the time to understand your cargo, production schedules, delivery deadlines and budget. Our team helps you evaluate transport options, coordinate shipments and manage logistics costs without compromising the handling requirements of your good
//               </p>
//             </div>
//           </div>

//           {/* Why Choose Continental Freight? */}
//           <div>
//             <h2 className="text-2xl font-extrabold tracking-tight text-[#102A43] md:text-3xl">
//               Why Choose Continental Freight?
//             </h2>
//             <div className="w-16 h-1 bg-[#102A43] mt-2 mb-6 rounded-full" />

//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
//               {[
//                 {
//                   title: "23 years of industry experience:",
//                   desc: "Practical knowledge of domestic and international freight operations.",
//                 },
//                 {
//                   title: "Industry expertise:",
//                   desc: "A team that understands the logistics needs of manufacturers and trading companies.",
//                 },
//                 {
//                   title: "Global reach:",
//                   desc: "Logistics coordination across India and overseas through our partner network.",
//                 },
//                 {
//                   title: "Customized solutions:",
//                   desc: "Shipment plans based on your cargo, schedule and budget.",
//                 },
//                 {
//                   title: "Dedicated support:",
//                   desc: "A single point of contact to coordinate your shipment from pickup to delivery.",
//                 },
//               ].map((item, index) => (
//                 <div
//                   key={index}
//                   className="rounded-md border border-slate-200 bg-white p-5 shadow-sm transition hover:border-[#F28C28] hover:shadow-md"
//                 >
//                   <h3 className="text-base font-bold text-[#F28C28] mb-1.5 md:text-lg">
//                     {item.title}
//                   </h3>
//                   <p className="text-sm leading-relaxed text-slate-700 md:text-base">
//                     {item.desc}
//                   </p>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Our Commitment */}
//           <div className="border-t border-slate-200 pt-10">
//             <h2 className="text-2xl font-extrabold tracking-tight text-[#102A43] md:text-3xl mb-4">
//               Our Commitment
//             </h2>
//             <p className="text-base leading-relaxed text-slate-700 md:text-lg max-w-4xl">
//               Our goal is to simplify logistics, reduce avoidable delays and help our
//               customers keep their operations running smoothly. We believe in
//               long-term partnerships built on clear communication, reliable service
//               and a thorough understanding of each customer&apos;s business.
//             </p>

//             <p className="mt-8 text-lg font-extrabold tracking-wide text-[#F28C28] md:text-2xl">
//               Continental Freight India Pvt. Ltd. — Connecting India to the World.
//             </p>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }


import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function CompanyProfile() {
  return (
    <div className="w-full bg-white font-sans text-[#102A43]">
      {/* Hero Banner */}
      <section className="relative w-full h-[460px] md:h-[560px] bg-[#102A43] overflow-hidden">
        <div className="relative w-full h-full">
          <Image
            src="/ecomars/aboutbaner.png"
            alt="About Continental Freight Banner"
            fill
            className="object-cover object-[center_20%]"
            priority
          />
          <div className="relative z-10 h-full w-full flex flex-col items-start justify-start text-left pl-3 md:pl-5 pr-4 pt-3 md:pt-4" />
        </div>
      </section>

      {/* About Us Section */}
      <section className="w-full bg-white pt-12 pb-12 px-6 md:px-12 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#102A43] md:text-base">
            About Us – Continental Freight India Pvt. Ltd.
          </p>
          <h2 className="mt-2.5 text-2xl font-extrabold leading-tight tracking-tight text-[#102A43] sm:text-3xl md:text-4xl">
            Your Logistics Partner in India and Worldwide
          </h2>
          <div className="w-16 h-1 bg-[#102A43] mt-4 rounded-full" />

          <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-700 md:text-lg max-w-4xl">
            <p>
              With 23 years of experience in freight forwarding and logistics, Continental Freight India Pvt. Ltd. provides customized domestic and international logistics solutions for manufacturers, importers, exporters and businesses across industries
            </p>
            <p>
              Our team of logistics professionals and industry experts understands the challenges manufacturers face every day—from coordinating raw material deliveries and managing inventory to meeting production schedules and shipping finished goods to global markets. We work closely with our customers to understand their operations and develop practical logistics solutions that help keep their supply chains running smoothly
            </p>
            <p className="text-base leading-relaxed text-slate-700 md:text-lg max-w-4xl">
              Through our network of logistics partners in India and overseas, we coordinate shipments from pickup at the origin to final delivery at the destination. Whether you need to move a single urgent shipment or manage regular freight across multiple locations, we help you plan the right route, transport mode and handling arrangements for your cargo.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Section (White Theme) */}
      <section className="w-full bg-white pt-4 pb-16 px-6 md:px-12 lg:px-20 text-[#102A43]">
        <div className="mx-auto max-w-6xl space-y-14">
          {/* Our Logistics Services */}
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-[#102A43] md:text-3xl">
              Our Logistics Services
            </h2>
            <div className="w-16 h-1 bg-[#102A43] mt-2 mb-6 rounded-full" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                "International air and sea freight forwarding",
                "FCL and LCL container shipments",
                "Domestic road and rail freight",
                "Multimodal transportation",
                "Import and export customs clearance",
                "Warehousing and distribution",
                "Domestic and international project logistics",
                "E-commerce logistics and fulfilment",
                "Door-to-door cargo delivery",
              ].map((service, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 rounded-md border border-slate-200 bg-slate-50/70 p-4 text-sm font-semibold text-[#102A43] shadow-sm transition hover:border-[#F28C28] hover:bg-white md:text-base"
                >
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#102A43]" />
                  <span>{service}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Understanding the Manufacturing Industry */}
          <div className=" bg-slate-50 p-6 md:p-8 shadow-sm">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#102A43] md:text-3xl mb-4">
              Understanding the Manufacturing Industry
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-slate-700 md:text-lg">
              <p>
                Every manufacturing business has different requirements. A delay in receiving raw materials or spare parts can interrupt production, while a missed delivery can affect customer commitments
              </p>
              <p>
                We take the time to understand your cargo, production schedules, delivery deadlines and budget. Our team helps you evaluate transport options, coordinate shipments and manage logistics costs without compromising the handling requirements of your good
              </p>
            </div>
          </div>

          {/* Why Choose Continental Freight? */}
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-[#102A43] md:text-3xl">
              Why Choose Continental Freight?
            </h2>
            <div className="w-16 h-1 bg-[#102A43] mt-2 mb-6 rounded-full" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                {
                  title: "23 years of industry experience:",
                  desc: "Practical knowledge of domestic and international freight operations.",
                },
                {
                  title: "Industry expertise:",
                  desc: "A team that understands the logistics needs of manufacturers and trading companies.",
                },
                {
                  title: "Global reach:",
                  desc: "Logistics coordination across India and overseas through our partner network.",
                },
                {
                  title: "Customized solutions:",
                  desc: "Shipment plans based on your cargo, schedule and budget.",
                },
                {
                  title: "Dedicated support:",
                  desc: "A single point of contact to coordinate your shipment from pickup to delivery.",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="rounded-md border border-slate-200 bg-white p-5 shadow-sm transition hover:border-[#F28C28] hover:shadow-md"
                >
                  <h3 className="text-base font-bold text-[#102A43] mb-1.5 md:text-lg">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-700 md:text-base">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Our Commitment */}
          <div className="border-t border-slate-200 pt-10">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#102A43] md:text-3xl mb-4">
              Our Commitment
            </h2>
            <p className="text-base leading-relaxed text-slate-700 md:text-lg max-w-4xl">
              Our goal is to simplify logistics, reduce avoidable delays and help our
              customers keep their operations running smoothly. We believe in
              long-term partnerships built on clear communication, reliable service
              and a thorough understanding of each customer&apos;s business.
            </p>

            <p className="mt-8 text-lg font-extrabold tracking-wide text-[#102A43] md:text-2xl">
              Continental Freight India Pvt. Ltd. — Connecting India to the World.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}