// "use client"

// import Link from 'next/link';
// import Image from 'next/image';
// import roadData from '@/app/road-freightData.json';

// // Swiper imports add kiye hain slider ke liye
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Navigation, Pagination, Autoplay } from "swiper/modules";
// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/pagination";

// export default function RoadFreightPage() {
//   return (
//     <div className="min-h-screen bg-white font-sans text-[#102A43]">
      
//       {/* 1. HERO SECTION */}
//       <section className="relative w-full h-[450px] md:h-[550px] bg-[#1a1a1a] overflow-hidden">
//         <div className="absolute inset-0">
//           <Image
//             src="/mater.png"
//             alt="Road Freight Truck"
//             fill
//             className="object-cover object-top"
//             priority
//             sizes="100vw"
//           />
//           <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
//         </div>

//         <div className="relative z-10 container mx-auto px-4 md:px-8 h-full flex items-center">
//           <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-wide">
//             Road Freight Services – Domestic & International Transportation
//           </h1>
//         </div>
//       </section>

//       {/* 2. INTRO SECTION */}
//       <section className="w-full h-[40vh] min-h-[300px] pb-10 px-6 md:px-16 lg:px-24 bg-white overflow-hidden flex items-center">
//         <div className="max-w-8xl mx-auto w-full">
//           <div className="w-full">
//             <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 text-[#102A43] leading-tight">
//               Reliable, Efficient & Cost-Effective Road Transportation Solutions
//             </h2>

//             <div className="space-y-3 text-[#526477] text-sm md:text-base leading-[1.6] text-justify">
//               <p>
//                 Continental Freight India Pvt. Ltd. provides comprehensive road freight and transportation services for domestic and international logistics requirements. We handle all types of cargo, including commercial goods, industrial machinery, raw materials, containers, palletized cargo, heavy equipment and project cargo.
//               </p>
//               <p>
//                 With our extensive transportation network and logistics partners, we provide customized road freight solutions from pickup to final delivery.
//               </p>
//               <p>
//                 Our services cover full truckload, part truckload, container transportation, express delivery, temperature-controlled transportation, oversized cargo and door-to-door logistics.
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* 4. ROAD SERVICES SECTION */}
//       <section className="w-full bg-white py-20 px-6 md:px-16 lg:px-24 overflow-hidden">
//         <div className="max-w-7xl mx-auto">
//           <div className="w-16 h-1.5 bg-[#1677C8] mb-8"></div>
//           <h2 className="text-3xl md:text-4xl font-bold mb-12 text-[#102A43]">
//             {roadData.roadServices.title}
//           </h2>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {roadData.roadServices.items.map((service, index) => (
//               <div 
//                 key={index} 
//                 className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden flex flex-col group transition-all duration-300 hover:shadow-xl"
//               >
//                 <div className="relative w-full h-56 md:h-64 overflow-hidden">
//                   <Image
//                     src={service.imageSrc}
//                     alt={service.title}
//                     fill
//                     className="object-cover transition-transform duration-500 group-hover:scale-105"
//                     sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
//                   />
//                 </div>
                
//                 <div className="p-6 flex flex-col flex-grow">
//                   <h3 className="text-xl font-bold mb-3 text-[#102A43] leading-snug">
//                     {service.title}
//                   </h3>
//                   <p className="text-[#526477] text-[15px] leading-relaxed flex-grow">
//                     {service.description}
//                   </p>
//                 </div>
//               </div>
//             ))}
//           </div>

//           <div className="mt-16 bg-slate-50 rounded-xl p-8 md:p-10 border border-gray-200">
//             <h3 className="text-2xl md:text-3xl font-bold mb-4 text-[#102A43]">
//               {roadData.roadServices.calculationTitle}
//             </h3>
//             <p className="text-[#526477] text-base md:text-[17px] leading-relaxed">
//               {roadData.roadServices.calculationText}
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* 5. VEHICLES SECTION */}
//       <section className="w-full py-16 md:py-24 px-6 md:px-16 lg:px-24 bg-white">
//         <div className="max-w-[1500px] mx-auto">
//           <div className="mb-12">
//             <h2 className="text-3xl md:text-4xl font-bold text-[#102A43]">
//               Types of vehicles used in road transportation
//             </h2>
//           </div>
          
//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
//             {roadData.vehicles.items.map((item, index) => (
//               <div 
//                 key={index} 
//                 className="bg-white rounded-xl shadow-[0_4px_20px_rgb(0,0,0,0.08)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.15)] transition-all duration-300 border border-gray-100 flex flex-col overflow-hidden"
//               >
//                 {item.imageSrc && (
//                   <div className="relative w-full h-32 bg-gray-50 flex items-center justify-center border-b border-gray-100">
//                     <Image
//                       src={item.imageSrc} 
//                       alt={item.title}
//                       fill
//                       className="object-contain p-2"
//                       sizes="(max-width: 768px) 100vw, (max-width: 1200px) 25vw, 15vw"
//                     />
//                   </div>
//                 )}
                
//                 <div className="p-4 flex flex-col flex-1">
//                   <h3 className="text-[15px] font-bold mb-2 text-[#102A43] leading-tight text-center">
//                     {item.title}
//                   </h3>
//                   {item.description && (
//                     <p className="text-slate-500 text-[13px] leading-snug text-center">
//                       {item.description}
//                     </p>
//                   )}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>


//       {/* 7. ROAD FREIGHT LOGISTICS (NEW SECTION WITH SLIDER & CONTACT) */}
//       <section className="w-full py-16 md:py-24 px-6 md:px-16 lg:px-24 bg-white">
//         <div className="max-w-7xl mx-auto">
          
//           <div className="mb-10">
//             <h2 className="text-3xl md:text-4xl font-bold text-[#102A43]">
//               {roadData.roadLogistics.title}
//             </h2>
//           </div>

//           {/* Swiper Slider */}
//           <div className="mb-16 relative rounded-xl overflow-hidden shadow-lg border border-gray-100">
//             <Swiper
//               modules={[Navigation, Pagination, Autoplay]}
//               spaceBetween={0}
//               slidesPerView={1}
//               navigation
//               pagination={{ clickable: true }}
//               autoplay={{ delay: 4000, disableOnInteraction: false }}
//               className="w-full h-[300px] md:h-[450px]"
//             >
//               {roadData.roadLogistics.sliderImages.map((img, index) => (
//                 <SwiperSlide key={index}>
//                   <div className="relative w-full h-full">
//                     <Image
//                       src={img}
//                       alt={`Road Logistics ${index + 1}`}
//                       fill
//                       className="object-cover"
//                       sizes="100vw"
//                     />
//                   </div>
//                 </SwiperSlide>
//               ))}
//             </Swiper>
//           </div>

//           {/* Lists Grid */}
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            
//             {/* Left: Management List */}
//             <div>
//               <h3 className="text-2xl font-bold mb-6 text-[#102A43]">
//                 We provide complete transportation management:
//               </h3>
//               <ul className="space-y-3">
//                 {roadData.roadLogistics.managementList.map((item, index) => (
//                   <li key={index} className="flex items-start text-[#526477] text-base md:text-[17px]">
//                     <span className="text-[#1677C8] mr-3 font-bold mt-0.5">✓</span>
//                     {item}
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             {/* Right: Why Choose Us */}
//             <div>
//               <h3 className="text-2xl font-bold mb-6 text-[#102A43]">
//                 Why choose Continental Freight India Pvt. Ltd.?
//               </h3>
//               <ul className="space-y-3">
//                 {roadData.roadLogistics.whyChooseUs.map((item, index) => (
//                   <li key={index} className="flex items-start text-[#526477] text-base md:text-[17px]">
//                     <span className="text-[#1677C8] mr-3 font-bold mt-0.5">✓</span>
//                     {item}
//                   </li>
//                 ))}
//               </ul>
//             </div>

//           </div>

//           {/* Contact Box */}
//           <div className="mt-16 bg-slate-50 border border-gray-200 rounded-xl p-8 md:p-12 text-center max-w-4xl mx-auto shadow-sm">
//             <h3 className="text-2xl md:text-3xl font-bold mb-4 text-[#102A43]">
//               {roadData.roadLogistics.contact.title}
//             </h3>
//             <p className="text-[#1677C8] text-xl font-bold mb-4">
//               {roadData.roadLogistics.contact.companyName}
//             </p>
//             <p className="text-slate-600 text-base leading-relaxed max-w-2xl mx-auto">
//               {roadData.roadLogistics.contact.address}
//             </p>
//           </div>

//         </div>
//       </section>

//       {/* 12. INDIAN VEHICLES SECTION */}
// <section className="w-full bg-white py-16 md:py-24 px-6 md:px-16 lg:px-24">
//   <div className="max-w-7xl mx-auto">
    
//     {/* Main Heading */}
//     <div className="mb-8">
//       <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mb-4">
//         {roadData.indianVehicles.title}
//       </h2>
//       <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-2 max-w-4xl">
//         {roadData.indianVehicles.intro}
//       </p>
//       <p className="text-[#526477] text-base md:text-[17px] leading-relaxed max-w-4xl">
//         {roadData.indianVehicles.intro2}
//       </p>
//     </div>

//     {/* Categories Mapping */}
//     <div className="space-y-16 mt-12">
//       {roadData.indianVehicles.categories.map((category, catIndex) => (
//         <div key={catIndex}>
          
//           {/* Category Heading */}
//           <div className="flex items-center gap-4 mb-6 border-b border-gray-200 pb-4">
//             <div className="w-2 h-8 bg-[#1677C8] rounded-sm"></div>
//             <h3 className="text-2xl font-bold text-[#102A43]">
//               {category.heading}
//             </h3>
//           </div>

//           {/* Cards Grid */}
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//             {category.items.map((item, index) => (
//               <div 
//                 key={index} 
//                 className="bg-white rounded-xl shadow-[0_4px_20px_rgb(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 border border-gray-100 overflow-hidden flex flex-col group"
//               >
//                 {/* Image */}
//                 <div className="relative w-full h-48 bg-gray-50 overflow-hidden">
//                   <Image
//                     src={item.imageSrc}
//                     alt={item.title}
//                     fill
//                     className="object-cover transition-transform duration-500 group-hover:scale-105"
//                     sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
//                   />
//                 </div>
                
//                 {/* Content */}
//                 <div className="p-5 flex flex-col flex-1">
//                   <h4 className="text-lg font-bold mb-2 text-[#102A43] leading-snug">
//                     {item.title}
//                   </h4>
                  
//                   {/* Show Payload if it exists */}
//                   {item.payload && (
//                     <p className="text-[13px] font-semibold text-[#1677C8] mb-2">
//                       {item.payload}
//                     </p>
//                   )}
                  
//                   <p className="text-slate-600 text-sm leading-relaxed flex-1">
//                     {item.description}
//                   </p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       ))}
//     </div>
    
//   </div>
// </section>


// {/* 13. VEHICLE SELECTION GUIDE SECTION */}
// <section className="w-full bg-white py-16 md:py-24 px-6 md:px-16 lg:px-24">
//   <div className="max-w-7xl mx-auto">
    
//     {/* Table Heading */}
//     <h2 className="text-3xl md:text-4xl font-bold mb-8 text-[#102A43]">
//       {roadData.vehicleGuide.tableTitle}
//     </h2>

//     {/* Table Container */}
//     <div className="overflow-x-auto shadow-md rounded-lg border border-gray-200 mb-6">
//       <table className="w-full text-left border-collapse">
//         <thead>
//           <tr className="text-white bg-[#102A43]">
//             <th className="p-4 border-b font-semibold w-1/3">Vehicle type</th>
//             <th className="p-4 border-b font-semibold w-2/3">Suitable cargo</th>
//           </tr>
//         </thead>
//         <tbody>
//           {roadData.vehicleGuide.tableData.map((row, index) => (
//             <tr key={index} className="hover:bg-gray-50 transition-colors">
//               <td className="p-4 border-b font-medium text-[#102A43]">{row.type}</td>
//               <td className="p-4 border-b text-[#526477]">{row.cargo}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>

//     {/* Important Note */}
//     <div className="mb-16">
//       <p className="text-sm md:text-base text-slate-600 italic leading-relaxed">
//         {roadData.vehicleGuide.importantNote}
//       </p>
//     </div>

//     {/* Banner Image */}
//     <div className="relative w-full h-[300px] md:h-[450px] rounded-xl overflow-hidden mb-16 shadow-lg border border-gray-100">
//       <Image
//         src={roadData.vehicleGuide.bannerImage}
//         alt="Commercial Vehicle Solutions"
//         fill
//         className="object-cover"
//         sizes="100vw"
//       />
//     </div>

//     {/* Solutions Section (Text + List) */}
//     <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
      
//       {/* Left: Title */}
//       <div>
//         <h3 className="text-2xl md:text-3xl font-bold text-[#102A43] leading-snug">
//           {roadData.vehicleGuide.solutionsTitle}
//         </h3>
//       </div>

//       {/* Right: List */}
//       <div>
//         <ul className="space-y-4">
//           {roadData.vehicleGuide.solutionsList.map((item, index) => (
//             <li key={index} className="flex items-start text-[#526477] text-base md:text-[17px]">
//               <span className="text-[#1677C8] mr-3 font-bold mt-1 text-lg">✓</span>
//               {item}
//             </li>
//           ))}
//         </ul>
//       </div>

//     </div>

//   </div>
// </section>


// {/* 14. WEIGHT & SIZE CAPACITY SECTION */}
// <section className="w-full bg-white py-16 md:py-24 px-6 md:px-16 lg:px-24">
//   <div className="max-w-7xl mx-auto">
    
//     {/* Main Heading */}
//     <div className="mb-10">
//       <h2 className="text-3xl md:text-4xl font-bold text-[#102A43]">
//         {roadData.weightCapacity.title}
//       </h2>
//     </div>

//     {/* Banner Image */}
//     <div className="relative w-full h-[250px] md:h-[400px] rounded-xl overflow-hidden mb-12 shadow-lg border border-gray-100">
//       <Image
//         src={roadData.weightCapacity.bannerImage}
//         alt="Vehicle Weight and Size Capacity"
//         fill
//         className="object-cover"
//         sizes="100vw"
//         priority
//       />
//     </div>

//     {/* Intro Paragraphs */}
//     <div className="space-y-5 mb-8 max-w-5xl">
//       <p className="text-[#526477] text-base md:text-[17px] leading-relaxed">
//         {roadData.weightCapacity.intro1}
//       </p>
//       <p className="text-[#526477] text-base md:text-[17px] leading-relaxed">
//         {roadData.weightCapacity.intro2}
//       </p>
//     </div>

//     {/* Important Note Box */}
//     <div className="bg-slate-50 border-l-4 border-[#1677C8] p-6 rounded-r-lg max-w-5xl mb-16">
//       <p className="text-slate-700 text-sm md:text-base italic leading-relaxed">
//         {roadData.weightCapacity.importantNote}
//       </p>
//     </div>

//     {/* Categories Mapping */}
//     <div className="space-y-20">
//       {roadData.weightCapacity.categories.map((category, catIndex) => (
//         <div key={catIndex}>
          
//           {/* Category Heading */}
//           <div className="flex items-center gap-4 mb-8 border-b border-gray-200 pb-4">
//             <div className="w-2 h-8 bg-[#1677C8] rounded-sm"></div>
//             <h3 className="text-2xl md:text-3xl font-bold text-[#102A43]">
//               {category.heading}
//             </h3>
//           </div>

//           {/* Cards Grid - Agar 2 cards hain toh 6 cols, warna 4 cols */}
//           <div className={`grid grid-cols-1 sm:grid-cols-2 ${category.items.length === 2 ? 'lg:grid-cols-6' : 'lg:grid-cols-4'} gap-6`}>
//             {category.items.map((item, index) => (
//               <div 
//                 key={index} 
//                 className={`bg-white rounded-xl shadow-[0_4px_20px_rgb(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 border border-gray-100 overflow-hidden flex flex-col group ${category.items.length === 2 ? 'lg:col-span-3' : ''}`}
//               >
//                 {/* Image */}
//                 <div className="relative w-full h-48 bg-gray-50 overflow-hidden">
//                   <Image
//                     src={item.imageSrc}
//                     alt={item.title}
//                     fill
//                     className="object-cover transition-transform duration-500 group-hover:scale-105"
//                     sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
//                   />
//                 </div>
                
//                 {/* Content */}
//                 <div className="p-5 flex flex-col flex-1">
//                   <h4 className="text-lg font-bold mb-3 text-[#102A43] leading-snug">
//                     {item.title}
//                   </h4>
                  
//                   <div className="space-y-1.5 flex-1">
//                     {item.size && (
//                       <p className="text-sm text-slate-600">
//                         <span className="font-semibold text-slate-700">Size:</span> {item.size}
//                       </p>
//                     )}
//                     {item.payload && (
//                       <p className="text-sm text-slate-600">
//                         <span className="font-semibold text-slate-700">Payload:</span> {item.payload}
//                       </p>
//                     )}
//                     {item.volume && (
//                       <p className="text-sm text-slate-600">
//                         <span className="font-semibold text-slate-700">Volume:</span> {item.volume}
//                       </p>
//                     )}
//                     {item.use && (
//                       <p className="text-sm text-slate-600">
//                         <span className="font-semibold text-slate-700">Use:</span> {item.use}
//                       </p>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       ))}
//     </div>

//   </div>
// </section>




// {/* 15. CONTAINER TRAILERS SECTION */}
// <section className="w-full bg-white py-16 md:py-24 px-6 md:px-16 lg:px-24">
//   <div className="max-w-7xl mx-auto">
    
//     {/* Heading */}
//     <div className="mb-10">
//       <h2 className="text-3xl md:text-4xl font-bold text-[#102A43]">
//         {roadData.containerTrailers.title}
//       </h2>
//     </div>

//     {/* Banner Image */}
//     <div className="relative w-full h-[200px] md:h-[350px] rounded-xl overflow-hidden mb-12 shadow-lg border border-gray-100">
//       <Image
//         src={roadData.containerTrailers.bannerImage}
//         alt="Container Trailers"
//         fill
//         className="object-cover"
//         sizes="100vw"
//       />
//     </div>

//     {/* Table */}
//     <div className="overflow-x-auto shadow-md rounded-lg border border-gray-200 mb-6">
//       <table className="w-full text-left border-collapse">
//         <thead>
//           <tr className="text-white bg-[#102A43]">
//             <th className="p-4 border-b font-semibold w-1/3">Vehicle type</th>
//             <th className="p-4 border-b font-semibold w-1/3">Approx. cargo space (L × W × H)</th>
//             <th className="p-4 border-b font-semibold w-1/3">Indicative road payload</th>
//           </tr>
//         </thead>
//         <tbody>
//           {roadData.containerTrailers.tableData.map((row, index) => (
//             <tr key={index} className="hover:bg-gray-50 transition-colors">
//               <td className="p-4 border-b font-medium text-[#102A43]">{row.type}</td>
//               <td className="p-4 border-b text-[#526477]">{row.space}</td>
//               <td className="p-4 border-b text-[#526477]">{row.payload}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>

//     {/* Important Note */}
//     <div className="bg-slate-50 border-l-4 border-[#1677C8] p-6 rounded-r-lg mb-12">
//       <p className="text-slate-700 text-sm md:text-base italic leading-relaxed">
//         {roadData.containerTrailers.importantNote}
//       </p>
//     </div>

//     {/* Contact Button */}
//     <div className="text-center">
//       <Link 
//         href={roadData.containerTrailers.contactLink}
//         className="inline-block bg-[#F28C28] hover:bg-[#d87a20] text-white px-8 py-3.5 rounded-md font-bold text-sm md:text-base transition-colors duration-300 uppercase tracking-wide shadow-md"
//       >
//         {roadData.containerTrailers.contactText}
//       </Link>
//     </div>

//   </div>
// </section>
    


//     </div>
//   );
// }



"use client"

import Link from 'next/link';
import Image from 'next/image';
import roadData from '@/app/road-freightData.json';
import { Suspense } from 'react'; // Suspense import kiya

// Swiper imports
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function RoadFreightPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#102A43]">
      
      {/* 1. HERO SECTION */}
      <section className="relative w-full h-[450px] md:h-[550px] bg-[#1a1a1a] overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/mater.png"
            alt="Road Freight Truck"
            fill
            className="object-cover object-top"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 md:px-8 h-full flex items-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-wide">
            Road Freight Services – Domestic & International Transportation
          </h1>
        </div>
      </section>

      {/* 2. INTRO SECTION */}
      <section className="w-full h-[40vh] min-h-[300px] pb-10 px-6 md:px-16 lg:px-24 bg-white overflow-hidden flex items-center">
        <div className="max-w-8xl mx-auto w-full">
          <div className="w-full">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 text-[#102A43] leading-tight">
              Reliable, Efficient & Cost-Effective Road Transportation Solutions
            </h2>

            <div className="space-y-3 text-[#526477] text-sm md:text-base leading-[1.6] text-justify">
              <p>
                Continental Freight India Pvt. Ltd. provides comprehensive road freight and transportation services for domestic and international logistics requirements. We handle all types of cargo, including commercial goods, industrial machinery, raw materials, containers, palletized cargo, heavy equipment and project cargo.
              </p>
              <p>
                With our extensive transportation network and logistics partners, we provide customized road freight solutions from pickup to final delivery.
              </p>
              <p>
                Our services cover full truckload, part truckload, container transportation, express delivery, temperature-controlled transportation, oversized cargo and door-to-door logistics.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ROAD SERVICES SECTION */}
      <section className="w-full bg-white py-20 px-6 md:px-16 lg:px-24 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="w-16 h-1.5 bg-[#1677C8] mb-8"></div>
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-[#102A43]">
            {roadData.roadServices.title}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {roadData.roadServices.items.map((service, index) => (
              <div 
                key={index} 
                className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden flex flex-col group transition-all duration-300 hover:shadow-xl"
              >
                <div className="relative w-full h-56 md:h-64 overflow-hidden">
                  <Image
                    src={service.imageSrc}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold mb-3 text-[#102A43] leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-[#526477] text-[15px] leading-relaxed flex-grow">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-slate-50 rounded-xl p-8 md:p-10 border border-gray-200">
            <h3 className="text-2xl md:text-3xl font-bold mb-4 text-[#102A43]">
              {roadData.roadServices.calculationTitle}
            </h3>
            <p className="text-[#526477] text-base md:text-[17px] leading-relaxed">
              {roadData.roadServices.calculationText}
            </p>
          </div>
        </div>
      </section>

      {/* 5. VEHICLES SECTION */}
      <section className="w-full py-16 md:py-24 px-6 md:px-16 lg:px-24 bg-white">
        <div className="max-w-[1500px] mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#102A43]">
              Types of vehicles used in road transportation
            </h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
            {roadData.vehicles.items.map((item, index) => (
              <div 
                key={index} 
                className="bg-white rounded-xl shadow-[0_4px_20px_rgb(0,0,0,0.08)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.15)] transition-all duration-300 border border-gray-100 flex flex-col overflow-hidden"
              >
                {item.imageSrc && (
                  <div className="relative w-full h-32 bg-gray-50 flex items-center justify-center border-b border-gray-100">
                    <Image
                      src={item.imageSrc} 
                      alt={item.title}
                      fill
                      className="object-contain p-2"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 25vw, 15vw"
                    />
                  </div>
                )}
                
                <div className="p-4 flex flex-col flex-1">
                  <h3 className="text-[15px] font-bold mb-2 text-[#102A43] leading-tight text-center">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="text-slate-500 text-[13px] leading-snug text-center">
                      {item.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* 7. ROAD FREIGHT LOGISTICS (NEW SECTION WITH SLIDER & CONTACT) */}
      <section className="w-full py-16 md:py-24 px-6 md:px-16 lg:px-24 bg-white">
        <div className="max-w-7xl mx-auto">
          
          <div className="mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-[#102A43]">
              {roadData.roadLogistics.title}
            </h2>
          </div>

          {/* Swiper Slider - Suspense me wrap kiya hai */}
          <div className="mb-16 relative rounded-xl overflow-hidden shadow-lg border border-gray-100">
            <Suspense fallback={<div className="w-full h-[300px] md:h-[450px] bg-slate-100 flex items-center justify-center text-slate-500">Loading slider...</div>}>
              <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                spaceBetween={0}
                slidesPerView={1}
                navigation
                pagination={{ clickable: true }}
                autoplay={{ delay: 4000, disableOnInteraction: false }}
                className="w-full h-[300px] md:h-[450px]"
              >
                {roadData.roadLogistics.sliderImages.map((img, index) => (
                  <SwiperSlide key={index}>
                    <div className="relative w-full h-full">
                      <Image
                        src={img}
                        alt={`Road Logistics ${index + 1}`}
                        fill
                        className="object-cover"
                        sizes="100vw"
                      />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </Suspense>
          </div>

          {/* Lists Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            
            {/* Left: Management List */}
            <div>
              <h3 className="text-2xl font-bold mb-6 text-[#102A43]">
                We provide complete transportation management:
              </h3>
              <ul className="space-y-3">
                {roadData.roadLogistics.managementList.map((item, index) => (
                  <li key={index} className="flex items-start text-[#526477] text-base md:text-[17px]">
                    <span className="text-[#1677C8] mr-3 font-bold mt-0.5">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Why Choose Us */}
            <div>
              <h3 className="text-2xl font-bold mb-6 text-[#102A43]">
                Why choose Continental Freight India Pvt. Ltd.?
              </h3>
              <ul className="space-y-3">
                {roadData.roadLogistics.whyChooseUs.map((item, index) => (
                  <li key={index} className="flex items-start text-[#526477] text-base md:text-[17px]">
                    <span className="text-[#1677C8] mr-3 font-bold mt-0.5">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* Contact Box */}
          <div className="mt-16 bg-slate-50 border border-gray-200 rounded-xl p-8 md:p-12 text-center max-w-4xl mx-auto shadow-sm">
            <h3 className="text-2xl md:text-3xl font-bold mb-4 text-[#102A43]">
              {roadData.roadLogistics.contact.title}
            </h3>
            <p className="text-[#1677C8] text-xl font-bold mb-4">
              {roadData.roadLogistics.contact.companyName}
            </p>
            <p className="text-slate-600 text-base leading-relaxed max-w-2xl mx-auto">
              {roadData.roadLogistics.contact.address}
            </p>
          </div>

        </div>
      </section>

      {/* 12. INDIAN VEHICLES SECTION */}
      <section className="w-full bg-white py-16 md:py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto">
          
          <div className="mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mb-4">
              {roadData.indianVehicles.title}
            </h2>
            <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-2 max-w-4xl">
              {roadData.indianVehicles.intro}
            </p>
            <p className="text-[#526477] text-base md:text-[17px] leading-relaxed max-w-4xl">
              {roadData.indianVehicles.intro2}
            </p>
          </div>

          <div className="space-y-16 mt-12">
            {roadData.indianVehicles.categories.map((category, catIndex) => (
              <div key={catIndex}>
                
                <div className="flex items-center gap-4 mb-6 border-b border-gray-200 pb-4">
                  <div className="w-2 h-8 bg-[#1677C8] rounded-sm"></div>
                  <h3 className="text-2xl font-bold text-[#102A43]">
                    {category.heading}
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {category.items.map((item, index) => (
                    <div 
                      key={index} 
                      className="bg-white rounded-xl shadow-[0_4px_20px_rgb(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 border border-gray-100 overflow-hidden flex flex-col group"
                    >
                      <div className="relative w-full h-48 bg-gray-50 overflow-hidden">
                        <Image
                          src={item.imageSrc}
                          alt={item.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
                        />
                      </div>
                      
                      <div className="p-5 flex flex-col flex-1">
                        <h4 className="text-lg font-bold mb-2 text-[#102A43] leading-snug">
                          {item.title}
                        </h4>
                        
                        {item.payload && (
                          <p className="text-[13px] font-semibold text-[#1677C8] mb-2">
                            {item.payload}
                          </p>
                        )}
                        
                        <p className="text-slate-600 text-sm leading-relaxed flex-1">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
        </div>
      </section>


      {/* 13. VEHICLE SELECTION GUIDE SECTION */}
      <section className="w-full bg-white py-16 md:py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto">
          
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-[#102A43]">
            {roadData.vehicleGuide.tableTitle}
          </h2>

          <div className="overflow-x-auto shadow-md rounded-lg border border-gray-200 mb-6">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-white bg-[#102A43]">
                  <th className="p-4 border-b font-semibold w-1/3">Vehicle type</th>
                  <th className="p-4 border-b font-semibold w-2/3">Suitable cargo</th>
                </tr>
              </thead>
              <tbody>
                {roadData.vehicleGuide.tableData.map((row, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition-colors">
                    <td className="p-4 border-b font-medium text-[#102A43]">{row.type}</td>
                    <td className="p-4 border-b text-[#526477]">{row.cargo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mb-16">
            <p className="text-sm md:text-base text-slate-600 italic leading-relaxed">
              {roadData.vehicleGuide.importantNote}
            </p>
          </div>

          <div className="relative w-full h-[300px] md:h-[450px] rounded-xl overflow-hidden mb-16 shadow-lg border border-gray-100">
            <Image
              src={roadData.vehicleGuide.bannerImage}
              alt="Commercial Vehicle Solutions"
              fill
              className="object-cover"
              sizes="100vw"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-[#102A43] leading-snug">
                {roadData.vehicleGuide.solutionsTitle}
              </h3>
            </div>

            <div>
              <ul className="space-y-4">
                {roadData.vehicleGuide.solutionsList.map((item, index) => (
                  <li key={index} className="flex items-start text-[#526477] text-base md:text-[17px]">
                    <span className="text-[#1677C8] mr-3 font-bold mt-1 text-lg">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </div>
      </section>


      {/* 14. WEIGHT & SIZE CAPACITY SECTION */}
      <section className="w-full bg-white py-16 md:py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto">
          
          <div className="mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-[#102A43]">
              {roadData.weightCapacity.title}
            </h2>
          </div>

          <div className="relative w-full h-[250px] md:h-[400px] rounded-xl overflow-hidden mb-12 shadow-lg border border-gray-100">
            <Image
              src={roadData.weightCapacity.bannerImage}
              alt="Vehicle Weight and Size Capacity"
              fill
              className="object-cover"
              sizes="100vw"
              priority
            />
          </div>

          <div className="space-y-5 mb-8 max-w-5xl">
            <p className="text-[#526477] text-base md:text-[17px] leading-relaxed">
              {roadData.weightCapacity.intro1}
            </p>
            <p className="text-[#526477] text-base md:text-[17px] leading-relaxed">
              {roadData.weightCapacity.intro2}
            </p>
          </div>

          <div className="bg-slate-50 border-l-4 border-[#1677C8] p-6 rounded-r-lg max-w-5xl mb-16">
            <p className="text-slate-700 text-sm md:text-base italic leading-relaxed">
              {roadData.weightCapacity.importantNote}
            </p>
          </div>

          <div className="space-y-20">
            {roadData.weightCapacity.categories.map((category, catIndex) => (
              <div key={catIndex}>
                
                <div className="flex items-center gap-4 mb-8 border-b border-gray-200 pb-4">
                  <div className="w-2 h-8 bg-[#1677C8] rounded-sm"></div>
                  <h3 className="text-2xl md:text-3xl font-bold text-[#102A43]">
                    {category.heading}
                  </h3>
                </div>

                <div className={`grid grid-cols-1 sm:grid-cols-2 ${category.items.length === 2 ? 'lg:grid-cols-6' : 'lg:grid-cols-4'} gap-6`}>
                  {category.items.map((item, index) => (
                    <div 
                      key={index} 
                      className={`bg-white rounded-xl shadow-[0_4px_20px_rgb(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 border border-gray-100 overflow-hidden flex flex-col group ${category.items.length === 2 ? 'lg:col-span-3' : ''}`}
                    >
                      <div className="relative w-full h-48 bg-gray-50 overflow-hidden">
                        <Image
                          src={item.imageSrc}
                          alt={item.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
                        />
                      </div>
                      
                      <div className="p-5 flex flex-col flex-1">
                        <h4 className="text-lg font-bold mb-3 text-[#102A43] leading-snug">
                          {item.title}
                        </h4>
                        
                        <div className="space-y-1.5 flex-1">
                          {item.size && (
                            <p className="text-sm text-slate-600">
                              <span className="font-semibold text-slate-700">Size:</span> {item.size}
                            </p>
                          )}
                          {item.payload && (
                            <p className="text-sm text-slate-600">
                              <span className="font-semibold text-slate-700">Payload:</span> {item.payload}
                            </p>
                          )}
                          {item.volume && (
                            <p className="text-sm text-slate-600">
                              <span className="font-semibold text-slate-700">Volume:</span> {item.volume}
                            </p>
                          )}
                          {item.use && (
                            <p className="text-sm text-slate-600">
                              <span className="font-semibold text-slate-700">Use:</span> {item.use}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* 15. CONTAINER TRAILERS SECTION */}
      <section className="w-full bg-white py-16 md:py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto">
          
          <div className="mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-[#102A43]">
              {roadData.containerTrailers.title}
            </h2>
          </div>

          <div className="relative w-full h-[200px] md:h-[350px] rounded-xl overflow-hidden mb-12 shadow-lg border border-gray-100">
            <Image
              src={roadData.containerTrailers.bannerImage}
              alt="Container Trailers"
              fill
              className="object-cover"
              sizes="100vw"
            />
          </div>

          <div className="overflow-x-auto shadow-md rounded-lg border border-gray-200 mb-6">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-white bg-[#102A43]">
                  <th className="p-4 border-b font-semibold w-1/3">Vehicle type</th>
                  <th className="p-4 border-b font-semibold w-1/3">Approx. cargo space (L × W × H)</th>
                  <th className="p-4 border-b font-semibold w-1/3">Indicative road payload</th>
                </tr>
              </thead>
              <tbody>
                {roadData.containerTrailers.tableData.map((row, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition-colors">
                    <td className="p-4 border-b font-medium text-[#102A43]">{row.type}</td>
                    <td className="p-4 border-b text-[#526477]">{row.space}</td>
                    <td className="p-4 border-b text-[#526477]">{row.payload}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-slate-50 border-l-4 border-[#1677C8] p-6 rounded-r-lg mb-12">
            <p className="text-slate-700 text-sm md:text-base italic leading-relaxed">
              {roadData.containerTrailers.importantNote}
            </p>
          </div>

          <div className="text-center">
            <Link 
              href={roadData.containerTrailers.contactLink}
              className="inline-block bg-[#F28C28] hover:bg-[#d87a20] text-white px-8 py-3.5 rounded-md font-bold text-sm md:text-base transition-colors duration-300 uppercase tracking-wide shadow-md"
            >
              {roadData.containerTrailers.contactText}
            </Link>
          </div>

        </div>
      </section>

    </div>
  );
}