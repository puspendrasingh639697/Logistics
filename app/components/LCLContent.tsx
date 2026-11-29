// File: app/components/LCLContent.tsx

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function LCLContent() {
  return (
    <div className="w-full bg-white">
      
      {/* =====================================================================
          1. TOP BANNER
    

      {/* =====================================================================
          2. UNDERSTANDING LCL (Image + Text)
      ===================================================================== */}
      <section className="w-full py-16 md:py-24 px-6 md:px-16 lg:px-24 bg-white ">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-medium text-[#102A43] mb-12 md:mb-16">
            Understanding LCL Shipment
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
            <div className="relative w-full aspect-[4/3] flex justify-center lg:justify-start">
              <Image
                src="/shipimages.png"
                alt="LCL Container Shipment"
                width={600}
                height={450}
                className="object-contain object-center w-full h-auto"
                priority
              />
            </div>

            <div className="w-full">
              <p className="text-black text-base md:text-[17px] leading-[1.8] text-justify">
                Less than Container Load shipping — commonly known as LCL — is an international ocean freight service where multiple shippers' cargo is consolidated into a single shared container, with each shipper paying only for the space their goods occupy. LCL is the most cost-effective ocean freight solution for shipments under 15 CBM, giving small and medium-sized businesses access to global shipping lanes without the cost commitment of booking a full container. At Continental Freight India Pvt. Ltd., we manage end-to-end LCL shipping across the UAE, India, Saudi Arabia, and key international markets — from origin pickup and CFS consolidation through to customs clearance and last-mile delivery at destination.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. WELCOME / MEETING SECTION (meet.png)
      ===================================================================== */}
      <section className="w-full bg-white py-20 px-6 md:px-16 lg:px-24 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          <div className="w-full lg:w-1/2 flex flex-col items-start">
            <div className="w-16 h-1.5 bg-[#1677C8] mb-8"></div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mb-4">
              Welcome to Continental Freight
            </h2>
            <h3 className="text-lg md:text-xl font-medium text-[#102A43] mb-6">
              Your Less than Container Load Shipping Partner
            </h3>
            <p className="text-black text-base md:text-[17px] leading-relaxed mb-8 text-justify">
              With dedicated CFS facilities at major gateway ports, fixed weekly sailing schedules, and Continental Freight's end-to-end supply chain visibility platform, we give your LCL shipments the speed, reliability, and transparency of a full-service logistics partner. Whether you are shipping from India, Europe, the USA, or China to the UAE — or managing outbound exports from the Gulf — our <span className="text-[#1677C8] font-semibold">LCL network</span> connects you to every major trade lane with a single point of contact from origin to delivery.
            </p>
            <Link 
              href="/contact" 
              className="bg-[#F28C28] hover:bg-[#d87a20] text-white px-8 py-3.5 rounded-sm font-bold text-sm transition-colors duration-300 uppercase tracking-wide shadow-md"
            >
              Contact Us
            </Link>
          </div>

          <div className="w-full lg:w-1/2 relative flex justify-center lg:justify-end mt-10 lg:mt-0">
            <div className="absolute top-0 right-0 w-[90%] h-full  z-0 translate-x-4 -translate-y-4 sm:translate-x-6 sm:-translate-y-6"></div>
            <div className="relative z-10 w-full max-w-[500px] h-[400px] sm:h-[500px] ">
              <Image
                src="/welcome.jpeg"
                alt="Business meeting"
                fill
                className="object-cover object-center"
              />
            </div>
          </div>

        </div>
      </section>

      {/* =====================================================================
          4. LONG SCROLLABLE CONTENT
      ===================================================================== */}
      <section className="w-full bg-[#FFFFFF] py-16 md:py-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto text-[#526477] text-base md:text-[17px] leading-[1.8] text-left sm:text-justify space-y-12">
          
          <div>
            <div className="w-16 h-1.5 bg-[#1677C8] mb-6"></div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mb-6">When to Use LCL Shipping</h2>
            <p className="mb-4 text-black">
              Choosing between LCL and <span className="text-[#1677C8] cursor-pointer hover:underline">FCL</span> comes down to one primary factor: the volume of your cargo.
            </p>
            <p className="mb-4 text-black">
              As a general rule, LCL is the right choice when your shipment is under <strong className="text-black">15 cubic metres (CBM)</strong> or weighs less than 10,000 kg. At this volume, booking an entire container makes little financial sense — you would be paying for space your cargo simply doesn’t need.
            </p>
            <p className="mb-4">LCL works particularly well when you:</p>
            <ul className="list-disc pl-6 space-y-2 mb-6 text-black">
              <li>Have regular smaller orders that don’t justify a full container</li>
              <li>Are testing a new market and want to ship a sample or pilot quantity without the commitment of an FCL booking</li>
              <li>Need to ship overflow cargo on top of an existing FCL shipment</li>
              <li>Want to reduce inventory holding costs by shipping more frequently in smaller quantities rather than large consolidated loads</li>
              <li>Are an SME looking to access global shipping lanes without the volume requirements of full container shipping</li>
            </ul>
            <p className="mb-4 text-black">
              If your shipment is borderline — say, between 12 and 15 CBM — our team will run both LCL and FCL quotes side by side so you can make a decision based on actual cost, not guesswork.
            </p>
          </div>

          <div>
            <div className="w-16 h-1.5 bg-[#1677C8] mb-6"></div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mb-6">How LCL Shipping Works: The Consolidation Process</h2>
            <p className="mb-4  text-black">
              LCL shipping works by combining cargo from multiple shippers heading to the same destination into a single container. This process — known as consolidation at origin and deconsolidation at destination — is what makes LCL cost-effective for smaller shipments.
            </p>
            <p className="mb-4 text-black">Here is what happens to your cargo at every stage:</p>
            
            <div className="space-y-4 mb-4  text-black">
              <p><strong className="text-[#102A43]">1. Cargo Pickup & Delivery to Origin CFS:</strong> Your cargo is collected from your warehouse or factory and transported to a Container Freight Station (CFS) at the origin port. At Continental Freight, we operate dedicated CFS facilities at all major gateway ports, giving us direct control over the handling of your goods from the moment they arrive.</p>
              <p><strong className="text-[#102A43]">2. Cargo Receiving & Inspection:</strong> At the origin CFS, your shipment is received, weighed, and measured. The dimensions and weight are verified against your packing list. Cargo is inspected for packaging integrity before consolidation — poorly packed goods are flagged at this stage to prevent damage in transit.</p>
              <p><strong className="text-[#102A43]">3. Consolidation & Container Stuffing:</strong> Your cargo is consolidated with other compatible shipments heading to the same destination port. Our team manages the stuffing sequence to ensure cargo is loaded securely, weight is distributed evenly, and each shipper’s goods are clearly separated and labelled. Once the container is full, it is sealed.</p>
              <p><strong className="text-[#102A43]">4. Export Customs & Port Handling:</strong> The sealed container moves to the port, where our team handles export customs clearance and submission of the shipping bill. Once customs approves, the container is handed to the carrier and loaded onto the vessel.</p>
              <p><strong className="text-[#102A43]">5. Ocean Transit:</strong> Your container sails on a fixed weekly schedule to the destination port. Through our real-time tracking platform, you can monitor your shipment’s position and estimated arrival at any point during transit — no need to chase updates from your forwarder.</p>
              <p><strong className="text-[#102A43]">6. Destination CFS & Deconsolidation:</strong> On arrival, the container is offloaded and transported to the destination CFS. Here, deconsolidation takes place — the container is unstuffed and each shipper’s cargo is separated, identified, and staged for individual customs clearance. This stage typically adds 2–4 days compared to an FCL shipment, which is the primary transit time trade-off with LCL.</p>
              <p><strong className="text-[#102A43]">7. Import Customs Clearance:</strong> Our destination team files the necessary import documents on your behalf — Bill of Entry, customs declarations, tariff classification, and duty payment coordination. We manage liaison with port authorities to minimise dwell time and avoid unnecessary storage charges.</p>
              <p><strong className="text-[#102A43]">8. Last-Mile Delivery:</strong> Once your cargo clears customs, it is released from the CFS and delivered to your warehouse or final address. Our door-to-door LCL service means you have a single point of contact from origin pickup to final delivery — no need to coordinate between multiple vendors.</p>
            </div>
          </div>

          <div>
            <div className="w-16 h-1.5 bg-[#1677C8] mb-6"></div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mb-6">How LCL Freight Rates Are Calculated</h2>
            <p className="mb-4 text-black">
              LCL pricing is based on the space your cargo occupies in the shared container, not the total container cost. This is what makes it cost-effective for smaller shipments — you only pay for what you use.
            </p>
            <p className="mb-4 text-black">
              <strong className="text-[#102A43]">The core pricing unit is CBM (cubic metre).</strong> Your freight rate is quoted per CBM, and the total chargeable volume is calculated based on whichever is greater — the actual volume of your cargo or its dimensional weight equivalent.
            </p>
            <p className="mb-4 text-black">A typical LCL freight quote includes the following components:</p>
            
            <div className="mb-4  text-black">
              <strong className="text-[#102A43] block mb-2">Origin charges</strong>
              <ul className="list-disc pl-6 space-y-1 text-black">
                <li>Pickup from your warehouse or factory</li>
                <li>CFS receiving and cargo handling fee</li>
                <li>Container stuffing / consolidation charge</li>
                <li>Export customs documentation</li>
              </ul>
            </div>

            <div className="mb-4">
              <strong className="text-[#102A43] block mb-2">Ocean freight</strong>
              <ul className="list-disc pl-6 space-y-1 text-black">
                <li>The per-CBM rate for the sea journey between origin and destination port</li>
                <li>This varies by trade lane, carrier, and season — peak shipping periods (typically Q3–Q4) see higher rates</li>
              </ul>
            </div>

            <div className="mb-4">
              <strong className="text-[#102A43] block mb-2">Destination charges</strong>
              <ul className="list-disc pl-6 space-y-1 text-black">
                <li>Destination CFS handling and deconsolidation fee</li>
                <li>Import customs clearance</li>
                <li>Inland delivery to your final address</li>
              </ul>
            </div>

            <div className="mb-4">
              <strong className="text-[#102A43] block">Additional charges to be aware of</strong>
              <ul className="list-disc pl-6 space-y-1 text-black">
                <li>Demurrage: charged if a loaded container remains at the port beyond the allowed free days</li>
                <li>Detention: charged if the container is held outside the port after unpacking beyond the free period</li>
                <li>Surcharges: port congestion surcharges, fuel adjustment factors (FAF), and peak season surcharges can apply depending on the route and timing</li>
              </ul>
            </div>
            
            <p className="mb-4  text-black">
              At Continental Freight, our E-Quote platform gives you a transparent, itemised LCL quote in minutes — so you know exactly what you are paying for before you commit.
            </p>
          </div>

          <div>
            <div className="w-16 h-1.5 bg-[#1677C8] mb-6"></div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mb-6">Consolidation & Deconsolidation: What It Means for Your Cargo</h2>
            <p className="mb-4  text-black">
              Two terms you will encounter frequently in LCL shipping are consolidation and deconsolidation. Understanding what they mean helps you plan your shipment timelines and packaging requirements accurately.
            </p>
            <p className="mb-4  text-black">
              <strong className="text-[#102A43]">Consolidation</strong> is the process of combining multiple smaller shipments from different shippers into a single full container at the origin CFS. Think of it as a shared ride for cargo — each shipper occupies the space their goods require, and the cost of the container is distributed proportionally.
            </p>
            <p className="mb-4  text-black">
              <strong className="text-[#102A43]">Deconsolidation</strong> is the reverse process at the destination. Once the container arrives and is offloaded at the destination CFS, it is opened and each shipper’s goods are separated, identified by their House Bill of Lading, and prepared for individual customs clearance and delivery.
            </p>
            <p className="mb-4  text-black">What this means for your cargo practically:</p>
            <ul className="list-disc pl-6 space-y-2 mb-4  text-black">
              <li>Your goods will be handled more times than in an FCL shipment — at stuffing and unstuffing — which is why proper packaging and labelling is critical for LCL</li>
              <li>Transit time includes 2–4 extra days on each end for consolidation and deconsolidation, compared to FCL</li>
              <li>Your shipment is always traceable via its own House Bill of Lading, separate from other shippers in the same container</li>
            </ul>
            <p className="mb-4  text-black">
              LCL transit times are slightly longer than FCL on the same route because of the additional time spent at origin and destination CFS facilities for consolidation and deconsolidation.
            </p>
          </div>

          <div>
            <div className="w-16 h-1.5 bg-[#1677C8] mb-6"></div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mb-6">LCL Shipping Documents Checklist</h2>
            <p className="mb-4  text-black">
              Every LCL shipment requires a specific set of documents for customs clearance at both origin and destination. Having these ready before your cargo reaches the CFS avoids delays and additional storage costs.
            </p>
            
            <strong className="text-[#102A43] block mb-2">Documents required for LCL export:</strong>
            <ul className="list-disc pl-6 space-y-2 mb-6  text-black">
              <li><strong className="text-[#102A43]">House Bill of Lading (HBL):</strong> Issued by your freight forwarder (Continental Freight), this is your cargo’s individual identity document within the shared container</li>
              <li><strong className="text-[#102A43]">Commercial Invoice:</strong> Issued by you (the seller), stating the declared value, description, and quantity of all goods</li>
              <li><strong className="text-[#102A43]">Packing List:</strong> Details the dimensions, weight, and number of cartons/packages — must match the Commercial Invoice exactly</li>
              <li><strong className="text-[#102A43]">Shipping Bill:</strong> Filed by your customs broker for export clearance at the origin port</li>
              <li><strong className="text-[#102A43]">Certificate of Origin:</strong> Required for certain commodities and destination countries for preferential duty treatment</li>
              <li><strong className="text-[#102A43]">Insurance Certificate:</strong> If cargo insurance has been arranged</li>
            </ul>

            <strong className="text-[#102A43] block mb-2">Additional documents depending on cargo type:</strong>
            <ul className="list-disc pl-6 space-y-2 mb-4  text-black">
              <li>Dangerous Goods Declaration (for hazardous materials)</li>
              <li>Phytosanitary Certificate (for agricultural products)</li>
              <li>Health Certificate (for food products)</li>
              <li>Technical specifications or test reports (for regulated products)</li>
            </ul>
            <p className="mb-4  text-black">
              Our team at Continental Freight reviews your documentation at the point of booking and flags any gaps before your cargo reaches the CFS — avoiding last-minute holds that cost time and money.
            </p>
          </div>

          <div>
            <div className="w-16 h-1.5 bg-[#1677C8] mb-6"></div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mb-6">Buyers Consolidation: Shipping from Multiple Suppliers in One Container</h2>
            <p className="mb-4  text-black">
              Buyers consolidation is a specific LCL arrangement designed for importers who source goods from multiple suppliers or factories — often across different cities or countries — and need to bring everything together into a single shipment.
            </p>
            <p className="mb-4  text-black">
              Instead of each supplier arranging their own separate shipment, your freight forwarder collects cargo from each origin point, consolidates everything at the origin CFS, and ships it as a single consolidated load to your destination. You receive one shipment, one set of documents, and one customs entry — rather than managing multiple inbound shipments simultaneously.
            </p>
            <p className="mb-4">Buyers consolidation works well when you:</p>
            <ul className="list-disc pl-6 space-y-2 mb-4  text-black">
              <li>Source from multiple manufacturers in the same country (e.g., three suppliers across different cities in India)</li>
              <li>Source from multiple countries and want shipments routed through a single hub before sailing to the UAE</li>
              <li>Want to reduce the administrative burden of tracking and clearing multiple separate shipments</li>
              <li>Need to optimise freight costs by combining smaller supplier quantities into a more cost-efficient consolidated load</li>
            </ul>
            <p className="mb-4  text-black">
              Continental Freight manages buyers consolidation from all our major origin markets — India, Germany, Italy, Belgium, UK, China, and the USA — coordinating pickups, documentation, and consolidation so you receive a single, seamless inbound shipment.
            </p>
          </div>

          <div>
            <div className="w-16 h-1.5 bg-[#1677C8] mb-6"></div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mb-6">LCL Shipping & Sustainability</h2>
            <p className="mb-4  text-black">Choosing LCL shipping is not just a commercial decision — it is also an environmentally responsible one.</p>
            <p className="mb-4">
              When cargo from multiple shippers fills a single container, the carbon footprint of that ocean journey is shared proportionally. Compared to running multiple partially-filled containers or diverting smaller shipments to air freight, LCL consolidation significantly reduces per-unit CO₂ emissions.
            </p>
            <p className="mb-4  text-black">
              Ocean freight is already the most carbon-efficient mode of international transport — producing a fraction of the emissions of air freight per tonne-kilometre. LCL takes this further by ensuring containers sail as full as possible, eliminating the wasted space and associated emissions that come with underutilised FCL bookings.
            </p>
            <p className="mb-4  text-black">
              At Continental Freight, sustainability is a core part of how we operate. Our LCL consolidation model is designed to maximise load efficiency at every sailing, and we continuously work with our carrier partners to optimise routing and reduce unnecessary transshipments.
            </p>
          </div>

          <div>
            <div className="w-16 h-1.5 bg-[#1677C8] mb-6"></div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#102A43] mb-6">The LCL Journey with Continental Freight</h2>
            <p className="mb-4  text-black">
              At Continental Freight, we understand the intricacies of international shipping and logistics, and we excel in providing specialized solutions. One of our key areas of expertise lies in LCL, which stands for Less than Container Load. LCL shipping represents a cornerstone of global commerce, and we are here to demystify its nuances and showcase how it can benefit your business.
            </p>
            
            <h3 className="text-xl font-bold text-[#102A43] mb-3 mt-8">Overcoming challenges with Continental Freight LCL service</h3>
            <p className="mb-4  text-black">
              While LCL shipping offers numerous advantages, it’s essential to address potential challenges. Cargo integrity is paramount, as different shipments share container space. Continental Freight ensures proper packaging and labelling to prevent any damage or confusion during transit. While LCL shipping can sometimes involve longer transit times compared to FCL, the flexibility and cost-efficiency we offer often outweigh these minor delays.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
}