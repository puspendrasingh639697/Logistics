// File: app/components/ContactSection.tsx

import { Building2, MapPin, Mail, Globe, Monitor } from "lucide-react";

export default function ContactSection() {
  const contactData = [
    { label: "Company", value: "Continental Freight India Pvt Ltd.", icon: <Building2 size={18} /> },
    { label: "Address", value: "B-121, Block B, Sector 2, Noida, Uttar Pradesh, India", icon: <MapPin size={18} /> },
    { label: "Email", value: "info@Continentalfreightind.com", icon: <Mail size={18} /> },
    { label: "Existing Company Website", value: "www.Continentalfreightindia.com", icon: <Globe size={18} /> },
    { label: "New Website", value: "To be developed for Continental Freight India Pvt Ltd", icon: <Monitor size={18} /> },
  ];

  return (
    <div className="w-full bg-white py-20 px-8 md:px-20">
      <div className="max-w-5xl mx-auto">
        
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-[#0a1a3a] mb-8 uppercase tracking-wide">
          Contact Us
        </h2>

        {/* Table Container */}
        <div className="border border-gray-200 rounded-sm overflow-hidden mb-12 shadow-sm">
          
          {/* Table Header */}
          <div className="grid grid-cols-1 md:grid-cols-3 bg-[#0a1a3a] text-white font-semibold">
            <div className="p-4 border-b md:border-b-0 md:border-r border-gray-700">Particulars</div>
            <div className="p-4 md:col-span-2">Information</div>
          </div>

          {/* Table Rows */}
          {contactData.map((item, index) => (
            <div 
              key={index} 
              className={`grid grid-cols-1 md:grid-cols-3 border-b border-gray-200 last:border-b-0 ${
                index % 2 === 0 ? "bg-white" : "bg-gray-50"
              }`}
            >
              {/* Label Column */}
              <div className="p-4 md:border-r border-gray-200 font-semibold text-gray-800 flex items-center gap-2">
                <span className="text-blue-700">{item.icon}</span>
                {item.label}
              </div>
              
              {/* Value Column */}
              <div className="p-4 md:col-span-2 text-gray-600">
                {item.label === "Email" ? (
                  <a href={`mailto:${item.value}`} className="text-blue-600 hover:underline">
                    {item.value}
                  </a>
                ) : item.label === "Existing Company Website" ? (
                  <a href={`https://${item.value}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                    {item.value}
                  </a>
                ) : (
                  item.value
                )}
              </div>
            </div>
          ))}

        </div>

        {/* Bottom Tagline (Red Text) */}
        <div className="text-center mt-12">
          <h3 className="text-2xl md:text-3xl font-bold text-[#0a1a3a] mb-2">
            Continental Freight India Pvt Ltd.
          </h3>
          <p className="text-lg md:text-xl font-bold text-[#e5272c]">
            Your Cargo. Our Commitment. Your Business, Our Priority.
          </p>
        </div>

      </div>
    </div>
  );
}