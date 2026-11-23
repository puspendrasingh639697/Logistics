// File: app/components/Footer.tsx

import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer 
      className="relative w-full text-white pt-20 pb-8 px-8 md:px-20"
      style={{
        // Background image yahan direct CSS se lagayi hai
        backgroundImage: `url('/loogfoter.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      
      {/* Dark Overlay - Text clear karne ke liye */}
      <div className="absolute inset-0 bg-[#0a0f12]/75 z-0"></div>

      {/* Main Content - z-10 lagaya hai taki ye overlay ke upar dikhe */}
      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* Top Section (Grid 1) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          
          {/* Column 1: Logo & Info */}
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 border-2 border-white rounded-full flex items-center justify-center text-xl font-bold italic">
                FS
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-lg font-bold tracking-wider uppercase">Freight Systems</span>
                <span className="text-[10px] text-gray-400">Supply Chain Solutions</span>
              </div>
            </div>
            
            {/* Social Icons */}
            <div className="flex space-x-4 mb-6">
              <Link href="#" className="hover:opacity-70 transition">
                <Image src="/linkedin.png" alt="LinkedIn" width={24} height={24} className="object-contain" />
              </Link>
              <Link href="#" className="hover:opacity-70 transition">
                <Image src="/instagram.png" alt="Instagram" width={24} height={24} className="object-contain" />
              </Link>
            </div>
            
            <p className="text-sm text-gray-400 mb-2">© 2025-26 Freight Systems</p>
            <Link href="#" className="text-sm text-gray-400 hover:text-white underline">Privacy Policy</Link>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col space-y-4 text-sm text-gray-300">
            <Link href="#" className="hover:text-white transition">Our Services</Link>
            <Link href="#" className="hover:text-white transition">About Us</Link>
          </div>

          {/* Column 3 */}
          <div className="flex flex-col space-y-4 text-sm text-gray-300">
            <Link href="#" className="hover:text-white transition">Technology Solutions</Link>
            <Link href="#" className="hover:text-white transition">Careers</Link>
          </div>

          {/* Column 4 */}
          <div className="flex flex-col space-y-4 text-sm text-gray-300">
            <Link href="#" className="hover:text-white transition">Industry Solutions</Link>
            <Link href="#" className="hover:text-white transition">Office Locator</Link>
          </div>

          {/* Column 5: Newsletter */}
          <div className="flex flex-col">
            <h4 className="text-lg font-bold mb-4">Subscribe to our<br/>Newsletter</h4>
            <button className="bg-[#e5272c] text-white px-6 py-2 rounded-sm font-bold hover:bg-red-700 transition w-fit">
              Subscribe
            </button>
          </div>

        </div>

        {/* Bottom Section (Grid 2 - 2nd Row Links) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 text-sm text-gray-300">
          <div></div> {/* Empty Space */}
          <div className="flex flex-col space-y-4">
              <Link href="#" className="hover:text-white transition">Sustainability Initiatives</Link>
          </div>
          <div className="flex flex-col space-y-4">
              <Link href="#" className="hover:text-white transition">Blogs</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}