

"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function LCLContent() {
  const [activeStep, setActiveStep] = useState(1);
  return (
    <div className="w-full bg-white">
      {/* =========================================
          SECTION 1 (Top Image & Text)
      ========================================= */}
      <section className="w-full pt-10 pb-4 px-4 md:px-10 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          {/* HEADING */}
          <h2 className="w-full text-left text-xl md:text-2xl font-bold text-[#102A43] mb-2">
            LCL Sea Freight Services – Export & Import
          </h2>

          {/* OPTIONAL SMALL UNDERLINE ACCENT */}
          <div className="w-16 h-1 bg-[#F28C28] mt-2 mr-auto self-start"></div>
        </div>
      </section>



      <section className="w-full bg-white pt-4 pb-12 px-4 md:px-10 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col items-start">
          {/* LEFT CONTENT */}
          <div className="w-full max-w-4xl flex flex-col items-start">

            <h2 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-3">
              Less Than Container Load (LCL) – Smart, Economical &amp; Reliable Shipping
            </h2>
            <h3 className="text-lg md:text-xl font-medium text-[#102A43] mb-4">
              At Continental Freight India Pvt. Ltd
            </h3>

            <div className="text-black text-base md:text-[17px] leading-relaxed mb-6 text-left">
              <p className="mb-4">
                we offer comprehensive Less than Container Load (LCL) sea freight services for both export and import shipments worldwide.
                Our LCL services provide a cost-effective and flexible shipping solution for businesses that do not require a full shipping container. We consolidate your cargo with shipments from other customers, allowing you to pay only for the space your cargo occupies.
                We work with a worldwide network of shipping partners and consolidation agents to provide competitive freight costs, reliable transit schedules and complete logistics support from pickup to final delivery
              </p>


            </div>

          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 3 (Cards & Workflow)
      ========================================= */}
      <section className="w-full bg-[#FFFFFF] pt-0 pb-8 md:pb-12 px-4 md:px-10">
        <div className="max-w-7xl mx-auto text-[#526477] text-base md:text-[17px] leading-relaxed text-left sm:text-justify space-y-8">

          {/* --- LCL BLOG CARDS --- */}
          <div>
            <div className="w-16 h-1.5 bg-[#102A43] mb-4"></div>
            <h1 className="text-3xl md:text-4xl font-bold text-[#102A43] mb-6 text-left">
              Types of LCL Shipments We Handle
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-4 mb-10">
              <div className="bg-white rounded-sm shadow-sm overflow-hidden border border-gray-100">
                <div className="relative w-full h-48">
                  <Image src="/fclblog.jpeg" alt="Cost-effective shipping" fill className="object-cover" />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-[#102A43] mb-2">General Cargo LCL</h3>
                  <p className="text-sm text-[#526477]">Cartons, boxes, pallets, machinery parts, consumer products, industrial goods and commercial cargo</p>
                </div>
              </div>

              <div className="bg-white rounded-sm shadow-sm overflow-hidden border border-gray-100">
                <div className="relative w-full h-48">
                  <Image src="/machineryargo.jpeg" alt="Ideal for small shipments" fill className="object-cover" />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-[#102A43] mb-2">Industrial & Machinery Cargo</h3>
                  <p className="text-sm text-[#526477]">Engineering goods, machine parts, automotive components, tools, equipment and spare parts.</p>
                </div>
              </div>

              <div className="bg-white rounded-sm shadow-sm overflow-hidden border border-gray-100">
                <div className="relative w-full h-48">
                  <Image src="/textile.jpeg" alt="Flexible shipping" fill className="object-cover" />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-[#102A43] mb-2">Textile & Garment Shipments</h3>
                  <p className="text-sm text-[#526477]">Fabrics, garments, apparel, footwear, accessories and textile products</p>
                </div>
              </div>

              <div className="bg-white rounded-sm shadow-sm overflow-hidden border border-gray-100">
                <div className="relative w-full h-48">
                  <Image src="/electricalgoods.jpeg" alt="International market access" fill className="object-cover" />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-[#102A43] mb-2">Electronics & Electrical Goods</h3>
                  <p className="text-sm text-[#526477]">Electronic equipment, electrical components, accessories and other approved commercial products</p>
                </div>
              </div>

              <div className="bg-white rounded-sm shadow-sm overflow-hidden border border-gray-100">
                <div className="relative w-full h-48">
                  <Image src="/ecomars/faltukaam.jpeg" alt="LCL cargo stuffing process" fill className="object-cover" />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-[#102A43] mb-2">Fragile & Special Cargo</h3>
                  <p className="text-sm text-[#526477]">Glassware, ceramics, furniture, wooden crates and sensitive cargo requiring special packing and handling</p>
                </div>
              </div>

              <Link href="/temperature-controlled-cargo">
                <div className="bg-white rounded-sm shadow-sm overflow-hidden border border-gray-200 cursor-pointer hover:shadow-md transition-shadow flex flex-col justify-between h-full">
                  <div>
                    <div className="relative w-full h-48">
                      <Image src="/cardgocard.png" alt="LCL Logistics" fill className="object-cover" />
                    </div>
                    <div className="p-5 pb-3">
                      <h3 className="text-lg font-bold text-[#102A43] mb-2">hazardous cargo</h3>
                      <p className="text-sm text-gray-700">
                        Eligible temperature-sensitive products requiring specialized consolidation and reefer handling, subject to route and carrier availability.
                      </p>
                    </div>
                  </div>
                  <div className="px-5 pb-5 mt-auto">
                    <span className="block w-full text-center px-4 py-2.5 text-xs font-semibold text-white bg[#102A43] rounded hover:bg-[#071537] transition-colors cursor-pointer">
                      More
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          </div>

          {/* =========================================
        NEW SECTION: Why Choose LCL Instead of FCL?
    ========================================= */}
          <div className="pt-2">
            <div className="w-16 h-1.5 bg-[#102A43] mb-4"></div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mb-4">
              Why Choose LCL Instead of FCL?
            </h2>
            <p className="text-base md:text-[17px] text-[#526477] mb-6 max-w-4xl">
              LCL is generally more economical when your cargo volume is too small to justify paying for an entire container.
            </p>

            {/* COMPARISON TABLE */}
            <div className="overflow-x-auto rounded-md border border-gray-200 shadow-sm mb-8">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#102A43] text-white">
                    <th className="px-4 md:px-6 py-3 md:py-4 text-sm md:text-base font-semibold">Comparison</th>
                    <th className="px-4 md:px-6 py-3 md:py-4 text-sm md:text-base font-semibold">LCL Shipping</th>
                    <th className="px-4 md:px-6 py-3 md:py-4 text-sm md:text-base font-semibold">FCL Shipping</th>
                  </tr>
                </thead>
                <tbody className="text-[#526477] text-sm md:text-base">
                  <tr className="border-b border-gray-200 bg-white">
                    <td className="px-4 md:px-6 py-3 md:py-4 font-semibold text-[#102A43]">Container space</td>
                    <td className="px-4 md:px-6 py-3 md:py-4">Shared</td>
                    <td className="px-4 md:px-6 py-3 md:py-4">Dedicated</td>
                  </tr>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <td className="px-4 md:px-6 py-3 md:py-4 font-semibold text-[#102A43]">Freight payment</td>
                    <td className="px-4 md:px-6 py-3 md:py-4">Based on chargeable cargo</td>
                    <td className="px-4 md:px-6 py-3 md:py-4">Full container rate</td>
                  </tr>
                  <tr className="border-b border-gray-200 bg-white">
                    <td className="px-4 md:px-6 py-3 md:py-4 font-semibold text-[#102A43]">Best suited for</td>
                    <td className="px-4 md:px-6 py-3 md:py-4">Small and medium shipments</td>
                    <td className="px-4 md:px-6 py-3 md:py-4">Large shipments</td>
                  </tr>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <td className="px-4 md:px-6 py-3 md:py-4 font-semibold text-[#102A43]">Minimum cargo</td>
                    <td className="px-4 md:px-6 py-3 md:py-4">Subject to minimum billing</td>
                    <td className="px-4 md:px-6 py-3 md:py-4">No need to share container</td>
                  </tr>
                  <tr className="border-b border-gray-200 bg-white">
                    <td className="px-4 md:px-6 py-3 md:py-4 font-semibold text-[#102A43]">Flexibility</td>
                    <td className="px-4 md:px-6 py-3 md:py-4">High for small consignments</td>
                    <td className="px-4 md:px-6 py-3 md:py-4">Best for bulk shipments</td>
                  </tr>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <td className="px-4 md:px-6 py-3 md:py-4 font-semibold text-[#102A43]">Handling</td>
                    <td className="px-4 md:px-6 py-3 md:py-4">Consolidation and deconsolidation</td>
                    <td className="px-4 md:px-6 py-3 md:py-4">Fewer cargo handling stages</td>
                  </tr>
                  <tr className="border-b border-gray-200 bg-white">
                    <td className="px-4 md:px-6 py-3 md:py-4 font-semibold text-[#102A43]">Cargo security</td>
                    <td className="px-4 md:px-6 py-3 md:py-4">Shared container</td>
                    <td className="px-4 md:px-6 py-3 md:py-4">Dedicated container</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 md:px-6 py-3 md:py-4 font-semibold text-[#102A43]">Cost advantage</td>
                    <td className="px-4 md:px-6 py-3 md:py-4">Smaller cargo volumes</td>
                    <td className="px-4 md:px-6 py-3 md:py-4">Larger cargo volumes</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* OUR RECOMMENDATION BOX */}
            <div className="bg-[#F0F7FD] p-5 md:p-6 mb-8">
              <p className="text-[#102A43] text-base md:text-[17px] leading-relaxed">
                <strong className="text-[#1677C8]">Our recommendation:</strong> Choose LCL for smaller shipments where you want to save freight costs. Choose FCL when your shipment volume is high, cargo requires dedicated container space or faster handling is important.
              </p>
            </div>

            {/* CONTACT CTA */}

          </div>

          {/* =========================================
        BENEFITS SECTION (unchanged content)
    ========================================= */}
          <div>
            {/* =========================================
          LCL vs FCL – Break-Even Point
      ========================================= */}
            <div className="w-16 h-1.5 bg-[#102A43] mb-4"></div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mb-6">
              LCL vs FCL – What Is the Break-Even Point?
            </h2>

            <div className="relative w-full h-[260px] sm:h-[380px] md:h-[480px] rounded-md overflow-hidden shadow-sm mb-8 bg-white">
              <Image
                src="/lclpcl.png"
                alt="LCL vs FCL break-even point"
                fill
                className="object-contain object-center"
                sizes="100vw"
              />
            </div>

            {/* INTRO PARAGRAPH */}
            <div className="text-[#526477] text-base md:text-[17px] leading-relaxed mb-8">
              <p className="mb-3">
                One of the most important factors when selecting sea freight is understanding the break-even point between LCL and FCL shipping.
              </p>
              <p>
                The break-even point is the cargo volume at which the total cost of LCL shipping becomes equal to the total cost of booking an FCL container.
              </p>
            </div>

            {/* TABLE HEADING */}
            <h3 className="text-xl md:text-2xl font-bold text-[#102A43] mb-4">
              Typical LCL and FCL volume guide
            </h3>

            {/* VOLUME GUIDE TABLE */}
            <div className="overflow-x-auto rounded-md border border-gray-200 shadow-sm mb-8">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#102A43] text-white">
                    <th className="px-4 md:px-6 py-3 md:py-4 text-sm md:text-base font-semibold">Cargo volume</th>
                    <th className="px-4 md:px-6 py-3 md:py-4 text-sm md:text-base font-semibold">Suggested shipping option</th>
                  </tr>
                </thead>
                <tbody className="text-[#526477] text-sm md:text-base">
                  <tr className="border-b border-gray-200 bg-white">
                    <td className="px-4 md:px-6 py-3 md:py-4 font-semibold text-[#102A43]">1–5 CBM</td>
                    <td className="px-4 md:px-6 py-3 md:py-4">LCL generally economical</td>
                  </tr>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <td className="px-4 md:px-6 py-3 md:py-4 font-semibold text-[#102A43]">5–10 CBM</td>
                    <td className="px-4 md:px-6 py-3 md:py-4">LCL generally preferred</td>
                  </tr>
                  <tr className="border-b border-gray-200 bg-white">
                    <td className="px-4 md:px-6 py-3 md:py-4 font-semibold text-[#102A43]">10–12 CBM</td>
                    <td className="px-4 md:px-6 py-3 md:py-4">Compare LCL and FCL rates</td>
                  </tr>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <td className="px-4 md:px-6 py-3 md:py-4 font-semibold text-[#102A43]">12–15 CBM</td>
                    <td className="px-4 md:px-6 py-3 md:py-4">Important break-even comparison zone</td>
                  </tr>
                  <tr className="border-b border-gray-200 bg-white">
                    <td className="px-4 md:px-6 py-3 md:py-4 font-semibold text-[#102A43]">15–20 CBM</td>
                    <td className="px-4 md:px-6 py-3 md:py-4">FCL may become economical</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 md:px-6 py-3 md:py-4 font-semibold text-[#102A43]">Above 20 CBM</td>
                    <td className="px-4 md:px-6 py-3 md:py-4">Compare 20 FT FCL rates</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* IMPORTANT NOTE BOX */}
            <div className="bg-[#102A43] p-5 md:p-6">
              <p className="text-white text-base md:text-[17px] leading-relaxed">
                <strong className="text-white">Important:</strong> The 12–15 CBM figure is an indicative industry rule of thumb, not a fixed international standard. Depending on the shipping route, cargo weight, origin and destination charges, the actual break-even point can be lower or higher.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

