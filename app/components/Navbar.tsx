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
//           ? "bg-blue-900/95 backdrop-blur-md border-b border-blue-800 shadow-lg" // Scroll hone par solid blue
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
//         <Link href="/contact" className="bg-red-600 text-white px-5 py-2.5 rounded-sm text-sm font-bold hover:bg-red-700 transition shadow-md uppercase tracking-wide">
//           Get a Quote
//         </Link>
//         <button className="hidden md:block bg-red-600 text-white px-5 py-2.5 rounded-sm text-sm font-bold hover:bg-red-800 transition border border-white/30 backdrop-blur-sm uppercase tracking-wide">
//           Track Cargo
//         </button>
//       </div>
//     </nav>
//   );
// }

// File: app/components/Navbar.tsx

"use client";

import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react"; 
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
    <nav 
      className={`fixed top-0 w-full z-50 py-4 px-6 md:px-10 flex items-center justify-between transition-all duration-300 ${
        scrolled || mobileMenuOpen
          ? "bg-blue-900/95 backdrop-blur-md border-b border-blue-800 shadow-lg" 
          : "bg-transparent border-transparent"
      }`}
    >
      
      {/* Logo Section */}
      <Link href="/" className="flex items-center space-x-3 z-50 relative">
        <div className="w-10 h-10 md:w-12 md:h-12 border-2 border-white rounded-full flex items-center justify-center text-lg md:text-xl font-bold italic bg-white/10 backdrop-blur-sm text-white">
          CF
        </div>
        <div className="flex flex-col leading-tight text-white">
          <span className="text-lg md:text-xl font-bold tracking-wider uppercase drop-shadow-md">Continental Freight</span>
          <span className="text-[10px] md:text-xs text-blue-100 font-semibold italic drop-shadow-sm">Beyond your expectation</span>
        </div>
      </Link>

      {/* Desktop Menu Items */}
      <ul className="hidden lg:flex items-center space-x-6 text-sm font-bold text-white">
        
        {/* SERVICES DROPDOWN (PDF Content) */}
        <li className="group relative flex items-center gap-1 cursor-pointer hover:text-blue-200 transition py-2">
          Services <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300" />
          
          <div className="absolute top-full left-0 mt-2 w-[320px] bg-white text-gray-800 rounded shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 grid grid-cols-1 py-2 border-t-4 border-red-600">
            <Link href="#" className="px-4 py-2 hover:bg-blue-50 hover:text-blue-800 transition text-sm font-medium border-b border-gray-100">International Freight Forwarding</Link>
            <Link href="#" className="px-4 py-2 hover:bg-blue-50 hover:text-blue-800 transition text-sm font-medium border-b border-gray-100">Project Logistics & Heavy ODC</Link>
            <Link href="#" className="px-4 py-2 hover:bg-blue-50 hover:text-blue-800 transition text-sm font-medium border-b border-gray-100">Customs Clearance & EXIM Support</Link>
            <Link href="#" className="px-4 py-2 hover:bg-blue-50 hover:text-blue-800 transition text-sm font-medium border-b border-gray-100">DGFT & Foreign Trade Consultancy</Link>
            <Link href="#" className="px-4 py-2 hover:bg-blue-50 hover:text-blue-800 transition text-sm font-medium border-b border-gray-100">Global Product Sourcing</Link>
            <Link href="#" className="px-4 py-2 hover:bg-blue-50 hover:text-blue-800 transition text-sm font-medium border-b border-gray-100">Domestic Logistics & Transportation</Link>
            <Link href="#" className="px-4 py-2 hover:bg-blue-50 hover:text-blue-800 transition text-sm font-medium">Special Express Delivery</Link>
          </div>
        </li>

        {/* INDUSTRIES DROPDOWN (PDF Content) */}
        <li className="group relative flex items-center gap-1 cursor-pointer hover:text-blue-200 transition py-2">
          Industries <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300" />
          
          <div className="absolute top-full left-0 mt-2 w-[280px] bg-white text-gray-800 rounded shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 grid grid-cols-1 py-2 border-t-4 border-red-600">
            <Link href="#" className="px-4 py-2 hover:bg-blue-50 hover:text-blue-800 transition text-sm font-medium border-b border-gray-100">Automobile & Components</Link>
            <Link href="#" className="px-4 py-2 hover:bg-blue-50 hover:text-blue-800 transition text-sm font-medium border-b border-gray-100">Electronics & Mobile Accessories</Link>
            <Link href="#" className="px-4 py-2 hover:bg-blue-50 hover:text-blue-800 transition text-sm font-medium border-b border-gray-100">Pharmaceuticals & Healthcare</Link>
            <Link href="#" className="px-4 py-2 hover:bg-blue-50 hover:text-blue-800 transition text-sm font-medium border-b border-gray-100">Steel & Construction Materials</Link>
            <Link href="#" className="px-4 py-2 hover:bg-blue-50 hover:text-blue-800 transition text-sm font-medium border-b border-gray-100">Food Processing & Spices</Link>
            <Link href="#" className="px-4 py-2 hover:bg-blue-50 hover:text-blue-800 transition text-sm font-medium">Industrial Machinery</Link>
          </div>
        </li>

        {/* ABOUT US DROPDOWN (PDF Content) */}
        <li className="group relative flex items-center gap-1 cursor-pointer hover:text-blue-200 transition py-2">
          About Us <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300" />
          
          <div className="absolute top-full left-0 mt-2 w-[220px] bg-white text-gray-800 rounded shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 flex flex-col py-2 border-t-4 border-red-600">
            <Link href="#" className="px-4 py-2 hover:bg-blue-50 hover:text-blue-800 transition text-sm font-medium border-b border-gray-100">Company Profile</Link>
            <Link href="#" className="px-4 py-2 hover:bg-blue-50 hover:text-blue-800 transition text-sm font-medium border-b border-gray-100">Vision & Mission</Link>
            <Link href="#" className="px-4 py-2 hover:bg-blue-50 hover:text-blue-800 transition text-sm font-medium border-b border-gray-100">Our Network</Link>
            <Link href="#" className="px-4 py-2 hover:bg-blue-50 hover:text-blue-800 transition text-sm font-medium">Why Choose Us</Link>
          </div>
        </li>

        {/* CONTACT */}
        <li className="cursor-pointer hover:text-blue-200 transition">
          <Link href="/contact">Contact</Link>
        </li>
      </ul>

      {/* Right Side Buttons (Desktop) */}
      <div className="hidden lg:flex items-center space-x-3">
        <Link href="/contact" className="bg-red-600 text-white px-5 py-2 rounded-sm text-sm font-bold hover:bg-red-700 transition shadow-md uppercase tracking-wide">
          Get a Quote
        </Link>
        <Link href="/contact" className="hidden md:block bg-white/10 text-white px-5 py-2 rounded-sm text-sm font-bold hover:bg-white/20 transition border border-white/30 backdrop-blur-sm uppercase tracking-wide">
          Track Cargo
        </Link>
      </div>

      {/* Mobile Menu Icon */}
      <button 
        className="lg:hidden text-white z-50 relative p-2"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Menu Content */}
      <div className={`lg:hidden fixed inset-0 bg-blue-950/98 backdrop-blur-lg z-40 flex flex-col pt-24 px-6 transition-transform duration-300 ${
        mobileMenuOpen ? "translate-x-0" : "translate-x-full"
      }`}>
        <div className="flex flex-col space-y-4 text-white text-lg font-medium overflow-y-auto pb-10">
          
          <div className="border-b border-white/10 pb-2">
            <p className="font-bold text-xl mb-2 text-blue-300">Services</p>
            <div className="flex flex-col space-y-2 text-base pl-2 text-gray-300">
              <Link href="#" onClick={() => setMobileMenuOpen(false)}>International Freight Forwarding</Link>
              <Link href="#" onClick={() => setMobileMenuOpen(false)}>Project Logistics & Heavy ODC</Link>
              <Link href="#" onClick={() => setMobileMenuOpen(false)}>Customs Clearance & EXIM</Link>
              <Link href="#" onClick={() => setMobileMenuOpen(false)}>DGFT & Foreign Trade</Link>
              <Link href="#" onClick={() => setMobileMenuOpen(false)}>Domestic Logistics</Link>
            </div>
          </div>

          <div className="border-b border-white/10 pb-2">
            <p className="font-bold text-xl mb-2 text-blue-300">Industries</p>
            <div className="flex flex-col space-y-2 text-base pl-2 text-gray-300">
              <Link href="#" onClick={() => setMobileMenuOpen(false)}>Automobile & Components</Link>
              <Link href="#" onClick={() => setMobileMenuOpen(false)}>Electronics</Link>
              <Link href="#" onClick={() => setMobileMenuOpen(false)}>Pharmaceuticals</Link>
            </div>
          </div>

          <div className="border-b border-white/10 pb-2">
            <p className="font-bold text-xl mb-2 text-blue-300">About Us</p>
            <div className="flex flex-col space-y-2 text-base pl-2 text-gray-300">
              <Link href="#" onClick={() => setMobileMenuOpen(false)}>Company Profile</Link>
              <Link href="#" onClick={() => setMobileMenuOpen(false)}>Vision & Mission</Link>
              <Link href="#" onClick={() => setMobileMenuOpen(false)}>Our Network</Link>
            </div>
          </div>

          <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="hover:text-blue-300 pt-2">
            Contact
          </Link>

          <Link 
            href="/contact" 
            onClick={() => setMobileMenuOpen(false)}
            className="mt-6 bg-red-600 text-white text-center px-6 py-3 rounded-sm font-bold uppercase tracking-wide hover:bg-red-700"
          >
            Get a Quote
          </Link>
        </div>
      </div>
    </nav>
  );
}