// File: app/components/Navbar.tsx

import Link from "next/link";
import { ChevronDown } from "lucide-react"; 

export default function Navbar() {
  return (
    // Yahan bg-[#0a0f12]/80 aur backdrop-blur-md add kiya hai
    <nav className="bg-blue-800 backdrop-blur-md text-white py-4 px-6 md:px-10 flex items-center justify-between fixed top-0 w-full z-50 border-b border-gray-800">
      
      {/* Logo */}
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 border-2 border-white rounded-full flex items-center justify-center text-xl font-bold italic">
          FS
        </div>
        <div className="flex flex-col leading-tight">
          <span className="text-xl font-bold tracking-wider uppercase">Freight Systems</span>
          <span className="text-xs text-gray-400">Supply Chain Solutions</span>
        </div>
      </div>

      {/* Menu Items (With Dropdown arrows) */}
      <ul className="hidden lg:flex items-center space-x-6 text-sm font-semibold">
        <li className="flex items-center gap-1 cursor-pointer hover:text-gray-300">
          Services <ChevronDown size={14} />
        </li>
        <li className="cursor-pointer hover:text-gray-300">Fine Arts</li>
        <li className="flex items-center gap-1 cursor-pointer hover:text-gray-300">
          Industries <ChevronDown size={14} />
        </li>
        <li className="flex items-center gap-1 cursor-pointer hover:text-gray-300">
          Tech Solutions <ChevronDown size={14} />
        </li>
        <li className="flex items-center gap-1 cursor-pointer hover:text-gray-300">
          Resources <ChevronDown size={14} />
        </li>
        <li className="flex items-center gap-1 cursor-pointer hover:text-gray-300">
          About Us <ChevronDown size={14} />
        </li>
      </ul>

      {/* Buttons */}
      <div className="flex items-center space-x-3">
        <button className="bg-red-600 text-white px-5 py-2 rounded text-sm font-bold hover:bg-red-700 transition">
          Contact Us
        </button>
        <button className="bg-white/10 text-white px-5 py-2 rounded text-sm font-bold hover:bg-white/20 transition border border-white/20">
          Sign In
        </button>
      </div>
    </nav>
  );
}