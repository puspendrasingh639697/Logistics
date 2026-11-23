// File: app/components/About.tsx

import Image from "next/image";
import { ArrowRight } from "lucide-react"; // Read More ke liye icon

export default function About() {
  return (
    <div className="w-full bg-white py-16 px-8 md:px-20 relative z-20">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start gap-12">
        
        {/* Left Side: Text Content */}
        <div className="w-full lg:w-1/2 flex flex-col pt-4">
          
          {/* Heading - Blue Color aur thoda bada kiya hai */}
          <h2 className="text-4xl md:text-5xl font-bold text-blue-800 mb-6 tracking-tight">
            About us
          </h2>
          
          <h3 className="text-xl md:text-3xl font-bold text-blue-800 mb-6">
            Global Transport. Local people.
          </h3>
          
          <div className="text-black text-lg leading-relaxed space-y-6 mb-10">
            <p>
              We've grown a lot since we were established in 1988, expanding to
              over 43 offices in 13 countries, but one thing hasn't changed. We
              believe in our people. Our people help us provide a multitude of
              services to meet your business needs and deliver logistical services on
              time. That's why customers around the world rely on our expertise to
              manage their logistic needs every day.
            </p>
            <p>
              Pairing our people with innovative technology designed to add value to
              our customers' experience, we've built automated processes and an
              experienced team, and grown a stronger global network. All of this
              combined makes us one of the best integrated global logistics
              solutions companies in the world.
            </p>
          </div>

          {/* Read More Button (Screenshot ke mutabik) */}
          <button className="flex items-center gap-3 text-x font-bold text-blue-800 group w-fit">
            Read More
            <span className="bg-blue-800 text-white p-2 rounded-full transition-colors group-hover:bg-blue-600">
              <ArrowRight size={20} />
            </span>
          </button>

        </div>

        {/* Right Side: Image */}
        <div className="w-full lg:w-1/2 relative h-[500px] md:h-[600px]  overflow-hidden">
          <Image
            src="/aboutpage.png" 
            alt="About Us - Global Transport"
            fill
            className="object-cover object-center"
          />
        </div>

      </div>
    </div>
  );
}