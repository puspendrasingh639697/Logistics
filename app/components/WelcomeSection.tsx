// File: app/components/WelcomeSection.tsx

import Image from "next/image";
import Link from "next/link";

export default function WelcomeSection() {
  return (
    <section className="w-full bg-white py-16 md:py-24 px-6 md:px-16 lg:px-24 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
        
        {/* LEFT SIDE: Text Content */}
        <div className="w-full lg:w-1/2 flex flex-col items-start">
          
          {/* Top Blue Line */}
          <div className="w-16 h-1.5 bg-[#1677C8] mb-8"></div>

          {/* Heading */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-[#102A43] mb-4">
            Welcome to Continental Freight
          </h2>
          <h3 className="text-lg md:text-xl font-medium text-[#102A43] mb-6">
            Your Less than Container Load Shipping Partner
          </h3>

          {/* Paragraph Text */}
          <p className="text-gray-600 text-base md:text-[17px] leading-relaxed mb-8 text-justify">
            With dedicated CFS facilities at major gateway ports, fixed weekly sailing schedules, and Continental Freight's end-to-end supply chain visibility platform, we give your LCL shipments the speed, reliability, and transparency of a full-service logistics partner. Whether you are shipping from India, Europe, the USA, or China to the UAE — or managing outbound exports from the Gulf — our <a href="#" className="text-[#1677C8] font-semibold hover:underline">LCL network</a> connects you to every major trade lane with a single point of contact from origin to delivery.
          </p>

          {/* Contact Button */}
          <Link 
            href="/contact" 
            className="bg-[#F28C28] hover:bg-red-700 text-white px-8 py-3 rounded-sm font-medium text-sm transition-colors duration-300"
          >
            Contact Us
          </Link>
        </div>

        {/* RIGHT SIDE: Stylized Image with Red Box */}
        <div className="w-full lg:w-1/2 relative flex justify-center lg:justify-end mt-10 lg:mt-0">
          {/* Red Background Box (Offset behind image) */}
          <div className="absolute top-0 right-0 w-[90%] h-full bg-[#102A43] z-0 translate-x-4 -translate-y-4 sm:translate-x-6 sm:-translate-y-6"></div>
          
          {/* Main Image */}
          <div className="relative z-10 w-full max-w-[500px] h-[400px] sm:h-[500px]">
            <Image
              src="/meet.png"
              alt="Business meeting"
              fill
              className="object-cover object-center"
            />
          </div>
        </div>

      </div>
    </section>
  );
}