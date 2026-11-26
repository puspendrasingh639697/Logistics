// File: app/contact/page.tsx

import ContactSection from "../components/ContactSection";

export const metadata = {
  title: "Contact Us | Continental Freight",
  description: "Get in touch with Continental Freight India Pvt Ltd.",
};

export default function ContactPage() {
  return (
    <div className="w-full pt-20"> 
      {/* pt-20 isliye diya hai taki fixed Navbar ke niche se content start ho */}
      <ContactSection />
    </div>
  );
}