import Link from 'next/link';
import React from 'react';

const LCLFAQ = () => {
  return (
    <section className="py-12 bg-white">
      {/* Contact CTA Button */}
      <div className="flex justify-center mb-4 mt-8">
        <Link
          href="/contact"
          className="bg-[#F28C28] hover:bg-[#d87a20] text-white px-8 py-3.5 rounded-sm font-bold text-sm transition-colors duration-300 uppercase tracking-wide shadow-md"
        >
          Contact Us
        </Link>
      </div>
    </section>
  );
};

export default LCLFAQ;