import Link from 'next/link';
import Image from 'next/image';
import fclData from "@/app/fclData.json";

export default function FCLFreightPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#102A43]">
      
      {/* 1. TOP BANNER */}
      <div 
        className="relative flex items-center justify-center h-[450px] md:h-[500px] w-full"
        style={{
          backgroundImage: "url('/fclbaner.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <h1 className="relative z-10 text-4xl md:text-5xl lg:text-6xl font-bold text-white text-center px-4 drop-shadow-md">
          Full Container Load (FCL) Shipping Services
        </h1>
      </div>

      {/* 2. HEADING & BACK BUTTON */}
      <div className="max-w-7xl mx-auto py-16 px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start gap-10">
          <div className="md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 leading-tight">
              Understanding FCL Shipment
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
                src={fclData.understanding.imageSrc}
                alt={fclData.understanding.imageAlt}
                width={600}
                height={450}
                className="object-contain object-center w-full h-auto"
              />
            </div>
            <div className="w-full">
              <p className="text-[#526477] text-base md:text-[17px] leading-[1.8] text-justify">
                {fclData.understanding.paragraph}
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
              {fclData.welcome.title}
            </h2>
            <h3 className="text-lg md:text-xl font-medium mb-6">
              {fclData.welcome.subtitle}
            </h3>
            <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-8 text-justify">
              {fclData.welcome.paragraph}
            </p>
            <Link href="/contact" className="bg-[#F28C28] hover:bg-[#d87a20] text-white px-8 py-3.5 rounded-sm font-bold text-sm transition-colors duration-300 uppercase tracking-wide shadow-md">
              Contact Us
            </Link>
          </div>
          <div className="w-full lg:w-1/2 relative flex justify-center lg:justify-end mt-10 lg:mt-0">
            <div className="absolute top-0 right-0 w-[90%] h-full bg-[#F28C28] z-0 translate-x-4 -translate-y-4 sm:translate-x-6 sm:-translate-y-6"></div>
            <div className="relative z-10 w-full max-w-[500px] h-[400px] sm:h-[500px] shadow-2xl">
              <Image
                src={fclData.welcome.imageSrc}
                alt={fclData.welcome.imageAlt}
                fill
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. ADVANTAGES SECTION (3 कार्ड्स) */}
      <section className="w-full py-16 md:py-24 px-6 md:px-16 lg:px-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">FCL Advantages</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {fclData.advantages.map((adv, index) => (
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

      {/* 6. PROCESS SECTION (8 स्टेप्स) */}
      <section className="w-full bg-[#F3F6FA] py-16 md:py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-4xl mx-auto">
          <div className="w-16 h-1.5 bg-[#1677C8] mb-6"></div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">{fclData.process.title}</h2>
          <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-10">
            {fclData.process.intro}
          </p>

          <div className="space-y-8">
            {fclData.process.steps.map((step, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                <h4 className="text-lg font-bold text-[#102A43] mb-3">{step.title}</h4>
                <p className="text-[#526477] leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CONTAINER TYPES TABLE SECTION */}
      <section className="w-full py-16 md:py-24 px-6 md:px-16 lg:px-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{fclData.containerTypes.title}</h2>
          <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-10 max-w-4xl">
            {fclData.containerTypes.intro}
          </p>

          <div className="overflow-x-auto shadow-md rounded-lg border border-gray-200">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-100 text-[#102A43]">
                  <th className="p-4 border-b font-semibold">Container Type</th>
                  <th className="p-4 border-b font-semibold">External Dimensions</th>
                  <th className="p-4 border-b font-semibold">Max Payload</th>
                  <th className="p-4 border-b font-semibold">Best For</th>
                </tr>
              </thead>
              <tbody>
                {fclData.containerTypes.table.map((row, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition-colors">
                    <td className="p-4 border-b font-medium text-[#102A43]">{row.type}</td>
                    <td className="p-4 border-b text-[#526477]">{row.dimensions}</td>
                    <td className="p-4 border-b text-[#526477]">{row.payload}</td>
                    <td className="p-4 border-b text-[#526477]">{row.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[#526477] text-base leading-relaxed mt-6 italic">
            {fclData.containerTypes.note}
          </p>
        </div>
      </section>

      {/* 8. CHALLENGES SECTION */}
      <section className="w-full bg-[#F3F6FA] py-16 md:py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-4xl mx-auto">
          <div className="w-16 h-1.5 bg-[#1677C8] mb-6"></div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">{fclData.challenges.title}</h2>
          <p className="text-[#526477] text-base md:text-[17px] leading-[1.8] text-justify">
            {fclData.challenges.paragraph}
          </p>
        </div>
      </section>

      {/* 9. EXPERTISE SECTION (नए 3 कार्ड्स) */}
      <section className="w-full py-16 md:py-24 px-6 md:px-16 lg:px-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Advantages of FCL services with Freight Systems</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {fclData.expertise.map((item, index) => (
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

      {/* 10. FUTURE SECTION (4 कार्ड्स, 2x2 ग्रिड) */}
      <section className="w-full bg-[#F3F6FA] py-16 md:py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{fclData.future.title}</h2>
          <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-12 max-w-3xl mx-auto">
            {fclData.future.intro}
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {fclData.future.cards.map((card, index) => (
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
          <h2 className="text-3xl md:text-4xl font-bold mb-6">{fclData.conclusion.title}</h2>
          <p className="text-[#526477] text-base md:text-[17px] leading-[1.8] text-justify">
            {fclData.conclusion.paragraph}
          </p>
        </div>
      </section>

      {/* 12. FAQ SECTION */}
      <section className="w-full bg-[#F3F6FA] py-16 md:py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">FAQs</h2>
          
          <div className="space-y-4">
            {fclData.faqs.map((faq, index) => (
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