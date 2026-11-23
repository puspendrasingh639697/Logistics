// File: app/components/Services.tsx

import { ArrowRight } from "lucide-react";

export default function Services() {
  return (
    <div className="w-full bg-white flex justify-center">
      {/* Container for the 3 columns */}
      <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-3">
        
        {/* Column 1: E-Quote */}
        <div className="bg-white p-16 flex flex-col items-center text-center transition-all duration-300 group/box hover:bg-blue-800">
          <h2 className="text-4xl font-bold mb-6 text-[#0a0f12] group-hover/box:text-white transition-colors">E-Quote</h2>
          <p className="text-lg text-gray-700 mb-8 leading-relaxed group-hover/box:text-gray-100 transition-colors">
            No need to wait, get a freight quote in a matter of minutes.
          </p>
          <button className="flex items-center gap-3 text-lg font-bold text-[#0a0f12] group-hover/box:text-white transition-colors group">
            Get a Quote
            <span className="bg-[#e5272c] text-white p-2 rounded-full transition-colors group-hover:bg-white group-hover:text-blue-800">
              <ArrowRight size={20} />
            </span>
          </button>
        </div>

        {/* Column 2: Schedules */}
        <div className="bg-white p-16 flex flex-col items-center text-center transition-all duration-300 group/box hover:bg-blue-800">
          <h2 className="text-4xl font-bold mb-6 text-[#0a0f12] group-hover/box:text-white transition-colors">Schedules</h2>
          <p className="text-lg text-gray-700 mb-8 leading-relaxed group-hover/box:text-gray-100 transition-colors">
            Stay ahead. Prepare and plan your next shipment and delivery.
          </p>
          <button className="flex items-center gap-3 text-lg font-bold text-[#0a0f12] group-hover/box:text-white transition-colors group">
            View Schedules
            <span className="bg-[#e5272c] text-white p-2 rounded-full transition-colors group-hover:bg-white group-hover:text-blue-800">
              <ArrowRight size={20} />
            </span>
          </button>
        </div>

        {/* Column 3: Offices */}
        <div className="bg-white p-16 flex flex-col items-center text-center transition-all duration-300 group/box hover:bg-blue-800">
          <h2 className="text-4xl font-bold mb-6 text-[#0a0f12] group-hover/box:text-white transition-colors">Offices</h2>
          <p className="text-lg text-gray-700 mb-8 leading-relaxed group-hover/box:text-gray-100 transition-colors">
            With more than 43 offices across 13 countries, we're ready to support you.
          </p>
          <button className="flex items-center gap-3 text-lg font-bold text-[#0a0f12] group-hover/box:text-white transition-colors group">
            Our Offices
            <span className="bg-[#e5272c] text-white p-2 rounded-full transition-colors group-hover:bg-white group-hover:text-blue-800">
              <ArrowRight size={20} />
            </span>
          </button>
        </div>

      </div>
    </div>
  );
}