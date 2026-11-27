import React from 'react';

const LCLFAQ = () => {
  const faqs = [
    { q: "1. What is LCL Shipping?", a: "LCL stands for Less than Container Load. It is a shipping method where multiple shippers' cargo is consolidated into a single container, allowing you to pay only for the space your goods occupy." },
    { q: "2. How does LCL Shipping work?", a: "Your cargo is picked up, consolidated with other shipments at a warehouse (CFS), loaded into a shared container, shipped to the destination port, deconsolidated, and then delivered to the final destination." },
    { q: "3. What are the benefits of LCL Shipping?", a: "Key benefits include cost-efficiency for smaller shipments, flexibility, reduced inventory costs, and the ability to ship goods without waiting to fill a full container." },
    { q: "4. Is my cargo safe in an LCL shipment?", a: "Yes, cargo is professionally handled, properly packaged, and securely stowed in the container. Freight Systems ensures high safety standards throughout the process." },
    { q: "5. Is LCL shipping more expensive than FCL shipping?", a: "On a per-unit basis, LCL might seem slightly higher due to handling and consolidation costs. However, for smaller volumes, it is much cheaper than paying for an entire FCL container." },
    { q: "6. How can I get a quote for my LCL shipment?", a: "You can request a quote through our website by clicking the 'Request a Quote' button or by contacting our sales team directly with your cargo details." },
    { q: "7. What is a Bill of Lading (BOL)?", a: "A Bill of Lading is a legal document issued by the carrier to the shipper. It serves as a receipt of goods, a contract of carriage, and a document of title." },
    { q: "8. What is the difference between demurrage and detention charges?", a: "Demurrage applies when containers stay at the port/terminal beyond the free time. Detention applies when containers are kept outside the port (e.g., at your warehouse) beyond the allowed free time." },
    { q: "9. What are the main benefits of using LCL services to or from the UAE?", a: "LCL offers cost-effective access to UAE markets for smaller businesses, frequent sailing schedules, and reduced warehousing needs." },
    { q: "10. Which countries can I ship LCL cargo from to the UAE? From which all countries does Freight Systems export LCL cargo to UAE?", a: "We offer LCL services from major global markets including India, China, USA, Europe, and Southeast Asia to the UAE, and vice versa." },
    { q: "11. Does Freight Systems provide customs services in UAE for LCL shipments?", a: "Yes, we provide comprehensive customs clearance services in the UAE to ensure your LCL cargo clears smoothly and quickly." },
    { q: "12. Can I track my LCL shipment to or from the UAE?", a: "Yes, you can track your shipment in real-time using our digital platform, Frescon, providing end-to-end visibility." },
    { q: "13. Can Freight Systems arrange door-to-door delivery for LCL shipments to or from the UAE?", a: "Absolutely. We offer full door-to-door logistics solutions, handling everything from pickup at origin to final delivery at destination." },
    { q: "14. Does Freight Systems provide warehousing and storage options in the UAE for imported and exported goods?", a: "Yes, we have dedicated CFS (Container Freight Stations) and warehousing facilities in the UAE to store and handle your goods safely." },
    { q: "15. What is the total warehousing storage area in Freight Systems UAE facilities?", a: "We have extensive storage facilities. Please contact our local UAE team for specific details regarding capacity and available space." },
    { q: "16. What type of cargo consolidation services do you offer in major export markets like Germany, India, and the USA?", a: "We offer buyers' consolidation, where we collect goods from multiple suppliers, consolidate them at our origin CFS, and ship them as one combined load." },
    { q: "17. How does Freight Systems LCL work?", a: "We seamlessly merge multiple LCL shipments into one container, optimizing space and cost, ensuring smooth logistics from origin to destination." }
  ];

  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4 md:px-8 max-w-[1200px]">
        
        {/* Section Heading - Font weight aur size tune kiya hai */}
        <h2 className="text-[28px] font-medium text-gray-800 mb-6">
          FAQs
        </h2>

        {/* Accordion List Container */}
        <div className="flex flex-col border border-gray-200 bg-white">
          {faqs.map((faq, index) => (
            <details 
              key={index} 
              className="group border-b border-gray-200 last:border-b-0"
            >
              {/* Question Row */}
              <summary className="flex items-center justify-between w-full p-4 cursor-pointer bg-white list-none [&::-webkit-details-marker]:hidden select-none">
                
                {/* Left Side: Red Plus Icon and Question Text */}
                <div className="flex items-center gap-3">
                  {/* Plus Icon - Reference image mein red color ka plus hai */}
                  <span className="text-red-600 flex-shrink-0 transition-transform duration-300 group-open:rotate-45">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                  </span>
                  
                  <span className="text-[15px] font-medium text-gray-800 leading-snug">
                    {faq.q}
                  </span>
                </div>

              </summary>
              
              {/* Answer Content (Hidden by default) */}
              <div className="px-11 pb-4 pt-1 text-gray-600 text-[15px] leading-relaxed bg-white">
                {faq.a}
              </div>
            </details>
          ))}
        </div>

      </div>
    </section>
  );
};

export default LCLFAQ;