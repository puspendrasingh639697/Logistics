import Link from 'next/link';
import Image from 'next/image';
import roadData from '@/app/road-freightData.json';

export default function RoadFreightPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#102A43]">
      
      {/* 1. HERO SECTION (Banner) - Aapke code se liya gaya */}
      <section className="relative w-full h-[400px] md:h-[500px] bg-[#1a1a1a] overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/road.png"
            alt="Road Freight Truck"
            fill
            className="object-cover object-right"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
        </div>
        <div className="relative z-10 container mx-auto px-4 md:px-8 h-full flex items-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-wide">
            Road Freight Services
          </h1>
        </div>
      </section>

      {/* 2. HEADING & BACK BUTTON */}
      <div className="max-w-7xl mx-auto py-16 px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start gap-10">
          <div className="md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 leading-tight">
              {roadData.understanding.title}
            </h2>
          </div>
          <div className="md:w-1/2 flex md:justify-end">
            <Link href="/" className="inline-block bg-[#FF6B00] hover:bg-[#e65c00] text-white font-bold py-3 px-8 rounded transition duration-300">
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>

      {/* 3. UNDERSTANDING SECTION */}
      <section className="w-full pb-16 px-6 md:px-16 lg:px-24 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
            <div className="relative w-full aspect-[4/3] flex justify-center lg:justify-start">
              <Image
                src={roadData.understanding.imageSrc}
                alt={roadData.understanding.imageAlt}
                width={600}
                height={450}
                className="object-contain object-center w-full h-auto"
              />
            </div>
            <div className="w-full">
              <p className="text-[#526477] text-base md:text-[17px] leading-[1.8] text-justify">
                {roadData.understanding.paragraph}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WELCOME SECTION */}
      <section className="w-full bg-[#F3F6FA] py-20 px-6 md:px-16 lg:px-24 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="w-full lg:w-1/2 flex flex-col items-start">
            <div className="w-16 h-1.5 bg-[#1677C8] mb-8"></div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {roadData.welcome.title}
            </h2>
            <h3 className="text-lg md:text-xl font-medium mb-6">
              {roadData.welcome.subtitle}
            </h3>
            <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-8 text-justify">
              {roadData.welcome.paragraph}
            </p>
            <Link href="/contact" className="bg-[#F28C28] hover:bg-[#d87a20] text-white px-8 py-3.5 rounded-sm font-bold text-sm transition-colors duration-300 uppercase tracking-wide shadow-md">
              Contact Us
            </Link>
          </div>
          <div className="w-full lg:w-1/2 relative flex justify-center lg:justify-end mt-10 lg:mt-0">
            <div className="absolute top-0 right-0 w-[90%] h-full bg-[#F28C28] z-0 translate-x-4 -translate-y-4 sm:translate-x-6 sm:-translate-y-6"></div>
            <div className="relative z-10 w-full max-w-[500px] h-[400px] sm:h-[500px] shadow-2xl">
              <Image
                src={roadData.welcome.imageSrc}
                alt={roadData.welcome.imageAlt}
                fill
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. ADVANTAGES SECTION */}
      <section className="w-full py-16 md:py-24 px-6 md:px-16 lg:px-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Road Freight Advantages</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {roadData.advantages.map((adv, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-100 flex flex-col">
                <div className="relative w-full h-48">
                  <Image
                    src={adv.imageSrc}
                    alt={adv.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold mb-4 text-[#102A43]">{adv.title}</h3>
                  <p className="text-[#526477] text-sm leading-relaxed flex-1">
                    {adv.paragraph}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PROCESS SECTION */}
      <section className="w-full bg-[#F3F6FA] py-16 md:py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-4xl mx-auto">
          <div className="w-16 h-1.5 bg-[#1677C8] mb-6"></div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">{roadData.process.title}</h2>
          <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-10">
            {roadData.process.intro}
          </p>

          <div className="space-y-8">
            {roadData.process.steps.map((step, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                <h4 className="text-lg font-bold text-[#102A43] mb-3">{step.title}</h4>
                <p className="text-[#526477] leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SERVICE TYPES SECTION */}
      <section className="w-full py-16 md:py-24 px-6 md:px-16 lg:px-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{roadData.serviceTypes.title}</h2>
          <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-10 max-w-4xl">
            {roadData.serviceTypes.intro}
          </p>

          <div className="overflow-x-auto shadow-md rounded-lg border border-gray-200">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-100 text-[#102A43]">
                  <th className="p-4 border-b font-semibold">Service Type</th>
                  <th className="p-4 border-b font-semibold">Description</th>
                </tr>
              </thead>
              <tbody>
                {roadData.serviceTypes.types.map((row, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition-colors">
                    <td className="p-4 border-b font-medium text-[#102A43] w-1/3">{row.title}</td>
                    <td className="p-4 border-b text-[#526477]">{row.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 8. CHALLENGES SECTION */}
      <section className="w-full bg-[#F3F6FA] py-16 md:py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-4xl mx-auto">
          <div className="w-16 h-1.5 bg-[#1677C8] mb-6"></div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">{roadData.challenges.title}</h2>
          <p className="text-[#526477] text-base md:text-[17px] leading-[1.8] text-justify">
            {roadData.challenges.paragraph}
          </p>
        </div>
      </section>

      {/* 9. EXPERTISE SECTION */}
      <section className="w-full py-16 md:py-24 px-6 md:px-16 lg:px-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Advantages of Road Freight services with Freight Systems</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {roadData.freightSystemsAdvantages.map((item, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-100 flex flex-col">
                <div className="relative w-full h-48">
                  <Image
                    src={item.imageSrc}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold mb-4 text-[#102A43]">{item.title}</h3>
                  <p className="text-[#526477] text-sm leading-relaxed flex-1">
                    {item.paragraph}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FUTURE SECTION */}
      <section className="w-full bg-[#F3F6FA] py-16 md:py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{roadData.future.title}</h2>
          <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-4 max-w-3xl mx-auto">
            {roadData.future.intro}
          </p>
          <p className="text-[#102A43] font-semibold mb-12">{roadData.future.subtitle}</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {roadData.future.cards.map((card, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-md border border-gray-100 flex flex-col items-center text-center">
                <div className="relative w-48 h-32 mb-6">
                  <Image
                    src={card.imageSrc}
                    alt={card.title}
                    fill
                    className="object-contain"
                  />
                </div>
                <h3 className="text-xl font-bold mb-3 text-[#102A43]">{card.title}</h3>
                <p className="text-[#526477] text-sm leading-relaxed">
                  {card.paragraph}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. CONCLUSION SECTION */}
      <section className="w-full py-16 md:py-24 px-6 md:px-16 lg:px-24 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">{roadData.conclusion.title}</h2>
          <p className="text-[#526477] text-base md:text-[17px] leading-[1.8] text-justify mb-8">
            {roadData.conclusion.paragraph}
          </p>
          <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded transition duration-300">
            Request a Quote
          </button>
        </div>
      </section>

      {/* 12. FAQ SECTION */}
      <section className="w-full bg-[#F3F6FA] py-16 md:py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">FAQs</h2>
          
          <div className="space-y-4">
            {roadData.faqs.map((faq, index) => (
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