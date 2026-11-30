// import Image from 'next/image';
// import Link from 'next/link';

// export default function RailNetworkPage() {
//   return (
//     <div className="min-h-screen bg-white font-sans text-[#102A43]">
      
//       {/* 1. HERO BANNER */}
//       <section className="relative w-full h-[400px] md:h-[500px] flex items-center overflow-hidden">
//         <div className="absolute inset-0 z-0">
//           <Image
//             src="/railbaner.jpeg" 
//             alt="Rail Network Banner"
//             fill
//             className="object-cover object-center"
//             sizes="100vw"
//             priority
//           />
//           <div className="absolute inset-0 bg-black/60"></div>
//         </div>
//         <div className="relative z-10 container mx-auto px-6 md:px-12 max-w-7xl">
//           <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-wide mb-4 leading-tight">
//             Rail Network specially for RO RO and bulk shipments to Bangladesh and Nepal
//           </h1>
//           <p className="text-lg md:text-xl text-gray-200 max-w-3xl">
//             Connecting India with its neighbors through efficient, sustainable, and cost-effective rail freight solutions.
//           </p>
//         </div>
//       </section>

//       {/* 2. INTRO SECTION */}
//       <section className="py-16 px-6 md:px-12 bg-white">
//         <div className="max-w-4xl mx-auto text-[#526477] text-base md:text-[17px] leading-[1.8] text-justify">
//           <p>
//             India’s cross-border rail freight network mainly connects with <strong>Nepal</strong> and <strong>Bangladesh</strong>. Rail connectivity with Bhutan and Myanmar is still under development, with several projects in the planning and construction stages. During 2025–2026, India focused on improving existing rail connections, strengthening cross-border cargo movement, and reducing delays caused by cargo transfers at border points.
//           </p>
//         </div>
//       </section>

//       {/* 3. NEPAL SECTION */}
//       <section className="py-10 px-6 md:px-12 bg-white">
//         <div className="max-w-8xl mx-auto">
//           <h2 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-6">Nepal</h2>
//           <ul className="space-y-4 text-[#526477] text-base md:text-[17px] leading-[1.8] text-justify">
//             <li>
//               <strong className="text-[#102A43]">Direct Commercial Freight Movement:</strong> In November 2025, India and Nepal amended the Protocol to the Treaty of Transit, allowing direct commercial rail transportation without the need for cargo transshipment at the border. In July 2026, Indian Railways and CONCOR successfully operated the first direct commercial container freight train from Kolkata Port to Biratnagar Customs Yard. The train consisted of 40 wagons carrying canola, marking an important step towards faster, smoother, and more efficient cross-border trade between the two countries.
//             </li>
//             <li>
//               <strong className="text-[#102A43]">Corridors & Rail Wagon Connectivity:</strong> Major rail freight routes between India and Nepal include Kolkata–Jogbani, Kolkata–Nautanwa (Sunauli), and Visakhapatnam–Nautanwa (Sunauli). These corridors facilitate the movement of both containerized and bulk cargo. The Rail Services Agreement has further simplified cross-border transportation by permitting authorized operators and Nepal Railway Company wagons to use the Indian Railways network, making freight movement more flexible and efficient.
//             </li>
//             <li>
//               <strong className="text-[#102A43]">Network Development Status:</strong> Rail connectivity through the Jaynagar–Bardibas, Jogbani–Biratnagar, and Raxaul corridors is progressing, with some sections already operational while others are undergoing expansion and further development.
//             </li>
//           </ul>
//         </div>
//       </section>

//       {/* 4. BANGLADESH SECTION */}
//       <section className="py-10 px-6 md:px-12 bg-white">
//         <div className="max-w-8xl mx-auto">
//           <h2 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-6">Bangladesh</h2>
//           <ul className="space-y-4 text-[#526477] text-base md:text-[17px] leading-[1.8] text-justify">
//             <li>
//               <strong className="text-[#102A43]">Freight and Passenger Rail Services:</strong> Cross-border freight transportation between India and Bangladesh continues through selected rail routes, including the Agartala–Akhaura corridor. However, passenger train services, such as Maitree Express, Bandhan Express, and Mitali Express, have remained suspended since the political unrest in Dhaka in 2024.
//             </li>
//             <li>
//               <strong className="text-[#102A43]">Project Delays and Challenges:</strong> Relations between India and the BNP-led government in Bangladesh have experienced tensions, affecting bilateral cooperation. As a result, several railway infrastructure projects funded by India in Bangladesh have encountered delays, slowing down the progress of cross-border rail connectivity.
//             </li>
//           </ul>
//         </div>
//       </section>

//       {/* 5. IMPORTANCE SECTION */}
//       <section className="py-10 px-6 md:px-12 bg-[#102A43]">
//         <div className="max-w-6xl mx-auto">
//           <p className="text-white text-base md:text-[17px] leading-[1.8] text-justify font-medium">
//             Rail transportation plays an important role in improving cross-border trade by providing faster, more cost-effective, and environmentally friendly cargo movement between Nepal, Bangladesh, and other neighboring countries. It enables the efficient transportation of large volumes of goods between seaports, industrial centres, inland terminals, and border points while reducing repeated cargo handling and transit delays.
//           </p>
//         </div>
//       </section>

//       {/* 6. BENEFITS SECTION */}
//       <section className="py-16 px-6 md:px-12 bg-white">
//         <div className="max-w-8xl mx-auto">
//           <h2 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-8">Benefits for Neighbouring Countries</h2>
          
//           <div className="space-y-8">
//             {/* Nepal Benefits */}
//             <div>
//               <h3 className="text-xl font-bold text-[#102A43] mb-4">Benefits for Nepal</h3>
//               <ul className="space-y-3">
//                 {[
//                   "Cost-Effective Port Connectivity: As a landlocked country, Nepal depends on seaports such as Kolkata for international trade. Direct commercial rail services, including the Kolkata Port–Biratnagar route under the revised India–Nepal Rail Transit Protocol, help reduce transit time, transportation costs, and cargo handling expenses.",
//                   "Reduced Border Delays: Direct rail connectivity minimizes the need for cargo transshipment at border points, helping importers and exporters achieve smoother and more reliable supply chain operations.",
//                   "Improved Regional Trade Connectivity: Expansion of railway infrastructure beyond existing trade centres provides better access to eastern Nepal and other regions, supporting increased domestic and international trade."
//                 ].map((benefit, index) => (
//                   <li key={index} className="flex items-start gap-3">
//                     <div className="mt-1.5 flex-shrink-0 w-2 h-2 bg-[#102A43] rounded-full"></div>
//                     <span className="text-gray-700 text-[15px] leading-relaxed">{benefit}</span>
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             {/* Bangladesh Benefits */}
//             <div>
//               <h3 className="text-xl font-bold text-[#102A43] mb-4">Benefits for Bangladesh</h3>
//               <ul className="space-y-3">
//                 {[
//                   "Faster Cross-Border Cargo Movement: Railway connectivity helps reduce pressure on major road-based border crossings, including Benapole–Petrapole, while improving cargo transportation efficiency and delivery timelines.",
//                   "Enhanced Port and Regional Connectivity: Railway links connecting inland commercial centres with major ports such as Mongla and Chattogram strengthen Bangladesh's position as an important regional trade and transit hub.",
//                   "Industrial and Employment Growth: Efficient transportation of raw materials, industrial supplies, and finished products supports manufacturing activities, encourages investment, and generates employment opportunities."
//                 ].map((benefit, index) => (
//                   <li key={index} className="flex items-start gap-3">
//                     <div className="mt-1.5 flex-shrink-0 w-2 h-2 bg-[#102A43] rounded-full"></div>
//                     <span className="text-gray-700 text-[15px] leading-relaxed">{benefit}</span>
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             {/* General Benefits */}
//             <div>
//               <h3 className="text-xl font-bold text-[#102A43] mb-4">General Benefits of Freight Corridors</h3>
//               <ul className="space-y-3">
//                 {[
//                   "Lower Transportation Costs: Rail freight is particularly economical for transporting bulk commodities and large cargo volumes over long distances, especially journeys exceeding 500–600 km, compared with road transportation.",
//                   "Environmentally Sustainable Transportation: Rail transport generally produces lower carbon emissions per unit of freight compared with road transport, making it a more sustainable option for long-distance logistics.",
//                   "Stronger Regional Economic Integration: Cross-border freight corridors connect seaports, inland container depots, industrial zones, and neighbouring markets, including India's Northeast and Bhutan. These connections help reduce trade barriers, improve supply chain efficiency, and strengthen regional economic cooperation."
//                 ].map((benefit, index) => (
//                   <li key={index} className="flex items-start gap-3">
//                     <div className="mt-1.5 flex-shrink-0 w-2 h-2 bg-[#102A43] rounded-full"></div>
//                     <span className="text-gray-700 text-[15px] leading-relaxed">{benefit}</span>
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             {/* Closing Paragraph */}
//             <p className="text-[#526477] text-base leading-relaxed text-justify italic pt-4">
//               Rail transportation plays an important role in improving cross-border trade by providing faster, more cost-effective, and environmentally friendly cargo movement between Nepal, Bangladesh, and other neighboring countries. It enables the efficient transportation of large volumes of goods between seaports, industrial centres, inland terminals, and border points while reducing repeated cargo handling and transit delays.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* 7. OTHER NEIGHBOURING COUNTRIES (With Images) */}
//       <section className="py-16 px-6 md:px-12 bg-[#F3F6FA]">
//         <div className="max-w-4xl mx-auto">
//           <h2 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-8">Other Neighbouring Countries</h2>
//           <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-8">
//             Here is the India & Neighbouring Countries Rail Freight Corridor Network Map (November 2026).
//           </p>

//           <div className="space-y-8">
            
//             {/* Bhutan Card */}
//             <div className="flex flex-col md:flex-row bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
//               <div className="relative w-full md:w-1/3 h-[200px] md:h-auto">
//                 <Image
//                   src="/bhutan.webp" // Yahan Bhutan ki image daalein
//                   alt="Bhutan Rail Network"
//                   fill
//                   className="object-cover"
//                   sizes="(max-width: 768px) 100vw, 33vw"
//                 />
//               </div>
//               <div className="p-6 md:p-8 w-full md:w-2/3 flex flex-col justify-center">
//                 <h3 className="text-xl font-bold text-[#102A43] mb-3">Bhutan</h3>
//                 <p className="text-[#526477] text-[15px] leading-relaxed">
//                   Cross-border lines such as Kokrajhar–Gelephu and Banarhat–Samtse have not yet begun construction.
//                 </p>
//               </div>
//             </div>

//             {/* Myanmar Card */}
//             <div className="flex flex-col md:flex-row bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
//               <div className="relative w-full md:w-1/3 h-[200px] md:h-auto">
//                 <Image
//                   src="/myanmar.webp" // Yahan Myanmar ki image daalein
//                   alt="Myanmar Rail Network"
//                   fill
//                   className="object-cover"
//                   sizes="(max-width: 768px) 100vw, 33vw"
//                 />
//               </div>
//               <div className="p-6 md:p-8 w-full md:w-2/3 flex flex-col justify-center">
//                 <h3 className="text-xl font-bold text-[#102A43] mb-3">Myanmar</h3>
//                 <p className="text-[#526477] text-[15px] leading-relaxed">
//                   The Jiribam–Imphal–Moreh and Aizawl–Zorinpui rail links remain in the planning and construction stages.
//                 </p>
//               </div>
//             </div>

//             {/* Pakistan Card */}
//             <div className="flex flex-col md:flex-row bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
//               <div className="relative w-full md:w-1/3 h-[200px] md:h-auto">
//                 <Image
//                   src="/pakistan.webp" // Yahan Pakistan ki image daalein
//                   alt="Pakistan Rail Network"
//                   fill
//                   className="object-cover"
//                   sizes="(max-width: 768px) 100vw, 33vw"
//                 />
//               </div>
//               <div className="p-6 md:p-8 w-full md:w-2/3 flex flex-col justify-center">
//                 <h3 className="text-xl font-bold text-[#102A43] mb-3">Pakistan</h3>
//                 <p className="text-[#526477] text-[15px] leading-relaxed">
//                   Cross-border rail services via Attari–Wagah and Munabao remain suspended.
//                 </p>
//               </div>
//             </div>

//           </div>
//         </div>
//       </section>

//       {/* 8. INDUSTRY & TECHNOLOGY SOLUTIONS (Neeche ke 2 Boxes) */}
//       <section className="w-full flex flex-col md:flex-row h-auto md:h-[400px]">
        
//         {/* Industry Solutions Box */}
//         <div className="w-full md:w-1/2 bg-[#111111] flex flex-col justify-center px-10 md:px-20 py-16">
//           <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
//             Industry<br />Solutions
//           </h2>
//           <Link href="/industries" className="bg-[#ea2b33] hover:bg-red-700 text-white font-medium py-3 px-8 w-max transition-colors">
//             Learn More
//           </Link>
//         </div>

//         {/* Technology Solutions Box */}
//         <div className="w-full md:w-1/2 bg-[#444444] flex flex-col justify-center px-10 md:px-20 py-16">
//           <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
//             Technology<br />Solutions
//           </h2>
//           <Link href="/technology" className="bg-[#ea2b33] hover:bg-red-700 text-white font-medium py-3 px-8 w-max transition-colors">
//             Learn More
//           </Link>
//         </div>

//       </section>

//     </div>
//   );
// }


import Image from 'next/image';
import Link from 'next/link';

export default function RailNetworkPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#102A43]">
      
      {/* 1. HERO BANNER */}
      <section className="relative w-full h-[400px] md:h-[500px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/railbaner.jpeg" 
            alt="Rail Network Banner"
            fill
            className="object-cover object-center"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        <div className="relative z-10 container mx-auto px-6 md:px-12 max-w-7xl">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-wide mb-4 leading-tight">
            Rail Network specially for RO RO and bulk shipments to Bangladesh and Nepal
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-3xl">
            Connecting India with its neighbors through efficient, sustainable, and cost-effective rail freight solutions.
          </p>
        </div>
      </section>

      {/* 2. INTRO SECTION */}
      <section className="py-16 px-6 md:px-12 bg-white">
        <div className="max-w-4xl mx-auto text-[#526477] text-base md:text-[17px] leading-[1.8] text-justify">
          <p>
            India’s cross-border rail freight network mainly connects with <strong>Nepal</strong> and <strong>Bangladesh</strong>. Rail connectivity with Bhutan and Myanmar is still under development, with several projects in the planning and construction stages. During 2025–2026, India focused on improving existing rail connections, strengthening cross-border cargo movement, and reducing delays caused by cargo transfers at border points.
          </p>
        </div>
      </section>

      {/* 3. NEPAL SECTION */}
      <section className="py-10 px-6 md:px-12 bg-white">
        <div className="max-w-8xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-6">Nepal</h2>
          <ul className="space-y-4 text-[#526477] text-base md:text-[17px] leading-[1.8] text-justify">
            <li>
              <strong className="text-[#102A43]">Direct Commercial Freight Movement:</strong> In November 2025, India and Nepal amended the Protocol to the Treaty of Transit, allowing direct commercial rail transportation without the need for cargo transshipment at the border. In July 2026, Indian Railways and CONCOR successfully operated the first direct commercial container freight train from Kolkata Port to Biratnagar Customs Yard. The train consisted of 40 wagons carrying canola, marking an important step towards faster, smoother, and more efficient cross-border trade between the two countries.
            </li>
            <li>
              <strong className="text-[#102A43]">Corridors & Rail Wagon Connectivity:</strong> Major rail freight routes between India and Nepal include Kolkata–Jogbani, Kolkata–Nautanwa (Sunauli), and Visakhapatnam–Nautanwa (Sunauli). These corridors facilitate the movement of both containerized and bulk cargo. The Rail Services Agreement has further simplified cross-border transportation by permitting authorized operators and Nepal Railway Company wagons to use the Indian Railways network, making freight movement more flexible and efficient.
            </li>
            <li>
              <strong className="text-[#102A43]">Network Development Status:</strong> Rail connectivity through the Jaynagar–Bardibas, Jogbani–Biratnagar, and Raxaul corridors is progressing, with some sections already operational while others are undergoing expansion and further development.
            </li>
          </ul>
        </div>
      </section>

      {/* 4. BANGLADESH SECTION */}
      <section className="py-10 px-6 md:px-12 bg-white">
        <div className="max-w-8xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-6">Bangladesh</h2>
          <ul className="space-y-4 text-[#526477] text-base md:text-[17px] leading-[1.8] text-justify">
            <li>
              <strong className="text-[#102A43]">Freight and Passenger Rail Services:</strong> Cross-border freight transportation between India and Bangladesh continues through selected rail routes, including the Agartala–Akhaura corridor. However, passenger train services, such as Maitree Express, Bandhan Express, and Mitali Express, have remained suspended since the political unrest in Dhaka in 2024.
            </li>
            <li>
              <strong className="text-[#102A43]">Project Delays and Challenges:</strong> Relations between India and the BNP-led government in Bangladesh have experienced tensions, affecting bilateral cooperation. As a result, several railway infrastructure projects funded by India in Bangladesh have encountered delays, slowing down the progress of cross-border rail connectivity.
            </li>
          </ul>
        </div>
      </section>

      {/* 5. IMPORTANCE SECTION */}
      <section className="py-10 px-6 md:px-12 bg-[#102A43]">
        <div className="max-w-6xl mx-auto">
          <p className="text-white text-base md:text-[17px] leading-[1.8] text-justify font-medium">
            Rail transportation plays an important role in improving cross-border trade by providing faster, more cost-effective, and environmentally friendly cargo movement between Nepal, Bangladesh, and other neighboring countries. It enables the efficient transportation of large volumes of goods between seaports, industrial centres, inland terminals, and border points while reducing repeated cargo handling and transit delays.
          </p>
        </div>
      </section>

      {/* 6. BENEFITS SECTION */}
      <section className="py-16 px-6 md:px-12 bg-white">
        <div className="max-w-8xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-8">Benefits for Neighbouring Countries</h2>
          
          <div className="space-y-8">
            {/* Nepal Benefits */}
            <div>
              <h3 className="text-xl font-bold text-[#102A43] mb-4">Benefits for Nepal</h3>
              <ul className="space-y-3">
                {[
                  "Cost-Effective Port Connectivity: As a landlocked country, Nepal depends on seaports such as Kolkata for international trade. Direct commercial rail services, including the Kolkata Port–Biratnagar route under the revised India–Nepal Rail Transit Protocol, help reduce transit time, transportation costs, and cargo handling expenses.",
                  "Reduced Border Delays: Direct rail connectivity minimizes the need for cargo transshipment at border points, helping importers and exporters achieve smoother and more reliable supply chain operations.",
                  "Improved Regional Trade Connectivity: Expansion of railway infrastructure beyond existing trade centres provides better access to eastern Nepal and other regions, supporting increased domestic and international trade."
                ].map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="mt-1.5 flex-shrink-0 w-2 h-2 bg-[#102A43] rounded-full"></div>
                    <span className="text-gray-700 text-[15px] leading-relaxed">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bangladesh Benefits */}
            <div>
              <h3 className="text-xl font-bold text-[#102A43] mb-4">Benefits for Bangladesh</h3>
              <ul className="space-y-3">
                {[
                  "Faster Cross-Border Cargo Movement: Railway connectivity helps reduce pressure on major road-based border crossings, including Benapole–Petrapole, while improving cargo transportation efficiency and delivery timelines.",
                  "Enhanced Port and Regional Connectivity: Railway links connecting inland commercial centres with major ports such as Mongla and Chattogram strengthen Bangladesh's position as an important regional trade and transit hub.",
                  "Industrial and Employment Growth: Efficient transportation of raw materials, industrial supplies, and finished products supports manufacturing activities, encourages investment, and generates employment opportunities."
                ].map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="mt-1.5 flex-shrink-0 w-2 h-2 bg-[#102A43] rounded-full"></div>
                    <span className="text-gray-700 text-[15px] leading-relaxed">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* General Benefits */}
            <div>
              <h3 className="text-xl font-bold text-[#102A43] mb-4">General Benefits of Freight Corridors</h3>
              <ul className="space-y-3">
                {[
                  "Lower Transportation Costs: Rail freight is particularly economical for transporting bulk commodities and large cargo volumes over long distances, especially journeys exceeding 500–600 km, compared with road transportation.",
                  "Environmentally Sustainable Transportation: Rail transport generally produces lower carbon emissions per unit of freight compared with road transport, making it a more sustainable option for long-distance logistics.",
                  "Stronger Regional Economic Integration: Cross-border freight corridors connect seaports, inland container depots, industrial zones, and neighbouring markets, including India's Northeast and Bhutan. These connections help reduce trade barriers, improve supply chain efficiency, and strengthen regional economic cooperation."
                ].map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="mt-1.5 flex-shrink-0 w-2 h-2 bg-[#102A43] rounded-full"></div>
                    <span className="text-gray-700 text-[15px] leading-relaxed">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Closing Paragraph */}
            <p className="text-[#526477] text-base leading-relaxed text-justify italic pt-4">
              Rail transportation plays an important role in improving cross-border trade by providing faster, more cost-effective, and environmentally friendly cargo movement between Nepal, Bangladesh, and other neighboring countries. It enables the efficient transportation of large volumes of goods between seaports, industrial centres, inland terminals, and border points while reducing repeated cargo handling and transit delays.
            </p>
          </div>
        </div>
      </section>

      {/* 7. OTHER NEIGHBOURING COUNTRIES (Card Row with Images) */}
      <section className="py-16 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-8">Other Neighbouring Countries</h2>
          <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-10">
            Here is the India & Neighbouring Countries Rail Freight Corridor Network Map (November 2026).
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Bhutan Card */}
            <div className="bg-white rounded-md shadow-md border border-gray-100 overflow-hidden flex flex-col">
              <div className="relative w-full h-[220px]">
                <Image
                  src="/unnamed.jpg" // Bhutan ki image
                  alt="Bhutan Rail Network"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-[#102A43] mb-3">Bhutan</h3>
                <p className="text-[#526477] text-[15px] leading-relaxed flex-1">
                  Cross-border lines such as Kokrajhar–Gelephu and Banarhat–Samtse have not yet begun construction.
                </p>
              </div>
            </div>

            {/* Myanmar Card */}
            <div className="bg-white rounded-md shadow-md border border-gray-100 overflow-hidden flex flex-col">
              <div className="relative w-full h-[220px]">
                <Image
                  src="/unnamed.webp" // Myanmar ki image
                  alt="Myanmar Rail Network"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-[#102A43] mb-3">Myanmar</h3>
                <p className="text-[#526477] text-[15px] leading-relaxed flex-1">
                  The Jiribam–Imphal–Moreh and Aizawl–Zorinpui rail links remain in the planning and construction stages.
                </p>
              </div>
            </div>

            {/* Pakistan Card */}
            <div className="bg-white rounded-md shadow-md border border-gray-100 overflow-hidden flex flex-col">
              <div className="relative w-full h-[220px]">
                <Image
                  src="/unnamed1.jpg" // Pakistan ki image
                  alt="Pakistan Rail Network"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-[#102A43] mb-3">Pakistan</h3>
                <p className="text-[#526477] text-[15px] leading-relaxed flex-1">
                  Cross-border rail services via Attari–Wagah and Munabao remain suspended.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 8. INDUSTRY & TECHNOLOGY SOLUTIONS (Neeche ke 2 Boxes) */}
      <section className="w-full flex flex-col md:flex-row h-auto md:h-[400px]">
        
        {/* Industry Solutions Box */}
        <div className="w-full md:w-1/2 bg-[#102A43] flex flex-col justify-center px-10 md:px-20 py-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Industry<br />Solutions
          </h2>
          <Link href="/industries" className="bg-[#ea2b33] hover:bg-red-700 text-white font-medium py-3 px-8 w-max transition-colors">
            Learn More
          </Link>
        </div>

        {/* Technology Solutions Box */}
        <div className="w-full md:w-1/2 bg-[#444444] flex flex-col justify-center px-10 md:px-20 py-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Technology<br />Solutions
          </h2>
          <Link href="/technology" className="bg-[#ea2b33] hover:bg-red-700 text-white font-medium py-3 px-8 w-max transition-colors">
            Learn More
          </Link>
        </div>

      </section>

    </div>
  );
}