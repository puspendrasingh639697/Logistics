// // File: app/components/Footer.tsx

// import Link from "next/link";
// import Image from "next/image";

// export default function Footer() {
//   return (
//     <footer 
//       className="relative w-full text-white pt-20 pb-8 px-8 md:px-20"
//       style={{
//         // Background image yahan direct CSS se lagayi hai
//         backgroundImage: `url('/loogfoter.png')`,
//         backgroundSize: 'cover',
//         backgroundPosition: 'center',
//         backgroundRepeat: 'no-repeat',
//       }}
//     >
      
//       {/* Dark Overlay - Text clear karne ke liye */}
//       <div className="absolute inset-0 bg-[#0a0f12]/75 z-0"></div>

//       {/* Main Content - z-10 lagaya hai taki ye overlay ke upar dikhe */}
//       <div className="relative z-10 max-w-7xl mx-auto">
        
//         {/* Top Section (Grid 1) */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          
//           {/* Column 1: Logo & Info */}
//           <div className="col-span-1 lg:col-span-1">
//             <div className="flex items-center space-x-3 mb-6">
//               <div className="w-10 h-10 border-2 border-white rounded-full flex items-center justify-center text-xl font-bold italic">
//                 FS
//               </div>
//               <div className="flex flex-col leading-tight">
//                 <span className="text-lg font-bold tracking-wider uppercase">Freight Systems</span>
//                 <span className="text-[10px] text-gray-400">Supply Chain Solutions</span>
//               </div>
//             </div>
            
//             {/* Social Icons */}
//             <div className="flex space-x-4 mb-6">
//               <Link href="#" className="hover:opacity-70 transition">
//                 <Image src="/linkedin.png" alt="LinkedIn" width={24} height={24} className="object-contain" />
//               </Link>
//               <Link href="#" className="hover:opacity-70 transition">
//                 <Image src="/instagram.png" alt="Instagram" width={24} height={24} className="object-contain" />
//               </Link>
//             </div>
            
//             <p className="text-sm text-gray-400 mb-2">© 2025-26 Freight Systems</p>
//             <Link href="#" className="text-sm text-gray-400 hover:text-white underline">Privacy Policy</Link>
//           </div>

//           {/* Column 2 */}
//           <div className="flex flex-col space-y-4 text-sm text-gray-300">
//             <Link href="#" className="hover:text-white transition">Our Services</Link>
//             <Link href="#" className="hover:text-white transition">About Us</Link>
//           </div>

//           {/* Column 3 */}
//           <div className="flex flex-col space-y-4 text-sm text-gray-300">
//             <Link href="#" className="hover:text-white transition">Technology Solutions</Link>
//             <Link href="#" className="hover:text-white transition">Careers</Link>
//           </div>

//           {/* Column 4 */}
//           <div className="flex flex-col space-y-4 text-sm text-gray-300">
//             <Link href="#" className="hover:text-white transition">Industry Solutions</Link>
//             <Link href="#" className="hover:text-white transition">Office Locator</Link>
//           </div>

//           {/* Column 5: Newsletter */}
//           <div className="flex flex-col">
//             <h4 className="text-lg font-bold mb-4">Subscribe to our<br/>Newsletter</h4>
//             <button className="bg-[#e5272c] text-white px-6 py-2 rounded-sm font-bold hover:bg-red-700 transition w-fit">
//               Subscribe
//             </button>
//           </div>

//         </div>

//         {/* Bottom Section (Grid 2 - 2nd Row Links) */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 text-sm text-gray-300">
//           <div></div> {/* Empty Space */}
//           <div className="flex flex-col space-y-4">
//               <Link href="#" className="hover:text-white transition">Sustainability Initiatives</Link>
//           </div>
//           <div className="flex flex-col space-y-4">
//               <Link href="#" className="hover:text-white transition">Blogs</Link>
//           </div>
//         </div>

//       </div>
//     </footer>
//   );
// }


// File: app/components/Footer.tsx

import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer 
      className="relative w-full text-white pt-20 pb-8 px-8 md:px-20 overflow-hidden"
      style={{
        backgroundImage: `url('/loogfoter.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[#0a0f12]/90 z-0"></div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* Top Section (4 Columns) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Column 1: Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 border-2 border-white rounded-full flex items-center justify-center text-xl font-bold italic bg-blue-900">
                CF
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-lg font-bold tracking-wider uppercase">Continental Freight</span>
                <span className="text-[10px] text-gray-400">India Pvt. Ltd.</span>
              </div>
            </div>
            
            <p className="text-sm text-gray-300 mb-4">
              B-121, Block B, Sector 2, Noida, Uttar Pradesh, India
            </p>
            <p className="text-sm text-gray-300 mb-4">
              Email: info@Continentalfreightind.com
            </p>
            
            {/* Social Icons */}
            <div className="flex space-x-4 mb-6">
              <Link href="#" className="hover:opacity-70 transition">
                <Image src="/linkedin.png" alt="LinkedIn" width={24} height={24} className="object-contain" />
              </Link>
              <Link href="#" className="hover:opacity-70 transition">
                <Image src="/instagram.png" alt="Instagram" width={24} height={24} className="object-contain" />
              </Link>
            </div>
            
            <p className="text-xs text-gray-400 mb-2">© 2025-26 Continental Freight India Pvt. Ltd.</p>
            <Link href="#" className="text-xs text-gray-400 hover:text-white underline">Privacy Policy</Link>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col">
            <h4 className="text-lg font-bold mb-6 text-white uppercase tracking-wider">Quick Links</h4>
            <div className="flex flex-col space-y-3 text-sm text-gray-300">
              <Link href="/" className="hover:text-white transition">Home</Link>
              <Link href="/about" className="hover:text-white transition">About Us</Link>
              <Link href="/services" className="hover:text-white transition">Our Services</Link>
              <Link href="/contact" className="hover:text-white transition">Contact Us</Link>
              <Link href="#" className="hover:text-white transition">Get a Quote</Link>
            </div>
          </div>

          {/* Column 3: Our Services */}
          <div className="flex flex-col">
            <h4 className="text-lg font-bold mb-6 text-white uppercase tracking-wider">Our Services</h4>
            <div className="flex flex-col space-y-3 text-sm text-gray-300">
              <Link href="#" className="hover:text-white transition">International Freight</Link>
              <Link href="#" className="hover:text-white transition">Project & ODC Cargo</Link>
              <Link href="#" className="hover:text-white transition">Customs Clearance</Link>
              <Link href="#" className="hover:text-white transition">DGFT Consultancy</Link>
              <Link href="#" className="hover:text-white transition">Domestic Logistics</Link>
              <Link href="#" className="hover:text-white transition">Global Sourcing</Link>
            </div>
          </div>

          {/* Column 4: Newsletter & Clients */}
          <div className="flex flex-col">
            <h4 className="text-lg font-bold mb-6 text-white uppercase tracking-wider">Stay Connected</h4>
            <p className="text-sm text-gray-300 mb-4">Subscribe to our newsletter for updates.</p>
            <div className="flex flex-col space-y-3">
              <input 
                type="email" 
                placeholder="Your Email Address" 
                className="w-full px-4 py-2 text-sm text-gray-800 bg-white rounded-sm outline-none"
              />
              <button className="bg-[#e5272c] text-white px-6 py-2 rounded-sm font-bold hover:bg-red-700 transition w-full uppercase text-sm tracking-wide">
                Subscribe
              </button>
            </div>
          </div>

        </div>

        {/* Middle Section (Network & Clients - Chhote text mein) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-white/10 pt-8 mb-8 text-xs text-gray-400">
          
          {/* Key Clients */}
          <div>
            <h5 className="text-sm font-bold text-white mb-3 uppercase">Key Clients</h5>
            <p className="leading-relaxed">
              Motherson Group, International Tractor, Lipakshi Group, Star International, Volvo Motor, Honda Car, JCB, Linde, Minda Group
            </p>
          </div>

          {/* Network Offices */}
          <div>
            <h5 className="text-sm font-bold text-white mb-3 uppercase">Domestic Network Offices</h5>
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