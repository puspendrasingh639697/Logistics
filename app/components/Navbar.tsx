



// "use client";

// import Link from "next/link";
// import Image from "next/image";
// import { ChevronDown, Menu, X } from "lucide-react";
// import { useState, useEffect } from "react";

// export default function Navbar() {
//   const [scrolled, setScrolled] = useState(false);
//   const [drawerOpen, setDrawerOpen] = useState(false);
//   const [openSection, setOpenSection] = useState<string | null>(null);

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

//   useEffect(() => {
//     if (drawerOpen) {
//       document.body.style.overflow = "hidden";
//     } else {
//       document.body.style.overflow = "";
//     }
//     return () => {
//       document.body.style.overflow = "";
//     };
//   }, [drawerOpen]);

//   const toggleSection = (name: string) => {
//     setOpenSection((prev) => (prev === name ? null : name));
//   };

//   const closeDrawer = () => {
//     setDrawerOpen(false);
//   };

//   return (
//     <>
//       <nav
//         className={`fixed top-0 w-full z-50 py-3 sm:py-4 px-3 sm:px-6 md:px-10 flex items-center justify-between gap-2 transition-all duration-300 ${scrolled
//           ? "bg-[#102A43] backdrop-blur-md shadow-lg"
//           : "bg-transparent border-transparent"
//           }`}
//       >
//       <Link href="/" className="flex items-center min-w-0">
//   {/* Logo Image */}
//   <div className="relative flex items-center h-10 sm:h-14">
//     <Image
//       src="/logo3.png" 
//       alt="Continental Freight Logo"
//       width={160} 
//       height={60}
//       className="w-auto h-full object-contain"
//       priority
//     />
//   </div>
// </Link>
//         {/* Desktop Nav */}
//         <ul className="hidden lg:flex items-center space-x-6 text-sm font-bold text-white shrink-0">
//           {/* SERVICES DROPDOWN */}
//           <li className="group relative flex items-center gap-1 cursor-pointer hover:text-blue-200 transition py-2">
//             Services{" "}
//             <ChevronDown
//               size={14}
//               className="group-hover:rotate-180 transition-transform duration-300"
//             />

//             <div className="absolute top-full left-0 mt-2 w-[320px] bg-white text-gray-800 rounded shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 grid grid-cols-1 py-2 border-t-4 border-[#F28C28]">
//               <Link
//                 href="/services/international-freight-forwarding"
//                 className="px-4 py-2 hover:bg-blue-50 hover:text-[#102A43] transition text-sm font-medium border-b border-gray-100"
//               >
//                 LCL Freight
//               </Link>
//               <Link
//                 href="/fcl/freight"
//                 className="px-4 py-2 hover:bg-blue-50 hover:text-[#102A43] transition text-sm font-medium border-b border-gray-100"
//               >
//                 FCL Freight
//               </Link>
//               <Link
//                 href="/air-freight"
//                 className="px-4 py-2 hover:bg-blue-50 hover:text-[#102A43] transition text-sm font-medium border-b border-gray-100"
//               >
//                 Air Freight
//               </Link>
//               <Link
//                 href="/road-freight"
//                 className="px-4 py-2 hover:bg-blue-50 hover:text-[#102A43] transition text-sm font-medium border-b border-gray-100"
//               >
//                 Road Freight
//               </Link>

//               <Link
//                 href="/multimodal"
//                 className="px-4 py-2 hover:bg-blue-50 hover:text-[#102A43] transition text-sm font-medium border-b border-gray-100"
//               >
//                 Multimodal Model
//               </Link>

//               <Link
//                 href="/rail-network"
//                 className="px-4 py-2 hover:bg-blue-50 hover:text-[#102A43] transition text-sm font-medium border-b border-gray-100"
//               >
//                 Rail Network
//               </Link>
//               <Link
//                 href="/customs-compliance"
//                 className="px-4 py-2 hover:bg-blue-50 hover:text-[#102A43] transition text-sm font-medium border-b border-gray-100"
//               >
//                 Customs & Compliance
//               </Link>

//               <Link
//                 href="/transportation-warehouse"
//                 className="px-4 py-2 hover:bg-blue-50 hover:text-[#102A43] transition text-sm font-medium border-b border-gray-100"
//               >
//                 Transportation and Warehouse
//               </Link>
//              <Link
//   href="/domestic-international"
//   className="px-4 py-2 hover:bg-blue-50 hover:text-[#102A43] transition text-sm font-medium border-b border-gray-100"
// >
//   Project Logistics
// </Link>
//               <Link
//                 href="/ecommerce-logistics"
//                 className="px-4 py-2 hover:bg-blue-50 hover:text-[#102A43] transition text-sm font-medium"
//               >
//                 E-Commerce Logistics
//               </Link>
//             </div>
//           </li>

//           <Link
//       href="/"
//       className="px-4 py-2 hover:bg-blue-50 hover:text-[#102A43] transition text-sm font-medium"
//     >
//       Home
//     </Link>

//         {/* ABOUT US - NORMAL LINK (No Dropdown) */}
// <li className="flex items-center py-2">
//   <Link 
//     href="/about/company-profile" 
//     className="flex items-center gap-1 cursor-pointer hover:text-blue-200 transition"
//   >
//     About Us
//   </Link>
// </li>

//           <li className="cursor-pointer hover:text-blue-200 transition">
//             <Link href="/contact">Contact Us</Link>
//           </li>
//         </ul>

//         {/* Right Actions + Mobile Drawer Button */}
//         <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
         
//           <Link
//             href="/contact"
//             className="hidden md:block bg-[#F28C28] text-white px-5 py-2.5 rounded-sm text-sm font-bold hover:bg-[#d87a20] transition border border-white/30 backdrop-blur-sm uppercase tracking-wide whitespace-nowrap"
//           >
//             Contact
//           </Link>

//           {/* Mobile/Tablet Right Drawer Trigger */}
//           <button
//             type="button"
//             onClick={() => setDrawerOpen(true)}
//             aria-label="Open Menu"
//             className="lg:hidden p-2 rounded-sm bg-[#102A43] text-white border border-white/25 hover:bg-[#071537] transition"
//           >
//             <Menu size={20} />
//           </button>
//         </div>
//       </nav>

//       {/* BACKDROP */}
//       <div
//         onClick={closeDrawer}
//         className={`fixed inset-0 z-[60] bg-black/60 backdrop-blur-xs transition-opacity duration-300 lg:hidden ${drawerOpen
//           ? "opacity-100 visible pointer-events-auto"
//           : "opacity-0 invisible pointer-events-none"
//           }`}
//       />

//       {/* RIGHT SLIDE-OVER DRAWER */}
//       <aside
//         className={`fixed top-0 right-0 h-full w-80 max-w-[85vw] z-[70] bg-[#102A43] text-white shadow-2xl border-l-4 border-[#F28C28] transform transition-transform duration-300 ease-in-out lg:hidden flex flex-col ${drawerOpen ? "translate-x-0" : "translate-x-full"
//           }`}
//       >
//         {/* Drawer Header */}
//         <div className="flex items-center justify-between px-5 py-4 border-b border-white/15">
//           <span className="text-base font-bold tracking-wider uppercase">
//             Menu
//           </span>
//           <button
//             type="button"
//             onClick={closeDrawer}
//             aria-label="Close Menu"
//             className="p-1.5 rounded-sm text-white hover:bg-white/10 transition"
//           >
//             <X size={22} />
//           </button>
//         </div>

//         {/* Drawer Content */}
//         <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3 text-sm font-semibold">
//           {/* Services Accordion */}
//           <div className="border-b border-white/10 pb-2">
//             <button
//               type="button"
//               onClick={() => toggleSection("services")}
//               className="w-full flex items-center justify-between py-2 text-left text-white hover:text-[#F28C28] transition"
//             >
//               <span>Services</span>
//               <ChevronDown
//                 size={16}
//                 className={`transition-transform duration-200 ${openSection === "services" ? "rotate-180" : ""
//                   }`}
//               />
//             </button>
//             {openSection === "services" && (
//               <div className="pl-3 pb-2 flex flex-col space-y-1.5 text-xs font-medium text-blue-100">
//                 <Link href="/services/international-freight-forwarding" onClick={closeDrawer} className="py-1 hover:text-[#F28C28]">
//                   LCL Freight
//                 </Link>
//                 <Link href="/fcl/freight" onClick={closeDrawer} className="py-1 hover:text-[#F28C28]">
//                   FCL Freight
//                 </Link>
//                 <Link href="/air-freight" onClick={closeDrawer} className="py-1 hover:text-[#F28C28]">
//                   Air Freight
//                 </Link>
//                 <Link href="/road-freight" onClick={closeDrawer} className="py-1 hover:text-[#F28C28]">
//                   Road Freight
//                 </Link>
//                 <Link href="/sea-air" onClick={closeDrawer} className="py-1 hover:text-[#F28C28]">
//                   Sea-Air Freight Services
//                 </Link>
//                 <Link href="/multimodal" onClick={closeDrawer} className="py-1 hover:text-[#F28C28]">
//                   Multimodal Model
//                 </Link>
//                 <Link href="/service" onClick={closeDrawer} className="py-1 hover:text-[#F28C28]">
//                   Our Services
//                 </Link>
//                 <Link href="/rail-network" onClick={closeDrawer} className="py-1 hover:text-[#F28C28]">
//                   Rail Network
//                 </Link>
//                 <Link href="/service" onClick={closeDrawer} className="py-1 hover:text-[#F28C28]">
//                   Customs &amp; Compliance
//                 </Link>
//                 <Link href="/service" onClick={closeDrawer} className="py-1 hover:text-[#F28C28]">
//                   Project Logistics
//                 </Link>
//                 <Link href="/ecommerce-logistics" onClick={closeDrawer} className="py-1 hover:text-[#F28C28]">
//                   E-Commerce Logistics
//                 </Link>
//               </div>
//             )}
//           </div>

//           {/* Industries Accordion */}
//           <div className="border-b border-white/10 pb-2">
//             <button
//               type="button"
//               onClick={() => toggleSection("industries")}
//               className="w-full flex items-center justify-between py-2 text-left text-white hover:text-[#F28C28] transition"
//             >
//               <span>Industries</span>
//               <ChevronDown
//                 size={16}
//                 className={`transition-transform duration-200 ${openSection === "industries" ? "rotate-180" : ""
//                   }`}
//               />
//             </button>
//             {openSection === "industries" && (
//               <div className="pl-3 pb-2 flex flex-col space-y-1.5 text-xs font-medium text-blue-100">
//                 <Link href="/industries/automobile" onClick={closeDrawer} className="py-1 hover:text-[#F28C28]">
//                   Automobile &amp; Components
//                 </Link>
//                 <Link href="/industries/electronics" onClick={closeDrawer} className="py-1 hover:text-[#F28C28]">
//                   Electronics &amp; Mobile Accessories
//                 </Link>
//                 <Link href="/industries/pharmaceuticals" onClick={closeDrawer} className="py-1 hover:text-[#F28C28]">
//                   Pharmaceuticals &amp; Healthcare
//                 </Link>
//                 <Link href="/industries/steel" onClick={closeDrawer} className="py-1 hover:text-[#F28C28]">
//                   Steel &amp; Construction Materials
//                 </Link>
//                 <Link href="/industries/food" onClick={closeDrawer} className="py-1 hover:text-[#F28C28]">
//                   Food Processing &amp; Spices
//                 </Link>
//                 <Link href="/industries/machinery" onClick={closeDrawer} className="py-1 hover:text-[#F28C28]">
//                   Industrial Machinery
//                 </Link>
//               </div>
//             )}
//           </div>

//           {/* About Us Accordion */}
//           <div className="border-b border-white/10 pb-2">
//             <button
//               type="button"
//               onClick={() => toggleSection("about")}
//               className="w-full flex items-center justify-between py-2 text-left text-white hover:text-[#F28C28] transition"
//             >
//               <span>About Us</span>
//               <ChevronDown
//                 size={16}
//                 className={`transition-transform duration-200 ${openSection === "about" ? "rotate-180" : ""
//                   }`}
//               />
//             </button>
//             {openSection === "about" && (
//               <div className="pl-3 pb-2 flex flex-col space-y-1.5 text-xs font-medium text-blue-100">
//                 <Link href="/about/company-profile" onClick={closeDrawer} className="py-1 hover:text-[#F28C28]">
//                   Company Profile
//                 </Link>
//                 <Link href="/about/vision-mission" onClick={closeDrawer} className="py-1 hover:text-[#F28C28]">
//                   Vision &amp; Mission
//                 </Link>
//                 <Link href="/about/network" onClick={closeDrawer} className="py-1 hover:text-[#F28C28]">
//                   Our Network
//                 </Link>
//                 <Link href="/about/why-choose-us" onClick={closeDrawer} className="py-1 hover:text-[#F28C28]">
//                   Why Choose Us
//                 </Link>
//               </div>
//             )}
//           </div>

//           {/* Contact Link */}
//           <div className="border-b border-white/10 pb-2">
//             <Link
//               href="/contact"
//               onClick={closeDrawer}
//               className="block py-2 text-white hover:text-[#F28C28] transition"
//             >
//               Contact
//             </Link>
//           </div>

//           {/* Drawer CTAs */}
//           <div className="pt-3 flex flex-col gap-2.5">
//             <Link
//               href="/contact"
//               onClick={closeDrawer}
//               className="w-full text-center bg-[#F28C28] text-white px-4 py-2.5 rounded-sm text-xs font-bold hover:bg-[#d87a20] transition uppercase tracking-wide"
//             >
//               Get a Quote
//             </Link>
//             <Link
//               href="/tracking"
//               onClick={closeDrawer}
//               className="w-full text-center bg-[#071537] text-white px-4 py-2.5 rounded-sm text-xs font-bold hover:bg-[#0a1d4a] transition border border-white/25 uppercase tracking-wide"
//             >
//               Track Cargo
//             </Link>
//           </div>
//         </div>
//       </aside>
//     </>
//   );
// }



"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>(null);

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

  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  const toggleSection = (name: string) => {
    setOpenSection((prev) => (prev === name ? null : name));
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 py-3 sm:py-4 px-3 sm:px-6 md:px-10 flex items-center justify-between gap-2 transition-all duration-300 ${
          scrolled
            ? "bg-[#102A43] backdrop-blur-md shadow-lg"
            : "bg-transparent border-transparent"
        }`}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center min-w-0">
          <div className="relative flex items-center h-10 sm:h-14">
            <Image
              src="/logo3.png"
              alt="Continental Freight Logo"
              width={160}
              height={60}
              className="w-auto h-full object-contain"
              priority
            />
          </div>
        </Link>

        {/* Desktop Nav - Sirf 4 Links */}
        <ul className="hidden lg:flex items-center space-x-6 text-sm font-bold text-white shrink-0">
          
          {/* 1. HOME */}
          <li className="cursor-pointer hover:text-blue-200 transition">
            <Link href="/">Home</Link>
          </li>

          {/* 2. ABOUT US */}
          <li className="cursor-pointer hover:text-blue-200 transition">
            <Link href="/about/company-profile">About Us</Link>
          </li>

          {/* 3. SERVICES DROPDOWN */}
          <li className="group relative flex items-center gap-1 cursor-pointer hover:text-blue-200 transition py-2">
            Services{" "}
            <ChevronDown
              size={14}
              className="group-hover:rotate-180 transition-transform duration-300"
            />
            <div className="absolute top-full left-0 mt-2 w-[320px] bg-white text-gray-800 rounded shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 grid grid-cols-1 py-2 border-t-4 border-[#F28C28]">
              <Link href="/services/international-freight-forwarding" className="px-4 py-2 hover:bg-blue-50 hover:text-[#102A43] transition text-sm font-medium border-b border-gray-100">LCL Freight</Link>
              <Link href="/fcl/freight" className="px-4 py-2 hover:bg-blue-50 hover:text-[#102A43] transition text-sm font-medium border-b border-gray-100">FCL Freight</Link>
              <Link href="/air-freight" className="px-4 py-2 hover:bg-blue-50 hover:text-[#102A43] transition text-sm font-medium border-b border-gray-100">Air Freight</Link>
              <Link href="/road-freight" className="px-4 py-2 hover:bg-blue-50 hover:text-[#102A43] transition text-sm font-medium border-b border-gray-100">Road Freight</Link>
              <Link href="/multimodal" className="px-4 py-2 hover:bg-blue-50 hover:text-[#102A43] transition text-sm font-medium border-b border-gray-100">Multimodal Model</Link>
              <Link href="/rail-network" className="px-4 py-2 hover:bg-blue-50 hover:text-[#102A43] transition text-sm font-medium border-b border-gray-100">Rail Network</Link>
              <Link href="/customs-compliance" className="px-4 py-2 hover:bg-blue-50 hover:text-[#102A43] transition text-sm font-medium border-b border-gray-100">Customs & Compliance</Link>
              <Link href="/transportation-warehouse" className="px-4 py-2 hover:bg-blue-50 hover:text-[#102A43] transition text-sm font-medium border-b border-gray-100">Transportation and Warehouse</Link>
              <Link href="/domestic-international" className="px-4 py-2 hover:bg-blue-50 hover:text-[#102A43] transition text-sm font-medium border-b border-gray-100">Project Logistics</Link>
              <Link href="/ecommerce-logistics" className="px-4 py-2 hover:bg-blue-50 hover:text-[#102A43] transition text-sm font-medium">E-Commerce Logistics</Link>
            </div>
          </li>

          {/* 4. CONTACT US */}
          <li className="cursor-pointer hover:text-blue-200 transition">
            <Link href="/contact">Contact Us</Link>
          </li>
        </ul>

        {/* Right Actions + Mobile Drawer Button */}
        <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
          <Link
            href="/contact"
            className="hidden md:block bg-[#F28C28] text-white px-5 py-2.5 rounded-sm text-sm font-bold hover:bg-[#d87a20] transition border border-white/30 backdrop-blur-sm uppercase tracking-wide whitespace-nowrap"
          >
            Contact
          </Link>

          {/* Mobile/Tablet Right Drawer Trigger */}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open Menu"
            className="lg:hidden p-2 rounded-sm bg-[#102A43] text-white border border-white/25 hover:bg-[#071537] transition"
          >
            <Menu size={20} />
          </button>
        </div>
      </nav>

      {/* BACKDROP */}
      <div
        onClick={closeDrawer}
        className={`fixed inset-0 z-[60] bg-black/60 backdrop-blur-xs transition-opacity duration-300 lg:hidden ${
          drawerOpen
            ? "opacity-100 visible pointer-events-auto"
            : "opacity-0 invisible pointer-events-none"
        }`}
      />

      {/* RIGHT SLIDE-OVER DRAWER (Mobile) */}
      <aside
        className={`fixed top-0 right-0 h-full w-80 max-w-[85vw] z-[70] bg-[#102A43] text-white shadow-2xl border-l-4 border-[#F28C28] transform transition-transform duration-300 ease-in-out lg:hidden flex flex-col ${
          drawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/15">
          <span className="text-base font-bold tracking-wider uppercase">
            Menu
          </span>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close Menu"
            className="p-1.5 rounded-sm text-white hover:bg-white/10 transition"
          >
            <X size={22} />
          </button>
        </div>

        {/* Drawer Content - Sirf 4 Links */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3 text-sm font-semibold">
          
          {/* 1. HOME */}
          <div className="border-b border-white/10 pb-2">
            <Link href="/" onClick={closeDrawer} className="block py-2 text-white hover:text-[#F28C28] transition">
              Home
            </Link>
          </div>

          {/* 2. ABOUT US */}
          <div className="border-b border-white/10 pb-2">
            <Link href="/about/company-profile" onClick={closeDrawer} className="block py-2 text-white hover:text-[#F28C28] transition">
              About Us
            </Link>
          </div>

          {/* 3. SERVICES ACCORDION */}
          <div className="border-b border-white/10 pb-2">
            <button
              type="button"
              onClick={() => toggleSection("services")}
              className="w-full flex items-center justify-between py-2 text-left text-white hover:text-[#F28C28] transition"
            >
              <span>Services</span>
              <ChevronDown
                size={16}
                className={`transition-transform duration-200 ${
                  openSection === "services" ? "rotate-180" : ""
                }`}
              />
            </button>
            {openSection === "services" && (
              <div className="pl-3 pb-2 flex flex-col space-y-1.5 text-xs font-medium text-blue-100">
                <Link href="/services/international-freight-forwarding" onClick={closeDrawer} className="py-1 hover:text-[#F28C28]">LCL Freight</Link>
                <Link href="/fcl/freight" onClick={closeDrawer} className="py-1 hover:text-[#F28C28]">FCL Freight</Link>
                <Link href="/air-freight" onClick={closeDrawer} className="py-1 hover:text-[#F28C28]">Air Freight</Link>
                <Link href="/road-freight" onClick={closeDrawer} className="py-1 hover:text-[#F28C28]">Road Freight</Link>
                <Link href="/sea-air" onClick={closeDrawer} className="py-1 hover:text-[#F28C28]">Sea-Air Freight Services</Link>
                <Link href="/multimodal" onClick={closeDrawer} className="py-1 hover:text-[#F28C28]">Multimodal Model</Link>
                <Link href="/service" onClick={closeDrawer} className="py-1 hover:text-[#F28C28]">Our Services</Link>
                <Link href="/rail-network" onClick={closeDrawer} className="py-1 hover:text-[#F28C28]">Rail Network</Link>
                <Link href="/service" onClick={closeDrawer} className="py-1 hover:text-[#F28C28]">Customs &amp; Compliance</Link>
                <Link href="/service" onClick={closeDrawer} className="py-1 hover:text-[#F28C28]">Project Logistics</Link>
                <Link href="/ecommerce-logistics" onClick={closeDrawer} className="py-1 hover:text-[#F28C28]">E-Commerce Logistics</Link>
              </div>
            )}
          </div>

          {/* 4. CONTACT US */}
          <div className="border-b border-white/10 pb-2">
            <Link href="/contact" onClick={closeDrawer} className="block py-2 text-white hover:text-[#F28C28] transition">
              Contact Us
            </Link>
          </div>

          {/* Drawer CTAs */}
          <div className="pt-3 flex flex-col gap-2.5">
            <Link
              href="/contact"
              onClick={closeDrawer}
              className="w-full text-center bg-[#F28C28] text-white px-4 py-2.5 rounded-sm text-xs font-bold hover:bg-[#d87a20] transition uppercase tracking-wide"
            >
              Get a Quote
            </Link>
            <Link
              href="/tracking"
              onClick={closeDrawer}
              className="w-full text-center bg-[#071537] text-white px-4 py-2.5 rounded-sm text-xs font-bold hover:bg-[#0a1d4a] transition border border-white/25 uppercase tracking-wide"
            >
              Track Cargo
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}