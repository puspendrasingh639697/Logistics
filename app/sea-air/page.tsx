import Link from 'next/link';
import Image from 'next/image';
import seaAirData from '@/app/sea-airData.json'; // Path check kar lena

export default function SeaAirFreightPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#102A43]">
      
      {/* 1. HERO BANNER SECTION */}
      <section className="relative w-full h-[300px] md:h-[400px] flex items-center bg-gray-900">
        <div className="absolute inset-0 z-0">
          <Image
            src="/ari1.webp" // Banner image (aap chahein toh change kar lein)
            alt="Sea-Air Freight"
            fill
            className="object-cover object-center opacity-60"
            priority
          />
        </div>
        <div className="relative z-10 container mx-auto px-6 md:px-12 max-w-7xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-wide">
            {seaAirData.hero.title}
          </h1>
        </div>
      </section>

      {/* 2. INTRO SECTION */}
      <section className="w-full py-16 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
            {seaAirData.intro.title}
          </h2>
          <div className="space-y-6 text-[#526477] text-base md:text-[17px] leading-[1.8]">
            {seaAirData.intro.paragraphs.map((para, index) => (
              <p key={index}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CUSTOMIZED SERVICES SECTION */}
      <section className="w-full py-12 px-6 md:px-12 bg-[#F3F6FA]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
            {seaAirData.customServices.title}
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {seaAirData.customServices.list.map((item, index) => (
              <li key={index} className="flex items-center text-[#526477] text-base">
                <span className="w-2 h-2 bg-[#1677C8] rounded-full mr-3"></span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. BENEFITS SECTION */}
      <section className="w-full py-12 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
            {seaAirData.benefits.title}
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {seaAirData.benefits.list.map((item, index) => (
              <li key={index} className="flex items-center text-[#526477] text-base">
                <span className="w-2 h-2 bg-[#FF6B00] rounded-full mr-3"></span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. PROCESS SECTION (Image) */}
           {/* 5. PROCESS SECTION (Full Width Image) */}
      <section className="w-full py-12 md:py-16 px-4 md:px-8 bg-[#F3F6FA]">
        <div className="w-full max-w-[1400px] mx-auto"> {/* Width thodi aur badha di taaki bada dikhe */}
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8 text-center">
            {seaAirData.process.title}
          </h2>
          
          {/* Image Container: Full Width & Auto Height */}
          <div className="relative w-full bg-white rounded-lg overflow-hidden shadow-lg border border-gray-200 p-2 md:p-6">
            <Image
              src={seaAirData.process.imageSrc}
              alt={seaAirData.process.imageAlt}
              width={1600} // Width zyada di taaki clear aaye
              height={900} // Aspect ratio maintain rakhne ke liye
              className="w-full h-auto object-contain" 
              priority
            />
          </div>
          
        </div>
      </section>
      {/* 6. ADDITIONAL & VALUE ADDED SERVICES */}
      <section className="w-full py-16 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto space-y-10">
          
          {/* Buyers Consolidation */}
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
              {seaAirData.additionalServices[0].title}
            </h2>
            <p className="text-[#526477] text-base md:text-[17px] leading-relaxed text-justify">
              {seaAirData.additionalServices[0].description}
            </p>
          </div>

          {/* Value Added Services (Customs & Cargo Insurance) */}
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
              {seaAirData.additionalServices[1].title}
            </h2>
            <div className="space-y-6">
              {seaAirData.valueAdded.map((service, index) => (
                <div key={index}>
                  <h3 className="text-xl font-semibold text-[#102A43] mb-2">{service.title}</h3>
                  <p className="text-[#526477] text-base leading-relaxed text-justify">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 7. CONCLUSION SECTION */}
      <section className="w-full py-16 px-6 md:px-12 bg-[#F3F6FA]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">{seaAirData.conclusion.title}</h2>
          <p className="text-[#526477] text-base md:text-[17px] leading-[1.8] text-justify mb-8">
            {seaAirData.conclusion.paragraph}
          </p>
          <Link href="/contact" className="inline-block bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded transition duration-300">
            Contact Our Experts
          </Link>
        </div>
      </section>

      {/* 8. FAQ SECTION */}
      <section className="w-full py-16 px-6 md:px-12 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">FAQs</h2>
          
          <div className="space-y-4">
            {seaAirData.faqs.map((faq, index) => (
              <details key={index} className="group bg-white rounded-lg shadow-sm border border-gray-200 p-5 [&_summary::-webkit-details-marker]:hidden cursor-pointer">
                <summary className="flex items-center justify-between font-semibold text-[#102A43]">
                  {faq.question}
                  <span className="transition group-open:rotate-180">
                    <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                  </span>
                </summary>
                <p className="text-[#526477] mt-4 leading-relaxed">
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