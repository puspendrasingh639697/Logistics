// File: app/components/About.tsx

import Image from "next/image";
import { ArrowRight } from "lucide-react"; 

export default function About() {
  return (
    <div className="w-full bg-white py-16 px-8 md:px-20 relative z-20">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start gap-12">
        
        {/* Left Side: Text Content */}
        <div className="w-full lg:w-1/2 flex flex-col pt-4">
          
          <h2 className="text-4xl md:text-5xl font-bold text-blue-800 mb-6 tracking-tight">
            About Us
          </h2>
          
          <h3 className="text-xl md:text-3xl font-bold text-blue-800 mb-6">
            Global Transport. Local people.
          </h3>
          
          <div className="text-gray-700 text-lg leading-relaxed space-y-6 mb-10 text-justify">
            {/* Pehla Paragraph */}
            <p>
              Continental Freight India Pvt Ltd. is a logistics, freight forwarding, Custom Clearance and foreign trade solutions company focused on helping businesses manage domestic and international cargo movements. We aim to simplify global trade through coordinated logistics, project cargo management, import-export support, DGFT related consultancy assistance, product sourcing, international procurement and supply chain solutions.
            </p>
            
            {/* Doosra Paragraph (Alag kiya hai) */}
            <p>
              From identifying suppliers and coordinating purchases to arranging freight, supporting trade documentation and managing delivery coordination, our objective is to provide businesses with a dependable, single-window logistics and trade support partner.
            </p>
          </div>

          {/* Read More Button */}
          <button className="flex items-center gap-3 text-lg font-bold text-blue-800 group w-fit">
            Read More
            <span className="bg-blue-800 text-white p-2 rounded-full transition-colors group-hover:bg-blue-600">
              <ArrowRight size={20} />
            </span>
          </button>

        </div>

        {/* Right Side: Image */}
        <div className="w-full lg:w-1/2 relative h-[400px] md:h-[500px] rounded-lg overflow-hidden shadow-xl">
          <Image
            src="/aboutpage.png" 
            alt="About Us - Continental Freight"
            fill
            sizes="(max-width: 768px) 100vw, 50vw" // Warning hatane ke liye sizes prop add kiya
            className="object-cover object-center"
          />
        </div>

      </div>
    </div>
  );
}