// File: app/air-freight/page.tsx

import Link from 'next/link';
import Image from 'next/image';
import airData from "@/app/air-freightData.json";

export default function AirFreightPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#102A43]">
      
      {/* 1. TOP BANNER */}
      <div 
        className="relative flex items-center justify-center h-[450px] md:h-[500px] w-full"
        style={{
          backgroundImage: "url('/airplan.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <h1 className="relative z-10 text-4xl md:text-5xl lg:text-6xl font-bold text-white text-center px-4 drop-shadow-md">
          Air Freight Services 
        </h1>
      </div>

      {/* 2. UNDERSTANDING AIR FREIGHT */}
      <section className="w-full py-16 md:py-24 px-6 md:px-16 lg:px-24 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-medium mb-12 md:mb-16">
            {airData.understanding.title}
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
            <div className="relative w-full aspect-[4/3] flex justify-center lg:justify-start">
              <Image src={airData.understanding.imageSrc} alt={airData.understanding.imageAlt} width={600} height={450} className="object-contain object-center w-full h-auto" priority />
            </div>
            <div className="w-full">
              <p className="text-[#526477] text-base md:text-[17px] leading-[1.8] text-justify">
                {airData.understanding.paragraph}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WELCOME SECTION */}
      <section className="w-full bg-white py-20 px-6 md:px-16 lg:px-24 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="w-full lg:w-1/2 flex flex-col items-start">
            <div className="w-16 h-1.5 bg-[#1677C8] mb-8"></div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{airData.welcome.title}</h2>
            <h3 className="text-lg md:text-xl font-medium mb-6">{airData.welcome.subtitle}</h3>
            <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-8 text-justify">
              {airData.welcome.paragraph}
            </p>
            <Link href="/contact" className="bg-[#F28C28] hover:bg-[#d87a20] text-white px-8 py-3.5 rounded-sm font-bold text-sm transition-colors duration-300 uppercase tracking-wide shadow-md">
              Contact Us
            </Link>
          </div>
          <div className="w-full lg:w-1/2 relative flex justify-center lg:justify-end mt-10 lg:mt-0">
            <div className="absolute top-0 right-0 w-[90%] h-full bg-[#F28C28] z-0 translate-x-4 -translate-y-4 sm:translate-x-6 sm:-translate-y-6"></div>
            <div className="relative z-10 w-full max-w-[500px] h-[400px] sm:h-[500px] shadow-2xl">
              <Image src={airData.welcome.imageSrc} alt={airData.welcome.imageAlt} fill className="object-cover object-center" />
            </div>
          </div>
        </div>
      </section>

      {/* 4. ADVANTAGES SECTION (4 कार्ड्स एक लाइन में) */}
     <section className="w-full py-16 md:py-24 px-6 md:px-16 lg:px-24 bg-white">
  <div className="max-w-7xl mx-auto"> {/* max-w-8xl galat tha, 7xl standard hai */}
    <h2 className="text-3xl md:text-4xl font-bold mb-12 text-[#102A43]">Air Freight Advantages</h2>
    
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {airData.advantages.map((adv, index) => (
        <div 
          key={index} 
          className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-100 flex flex-col hover:shadow-xl transition-shadow duration-300"
        >
          {/* Image Container - Height kam ki hai (h-32) aur width full hai */}
          <div className="relative w-full h-32 sm:h-36">
            <Image 
              src={adv.imageSrc} 
              alt={adv.title} 
              fill 
              className="object-cover" 
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw" // Performance ke liye
            />
          </div>
          
          {/* Text Content */}
          <div className="p-5 flex-1 flex flex-col">
            <h3 className="text-lg font-bold mb-2 text-[#102A43] leading-snug">
              {adv.title}
            </h3>
            <p className="text-[#526477] text-sm leading-relaxed flex-1">
              {adv.paragraph}
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* 5. SERVICE TYPES */}
      <section className="w-full bg-white py-16 md:py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-8xl mx-auto">
          <div className="w-16 h-1.5 bg-[#1677C8] mb-6"></div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{airData.serviceTypes.title}</h2>
          <p className="text-black text-base md:text-[17px] leading-relaxed mb-10">{airData.serviceTypes.intro}</p>
          <div className="space-y-6">
            {airData.serviceTypes.types.map((type, index) => (
              <div key={index} className="bg-white p-2">
                <h4 className="text-lg font-bold text-[#102A43] mb-2">{type.title}</h4>
                <p className="text-black leading-relaxed">{type.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PROCESS STEPS */}
      <section className="w-full py-16 md:py-24 px-6 md:px-16 lg:px-24 bg-white">
        <div className="max-w-8xl mx-auto">
          <div className="w-16 h-1.5 bg-[#1677C8] mb-6"></div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">{airData.process.title}</h2>
          <p className="text-black text-base md:text-[17px] leading-relaxed mb-10">{airData.process.intro}</p>
          <div className="space-y-8">
            {airData.process.steps.map((step, index) => (
              <div key={index} className="bg-white p-2 ">
                <h4 className="text-lg font-bold text-[#102A43] mb-3">{step.title}</h4>
                <p className="text-black leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. RATES SECTION */}
      <section className="w-full bg-white py-16 md:py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-8xl mx-auto">
          <div className="w-16 h-1.5 bg-[#1677C8] mb-6"></div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">{airData.rates.title}</h2>
          <p className="text-black text-base md:text-[17px] leading-relaxed mb-8">{airData.rates.intro}</p>
          
          <div className="bg-[#102A43] p-6 rounded-lg shadow-sm border border-gray-200 mb-6">
            <h4 className="text-lg font-bold text-white mb-3">{airData.rates.ruleTitle}</h4>
            <p className="text-white mb-4">{airData.rates.ruleText}</p>
            <p className="text-[#1677C8] font-semibold mb-4">{airData.rates.formula}</p>
            <p className="text-white mb-4">{airData.rates.example}</p>
            <p className="text-white">{airData.rates.note}</p>
          </div>

          <div className="mb-6">
            <h4 className="text-lg font-bold text-[#102A43] mb-2">{airData.rates.includedTitle}</h4>
            <p className="text-blackmb-4">{airData.rates.includedText}</p>
            <p className="text-black italic">{airData.rates.quoteNote}</p>
          </div>
        </div>
      </section>

      {/* 8. SPECIAL CARGO TYPES */}
      <section className="w-full py-16 md:py-24 px-6 md:px-16 lg:px-24 bg-white">
        <div className="max-w-8xl mx-auto">
          <div className="w-16 h-1.5 bg-[#1677C8] mb-6"></div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{airData.specialCargo.title}</h2>
          <p className="text-black text-base md:text-[17px] leading-relaxed mb-8">{airData.specialCargo.intro}</p>
          <div className="space-y-6">
            {airData.specialCargo.types.map((type, index) => (
              <div key={index} className="border-l-4 border-[#F28C28] pl-6 py-2">
                <h4 className="text-lg font-bold text-[#102A43] mb-2">{type.title}</h4>
                <p className="text-black leading-relaxed">{type.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. DOCUMENTATION CHECKLIST */}
      <section className="w-full bg-white py-16 md:py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-8xl mx-auto">
          <div className="w-16 h-1.5 bg-[#1677C8] mb-6"></div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{airData.documentation.title}</h2>
          <p className="text-black text-base md:text-[17px] leading-relaxed mb-8">{airData.documentation.intro}</p>
          
          <h4 className="text-xl font-bold text-[#102A43] mb-4">{airData.documentation.coreTitle}</h4>
          <ul className="space-y-4 mb-8">
            {airData.documentation.coreDocs.map((doc, index) => (
              <li key={index} className="bg-[#102A43] p-4 rounded shadow-sm border border-gray-100">
                <strong className="text-red-500">{doc.title}</strong> <span className="text-white">{doc.description}</span>
              </li>
            ))}
          </ul>

          <h4 className="text-xl font-bold text-[#102A43] mb-4">{airData.documentation.additionalTitle}</h4>
          <ul className="list-disc pl-6 space-y-2 mb-8 text-black">
            {airData.documentation.additionalDocs.map((doc, index) => (
              <li key={index}>{doc}</li>
            ))}
          </ul>
          
          <p className="text-[#102A43]italic">{airData.documentation.note}</p>
        </div>
      </section>

      {/* 10. COMPARISON TABLE */}
      <section className="w-full py-16 md:py-24 px-6 md:px-16 lg:px-24 bg-white">
        <div className="max-w-8xl mx-auto">
          <div className="w-16 h-1.5 bg-[#1677C8] mb-6"></div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{airData.comparison.title}</h2>
          <p className="text-[#102A43] text-base md:text-[17px] leading-relaxed mb-10">{airData.comparison.intro}</p>
          
          <div className="overflow-x-auto shadow-md rounded-lg border border-gray-200 mb-10">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#102A43] text-white">
                  <th className="p-4 border-b font-semibold">Factor</th>
                  <th className="p-4 border-b font-semibold">Air Freight</th>
                  <th className="p-4 border-b font-semibold">Sea Freight</th>
                </tr>
              </thead>
              <tbody>
                {airData.comparison.table.map((row, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition-colors">
                    <td className="p-4 border-b font-medium text-[#102A43]">{row.factor}</td>
                    <td className="p-4 border-b text-[#526477]">{row.air}</td>
                    <td className="p-4 border-b text-[#526477]">{row.sea}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-white p-6">
            <h4 className="text-xl font-bold text-[#102A43] mb-4">{airData.chooseSea.title}</h4>
            <ul className="list-disc pl-6 space-y-2 mb-4 text-black">
              {airData.chooseSea.points.map((point, index) => (
                <li key={index}>{point}</li>
              ))}
            </ul>
            <p className="text-blackfont-medium">{airData.chooseSea.note}</p>
          </div>
        </div>
      </section>

      {/* 11. CHALLENGES SECTION */}
      <section className="w-full bg-white py-16 md:py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-8xl mx-auto">
          <div className="w-16 h-1.5 bg-[#1677C8] mb-6"></div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">{airData.challenges.title}</h2>
          <p className="text-black text-base md:text-[17px] leading-[1.8] text-justify">{airData.challenges.paragraph}</p>
        </div>
      </section>

      {/* 12. FREIGHT SYSTEMS ADVANTAGES (3 कार्ड्स) */}
      <section className="w-full py-16 md:py-24 px-6 md:px-16 lg:px-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Advantages of Air Freight with Freight Systems</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {airData.freightSystemsAdvantages.map((adv, index) => (
              <div key={index} className="bg-white rounded-md shadow-lg overflow-hidden border border-gray-100 flex flex-col">
                <div className="relative w-full h-48">
                  <Image src={adv.imageSrc} alt={adv.title} fill className="object-cover" />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold mb-4 text-[#102A43]">{adv.title}</h3>
                  <p className="text-black text-sm leading-relaxed flex-1">{adv.paragraph}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 13. FUTURE SECTION (4 पिलर्स) */}
      <section className="w-full bg-white py-16 md:py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{airData.future.title}</h2>
          <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-4">{airData.future.intro}</p>
          <p className="text-[#526477] font-semibold mb-12">{airData.future.subtitle}</p>
          
          <div className="space-y-12">
            {airData.future.cards.map((card, index) => (
              <div key={index} className={`flex flex-col md:flex-row items-center gap-8 md:gap-16 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                <div className="w-full md:w-1/2 relative h-64 md:h-80 rounded-lg overflow-hidden shadow-lg">
                  <Image src={card.imageSrc} alt={card.title} fill className="object-cover" />
                </div>
                <div className="w-full md:w-1/2">
                  <h3 className="text-2xl font-bold mb-4 text-[#102A43]">{card.title}</h3>
                  <p className="text-[#526477] leading-relaxed text-justify">{card.paragraph}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 14. CONCLUSION SECTION */}
      <section className="w-full py-16 md:py-24 px-6 md:px-16 lg:px-24 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">{airData.conclusion.title}</h2>
          <p className="text-[#526477] text-base md:text-[17px] leading-[1.8] text-justify">
            {airData.conclusion.paragraph}
          </p>
        </div>
      </section>

      {/* 15. FAQ SECTION */}
      <section className="w-full bg-white py-16 md:py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">FAQs</h2>
          
          <div className="space-y-4">
            {airData.faqs.map((faq, index) => (
              <details key={index} className="group bg-white  border border-gray-100 p-5 [&_summary::-webkit-details-marker]:hidden cursor-pointer">
                <summary className="flex items-center justify-between font-semibold text-[#102A43]">
                  {faq.question}
                  <span className="transition group-open:rotate-180">
                    <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                  </span>
                </summary>
                <p className="text-black mt-4 leading-relaxed">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}