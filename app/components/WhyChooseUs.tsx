// File: app/components/WhyChooseUs.tsx

import { CheckCircle2 } from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    "Integrated logistics and foreign trade support",
    "Domestic and international freight coordination",
    "Project logistics and special cargo planning",
    "DGFT and EXIM consultancy assistance",
    "Product sourcing and procurement support",
    "Express delivery options for eligible shipments",
    "Customized solutions based on cargo and business requirements",
    "Clear communication and customer-focused coordination"
  ];

  return (
    <div className="w-full bg-[#0a0f12] text-white py-20 px-8 md:px-20 relative overflow-hidden">
      
      {/* Background decoration lines (Optional) */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-900/20 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 relative z-10">
        
        {/* Left Side: Features */}
        <div className="w-full lg:w-1/2">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 leading-tight uppercase">
            Why Choose <br/> Continental Freight?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle2 size={20} className="text-[#e5272c] shrink-0 mt-0.5" />
                <span className="text-gray-300 text-sm leading-relaxed">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Our Commitment */}
        <div className="w-full lg:w-1/2 bg-white/5 p-8 md:p-10 rounded-2xl border border-white/10 backdrop-blur-sm">
          <h2 className="text-2xl font-bold text-white mb-6 uppercase tracking-wider text-blue-300">
            Our Commitment
          </h2>
          <p className="text-lg text-gray-300 leading-relaxed text-justify">
            At Continental Freight India Pvt Ltd., we believe logistics is about more than moving cargo. It is about building trust, supporting business growth and connecting markets.
          </p>
          <p className="text-lg text-gray-300 leading-relaxed mt-4 text-justify">
            We are committed to coordinating practical, transparent and responsive solutions for our customers' logistics and foreign trade needs.
          </p>
        </div>

      </div>
    </div>
  );
}