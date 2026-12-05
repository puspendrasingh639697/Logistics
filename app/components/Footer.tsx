

// import Link from "next/link";
// import Image from "next/image";

// export default function Footer() {
//   return (
//     <footer 
//       className="relative w-full text-white pt-20 pb-8 px-8 md:px-20 overflow-hidden"
//       style={{
//         backgroundImage: `url('/loogfoter.png')`,
//         backgroundSize: 'cover',
//         backgroundPosition: 'center',
//         backgroundRepeat: 'no-repeat',
//       }}
//     >
//       {/* Dark Overlay */}
//       <div className="absolute inset-0 bg-[#0a0f12]/90 z-0"></div>

//       {/* Main Content */}
//       <div className="relative z-10 max-w-7xl mx-auto">
        
//         {/* Top Section (4 Columns) */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
//           {/* Column 1: Company Info */}
//           <div>
//             <div className="flex items-center space-x-3 mb-6">
//               <Link href="/" className="flex items-center space-x-3">
//         {/* Logo ke liye relative wrapper zaroori hai */}
//         <div className="relative w-12 h-12 flex-shrink-0">
//           <Image
//             src="/logocampany.png"
//             alt="Continental Freight Logo"
//             fill
//             className="object-contain"
//             priority
//             sizes="48px"
//           />
//         </div>
       
//       </Link> 
//               <div className="flex flex-col leading-tight">
//                 <span className="text-lg font-bold tracking-wider uppercase">Continental Freight</span>
//                 <span className="text-[10px] text-gray-400">India Pvt. Ltd.</span>
//               </div>
//             </div>
            
//             <p className="text-sm text-gray-300 mb-4">
//              Add .Office No 314 Plot No.68 ,Jaipuria Plaza Second Floor ,Block D, Sector 26 Noida , District ; Gautam buddha Nagar (U.P)-201301
//             </p>
//             <p className="text-sm text-gray-300 mb-4">
//               Email: info@Continentalfreightind.com
//             </p>
            
//             {/* Social Icons */}
//             <div className="flex space-x-4 mb-6">
//               <Link href="#" className="hover:opacity-70 transition">
//                 <Image src="/linkedin.png" alt="LinkedIn" width={24} height={24} className="object-contain" />
//               </Link>
//               <Link href="#" className="hover:opacity-70 transition">
//                 <Image src="/instagram.png" alt="Instagram" width={24} height={24} className="object-contain" />
//               </Link>
//             </div>
            
//             <p className="text-xs text-gray-400 mb-2">© 2025-26 Continental Freight India Pvt. Ltd.</p>
//             <Link href="#" className="text-xs text-gray-400 hover:text-white underline">Privacy Policy</Link>
//           </div>

//           {/* Column 2: Quick Links */}
//           <div className="flex flex-col">
//             <h4 className="text-lg font-bold mb-6 text-white uppercase tracking-wider">Quick Links</h4>
//             <div className="flex flex-col space-y-3 text-sm text-gray-300">
//               <Link href="/" className="hover:text-white transition">Home</Link>
//               <Link href="/about" className="hover:text-white transition">About Us</Link>
//               <Link href="/services" className="hover:text-white transition">Our Services</Link>
//               <Link href="/contact" className="hover:text-white transition">Contact Us</Link>
//               <Link href="#" className="hover:text-white transition">Get a Quote</Link>
//             </div>
//           </div>

//           {/* Column 3: Our Services */}
//           <div className="flex flex-col">
//             <h4 className="text-lg font-bold mb-6 text-white uppercase tracking-wider">Our Services</h4>
//             <div className="flex flex-col space-y-3 text-sm text-gray-300">
//               <Link href="#" className="hover:text-white transition">International Freight</Link>
//                 <Link href="#" className="hover:text-white transition">Domestic Logistics</Link>
//               <Link href="#" className="hover:text-white transition">Project & ODC Cargo</Link>
//               <Link href="#" className="hover:text-white transition">Customs Clearance</Link>
//               <Link href="#" className="hover:text-white transition">DGFT Consultancy</Link>
//               <Link href="#" className="hover:text-white transition">Global Sourcing</Link>
//             </div>
//           </div>

//           {/* Column 4: Newsletter & Clients */}
//           <div className="flex flex-col">
//             <h4 className="text-lg font-bold mb-6 text-white uppercase tracking-wider">Stay Connected</h4>
//             <p className="text-sm text-gray-300 mb-4">Subscribe to our newsletter for updates.</p>
//             <div className="flex flex-col space-y-3">
//               <input 
//                 type="email" 
//                 placeholder="Your Email Address" 
//                 className="w-full px-4 py-2 text-sm text-gray-800 bg-white rounded-sm outline-none"
//               />
//               <button className="bg-[#610505] text-white px-6 py-2 rounded-sm font-bold hover:bg-red-700 transition w-full uppercase text-sm tracking-wide">
//                 Subscribe
//               </button>
//             </div>
//           </div>

//         </div>

//         {/* Middle Section (Network & Clients - Chhote text mein) */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-white/10 pt-8 mb-8 text-xs text-gray-400">
          
//           {/* Key Clients */}
//           <div>
//             <h5 className="text-sm font-bold text-white mb-3 uppercase">Key Clients</h5>
//             <p className="leading-relaxed">
//               Motherson Group, International Tractor, Lipakshi Group, Star International, Volvo Motor, Honda Car, JCB, Linde, Minda Group
//             </p>
//           </div>

//           {/* Network Offices */}
//           <div>
//             <h5 className="text-sm font-bold text-white mb-3 uppercase">Domestic Network Offices</h5>
//             <p className="leading-relaxed">
//               Jammu, Ludhiyana, Amritsar, Ambala, Panipat, Baddi, Gurgaon, Jaipur, Jodhpur, Kota, Delhi, Noida, Lucknow, Varanasi, Kanpur, Patna, Ranchi, TataNagar, Calcutta, Bhubaneswar, Bhopal, Indore, Gandhinagar, Baroda, Sanand, Mundra, Pipava, Kandla, Holol, Visakhapatnam, Raipur, Mumbai, Sambhajinagar, Chennai, Banglore, Goa, Hyderabad, Amaravati.
//             </p>
//           </div>

//         </div>

//         {/* Bottom Section */}
//         <div className="text-center text-xs text-gray-500 border-t border-white/10 pt-4">
//           Continental Freight India Pvt. Ltd. — Your Cargo. Our Commitment. Your Business, Our Priority.
//         </div>

//       </div>
//     </footer>
//   );
// }


import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer 
      className="relative w-full text-white pt-12 pb-6 px-8 md:px-20 overflow-hidden"
      style={{
        backgroundImage: `url('/loogfoter.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[#0a0f12]/95 z-0"></div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* Top Section (4 Columns) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          
          {/* Column 1: Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <Link href="/" className="flex items-center space-x-3">
                <div className="relative w-12 h-12 flex-shrink-0">
                  <Image
                    src="/logocampany.png"
                    alt="Continental Freight Logo"
                    fill
                    className="object-contain"
                    priority
                    sizes="48px"
                  />
                </div>
              </Link> 
              <div className="flex flex-col leading-tight">
                <span className="text-lg font-bold tracking-wider uppercase">Continental Freight</span>
                <span className="text-[10px] text-gray-400">India Pvt. Ltd.</span>
              </div>
            </div>
            
            <p className="text-sm text-gray-300 mb-3 leading-relaxed">
              Office No. 314, Plot No. 68, Jaipuria Plaza, Second Floor, Block D, Sector 26, Noida, District: Gautam Buddha Nagar (U.P) - 201301
            </p>
            <p className="text-sm text-gray-300 mb-4">
              Email: info@continentalfreightind.com
            </p>
            
            {/* Social Icons */}
            <div className="flex space-x-4 mb-4">
              <Link href="#" className="hover:opacity-70 transition">
                <Image src="/linkedin.png" alt="LinkedIn" width={22} height={22} className="object-contain" />
              </Link>
              <Link href="#" className="hover:opacity-70 transition">
                <Image src="/instagram.png" alt="Instagram" width={22} height={22} className="object-contain" />
              </Link>
            </div>
            
            <p className="text-xs text-gray-400 mb-2">© 2025-26 Continental Freight India Pvt. Ltd.</p>
            <Link href="#" className="text-xs text-gray-400 hover:text-white underline">Privacy Policy</Link>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col">
            <h4 className="text-base font-bold mb-4 text-white uppercase tracking-wider">Quick Links</h4>
            <div className="flex flex-col space-y-2 text-sm text-gray-300">
              <Link href="/" className="hover:text-white transition">Home</Link>
              <Link href="/about" className="hover:text-white transition">About Us</Link>
              <Link href="/services" className="hover:text-white transition">Our Services</Link>
              <Link href="/contact" className="hover:text-white transition">Contact Us</Link>
              <Link href="#" className="hover:text-white transition">Get a Quote</Link>
            </div>
          </div>

          {/* Column 3: Our Services */}
          <div className="flex flex-col">
            <h4 className="text-base font-bold mb-4 text-white uppercase tracking-wider">Our Services</h4>
            <div className="flex flex-col space-y-2 text-sm text-gray-300">
              <Link href="#" className="hover:text-white transition">Logistics</Link>
              <Link href="#" className="hover:text-white transition">Domestic Logistics</Link>
               <Link href="#" className="hover:text-white transition">Transportation and Warehouse</Link>
              <Link href="#" className="hover:text-white transition">Project & ODC Cargo</Link>
              <Link href="#" className="hover:text-white transition">Customs Clearance</Link>
              <Link href="#" className="hover:text-white transition">DGFT Consultancy</Link>
              <Link href="#" className="hover:text-white transition">Global Sourcing</Link>
            </div>
          </div>

          {/* Column 4: Newsletter & Clients */}
          <div className="flex flex-col">
            <h4 className="text-base font-bold mb-4 text-white uppercase tracking-wider">Stay Connected</h4>
            <p className="text-sm text-gray-300 mb-3">Subscribe to our newsletter for updates.</p>
            <div className="flex flex-col space-y-2">
              <input 
                type="email" 
                placeholder="Your Email Address" 
                className="w-full px-3 py-2 text-sm text-gray-800 bg-white rounded-sm outline-none"
              />
              <button className="bg-[#F28C28] text-white px-4 py-2 rounded-sm font-bold hover:bg-[#d87a20] transition w-full uppercase text-sm tracking-wide">
                Subscribe
              </button>
            </div>
          </div>

        </div>

        {/* Middle Section (Network & Clients) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-white/10 pt-6 mb-6 text-xs text-gray-400">
          
          {/* Key Clients */}
          <div>
            <h5 className="text-sm font-bold text-white mb-2 uppercase">Key Clients</h5>
            <p className="leading-relaxed">
              Motherson Group, International Tractor, Lipakshi Group, Star International, Volvo Motor, Honda Car, JCB, Linde, Minda Group
            </p>
          </div>

          {/* Network Offices */}
          <div>
            <h5 className="text-sm font-bold text-white mb-2 uppercase">Domestic Network Offices</h5>
            <p className="leading-relaxed">
              Jammu, Ludhiyana, Amritsar, Ambala, Panipat, Baddi, Gurgaon, Jaipur, Jodhpur, Kota, Delhi, Noida, Lucknow, Varanasi, Kanpur, Patna, Ranchi, TataNagar, Calcutta, Bhubaneswar, Bhopal, Indore, Gandhinagar, Baroda, Sanand, Mundra, Pipava, Kandla, Holol, Visakhapatnam, Raipur, Mumbai, Sambhajinagar, Chennai, Banglore, Goa, Hyderabad, Amaravati.
            </p>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="text-center text-xs text-gray-500 border-t border-white/10 pt-4">
          Continental Freight India Pvt. Ltd. — Your Cargo. Our Commitment. Your Business, Our Priority.
        </div>

      </div>
    </footer>
  );
}