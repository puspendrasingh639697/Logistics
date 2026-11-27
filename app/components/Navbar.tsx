// // File: app/components/Navbar.tsx

// "use client";

// import Link from "next/link";
// import { ChevronDown } from "lucide-react"; 
// import { useState, useEffect } from "react";

// export default function Navbar() {
//   const [scrolled, setScrolled] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       if (window.scrollY > 50) {
//         setScrolled(true);
//       } else {
//         setScrolled(false);
//       }
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <nav 
//       className={`fixed top-0 w-full z-50 py-4 px-6 md:px-10 flex items-center justify-between transition-all duration-300 ${
//         scrolled 
//           ? "bg-[#102A43] backdrop-blur-md  shadow-lg" // Scroll hone par solid blue
//           : "bg-transparent border-transparent" // Jab upar ho toh transparent
//       }`}
//     >
      
//       {/* Logo Section */}
//       <Link href="/" className="flex items-center space-x-3">
//         <div className="w-12 h-12 border-2 border-white rounded-full flex items-center justify-center text-xl font-bold italic bg-white/10 backdrop-blur-sm">
//           CF
//         </div>
//         <div className="flex flex-col leading-tight text-white">
//           <span className="text-xl font-bold tracking-wider uppercase drop-shadow-md">Continental Freight</span>
//           <span className="text-xs text-blue-100 font-semibold italic drop-shadow-sm">Beyond your expectation</span>
//         </div>
//       </Link>

//       {/* Menu Items */}
//       <ul className="hidden lg:flex items-center space-x-6 text-sm font-bold text-white">
        
//         {/* SERVICES DROPDOWN (PDF ke hisaab se) */}
//         <li className="group relative flex items-center gap-1 cursor-pointer hover:text-blue-200 transition py-2">
//           Services <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300" />
          
//           <div className="absolute top-full left-0 mt-2 w-[320px] bg-white text-gray-800 rounded shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 grid grid-cols-1 py-2 border-t-4 border-red-600">
//             <Link href="#" className="px-4 py-2 hover:bg-blue-50 hover:text-blue-800 transition text-sm font-medium border-b border-gray-100">International Freight Forwarding</Link>
//             <Link href="#" className="px-4 py-2 hover:bg-blue-50 hover:text-blue-800 transition text-sm font-medium border-b border-gray-100">Project Logistics & Heavy ODC</Link>
//             <Link href="#" className="px-4 py-2 hover:bg-blue-50 hover:text-blue-800 transition text-sm font-medium border-b border-gray-100">Customs Clearance & EXIM Support</Link>
//             <Link href="#" className="px-4 py-2 hover:bg-blue-50 hover:text-blue-800 transition text-sm font-medium border-b border-gray-100">DGFT & Foreign Trade Consultancy</Link>
//             <Link href="#" className="px-4 py-2 hover:bg-blue-50 hover:text-blue-800 transition text-sm font-medium border-b border-gray-100">Global Product Sourcing</Link>
//             <Link href="#" className="px-4 py-2 hover:bg-blue-50 hover:text-blue-800 transition text-sm font-medium border-b border-gray-100">Domestic Logistics & Transportation</Link>
//             <Link href="#" className="px-4 py-2 hover:bg-blue-50 hover:text-blue-800 transition text-sm font-medium">Special Express Delivery</Link>
//           </div>
//         </li>

//         {/* INDUSTRIES DROPDOWN (PDF ke hisaab se) */}
//         <li className="group relative flex items-center gap-1 cursor-pointer hover:text-blue-200 transition py-2">
//           Industries <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300" />
          
//           <div className="absolute top-full left-0 mt-2 w-[280px] bg-white text-gray-800 rounded shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 grid grid-cols-1 py-2 border-t-4 border-red-600">
//             <Link href="#" className="px-4 py-2 hover:bg-blue-50 hover:text-blue-800 transition text-sm font-medium border-b border-gray-100">Automobile & Components</Link>
//             <Link href="#" className="px-4 py-2 hover:bg-blue-50 hover:text-blue-800 transition text-sm font-medium border-b border-gray-100">Electronics & Mobile Accessories</Link>
//             <Link href="#" className="px-4 py-2 hover:bg-blue-50 hover:text-blue-800 transition text-sm font-medium border-b border-gray-100">Pharmaceuticals & Healthcare</Link>
//             <Link href="#" className="px-4 py-2 hover:bg-blue-50 hover:text-blue-800 transition text-sm font-medium border-b border-gray-100">Steel & Construction Materials</Link>
//             <Link href="#" className="px-4 py-2 hover:bg-blue-50 hover:text-blue-800 transition text-sm font-medium border-b border-gray-100">Food Processing & Spices</Link>
//             <Link href="#" className="px-4 py-2 hover:bg-blue-50 hover:text-blue-800 transition text-sm font-medium">Industrial Machinery</Link>
//           </div>
//         </li>

//         {/* ABOUT US DROPDOWN (Company info) */}
//         <li className="group relative flex items-center gap-1 cursor-pointer hover:text-blue-200 transition py-2">
//           About Us <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300" />
          
//           <div className="absolute top-full left-0 mt-2 w-[220px] bg-white text-gray-800 rounded shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 flex flex-col py-2 border-t-4 border-red-600">
//             <Link href="#" className="px-4 py-2 hover:bg-blue-50 hover:text-blue-800 transition text-sm font-medium border-b border-gray-100">Company Profile</Link>
//             <Link href="#" className="px-4 py-2 hover:bg-blue-50 hover:text-blue-800 transition text-sm font-medium border-b border-gray-100">Vision & Mission</Link>
//             <Link href="#" className="px-4 py-2 hover:bg-blue-50 hover:text-blue-800 transition text-sm font-medium border-b border-gray-100">Our Network</Link>
//             <Link href="#" className="px-4 py-2 hover:bg-blue-50 hover:text-blue-800 transition text-sm font-medium">Why Choose Us</Link>
//           </div>
//         </li>

//         {/* CONTACT */}
//         <li className="cursor-pointer hover:text-blue-200 transition">
//           <Link href="/contact">Contact</Link>
//         </li>
//       </ul>

//       {/* Buttons */}
//       <div className="flex items-center space-x-3">
//         <Link href="/contact" className="bg-[#F28C28] text-white px-5 py-2.5 rounded-sm text-sm font-bold hover:bg-red-700 transition shadow-md uppercase tracking-wide">
//           Get a Quote
//         </Link>
//         <button className="hidden md:block bg-[#F28C28] text-white px-5 py-2.5 rounded-sm text-sm font-bold hover:bg-red-800 transition border border-white/30 backdrop-blur-sm uppercase tracking-wide">
//           Track Cargo
//         </button>
//       </div>
//     </nav>
//   );
// }



// File: app/components/Navbar.tsx

"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react"; 
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 py-4 px-6 md:px-10 flex items-center justify-between transition-all duration-300 ${scrolled ? "bg-[#102A43] backdrop-blur-md shadow-lg" : "bg-transparent border-transparent"}`}>
      
      <Link href="/" className="flex items-center space-x-3">
        <div className="w-12 h-12 border-2 border-white rounded-full flex items-center justify-center text-xl font-bold italic bg-white/10 backdrop-blur-sm">
          CF
        </div>
        <div className="flex flex-col leading-tight text-white">
          <span className="text-xl font-bold tracking-wider uppercase drop-shadow-md">Continental Freight</span>
          <span className="text-xs text-blue-100 font-semibold italic drop-shadow-sm">Beyond your expectation</span>
        </div>
      </Link>

      <ul className="hidden lg:flex items-center space-x-6 text-sm font-bold text-white">
        
        {/* SERVICES DROPDOWN */}
        <li className="group relative flex items-center gap-1 cursor-pointer hover:text-blue-200 transition py-2">
          Services <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300" />
          
          <div className="absolute top-full left-0 mt-2 w-[320px] bg-white text-gray-800 rounded shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 grid grid-cols-1 py-2 border-t-4 border-[#F28C28]">
            <Link href="/services/international-freight-forwarding" className="px-4 py-2 hover:bg-blue-50 hover:text-[#102A43] transition text-sm font-medium border-b border-gray-100">International Freight Forwarding</Link>
            <Link href="/services/project-logistics" className="px-4 py-2 hover:bg-blue-50 hover:text-[#102A43] transition text-sm font-medium border-b border-gray-100">Project Logistics & Heavy ODC</Link>
            <Link href="/services/customs-clearance" className="px-4 py-2 hover:bg-blue-50 hover:text-[#102A43] transition text-sm font-medium border-b border-gray-100">Customs Clearance & EXIM Support</Link>
            <Link href="/services/dgft-consultancy" className="px-4 py-2 hover:bg-blue-50 hover:text-[#102A43] transition text-sm font-medium border-b border-gray-100">DGFT & Foreign Trade Consultancy</Link>
            <Link href="/services/product-sourcing" className="px-4 py-2 hover:bg-blue-50 hover:text-[#102A43] transition text-sm font-medium border-b border-gray-100">Global Product Sourcing</Link>
            <Link href="/services/domestic-logistics" className="px-4 py-2 hover:bg-blue-50 hover:text-[#102A43] transition text-sm font-medium border-b border-gray-100">Domestic Logistics & Transportation</Link>
            <Link href="/services/special-express" className="px-4 py-2 hover:bg-blue-50 hover:text-[#102A43] transition text-sm font-medium">Special Express Delivery</Link>
          </div>
        </li>

        {/* INDUSTRIES DROPDOWN */}
        <li className="group relative flex items-center gap-1 cursor-pointer hover:text-blue-200 transition py-2">
          Industries <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300" />
          
          <div className="absolute top-full left-0 mt-2 w-[280px] bg-white text-gray-800 rounded shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 grid grid-cols-1 py-2 border-t-4 border-[#F28C28]">
            <Link href="/industries/automobile" className="px-4 py-2 hover:bg-blue-50 hover:text-[#102A43] transition text-sm font-medium border-b border-gray-100">Automobile & Components</Link>
            <Link href="/industries/electronics" className="px-4 py-2 hover:bg-blue-50 hover:text-[#102A43] transition text-sm font-medium border-b border-gray-100">Electronics & Mobile Accessories</Link>
            <Link href="/industries/pharmaceuticals" className="px-4 py-2 hover:bg-blue-50 hover:text-[#102A43] transition text-sm font-medium border-b border-gray-100">Pharmaceuticals & Healthcare</Link>
            <Link href="/industries/steel" className="px-4 py-2 hover:bg-blue-50 hover:text-[#102A43] transition text-sm font-medium border-b border-gray-100">Steel & Construction Materials</Link>
            <Link href="/industries/food" className="px-4 py-2 hover:bg-blue-50 hover:text-[#102A43] transition text-sm font-medium border-b border-gray-100">Food Processing & Spices</Link>
            <Link href="/industries/machinery" className="px-4 py-2 hover:bg-blue-50 hover:text-[#102A43] transition text-sm font-medium">Industrial Machinery</Link>
          </div>
        </li>

        {/* ABOUT US DROPDOWN */}
        <li className="group relative flex items-center gap-1 cursor-pointer hover:text-blue-200 transition py-2">
          About Us <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300" />
          
          <div className="absolute top-full left-0 mt-2 w-[220px] bg-white text-gray-800 rounded shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 flex flex-col py-2 border-t-4 border-[#F28C28]">
            <Link href="/about/company-profile" className="px-4 py-2 hover:bg-blue-50 hover:text-[#102A43] transition text-sm font-medium border-b border-gray-100">Company Profile</Link>
            <Link href="/about/vision-mission" className="px-4 py-2 hover:bg-blue-50 hover:text-[#102A43] transition text-sm font-medium border-b border-gray-100">Vision & Mission</Link>
            <Link href="/about/network" className="px-4 py-2 hover:bg-blue-50 hover:text-[#102A43] transition text-sm font-medium border-b border-gray-100">Our Network</Link>
            <Link href="/about/why-choose-us" className="px-4 py-2 hover:bg-blue-50 hover:text-[#102A43] transition text-sm font-medium">Why Choose Us</Link>
          </div>
        </li>

        <li className="cursor-pointer hover:text-blue-200 transition">
          <Link href="/contact">Contact</Link>
        </li>
      </ul>

      <div className="flex items-center space-x-3">
        <Link href="/contact" className="bg-[#F28C28] text-white px-5 py-2.5 rounded-sm text-sm font-bold hover:bg-[#d87a20] transition shadow-md uppercase tracking-wide">
          Get a Quote
        </Link>
        <Link href="/tracking" className="hidden md:block bg-[#F28C28] text-white px-5 py-2.5 rounded-sm text-sm font-bold hover:bg-[#d87a20] transition border border-white/30 backdrop-blur-sm uppercase tracking-wide">
          Track Cargo
        </Link>
      </div>
    </nav>
  );
}