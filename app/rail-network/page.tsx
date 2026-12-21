

import Image from 'next/image';
import Link from 'next/link';

export default function RailNetworkPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#102A43]">
      
      {/* 1. HERO BANNER */}
      <section className="relative w-full h-[570px] md:h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/ecomars/railbaner.png" 
            alt="Rail Network Banner"
            fill
            className="object-cover object-center"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative z-10 container mx-auto px-6 md:px-12 max-w-7xl">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-wide mb-4 leading-tight">
            Rail Network specially 
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-3xl">
            Connecting India with its neighbors through efficient, sustainable, and cost-effective rail freight solutions.
          </p>
        </div>
      </section>
      

   <section className="w-full bg-white pt-6 pb-16 md:pt-8 md:pb-20">
  <div className="w-full max-w-8xl mx-auto px-6 md:px-12 lg:px-16">
    {/* Header */}
    <div className="mb-10">
      <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] leading-tight mb-2">
        Continental Freight India Pvt. Ltd.
      </h2>
      <h3 className="text-xl md:text-2xl font-semibold text-slate-700 mb-2">
        All India Domestic Rail Freight Services
      </h3>
      <p className="text-sm md:text-base text-slate-500 font-medium mb-5">
        Website Content | Domestic Transportation & Rail Logistics
      </p>
      <div className="w-20 h-1.5 bg-[#F28C28] rounded-full"></div>
    </div>

    {/* Intro Section */}
    <div className="space-y-5 text-slate-700 text-base md:text-[17px] leading-[1.8] text-left mb-14">
      <h4 className="text-xl md:text-2xl font-bold text-[#102A43]">
        Connecting Every Corner of India Through Reliable Rail Freight Solutions
      </h4>
      <p>
        Continental Freight India Pvt. Ltd. provides comprehensive All India Domestic Rail Freight Services, offering reliable, cost-effective and efficient transportation solutions for businesses across India. We facilitate the movement of cargo through India&apos;s extensive railway network, connecting major industrial hubs, manufacturing centres, ports, ICDs, warehouses and commercial destinations.
      </p>
      <p>
        Our domestic rail logistics solutions are designed to support bulk cargo, industrial goods, commercial shipments, project cargo and containerized transportation with efficient coordination from origin to final destination.
      </p>
      <p>
        From cargo pickup and railway transportation to last-mile delivery, we aim to provide seamless logistics solutions under one coordinated service.
      </p>
    </div>

    {/* Services Section */}
    <div className="mb-14">
      <h4 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-6">
        Our Domestic Rail Freight Services
      </h4>

      <ul className="grid grid-cols-1 gap-y-5 text-slate-700 text-base md:text-[17px]">
        {[
          {
            title: "Full Train Load (FTL) Services",
            desc: "Dedicated train or full-rake transportation solutions for large-volume cargo, bulk commodities and industrial shipments.",
          },
          {
            title: "Container Rail Transportation",
            desc: "Movement of domestic cargo in containers through major railway terminals, ICDs and logistics hubs across India.",
          },
          {
            title: "Part Train Load (PTL) Services",
            desc: "Flexible transportation solutions for businesses that do not require an entire train or rake, subject to service and terminal availability.",
          },
          {
            title: "Bulk Cargo Transportation",
            desc: "Transportation of large quantities of commodities, industrial raw materials and other bulk goods.",
          },
          {
            title: "Door-to-Door Rail Logistics",
            desc: "Integrated pickup, rail transportation, unloading and final-mile road delivery solutions.",
          },
          {
            title: "Project Cargo & Heavy Equipment",
            desc: "Coordinated transportation of industrial machinery, infrastructure materials and project-related cargo, subject to railway permissions and loading requirements.",
          },
        ].map((service, index) => (
          <li key={index} className="flex items-start gap-3">
           
            <p className="leading-[1.7]">
              <span className="font-bold text-[#102A43]">{service.title}: </span>
              <span className="text-slate-700">{service.desc}</span>
            </p>
          </li>
        ))}
      </ul>
    </div>

    {/* Industries Section */}
    <div>
      <h4 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-4">
        Industries We Serve
      </h4>
      <p className="text-slate-700 text-base md:text-[17px] leading-[1.8] mb-6">
        Continental Freight supports domestic rail transportation requirements for a wide range of industries:
      </p>

      <ul className="grid grid-cols-1 sm:grid-cols-1 gap-x-10 gap-y-3.5 text-slate-700 text-base md:text-[17px]">
        {[
          "Automobile and automotive components",
          "Pharmaceuticals and healthcare products",
          "FMCG and consumer goods",
          "Steel, iron and metal products",
          "Cement and construction materials",
          "Chemicals and industrial raw materials",
          "Agriculture, food grains and fertilizers",
          "Engineering goods and machinery",
          "Textiles and garments",
          "E-commerce and retail distribution",
          "Electrical and electronic equipment",
        ].map((industry, index) => (
          <li key={index} className="flex items-start gap-3">
            <span className="text-[#102A43] font-bold text-lg leading-none mt-0.5 shrink-0">
              ✓
            </span>
            <span className="leading-relaxed">{industry}</span>
          </li>
        ))}
      </ul>
    </div>
  </div>
</section>
<section className="w-full bg-white pt-0 pb-16 md:pb-20">
  {/* Banner Image */}
  <div className="w-full px-4 md:px-6 lg:px-8 mb-10 md:mb-12">
    <div className="relative w-full h-56 md:h-80 lg:h-96  overflow-hidden shadow-sm">
      <Image
        src="/ecomars/palabnaer.png"
        alt="Types of Rail Freight Wagons"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
    </div>
  </div>

  <div className="w-full max-w-8xl mx-auto px-6 md:px-12 lg:px-16">
    {/* ===== Types of Rail Freight Wagons ===== */}
    <div className="mb-14">
      <div className="mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-2">
          Types of Rail Freight Wagons
        </h2>
        <div className="w-16 h-1 bg-[#F28C28] rounded-full mb-4"></div>
        <p className="text-slate-700 text-base md:text-[17px] leading-[1.8]">
          We coordinate suitable rail transportation options based on cargo characteristics, weight, dimensions, loading requirements and route availability.
        </p>
      </div>

      <div className="overflow-x-auto bg-white rounded-sm shadow-sm border border-slate-200 mb-4">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#102A43] text-white text-sm md:text-base">
              <th className="py-4 px-6 font-semibold tracking-wide">Wagon type</th>
              <th className="py-4 px-6 font-semibold tracking-wide">Typical cargo</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-slate-800 text-sm md:text-base">
            {[
              { type: "BCN / Covered wagons", cargo: "Bagged goods, food grains, cement" },
              { type: "BOXN / Open wagons", cargo: "Coal, minerals, bulk materials" },
              { type: "Flat wagons", cargo: "Containers and project cargo" },
              { type: "BOBRN / Hopper wagons", cargo: "Bulk minerals and industrial commodities" },
              { type: "Automobile wagons", cargo: "Cars and commercial vehicles" },
              { type: "Parcel vans", cargo: "Packages and smaller consignments" },
            ].map((row, index) => (
              <tr
                key={index}
                className="odd:bg-white even:bg-slate-50/70 hover:bg-[#F28C28]/10 transition-colors duration-200"
              >
                <td className="py-3.5 px-6 font-semibold text-[#102A43] whitespace-nowrap">
                  {row.type}
                </td>
                <td className="py-3.5 px-6 text-slate-700">{row.cargo}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-slate-500 text-sm leading-relaxed">
        Wagon suitability, payload and availability depend on Indian Railways&apos; operating rules and the selected route.
      </p>
    </div>

    {/* ===== Our Pan-India Rail Freight Network ===== */}
    <div>
      <div className="mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-2">
          Our Pan-India Rail Freight Network
        </h2>
        <div className="w-16 h-1 bg-[#F28C28] rounded-full mb-4"></div>
        <p className="text-slate-700 text-base md:text-[17px] leading-[1.8]">
          We coordinate domestic rail freight movements connecting major industrial and commercial centres across India, including:
        </p>
      </div>

      <ul className="grid grid-cols-1 md:grid-cols-1 gap-x-10 gap-y-4 text-slate-700 text-base md:text-[17px] leading-relaxed">
        {[
          {
            region: "North India",
            cities: "Delhi NCR, Noida, Ghaziabad, Ludhiana, Chandigarh, Jaipur",
          },
          {
            region: "West India",
            cities: "Mumbai, Pune, Ahmedabad, Surat, Vadodara, Nagpur",
          },
          {
            region: "South India",
            cities: "Chennai, Bengaluru, Hyderabad, Coimbatore, Kochi",
          },
          {
            region: "East India",
            cities: "Kolkata, Howrah, Jamshedpur, Ranchi, Bhubaneswar",
          },
          {
            region: "Central India",
            cities: "Bhopal, Indore, Raipur, Jabalpur",
          },
          {
            region: "North-East India",
            cities: "Guwahati and other connected regional destinations",
          },
        ].map((item, index) => (
          <li
            key={index}
            className="flex items-start gap-3 py-1.5 border-b border-slate-100 hover:border-[#F28C28]/40 transition-colors duration-200"
          >
           
            <span>
              <strong className="text-[#102A43]">{item.region}:</strong> {item.cities}
            </span>
          </li>
        ))}
      </ul>
    </div>
  </div>
</section>

<section className="w-full bg-white pt-0 pb-16 md:pb-20">
  {/* Banner Image */}
  <div className="w-full px-4 md:px-6 lg:px-8 mb-10 md:mb-12">
    <div className="relative w-full h-56 md:h-80 lg:h-96  overflow-hidden shadow-sm">
      <Image
        src="/imahetrack/bnaerbg.png"
        alt="Door-to-Door Domestic Rail Logistics"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
    </div>
  </div>

  <div className="w-full max-w-8xl mx-auto px-6 md:px-12 lg:px-16">
    {/* Heading & Intro */}
    <div className="mb-10">
      <h2 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-2">
        Door-to-Door Domestic Rail Logistics
      </h2>
      <div className="w-16 h-1 bg-[#F28C28] rounded-full mb-4"></div>
      <p className="text-slate-700 text-base md:text-[17px] leading-[1.8]">
        Our integrated logistics approach connects railway transportation with road freight for convenient cargo movement.
      </p>
    </div>

    {/* 5 Steps */}
    <ol className="grid grid-cols-1 gap-y-6">
      {[
        {
          step: "1",
          title: "First-mile pickup",
          desc: "Cargo collection from factory, warehouse or supplier premises.",
        },
        {
          step: "2",
          title: "Cargo handling and loading",
          desc: "Coordination of packaging, loading and dispatch documentation.",
        },
        {
          step: "3",
          title: "Rail transportation",
          desc: "Movement through suitable railway terminals and freight routes.",
        },
        {
          step: "4",
          title: "Destination unloading",
          desc: "Coordination of unloading and cargo handling at the destination terminal.",
        },
        {
          step: "5",
          title: "Last-mile delivery",
          desc: "Road transportation to the consignee's warehouse, factory or delivery address.",
        },
      ].map((item, index) => (
        <li
          key={index}
          className="flex items-start   transition-colors duration-200"
        >
         
          <div className="leading-[1.7]">
            <h3 className="text-base md:text-lg font-bold text-[#102A43]">
              {item.title}
            </h3>
            <p className="text-slate-700 text-[15px] md:text-base mt-0.5">
              {item.desc}
            </p>
          </div>
        </li>
      ))}
    </ol>
  </div>
</section>

<section className="w-full bg-white pt-4 pb-16 md:pt-6 md:pb-20">
  <div className="w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-10">

    {/* Top Heading */}
    <div className="text-center mb-8">
      <h2 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-2">
        Benefits of Domestic Rail Freight
      </h2>
      <div className="w-20 h-1.5 bg-[#F28C28] mx-auto rounded-full"></div>
    </div>

    {/* Cards Grid - 5 Cards in 1 Row on Desktop */}
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {[
        {
          title: "Cost-Effective Transportation",
          desc: "Economical transportation options for suitable bulk and long-distance cargo movements.",
          img: "/warehouse/dj4.jpg",
        },
        {
          title: "Large Cargo Capacity",
          desc: "Suitable for transporting substantial quantities of goods and industrial materials.",
          img: "/warehouse/dj.jpg",
        },
        {
          title: "Environment-Friendly Logistics",
          desc: "Rail transportation can help reduce emissions per tonne-kilometre compared with road transportation.",
          img: "/warehouse/dj3.jpg",
        },
        {
          title: "Efficient Cargo Movement",
          desc: "Structured railway operations for planned transportation across major industrial corridors.",
          img: "/warehouse/dj1.jpg",
        },
        {
          title: "Integrated Logistics",
          desc: "Combined rail and road transportation for first-mile pickup and final-mile delivery.",
          img: "/warehouse/dj2.jpg",
        },
      ].map((item, index) => (
        <div
          key={index}
          className="group bg-white rounded-lg border border-slate-200 overflow-hidden shadow-xs hover:shadow-md hover:border-[#F28C28]/50 transition-all duration-300 flex flex-col"
        >
          <div className="relative w-full h-36 xl:h-40 overflow-hidden bg-slate-100">
            <Image
              src={item.img}
              alt={item.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 20vw"
              className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          <div className="p-4 flex-1 flex flex-col">
            <h3 className="text-[15px] font-bold text-[#102A43] mb-1.5 leading-snug">
              {item.title}
            </h3>
            <p className="text-slate-600 text-[13px] leading-relaxed">
              {item.desc}
            </p>
          </div>
        </div>
      ))}
    </div>

  </div>
</section>


<section className="w-full bg-white pt-4 pb-16 md:pt-6 md:pb-20">
  <div className="w-full max-w-8xl mx-auto px-6 md:px-12 lg:px-16">

    {/* ===== Rail Freight vs Road Freight ===== */}
    <div className="mb-14">
      <div className="mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-2">
          Rail Freight vs Road Freight
        </h2>
        <div className="w-16 h-1 bg-[#F28C28] rounded-full"></div>
      </div>

      <div className="overflow-x-auto bg-white rounded-sm shadow-sm border border-slate-200">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#102A43] text-white text-sm md:text-base">
              <th className="py-4 px-6 font-semibold tracking-wide">Parameter</th>
              <th className="py-4 px-6 font-semibold tracking-wide">Rail Freight</th>
              <th className="py-4 px-6 font-semibold tracking-wide">Road Freight</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-slate-800 text-sm md:text-base">
            {[
              { param: "Best suited for", rail: "Bulk and long-distance cargo", road: "Short and medium distances" },
              { param: "Cargo capacity", rail: "High, depending on wagon/rake", road: "Depends on vehicle" },
              { param: "Cost efficiency", rail: "Often attractive for large volumes", road: "Flexible for smaller shipments" },
              { param: "Connectivity", rail: "Railway terminals", road: "Door-to-door network" },
              { param: "Delivery", rail: "Subject to railway schedules", road: "Flexible routing" },
              { param: "Environmental impact", rail: "Generally lower per tonne-km", road: "Generally higher per tonne-km" },
            ].map((row, index) => (
              <tr
                key={index}
                className="odd:bg-white even:bg-slate-50/70 hover:bg-[#F28C28]/10 transition-colors duration-200"
              >
                <td className="py-3.5 px-6 font-semibold text-[#102A43] whitespace-nowrap">
                  {row.param}
                </td>
                <td className="py-3.5 px-6 text-slate-700">{row.rail}</td>
                <td className="py-3.5 px-6 text-slate-700">{row.road}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>

    {/* ===== Single Column Stack: Calculation + Documentation ===== */}
    <div className="grid grid-cols-1 gap-12">

      {/* How We Calculate */}
      <div>
        <div className="mb-4">
          <h2 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-2">
            How We Calculate Domestic Rail Freight
          </h2>
          <div className="w-16 h-1 bg-[#F28C28] rounded-full"></div>
        </div>

        <p className="text-slate-700 text-base md:text-[17px] leading-[1.8] mb-5">
          Domestic rail freight charges depend on several factors:
        </p>

        <ul className="space-y-3 text-slate-700 text-base md:text-[17px] leading-relaxed mb-6">
          {[
            "Origin and destination railway stations.",
            "Total cargo weight and commodity classification.",
            "Type of wagon or container required.",
            "Distance between loading and unloading stations.",
            "Full rake, mini rake, wagon-load or parcel requirements.",
            "Loading, unloading and terminal handling charges.",
            "First-mile and last-mile transportation.",
            "Applicable taxes, surcharges and other operational charges.",
          ].map((point, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="text-[#102A43] font-bold mt-0.5 shrink-0">▪</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <div className="bg-[#102A43] border-l-4 border-[#F28C28] p-5 rounded-r-lg shadow-sm">
          <p className="text-white text-[15px] md:text-base leading-relaxed">
            For an accurate quotation, customers should share the cargo details, pickup location, delivery location, commodity, total weight and shipment dimensions.
          </p>
        </div>
      </div>

      {/* Documentation Required */}
      <div>
        <div className="mb-4">
          <h2 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-2">
            Documentation Required
          </h2>
          <div className="w-16 h-1 bg-[#F28C28] rounded-full"></div>
        </div>

        <p className="text-slate-700 text-base md:text-[17px] leading-[1.8] mb-5">
          Depending on the commodity and transportation arrangement, the following documents may be required:
        </p>

        <ul className="space-y-3 text-slate-700 text-base md:text-[17px] leading-relaxed">
          {[
            "Tax invoice",
            "E-way bill, wherever applicable",
            "Packing list",
            "Consignor and consignee details",
            "Railway forwarding note / booking documentation",
            "Special permits or declarations, wherever required",
            "Insurance documents, if applicable",
          ].map((doc, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="text-[#102A43] font-bold text-lg leading-none mt-0.5 shrink-0">
                ✓
              </span>
              <span>{doc}</span>
            </li>
          ))}
        </ul>
      </div>

    </div>

  </div>
</section>


<section className="w-full bg-white pt-0 pb-16 md:pb-20">
  {/* Top Banner Image */}
  <div className="w-full px-4 md:px-6 lg:px-8 mb-10 md:mb-12">
    <div className="relative w-full h-56 md:h-80 lg:h-96  overflow-hidden shadow-sm">
      <Image
        src="/imahetrack/whyused.png"
        alt="Why Choose Continental Freight India Pvt. Ltd."
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
    </div>
  </div>

  {/* Content (Full Width) */}
  <div className="w-full max-w-8xl mx-auto px-6 md:px-12 lg:px-16 text-left">
    <div className="mb-6">
      <h2 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-2 leading-snug">
        Why Choose Continental Freight India Pvt. Ltd.?
      </h2>
      <div className="w-16 h-1 bg-[#F28C28] rounded-full mb-4"></div>
      <p className="text-slate-700 text-base md:text-[17px] leading-[1.8]">
        Continental Freight India Pvt. Ltd. focuses on providing dependable and coordinated domestic rail logistics solutions for manufacturers, exporters, importers, traders and industrial businesses.
      </p>
    </div>

    <p className="text-[#102A43] font-semibold text-base md:text-[17px] mb-4">
      Our service approach includes:
    </p>

    <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3.5 text-slate-700 text-base md:text-[17px] leading-relaxed">
      {[
        "Pan-India domestic rail freight coordination.",
        "Customized transportation solutions.",
        "Competitive freight quotation support.",
        "Rail and road multimodal connectivity.",
        "Cargo pickup and final delivery coordination.",
        "Shipment planning and operational support.",
        "Dedicated customer service and logistics coordination.",
      ].map((point, index) => (
        <li
          key={index}
          className="flex items-start gap-3 py-1 border-b border-slate-100 hover:border-[#F28C28]/40 transition-colors duration-200"
        >
          <span className="text-[#F28C28] font-bold text-lg leading-none mt-0.5 shrink-0">
            ✓
          </span>
          <span>{point}</span>
        </li>
      ))}
    </ul>
  </div>
</section>



      {/* 2. INTRO SECTION */}
    <section className="w-full bg-white pt-0 pb-4 md:pb-6">
  <div className="w-full max-w-8xl mx-auto px-6 md:px-12 lg:px-16">
    {/* Top Heading */}
    <div className="mb-3">
      <h2 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-1 leading-snug">
        International Rail Freight Services
      </h2>
      <p className="text-base md:text-lg font-semibold text-slate-700 mb-2">
        Nepal, Bangladesh &amp; Bhutan
      </p>
      <div className="w-16 h-1 bg-[#F28C28] rounded-full"></div>
    </div>

    {/* Content */}
    <div className="text-[#526477] text-base md:text-[17px] leading-[1.7] text-justify">
      <p>
        India’s cross-border rail freight network mainly connects with <strong className="text-[#102A43]">Nepal</strong> and <strong className="text-[#102A43]">Bangladesh</strong>. Rail connectivity with <strong className="text-[#102A43]">Bhutan</strong> and Myanmar is still under development, with several projects in the planning and construction stages. During 2025–2026, India focused on improving existing rail connections, strengthening cross-border cargo movement, and reducing delays caused by cargo transfers at border points.
      </p>
    </div>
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
     
<section className="w-full pt-4 pb-10 px-2 md:px-6 bg-white">
  <div className="w-full max-w-8xl mx-auto">
    
    {/* Heading Center Align */}
    <div className="text-center mb-8">
      <h2 className="text-2xl md:text-3xl font-bold text-[#102A43]">
        Other Neighbouring Countries
      </h2>
      <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mt-4 max-w-3xl mx-auto">
        Here is the India & Neighbouring Countries Rail Freight Corridor Network Map (November 2026).
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
      
      {/* Bhutan Card */}
      <div className="bg-white rounded-sm shadow-md border border-gray-100 overflow-hidden flex flex-col hover:shadow-lg transition-shadow duration-300">
        <div className="relative w-full h-[220px]">
          <Image
            src="/unnamed.jpg" 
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
      <div className="bg-white rounded-md shadow-md border border-gray-100 overflow-hidden flex flex-col hover:shadow-lg transition-shadow duration-300">
        <div className="relative w-full h-[220px]">
          <Image
            src="/unnamed.webp" 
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
      <div className="bg-white rounded-md shadow-md border border-gray-100 overflow-hidden flex flex-col hover:shadow-lg transition-shadow duration-300">
        <div className="relative w-full h-[220px]">
          <Image
            src="/unnamed1.jpg" 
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