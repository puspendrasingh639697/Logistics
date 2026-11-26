// // File: app/components/WhyChooseUs.tsx

// import { CheckCircle2 } from "lucide-react";

// export default function WhyChooseUs() {
//   const features = [
//     "Integrated logistics and foreign trade support",
//     "Domestic and international freight coordination",
//     "Project logistics and special cargo planning",
//     "DGFT and EXIM consultancy assistance",
//     "Product sourcing and procurement support",
//     "Express delivery options for eligible shipments",
//     "Customized solutions based on cargo and business requirements",
//     "Clear communication and customer-focused coordination"
//   ];

//   return (
//     // Background white kar diya
//     <div className="w-full bg-white py-20 px-8 md:px-20 relative overflow-hidden">
      
//       {/* Halki si blue decoration line top-right corner mein */}
//       <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-50 to-transparent pointer-events-none"></div>

//       <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 relative z-10">
        
//         {/* Left Side: Features */}
//         <div className="w-full lg:w-1/2">
//           {/* Heading color blue-800 */}
//           <h2 className="text-3xl md:text-4xl font-bold text-blue-800 mb-8 leading-tight uppercase">
//             Why Choose <br/> Continental Freight?
//           </h2>
//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6">
//             {features.map((feature, index) => (
//               <div key={index} className="flex items-start gap-3">
//                 <CheckCircle2 size={20} className="text-blue-800 shrink-0 mt-0.5" />
//                 {/* Text color dark gray/blue */}
//                 <span className="text-gray-700 text-sm leading-relaxed font-medium">{feature}</span>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Right Side: Our Commitment */}
//         {/* Box ko blue-50 background aur blue border diya hai */}
//         <div className="w-full lg:w-1/2  p-8 md:p-10">
//           <h2 className="text-2xl font-bold text-blue-800 mb-6 uppercase tracking-wider">
//             Our Commitment
//           </h2>
//           <p className="text-lg text-gray-700 leading-relaxed text-justify mb-4">
//             At Continental Freight India Pvt Ltd., we believe logistics is about more than moving cargo. It is about building trust, supporting business growth and connecting markets.
//           </p>
//           <p className="text-lg text-gray-700 leading-relaxed text-justify">
//             We are committed to coordinating practical, transparent and responsive solutions for our customers' logistics and foreign trade needs.
//           </p>
//         </div>

//       </div>
//     </div>
//   );
// }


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
    <div className="w-full bg-white py-20 px-8 md:px-20 relative overflow-hidden">
      
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-50 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* CENTERED HEADING */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-blue-800 mb-4 uppercase tracking-wide">
            Why Choose
          </h2>
          <div className="w-24 h-1 bg-blue-800 mx-auto rounded-full"></div>
        </div>

        <div className="flex flex-col lg:flex-row gap-16 items-start">
          
          {/* Left Side: Features */}
          <div className="w-full lg:w-1/2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-blue-800 shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm leading-relaxed font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: Our Commitment */}
          <div className="w-full lg:w-1/2 bg-blue-50 p-8 md:p-10 rounded-2xl border border-blue-200 shadow-sm">
            <h2 className="text-2xl font-bold text-blue-800 mb-6 uppercase tracking-wider">
              Our Commitment
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed text-justify mb-4">
              At Continental Freight India Pvt Ltd., we believe logistics is about more than moving cargo. It is about building trust, supporting business growth and connecting markets.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed text-justify">
              We are committed to coordinating practical, transparent and responsive solutions for our customers' logistics and foreign trade needs.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}