// import React from 'react';
// import Image from 'next/image';
// import Link from 'next/link';
// import projectData from '@/app/domesticData.json'; 

// export default function DomesticInternationalPage() {
//   return (
//     <div className="w-full bg-white font-sans text-[#102A43]">
      
//       {/* 1. HERO BANNER */}
//       <section className="w-full relative pt-20 md:pt-24 bg-[#102A43]">
//         <div className="relative w-full flex justify-center">
//           <Image
//             src="/domestic/domesticbaner.png"
//             alt="Domestic and International Project Logistics Services"
//             width={1920}
//             height={800}
//             className="w-full h-auto object-contain" 
//             priority
//           />
//         </div>
//       </section>

//      {/* 2. INTRO */}
// <section className="w-full bg-white px-6 py-10 md:px-16 md:py-14 lg:px-24">
//   <div className="mx-auto max-w-6xl">
//     <p className="mb-2 text-2xl font-bold leading-tight text-[#102A43] sm:text-3xl md:text-4xl">
//       E-Commerce Logistics Services
//     </p>
//     <h1 className="mb-2 text-2xl font-bold leading-tight text-[#102A43] sm:text-3xl md:text-4xl">
//       {projectData.projectLogistics.pageTitle}
//     </h1>
//     <h2 className="mb-6 text-base font-semibold text-slate-600 sm:text-lg md:text-xl">
//       {projectData.projectLogistics.companyName}
//     </h2>
//     <div className="space-y-4 text-justify text-sm leading-7 text-[#526477] sm:text-[15px] md:text-base">
//       {projectData.projectLogistics.introParagraphs.map((para, index) => (
//         <p key={index}>{para}</p>
//       ))}
//     </div>
//   </div>
// </section>



    

//       {/* 5. INDUSTRIES */}
//       <section className="w-full bg-slate-50 py-16 md:py-24 px-6 md:px-16 lg:px-24">
//         <div className="max-w-5xl mx-auto">
//           <h2 className="text-3xl md:text-4xl font-bold mb-8 text-[#102A43] text-center">
//             {projectData.projectLogistics.industries.title}
//           </h2>
//           <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//             {projectData.projectLogistics.industries.items.map((item, i) => (
//               <li key={i} className="flex items-start text-[#526477] text-base bg-white p-4 rounded-lg shadow-sm border border-gray-100">
//                 <span className="text-[#1677C8] mr-3 font-bold mt-0.5">✓</span>{item}
//               </li>
//             ))}
//           </ul>
//         </div>
//       </section>

//       {/* 6. PROCESS */}
//       <section className="w-full py-16 md:py-24 px-6 md:px-16 lg:px-24">
//         <div className="max-w-4xl mx-auto">
//           <h2 className="text-3xl md:text-4xl font-bold mb-10 text-[#102A43] text-center">
//             {projectData.projectLogistics.process.title}
//           </h2>
//           <div className="space-y-6">
//             {projectData.projectLogistics.process.steps.map((step, index) => (
//               <div key={index} className="flex gap-4 items-start bg-white p-5 rounded-lg border border-gray-100 shadow-sm">
//                 <span className="bg-[#1677C8] text-white font-bold w-8 h-8 flex items-center justify-center rounded-full shrink-0 mt-1">
//                   {index + 1}
//                 </span>
//                 <div>
//                   <h3 className="text-xl font-bold text-[#102A43] mb-1">{step.title}</h3>
//                   <p className="text-[#526477] text-base leading-relaxed">{step.desc}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* 7. WHY CHOOSE US & COMMITMENT */}
//       <section className="w-full bg-[#102A43] py-16 md:py-24 px-6 md:px-16 lg:px-24 text-white">
//         <div className="max-w-5xl mx-auto">
//           <div className="mb-12">
//             <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">{projectData.projectLogistics.whyChooseUs.title}</h2>
//             <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               {projectData.projectLogistics.whyChooseUs.items.map((item, i) => (
//                 <li key={i} className="flex items-start text-white text-base">
//                   <span className="text-[#F28C28] mr-3 font-bold mt-0.5 text-lg">✓</span>{item}
//                 </li>
//               ))}
//             </ul>
//           </div>
//           <div className="border-t border-white/20 pt-10 text-center">
//             <h2 className="text-2xl md:text-3xl font-bold mb-4 text-[#F28C28]">{projectData.projectLogistics.commitment.title}</h2>
//             <p className="text-white/80 text-base md:text-lg leading-relaxed max-w-3xl mx-auto">{projectData.projectLogistics.commitment.text}</p>
//           </div>
//         </div>
//       </section>

//       {/* 8. CONTACT US */}
//       <section className="w-full bg-white py-16 md:py-24 px-6 md:px-16 lg:px-24">
//         <div className="max-w-4xl mx-auto text-center border-t border-gray-200 pt-16">
//           <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[#102A43] uppercase tracking-wide">
//             {projectData.projectLogistics.contact.title}
//           </h2>
//           <p className="text-[#1677C8] text-xl md:text-2xl font-bold mb-4">
//             {projectData.projectLogistics.contact.companyName}
//           </p>
//           <p className="text-[#526477] text-base md:text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
//             {projectData.projectLogistics.contact.address}
//           </p>
//           <Link 
//             href="/contact"
//             className="inline-block bg-[#F28C28] hover:bg-[#d87a20] text-white px-10 py-4 rounded-md font-bold text-base transition-colors duration-300 uppercase tracking-wide shadow-md"
//           >
//             Get in Touch
//           </Link>
//         </div>
//       </section>

//     </div>
//   );
// }

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import projectData from '@/app/domesticData.json'; 

export default function DomesticInternationalPage() {
  return (
    <div className="w-full bg-white font-sans text-[#102A43]">
      
      {/* 1. HERO BANNER */}
      <section className="w-full relative pt-20 md:pt-24 bg-[#102A43]">
        <div className="relative w-full flex justify-center">
          <Image
            src="/domestic/domesticbaner.png"
            alt="Domestic and International Project Logistics Services"
            width={1920}
            height={800}
            className="w-full h-auto object-contain" 
            priority
          />
        </div>
      </section>

      {/* 2. INTRO */}
    <section className="w-full px-6  mt-10 pt-0 pb-12 md:px-16 md:pb-16 lg:px-24">
  <div className="mx-auto max-w-6xl">
    <h1 className="mb-1.5 text-2xl font-bold leading-tight text-[#102A43] sm:text-3xl md:text-[34px]">
      E-Commerce Logistics Services
    </h1>
    <h2 className="mb-2 text-lg font-semibold leading-snug text-[#102A43] sm:text-xl md:text-2xl">
      {projectData.projectLogistics.pageTitle}
    </h2>
    <h3 className="mb-5 text-sm font-medium text-slate-600 sm:text-base md:text-lg">
      {projectData.projectLogistics.companyName}
    </h3>
    <div className="space-y-4 text-justify text-sm leading-7 text-[#526477] sm:text-[15px] md:text-base">
      {projectData.projectLogistics.introParagraphs.map((para, index) => (
        <p key={index}>{para}</p>
      ))}
    </div>
  </div>
</section>

     <section className="w-full bg-white px-4 pt-0 pb-16 md:px-8 md:pb-24 lg:px-12">
  <div className="mx-auto max-w-8xl">
    <h2 className="mb-6 text-center text-2xl font-bold text-[#102A43] md:text-3xl lg:text-4xl">
      {projectData.projectLogistics.sectionTitle}
    </h2>
    <div className="relative mb-12 h-[220px] w-full overflow-hidden rounded-sm border border-gray-200 shadow-lg sm:h-[320px] md:h-[400px] lg:h-[460px]">
      <Image
        src={projectData.projectLogistics.sectionBanner}
        alt="Project Logistics Services"
        fill
        className="object-cover object-center"
        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 94vw, 1408px"
      />
    </div>
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
      {projectData.projectLogistics.services.map((service, index) => (
        <div
          key={index}
          className="flex flex-col rounded-xl border border-gray-100 bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl md:p-8"
        >
          <h3 className="mb-3 text-lg font-bold leading-snug text-[#102A43] md:text-xl">
            {service.title}
          </h3>
          <p className="flex-1 text-sm leading-relaxed text-[#526477] md:text-[15px]">
            {service.description}
          </p>
        </div>
      ))}
    </div>
  </div>
</section>

   
<section className="w-full bg-white px-6 pt-0 pb-16 md:px-16 md:pb-24 lg:px-24">
  <div className="mx-auto max-w-5xl">
    <h2 className="mb-8 text-center text-3xl font-bold text-[#102A43] md:text-4xl">
      {projectData.projectLogistics.industries.title}
    </h2>
    <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {projectData.projectLogistics.industries.items.map((item, i) => (
        <li
          key={i}
          className="flex items-start rounded-lg border border-gray-100 bg-white p-4 text-base text-[#526477] shadow-sm"
        >
          <span className="mr-3 mt-0.5 font-bold text-[#1677C8]">✓</span>
          {item}
        </li>
      ))}
    </ul>
  </div>
</section>
{/* 6. PROCESS */}
<section className="w-full bg-white px-6 pt-0 pb-16 md:px-16 md:pb-24 lg:px-24">
  <div className="mx-auto max-w-4xl">
    <h2 className="mb-10 text-center text-3xl font-bold text-[#102A43] md:text-4xl">
      {projectData.projectLogistics.process.title}
    </h2>
    <div className="space-y-6">
      {projectData.projectLogistics.process.steps.map((step, index) => (
        <div
          key={index}
          className="rounded-lg border border-gray-100 bg-white p-5 shadow-md transition-shadow hover:shadow-lg"
        >
          <h3 className="mb-1 text-xl font-bold text-[#102A43]">
            {step.title}
          </h3>
          <p className="text-base leading-relaxed text-[#526477]">
            {step.desc}
          </p>
        </div>
      ))}
    </div>
  </div>
</section>

   <section className="w-full bg-[#102A43] py-16 md:py-24 px-6 md:px-16 lg:px-24 text-white">
  <div className="max-w-5xl mx-auto">
    <div className="mb-12">
      <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
        {projectData.projectLogistics.whyChooseUs.title}
      </h2>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projectData.projectLogistics.whyChooseUs.items.map((item, i) => (
          <li key={i} className="flex items-start text-white text-base">
            <span className="text-[#F28C28] mr-3 font-bold mt-0.5 text-lg">✓</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
    <div className="border-t border-white/20 pt-10 text-center">
      <h2 className="text-2xl md:text-3xl font-bold mb-4 text-[#F28C28]">
        {projectData.projectLogistics.commitment.title}
      </h2>
      <p className="text-white/80 text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
        {projectData.projectLogistics.commitment.text}
      </p>
      <div className="mt-8">
        <Link
          href="/contact"
          className="inline-block rounded-md bg-[#F28C28] px-8 py-3.5 text-sm font-bold uppercase tracking-wide text-white shadow-md transition-colors duration-300 hover:bg-[#d87a20] md:text-base"
        >
          Contact Us
        </Link>
      </div>
    </div>
  </div>
</section>

    </div>
  );
}