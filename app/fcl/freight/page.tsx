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
          backgroundImage: "url('/fclbaner1.jpeg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <h1 className="relative z-10 text-4xl md:text-5xl lg:text-6xl font-bold text-white text-center px-4 drop-shadow-md">
         FCL Sea Freight Services
        </h1>
      </div>
<section className="w-full pt-5 pb-16 md:pt-14 md:pb-24 px-4 sm:px-6 lg:px-8 bg-white border-b border-gray-100">
  <div className="w-full mx-auto">
    
    {/* Top Centered Heading */}
    <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
     
      <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] tracking-tight">
       FCL Sea Freight Services – Website Content
      </h2>
       <h3 className="text-3xl md:text-4xl font-bold text-[#102A43] tracking-tight">
       Continental Freight India Pvt. Ltd
      </h3>
      <div className="w-16 h-1 bg-[#102A43] mx-auto mt-4"></div>
    </div>

    {/* Bottom Grid: Left Image & Right Content */}
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
      
      {/* Left Image */}
      <div className="lg:col-span-6 relative group w-full">
        <div className="relative w-full aspect-[4/3] overflow-hidden shadow-lg border border-slate-200/80 bg-slate-50">
          <Image
            src={fclData.understanding.imageSrc}
            alt={fclData.understanding.imageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </div>
      </div>

      {/* Right Content */}
      <div className="lg:col-span-6 flex flex-col justify-start space-y-5">
        <p className="text-slate-700 text-base md:text-[17px] leading-[1.8] text-left">
          {fclData.understanding.paragraph}
        </p>

      
      </div>

    </div>

  </div>
</section>

      {/* 4. WELCOME SECTION */}
      {/* <section className="w-full bg-white py-20 px-6 md:px-16 lg:px-24 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="w-full lg:w-1/2 flex flex-col items-start">
            <div className="w-16 h-1.5 bg-[#1677C8] mb-8"></div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {fclData.welcome.title}
            </h2>
            <h3 className="text-lg md:text-xl font-medium mb-6">
              {fclData.welcome.subtitle}
            </h3>
            <p className="text-black text-base md:text-[17px] leading-relaxed mb-8 text-justify">
              {fclData.welcome.paragraph}
            </p>
            <Link href="/contact" className="bg-[#F28C28] hover:bg-[#d87a20] text-white px-8 py-3.5 rounded-sm font-bold text-sm transition-colors duration-300 uppercase tracking-wide shadow-md">
              Contact Us
            </Link>
          </div>
          <div className="w-full lg:w-1/2 relative flex justify-center lg:justify-end mt-10 lg:mt-0">
            <div className="absolute top-0 right-0  h-full  z-0 translate-x-4 -translate-y-4 sm:translate-x-6 sm:-translate-y-6"></div>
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
      </section> */}

      <section className="w-full bg-white py-20 px-6 md:px-16 lg:px-24 overflow-hidden">
  <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
    <div className="w-full lg:w-1/2 flex flex-col items-start">
      <div className="w-16 h-1.5 bg-[#1677C8] mb-8"></div>
      <h2 className="text-3xl md:text-4xl font-bold mb-4">
        {fclData.welcome.title}
      </h2>
      <h3 className="text-lg md:text-xl font-medium mb-6">
        {fclData.welcome.subtitle}
      </h3>
      <p className="text-black text-base md:text-[17px] leading-relaxed mb-6 text-justify">
        {fclData.welcome.paragraph}
      </p>

      <p className="text-black text-base md:text-[17px] leading-relaxed mb-3 text-left">
        Our services cover the complete shipping process, including:
      </p>

      <ul className="list-disc pl-5 space-y-1.5 text-black text-base md:text-[17px] leading-relaxed mb-6 text-left">
        <li className="font-semibold">Factory and warehouse pickup.</li>
        <li className="font-semibold">Export documentation and customs clearance.</li>
        <li className="font-semibold">Container booking and allocation.</li>
        <li className="font-semibold">Container stuffing and cargo loading.</li>
        <li className="font-semibold">Port handling and terminal operations.</li>
        <li className="font-semibold">International ocean freight.</li>
        <li className="font-semibold">Destination port handling.</li>
        <li className="font-semibold">Import customs clearance.</li>
        <li className="font-semibold">Final-mile transportation and door delivery</li>
      </ul>

      <p className="font-medium text-black text-base md:text-[17px] leading-relaxed mb-8 text-left">
        From pickup to final delivery, we manage your FCL shipment with professional coordination and global reach.
      </p>

      <Link
        href="/contact"
        className="bg-[#F28C28] hover:bg-[#d87a20] text-white px-8 py-3.5 rounded-sm font-bold text-sm transition-colors duration-300 uppercase tracking-wide shadow-md"
      >
        Contact Us
      </Link>
    </div>

    <div className="w-full lg:w-1/2 relative flex justify-center lg:justify-end mt-10 lg:mt-0">
      <div className="absolute top-0 right-0 h-full z-0 translate-x-4 -translate-y-4 sm:translate-x-6 sm:-translate-y-6"></div>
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
      {/* <section className="w-full py-16 md:py-24 px-6 md:px-16 lg:px-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Types of FCL Shipping Containers We Offer</h2>
          <p>We arrange different types of shipping containers according to cargo size, weight, volume, handling requirements and transportation conditions</p>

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
                  <p className="text-black text-sm leading-relaxed flex-1">
                    {adv.paragraph}
                  </p>
                  <ul>
                    Internal dimensions: 5.90 × 2.35 × 2.39 m



Volume: approximately 33.2 CBM



Maximum payload: approximately 28,180 kg
                  </ul>

                  

  
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}
      <section className="w-full py-16 md:py-24 px-6 md:px-16 lg:px-24 bg-white">
  <div className="max-w-7xl mx-auto">
    <h2 className="text-3xl md:text-4xl font-bold mb-4">
      Types of FCL Shipping Containers We Offer
    </h2>
    <p className="text-black text-base md:text-[17px] leading-relaxed mb-12">
      We arrange different types of shipping containers according to cargo size, weight, volume, handling requirements and transportation conditions
    </p>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {fclData.advantages.map((adv, index) => (
        <div
          key={index}
          className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-100 flex flex-col"
        >
          <div className="relative w-full h-48">
            <Image
              src={adv.imageSrc}
              alt={adv.title}
              fill
              className="object-cover"
            />
          </div>
          <div className="p-6 flex-1 flex flex-col">
            <h3 className="text-xl font-bold mb-3 text-[#102A43]">
              {adv.title}
            </h3>
            <p className="text-black text-sm leading-relaxed mb-4">
              {adv.paragraph}
            </p>
            {adv.specs && adv.specs.length > 0 && (
              <ul className="list-disc pl-5 space-y-1.5 text-slate-700 text-sm leading-relaxed mt-auto">
                {adv.specs.map((spec, specIndex) => (
                  <li key={specIndex}>{spec}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* 6. PROCESS SECTION (8 स्टेप्स) */}
    

      {/* 7. CONTAINER TYPES TABLE SECTION */}
     <section className="w-full py-16 md:py-24 px-6 md:px-16 lg:px-24 bg-slate-50">
  <div className="max-w-7xl mx-auto">
    <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#102A43]">
      {fclData.containerTypes.title}
    </h2>
    <p className="text-slate-700 text-base md:text-[17px] leading-relaxed mb-8">
      {fclData.containerTypes.intro}
    </p>

    <div className="overflow-x-auto bg-white rounded-lg shadow-md border border-gray-200">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-[#102A43] text-white text-sm md:text-base">
            <th className="py-4 px-6 font-semibold">Container type</th>
            <th className="py-4 px-6 font-semibold">Internal dimensions (L × W × H)</th>
            <th className="py-4 px-6 font-semibold">Volume</th>
            <th className="py-4 px-6 font-semibold">Approx. payload</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 text-slate-800 text-sm md:text-base">
          {fclData.containerTypes.table.map((row, index) => (
            <tr key={index} className="hover:bg-slate-50 transition-colors">
              <td className="py-3.5 px-6 font-semibold text-[#102A43]">{row.type}</td>
              <td className="py-3.5 px-6">{row.dimensions}</td>
              <td className="py-3.5 px-6">{row.volume}</td>
              <td className="py-3.5 px-6">{row.payload}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <p className="text-slate-600 text-sm leading-relaxed mt-6">
      {fclData.containerTypes.note}
    </p>
  </div>
</section>

    

      {/* 9. EXPERTISE SECTION (नए 3 कार्ड्स) */}
      {/* <section className="w-full py-16 md:py-24 px-6 md:px-16 lg:px-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">FCL Shipping Services for All Industries</h2>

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
                  <p className="text-black text-sm leading-relaxed flex-1">
                    {item.paragraph}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      <section className="w-full py-16 md:py-24 px-6 md:px-16 lg:px-24 bg-white">
  <div className="max-w-7xl mx-auto">
    <h2 className="text-3xl md:text-4xl font-bold mb-10 text-[#102A43]">
      FCL Shipping Services for All Industries
    </h2>

    {/* Single-row 3-image gallery */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
      {fclData.expertise.slice(0, 3).map((item, index) => (
        <div
          key={index}
          className="relative w-full h-56 md:h-64 rounded-md overflow-hidden shadow-md border border-gray-200"
        >
          <Image
            src={item.imageSrc}
            alt={item.title}
            fill
            className="object-cover object-center"
          />
        </div>
      ))}
    </div>

    {/* Bottom industries list */}
    <div className="space-y-4">
      <p className="text-[#102A43] font-semibold text-lg md:text-xl leading-relaxed">
        {fclData.industriesHeading}
      </p>

      <ol className="list-decimal pl-6 space-y-2 text-slate-800 text-base md:text-[17px] leading-relaxed">
        {fclData.industries.map((industry, index) => (
          <li key={index}>{industry}</li>
        ))}
      </ol>
    </div>
  </div>
</section>

      {/* 10. FUTURE SECTION (4 कार्ड्स, 2x2 ग्रिड) */}
      {/* <section className="w-full bg-white py-16 md:py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{fclData.future.title}</h2>
          <p className="text-black text-base md:text-[17px] leading-relaxed mb-12 max-w-3xl mx-auto">
            {fclData.future.intro}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {fclData.future.cards.map((card, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-md border border-gray-100 flex flex-col items-center text-center">
                <div className="relative w-64 h-48 mb-6 mx-auto">
                  <Image
                    src={card.imageSrc}
                    alt={card.title}
                    fill
                    className="object-contain"
                  />
                </div>
                <h3 className="text-xl font-bold mb-3 text-[#102A43]">{card.title}</h3>
                <p className="text-black text-sm leading-relaxed">
                  {card.paragraph}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section> */}
{/* FCL Door-to-Door Shipping Solutions */}
<section className="w-full bg-white py-16 md:py-24 px-6 md:px-16 lg:px-24">
  <div className="max-w-5xl mx-auto text-center">
    <h2 className="text-3xl md:text-4xl font-bold mb-4">{fclData.future.title}</h2>
    <p className="text-black text-base md:text-[17px] leading-relaxed mb-12 max-w-3xl mx-auto">
      {fclData.future.intro}
    </p>

    {/* Image Gallery */}
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-16">
      {fclData.future.images.map((img, index) => (
        <div
          key={index}
          className="relative w-full h-40 md:h-48 rounded-lg overflow-hidden shadow-md border border-gray-100"
        >
          <Image
            src={img}
            alt={`FCL Door-to-Door Shipping ${index + 1}`}
            fill
            className="object-cover"
          />
        </div>
      ))}
    </div>

    {/* Process Heading */}
    <h3 className="text-2xl md:text-3xl font-bold mb-10 text-[#102A43]">
      {fclData.future.processHeading}
    </h3>

    {/* Process Steps */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {fclData.future.steps.map((step, index) => (
        <div
          key={index}
          className="bg-white p-8 rounded-lg shadow-md border border-gray-100 flex flex-col items-start text-left"
        >
          <span className="text-sm font-bold text-white bg-[#102A43] w-8 h-8 flex items-center justify-center rounded-full mb-4">
            {index + 1}
          </span>
          <h4 className="text-xl font-bold mb-3 text-[#102A43]">{step.title}</h4>
          <p className="text-black text-sm leading-relaxed">
            {step.paragraph}
          </p>
        </div>
      ))}
    </div>
  </div>
</section>

{/* Worldwide Network Banner + Conclusion */}
<section className="w-full bg-white">
  {/* Banner */}
  <div className="relative w-full h-64 md:h-96">
    <Image
      src={fclData.worldwide.bannerImage}
      alt={fclData.worldwide.title}
      fill
      className="object-cover"
      priority
    />
    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
      <h2 className="text-white text-3xl md:text-4xl font-bold text-center px-6">
        {fclData.worldwide.title}
      </h2>
    </div>
  </div>

  {/* Conclusion / Worldwide Content */}
  <div className="py-16 md:py-24 px-6 md:px-16 lg:px-24">
    <div className="max-w-4xl mx-auto">
     

      {/* Worldwide Intro */}
      <p className="text-black text-base md:text-[17px] leading-[1.8] text-justify mb-6">
        {fclData.worldwide.intro}
      </p>

      {/* Regions */}
      <p className="text-black text-base md:text-[17px] leading-[1.8] mb-4">
        {fclData.worldwide.supportText}
      </p>
      <ul className="list-disc list-inside mb-8 text-black text-base md:text-[17px] leading-[1.8] space-y-1">
        {fclData.worldwide.regions.map((region, index) => (
          <li key={index}>{region}</li>
        ))}
      </ul>

      {/* Focus Text */}
      <p className="text-black text-base md:text-[17px] leading-[1.8] text-justify mb-12">
        {fclData.worldwide.focusText}
      </p>

      {/* Why Choose */}
      <h3 className="text-2xl md:text-3xl font-bold mb-6 text-[#102A43]">
        {fclData.worldwide.whyChooseHeading}
      </h3>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {fclData.worldwide.whyChoosePoints.map((point, index) => (
          <li
            key={index}
            className="flex items-start gap-3 text-black text-base md:text-[17px] leading-relaxed"
          >
            <span className="text-[#102A43] font-bold mt-1">✓</span>
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </div>
  </div>
</section>




{/* FCL Operations Gallery */}
<section className="w-full bg-white py-16 md:py-24 px-6 md:px-16 lg:px-24">
  <div className="max-w-6xl mx-auto">
    {/* Heading */}
    <div className="text-center mb-12">
      <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#102A43]">
        {fclData.operationsGallery.heading}
      </h2>
      <p className="text-black text-base md:text-[17px] leading-relaxed max-w-3xl mx-auto">
        {fclData.operationsGallery.intro}
      </p>
    </div>

    {/* Gallery Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {fclData.operationsGallery.images.map((item, index) => (
        <div
          key={index}
          className="group relative w-full h-64 rounded-lg overflow-hidden shadow-md border border-gray-100"
        >
          <Image
            src={item.src}
            alt={item.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {/* Overlay + Title */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent flex items-end">
            <h3 className="text-white text-lg font-semibold px-5 py-4">
              {item.title}
            </h3>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

{/* Request an FCL Freight Quote */}
<section className="w-full bg-white py-16 md:py-24 px-6 md:px-16 lg:px-24">
  <div className="max-w-6xl mx-auto">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-center">
      {/* Left Image */}
      <div className="relative w-full h-72 md:h-[420px] rounded-lg overflow-hidden shadow-md">
        <Image
          src={fclData.requestQuote.bannerImage}
          alt={fclData.requestQuote.heading}
          fill
          className="object-cover"
        />
      </div>

      {/* Right Content */}
      <div>
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#102A43]">
          {fclData.requestQuote.heading}
        </h2>

        <h3 className="text-xl md:text-2xl font-semibold mb-4 text-[#102A43]">
          {fclData.requestQuote.subheading}
        </h3>

        <p className="text-black text-base md:text-[17px] leading-[1.8] text-justify mb-4">
          {fclData.requestQuote.paragraph}
        </p>

        <p className="text-black text-base md:text-[17px] leading-[1.8] text-justify mb-8">
          {fclData.requestQuote.ctaText}
        </p>

        {/* Company + Tagline */}
        <div className="border-l-4 border-[#102A43] pl-4">
          <p className="text-lg font-bold text-[#102A43] mb-1">
            {fclData.requestQuote.companyName}
          </p>
          <p className="text-sm md:text-base text-gray-600 italic">
            {fclData.requestQuote.tagline}
          </p>
        </div>
      </div>
    </div>
  </div>
</section>
      



      {/* 11. CONCLUSION SECTION */}
     

      {/* 12. FAQ SECTION */}
      <section className="w-full bg-white py-16 md:py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">FAQs</h2>

          <div className="space-y-4">
            {fclData.faqs.map((faq, index) => (
              <details key={index} className="group bg-white rounded-md shadow-sm border border-gray-200 p-5 [&_summary::-webkit-details-marker]:hidden cursor-pointer">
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