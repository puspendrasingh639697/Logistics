import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function CustomsCompliancePage() {
  return (
    <div className="w-full bg-white font-sans text-[#102A43]">
      
      {/* 1. HERO BANNER SECTION */}
      <section className="w-full relative pt-20 md:pt-24 bg-[#102A43]">
        <div className="relative w-full h-auto flex justify-center">
          <Image
            src="/compliance/complainbaner.png"
            alt="Customs Compliance Banner"
            width={1920}
            height={600}
            className="w-full h-auto object-contain" 
            priority
          />
        </div>
      </section>

      {/* 2. MAIN CONTENT SECTION */}
      <section className="w-full py-16 md:py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-5xl mx-auto">
          
          {/* Main Heading */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#102A43] mb-4">
            CUSTOMS, DGFT & FTA SERVICES
          </h1>
          <h2 className="text-xl md:text-2xl font-semibold text-slate-600 mb-8">
            Complete Import & Export Compliance Solutions
          </h2>

          {/* Intro Paragraphs */}
          <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-6 text-justify">
            <strong className="text-[#102A43]">Continental Freight India Pvt. Ltd.</strong> provides comprehensive Customs Clearance, DGFT Consultancy and Free Trade Agreement (FTA) services to support importers and exporters in India. Our objective is to simplify international trade procedures, ensure regulatory compliance, reduce customs-related costs and help businesses maximise the benefits available under India's Foreign Trade Policy.
          </p>
          <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-12 text-justify">
            With our expertise in international freight forwarding, customs documentation and export-import procedures, we assist businesses from documentation and regulatory approvals to customs clearance and duty benefits.
          </p>

          <div className="space-y-16">
            
            {/* 1. CUSTOMS CLEARANCE SERVICES */}
            <div>
              <div className="flex items-center gap-3 mb-6 border-b border-gray-200 pb-3">
                <div className="w-2 h-8 bg-[#1677C8] rounded-sm"></div>
                <h3 className="text-2xl md:text-3xl font-bold text-[#102A43]">
                  1. CUSTOMS CLEARANCE SERVICES
                </h3>
              </div>
              <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-6 text-justify">
                We provide professional customs clearance assistance for import and export shipments through major Indian seaports, airports and inland container depots (ICDs).
              </p>
              <h4 className="text-lg font-bold text-[#102A43] mb-4">Our Customs Services Include:</h4>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  "Import Customs Clearance",
                  "Export Customs Clearance",
                  "Import and Export Documentation",
                  "Bill of Entry and Shipping Bill Processing",
                  "HS Code Classification and Customs Duty Assessment",
                  "Customs Duty Calculation and Advisory",
                  "Examination and Assessment Coordination",
                  "Customs Queries and Compliance Assistance",
                  "FSSAI, ADC, BIS and other regulatory clearance coordination, where applicable",
                  "Bond and Bank Guarantee Documentation Support",
                  "Project Cargo and Special Cargo Customs Clearance",
                  "Door-to-Door Import and Export Logistics Coordination"
                ].map((item, index) => (
                  <li key={index} className="flex items-start text-[#526477] text-sm md:text-base">
                    <span className="text-[#1677C8] mr-2 font-bold">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* 2. DGFT CONSULTANCY & SERVICES */}
            <div>
              <div className="flex items-center gap-3 mb-6 border-b border-gray-200 pb-3">
                <div className="w-2 h-8 bg-[#1677C8] rounded-sm"></div>
                <h3 className="text-2xl md:text-3xl font-bold text-[#102A43]">
                  2. DGFT CONSULTANCY & SERVICES
                </h3>
              </div>
              <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-6 text-justify">
                We assist manufacturers, merchant exporters, importers and exporters with DGFT registrations, <span className="font-semibold text-slate-700">authorizations</span> and export promotion schemes under India's Foreign Trade Policy.
              </p>
              <h4 className="text-lg font-bold text-[#102A43] mb-4">Our DGFT Services Include:</h4>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                {[
                  "Import Export Code (IEC) Registration",
                  "IEC Modification and Annual Confirmation",
                  "RCMC Registration and Renewal Assistance",
                  "Advance Authorisation Scheme",
                  "EPCG Scheme (Export Promotion Capital Goods)",
                  "RoDTEP Scheme Registration and Claim Assistance",
                  "RoSCTL Scheme Assistance",
                  "Duty Drawback Assistance",
                  "DFIA (Duty Free Import Authorisation)",
                  "Export Obligation Monitoring and Redemption",
                  "DGFT Authorisation Application and Amendments",
                  "Certificate of Origin Assistance",
                  "SION Norms and Export-Import Policy Guidance",
                  "DGFT Online Application and Documentation Support"
                ].map((item, index) => (
                  <li key={index} className="flex items-start text-[#526477] text-sm md:text-base">
                    <span className="text-[#1677C8] mr-2 font-bold">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="bg-slate-50 border-l-4 border-[#102A43] p-5 rounded-r-lg">
                <p className="text-slate-700 text-sm md:text-base leading-relaxed">
                  <strong className="text-[#102A43]">Our Objective:</strong> To help exporters and importers identify applicable government benefits, complete documentation correctly and minimise the risk of losing eligible export incentives.
                </p>
              </div>
            </div>

            {/* 3. FREE TRADE AGREEMENT (FTA) SERVICES */}
            <div>
              <div className="flex items-center gap-3 mb-6 border-b border-gray-200 pb-3">
                <div className="w-2 h-8 bg-[#1677C8] rounded-sm"></div>
                <h3 className="text-2xl md:text-3xl font-bold text-[#102A43]">
                  3. FREE TRADE AGREEMENT (FTA) SERVICES
                </h3>
              </div>
              <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-4 text-justify">
                Free Trade Agreements provide opportunities for Indian importers and exporters to reduce or eliminate customs duties when trading with eligible partner countries, subject to applicable Rules of Origin.
              </p>
              <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-6 text-justify">
                Continental Freight India Pvt. Ltd. assists businesses in understanding and utilizing FTA benefits to improve international trade competitiveness.
              </p>
              
              <h4 className="text-lg font-bold text-[#102A43] mb-4">Our FTA Services Include:</h4>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
                {[
                  "FTA Benefit Assessment for Import and Export Shipments",
                  "Preferential Customs Duty Advisory",
                  "Rules of Origin Verification Assistance",
                  "Certificate of Origin (COO) Documentation Support",
                  "Preferential Certificate of Origin Assistance",
                  "HS Code and Country-wise FTA Benefit Identification",
                  "Import Duty Savings Analysis",
                  "FTA Documentation and Compliance Assistance",
                  "Trade Agreement Eligibility Assessment",
                  "Support for Origin-related Documentation and Declarations"
                ].map((item, index) => (
                  <li key={index} className="flex items-start text-[#526477] text-sm md:text-base">
                    <span className="text-[#1677C8] mr-2 font-bold">✓</span>
                    {item}
                  </li>
                ))}
              </ul>

              <h4 className="text-lg font-bold text-[#102A43] mb-4">Major Trade Agreements We Can Assist With:</h4>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                {[
                  "India–UAE CEPA",
                  "India–Australia ECTA",
                  "India–Japan CEPA",
                  "India–South Korea CEPA",
                  "India–ASEAN Trade in Goods Agreement",
                  "India–SAFTA",
                  "India–Singapore CECA",
                  "India–Malaysia CECA",
                  "India–Mauritius CECPA",
                  "India–EFTA TEPA"
                ].map((item, index) => (
                  <li key={index} className="flex items-start text-[#526477] text-sm md:text-base">
                    <span className="text-[#1677C8] mr-2 font-bold">•</span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-slate-500 text-sm italic">
                *FTA benefits depend on the applicable agreement, product classification, Rules of Origin and prescribed documentation.
              </p>
            </div>

            {/* 4. EXPORT INCENTIVES & DUTY BENEFIT CONSULTANCY */}
            <div>
              <div className="flex items-center gap-3 mb-6 border-b border-gray-200 pb-3">
                <div className="w-2 h-8 bg-[#1677C8] rounded-sm"></div>
                <h3 className="text-2xl md:text-3xl font-bold text-[#102A43]">
                  4. EXPORT INCENTIVES & DUTY BENEFIT CONSULTANCY
                </h3>
              </div>
              <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-6 text-justify">
                We help exporters identify applicable export promotion schemes and duty remission opportunities to improve their export profitability.
              </p>
              <h4 className="text-lg font-bold text-[#102A43] mb-4">Our assistance covers:</h4>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  "RoDTEP Benefits",
                  "Duty Drawback Benefits",
                  "Advance Authorisation",
                  "EPCG Authorisation",
                  "RoSCTL Benefits for Eligible Textile Exports",
                  "Export Obligation Tracking",
                  "Export Incentive Documentation",
                  "Duty Savings and Benefits Assessment"
                ].map((item, index) => (
                  <li key={index} className="flex items-start text-[#526477] text-sm md:text-base">
                    <span className="text-[#1677C8] mr-2 font-bold">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* WHY CHOOSE US */}
            <div>
              <div className="flex items-center gap-3 mb-6 border-b border-gray-200 pb-3">
                <div className="w-2 h-8 bg-[#1677C8] rounded-sm"></div>
                <h3 className="text-2xl md:text-3xl font-bold text-[#102A43]">
                  WHY CHOOSE CONTINENTAL FREIGHT INDIA PVT. LTD.?
                </h3>
              </div>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  "Complete Customs, DGFT and FTA Support Under One Roof",
                  "Experienced Import-Export Documentation Assistance",
                  "Cost-effective International Trade Solutions",
                  "Regulatory Compliance and Documentation Support",
                  "Assistance with Government Authorizations and Export Incentives",
                  "Import Duty Optimisation Through Applicable FTA Benefits",
                  "Integrated Freight Forwarding and Customs Clearance Solutions",
                  "Worldwide Freight Forwarding Network",
                  "End-to-End Import and Export Logistics Support"
                ].map((item, index) => (
                  <li key={index} className="flex items-start text-[#526477] text-sm md:text-base">
                    <span className="text-[#1677C8] mr-2 font-bold">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* OUR COMMITMENT */}
            <div>
              <div className="flex items-center gap-3 mb-6 border-b border-gray-200 pb-3">
                <div className="w-2 h-8 bg-[#1677C8] rounded-sm"></div>
                <h3 className="text-2xl md:text-3xl font-bold text-[#102A43]">
                  OUR COMMITMENT
                </h3>
              </div>
              <p className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-4 text-justify">
                At Continental Freight India Pvt. Ltd., we believe international trade should be simple, transparent and cost-effective. We work to help businesses navigate customs procedures, understand DGFT regulations, utilize eligible government export benefits and take advantage of preferential trade agreements.
              </p>
              <p className="text-[#102A43] font-bold text-lg md:text-xl leading-relaxed text-justify">
                Your Trusted Partner for Customs Clearance, DGFT Consultancy, FTA Benefits and International Freight Forwarding.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. SUGGESTED IMAGES SECTION */}
      <section className="w-full bg-slate-50 py-16 md:py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mb-10 text-center">
            Our Compliance Services
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Customs Clearance", img: "/compliance/complain1.jpg" },
              { title: "DGFT Consultancy", img: "/compliance/complain2.jpg" },
              { title: "FTA & Certificate of Origin", img: "/compliance/complain3.jpg" },
              { title: "Global Trade Solutions", img: "/compliance/complain.jpg" }
            ].map((item, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 flex flex-col">
                <div className="relative w-full h-48">
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                </div>
                <div className="p-5 text-center flex-1 flex items-center justify-center">
                  <h3 className="text-lg font-bold text-[#102A43] leading-snug">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CONTACT US SECTION (Bottom) */}
      <section className="w-full bg-[#102A43] py-16 md:py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 uppercase tracking-wide">
            CONTACT US
          </h2>
          <p className="text-white/80 text-base md:text-lg leading-relaxed mb-6 max-w-2xl mx-auto">
            Looking for professional Customs, DGFT or FTA assistance for your import-export business?
          </p>
          <p className="text-white font-semibold text-lg mb-8 max-w-2xl mx-auto">
            Contact Continental Freight India Pvt. Ltd. today for reliable, efficient and cost-effective international trade solutions.
          </p>
          <Link 
            href="/contact"
            className="inline-block bg-[#F28C28] hover:bg-[#d87a20] text-white px-10 py-4 rounded-md font-bold text-base transition-colors duration-300 uppercase tracking-wide shadow-lg"
          >
            Get in Touch
          </Link>
        </div>
      </section>

    </div>
  );
}