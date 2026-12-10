
// "use client";

// import React, { useState } from "react";
// import Image from "next/image";
// import { Building2, MapPin, Mail, Globe, Monitor, Send, CheckCircle2 } from "lucide-react";

// export default function ContactSection() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     message: "",
//   });
//   const [submitted, setSubmitted] = useState(false);
//   const [submitting, setSubmitting] = useState(false);
//   const [errorMessage, setErrorMessage] = useState<string | null>(null);

//   const contactData = [
//     { label: "Company", value: "Continental Freight India Pvt Ltd.", icon: <Building2 size={18} /> },
//     { label: "Address", value: "B-121, Block B, Sector 2, Noida, Uttar Pradesh, India", icon: <MapPin size={18} /> },
//     { label: "Email", value: "info@Continentalfreightind.com", icon: <Mail size={18} /> },
//     { label: "Existing Company Website", value: "https://continentalfreightind.com", icon: <Globe size={18} /> },
//     { label: "New Website", value: "To be developed for Continental Freight India Pvt Ltd", icon: <Monitor size={18} /> },
//   ];

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setErrorMessage(null);

//     try {
//       const response = await fetch("/api/contact", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(formData),
//       });

//       const data = await response.json();

//       if (!response.ok || !data.success) {
//         throw new Error(data.error || "Failed to submit inquiry.");
//       }

//       setSubmitted(true);
//     } catch (error) {
//       setErrorMessage(
//         error instanceof Error ? error.message : "Something went wrong. Please try again."
//       );
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <div className="relative z-0 w-full bg-white">
      
//       {/* ================= TOP BANNER (HD Clear Image) ================= */}
//       <section className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] overflow-hidden -mt-20 pt-20">
        
//         {/* Background Image - Next.js Image for optimization */}
//         <Image
//           src="/ecomars/imageabout1.jpeg"
//           alt="Contact Us - Continental Freight India Pvt Ltd"
//           fill
//           priority
//           className="object-cover object-center"
//           quality={100} // Image quality full rakhi hai
//         />

//         {/* Halka Dark Overlay (Sirf 30%) - Jisse image clear dikhe */}
//         <div className="absolute inset-0 bg-black/30" />

//         {/* Center Content with Text Shadow */}
//         <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6">
//           <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white uppercase tracking-wider drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)]">
//             Contact Us
//           </h1>
//           <p className="mt-3 text-sm sm:text-base md:text-lg lg:text-xl text-[#F28C28] font-bold tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
//             Your Trusted Partner in International Trade &amp; Business Solutions
//           </p>
//         </div>
//       </section>

//       {/* ================= FORM + PARTICULARS SECTION ================= */}
//       <section className="w-full bg-white py-14 md:py-20 px-6 md:px-12 lg:px-20">
//         <div className="max-w-7xl mx-auto">
//           <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
//             {/* LEFT SIDE: User Inquiry Form */}
//             <div className="lg:col-span-5 bg-gray-50 border border-gray-200 rounded-md p-6 md:p-8 shadow-sm">
//               <h2 className="text-xl font-bold text-[#0a1a3a] mb-1">
//                 Send Us a Message
//               </h2>
//               <p className="text-sm text-gray-600 mb-6">
//                 Apni details bhariye, hamari team jaldi sampark karegi.
//               </p>

//               {submitted ? (
//                 <div className="bg-emerald-50 border border-emerald-200 rounded-md p-5 text-emerald-900">
//                   <div className="flex items-center gap-2 font-semibold text-base">
//                     <CheckCircle2 size={20} className="text-emerald-600 shrink-0" />
//                     <span>Details Received</span>
//                   </div>
//                   <p className="text-sm mt-2 text-emerald-800">
//                     Shukriya, {formData.name || "user"}. Aapki inquiry submit ho gayi hai.
//                   </p>
//                   <button
//                     type="button"
//                     onClick={() => {
//                       setSubmitted(false);
//                       setErrorMessage(null);
//                       setFormData({ name: "", email: "", phone: "", message: "" });
//                     }}
//                     className="mt-4 px-4 py-2 text-sm font-medium bg-[#0a1a3a] text-white rounded-sm hover:bg-[#163269] transition-colors cursor-pointer"
//                   >
//                     Ek Aur Form Bharein
//                   </button>
//                 </div>
//               ) : (
//                 <form onSubmit={handleSubmit} className="space-y-4">
//                   <div>
//                     <label htmlFor="name" className="block text-sm font-semibold text-gray-800 mb-1">
//                       Full Name *
//                     </label>
//                     <input
//                       id="name"
//                       name="name"
//                       type="text"
//                       required
//                       value={formData.name}
//                       onChange={handleChange}
//                       placeholder="Enter your name"
//                       className="w-full bg-white border border-gray-300 rounded-sm px-3.5 py-2.5 text-sm text-gray-800 focus:outline-none focus:border-[#0a1a3a]"
//                     />
//                   </div>

//                   <div>
//                     <label htmlFor="email" className="block text-sm font-semibold text-gray-800 mb-1">
//                       Email Address *
//                     </label>
//                     <input
//                       id="email"
//                       name="email"
//                       type="email"
//                       required
//                       value={formData.email}
//                       onChange={handleChange}
//                       placeholder="Enter your email"
//                       className="w-full bg-white border border-gray-300 rounded-sm px-3.5 py-2.5 text-sm text-gray-800 focus:outline-none focus:border-[#0a1a3a]"
//                     />
//                   </div>

//                   <div>
//                     <label htmlFor="phone" className="block text-sm font-semibold text-gray-800 mb-1">
//                       Phone Number *
//                     </label>
//                     <input
//                       id="phone"
//                       name="phone"
//                       type="tel"
//                       required
//                       value={formData.phone}
//                       onChange={handleChange}
//                       placeholder="+91 XXXXX XXXXX"
//                       className="w-full bg-white border border-gray-300 rounded-sm px-3.5 py-2.5 text-sm text-gray-800 focus:outline-none focus:border-[#0a1a3a]"
//                     />
//                   </div>

//                   <div>
//                     <label htmlFor="message" className="block text-sm font-semibold text-gray-800 mb-1">
//                       Message *
//                     </label>
//                     <textarea
//                       id="message"
//                       name="message"
//                       rows={4}
//                       required
//                       value={formData.message}
//                       onChange={handleChange}
//                       placeholder="Write your requirement or message..."
//                       className="w-full bg-white border border-gray-300 rounded-sm px-3.5 py-2.5 text-sm text-gray-800 focus:outline-none focus:border-[#0a1a3a]"
//                     />
//                   </div>

//                   {errorMessage && (
//                     <p className="text-sm font-medium text-red-600">
//                       {errorMessage}
//                     </p>
//                   )}

//                   <button
//                     type="submit"
//                     disabled={submitting}
//                     className="w-full inline-flex items-center justify-center gap-2 bg-[#0a1a3a] hover:bg-[#163269] disabled:opacity-60 text-white font-semibold text-sm py-3 px-5 rounded-sm transition-colors cursor-pointer"
//                   >
//                     <Send size={16} />
//                     <span>{submitting ? "Sending..." : "Submit"}</span>
//                   </button>
//                 </form>
//               )}
//             </div>

//             {/* RIGHT SIDE: Company Information Table */}
//             <div className="lg:col-span-7 border border-gray-200 rounded-sm overflow-hidden shadow-sm">
//               <div className="grid grid-cols-1 md:grid-cols-3 bg-[#0a1a3a] text-white font-semibold">
//                 <div className="p-4 border-b md:border-b-0 md:border-r border-gray-700">
//                   Particulars
//                 </div>
//                 <div className="p-4 md:col-span-2">Information</div>
//               </div>

//               {contactData.map((item, index) => (
//                 <div
//                   key={item.label}
//                   className={`grid grid-cols-1 md:grid-cols-3 border-b border-gray-200 last:border-b-0 ${
//                     index % 2 === 0 ? "bg-white" : "bg-gray-50"
//                   }`}
//                 >
//                   <div className="p-4 md:border-r border-gray-200 font-semibold text-gray-800 flex items-center gap-2">
//                     <span className="text-blue-700 shrink-0">{item.icon}</span>
//                     <span>{item.label}</span>
//                   </div>

//                   <div className="p-4 md:col-span-2 text-gray-600 break-words">
//                     {item.label === "Email" ? (
//                       <a
//                         href={`mailto:${item.value}`}
//                         className="text-blue-600 hover:underline"
//                       >
//                         {item.value}
//                       </a>
//                     ) : item.label === "Existing Company Website" ? (
//                       <a
//                         href={item.value}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="text-blue-600 hover:underline"
//                       >
//                         {item.value}
//                       </a>
//                     ) : (
//                       item.value
//                     )}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Bottom Tagline */}
//           <div className="text-center mt-14">
//             <h3 className="text-2xl md:text-3xl font-bold text-[#0a1a3a] mb-2">
//               Continental Freight India Pvt Ltd.
//             </h3>
//             <p className="text-lg md:text-xl font-bold text-[#e5272c]">
//               Your Cargo. Our Commitment. Your Business, Our Priority.
//             </p>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }

"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Building2,
  MapPin,
  Mail,
  Globe,
  Monitor,
  Send,
  CheckCircle2,
  X,
} from "lucide-react";

const INITIAL_FORM_DATA = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

export default function ContactSection() {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [popupData, setPopupData] = useState<{
    open: boolean;
    submittedName: string;
  }>({
    open: false,
    submittedName: "",
  });

  const contactData = [
    {
      label: "Company",
      value: "Continental Freight India Pvt Ltd.",
      icon: <Building2 size={18} />,
    },
    {
      label: "Address",
      value: "B-121, Block B, Sector 2, Noida, Uttar Pradesh, India",
      icon: <MapPin size={18} />,
    },
    {
      label: "Email",
      value: "info@Continentalfreightind.com",
      icon: <Mail size={18} />,
    },
    {
      label: "Existing Company Website",
      value: "https://continentalfreightind.com",
      icon: <Globe size={18} />,
    },
    {
      label: "New Website",
      value: "To be developed for Continental Freight India Pvt Ltd",
      icon: <Monitor size={18} />,
    },
  ];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Failed to submit inquiry.");
      }

      const submittedName = formData.name.trim() || "there";
      setFormData(INITIAL_FORM_DATA);
      setPopupData({
        open: true,
        submittedName,
      });
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative z-0 w-full bg-white">
      {/* ================= SUBMISSION POPUP MODAL ================= */}
      {popupData.open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="inquiry-popup-title"
        >
          <div className="relative w-full max-w-md rounded-md border border-gray-200 bg-white p-6 shadow-xl">
            <button
              type="button"
              onClick={() =>
                setPopupData({ open: false, submittedName: "" })
              }
              aria-label="Close popup"
              className="absolute right-4 top-4 rounded-sm p-1 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-800 cursor-pointer"
            >
              <X size={18} />
            </button>

            <div className="flex items-center gap-2.5 text-emerald-700">
              <CheckCircle2 size={24} className="shrink-0 text-emerald-600" />
              <h3
                id="inquiry-popup-title"
                className="text-lg font-bold text-[#0a1a3a]"
              >
                Inquiry Submitted
              </h3>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-gray-600">
              Thank you,{" "}
              <span className="font-semibold text-gray-800">
                {popupData.submittedName}
              </span>
              . Your inquiry has been received, and our team will get in touch
              with you shortly.
            </p>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() =>
                  setPopupData({ open: false, submittedName: "" })
                }
                className="rounded-sm bg-[#0a1a3a] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#163269] cursor-pointer"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= TOP BANNER (HD Clear Image) ================= */}
      <section className="relative -mt-20 h-[300px] w-full overflow-hidden pt-20 sm:h-[400px] md:h-[500px]">
        <Image
          src="/ecomars/imageabout1.jpeg"
          alt="Contact Us - Continental Freight India Pvt Ltd"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
          quality={100}
        />

        <div className="absolute inset-0 bg-black/30" />

        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center">
          <h1 className="text-3xl font-bold uppercase tracking-wider text-white drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)] sm:text-4xl md:text-5xl lg:text-6xl">
            Contact Us
          </h1>
          <p className="mt-3 text-sm font-bold tracking-wide text-[#F28C28] drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] sm:text-base md:text-lg lg:text-xl">
            Your Trusted Partner in International Trade &amp; Business Solutions
          </p>
        </div>
      </section>

      {/* ================= FORM + PARTICULARS SECTION ================= */}
      <section className="w-full bg-white px-6 py-14 md:px-12 md:py-20 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* LEFT SIDE: User Inquiry Form */}
            <div className="rounded-md border border-gray-200 bg-gray-50 p-6 shadow-sm md:p-8 lg:col-span-5">
              <h2 className="mb-1 text-xl font-bold text-[#0a1a3a]">
                Send Us a Message
              </h2>
              <p className="mb-6 text-sm text-gray-600">
                Fill in your details, and our team will contact you soon.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1 block text-sm font-semibold text-gray-800"
                  >
                    Full Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full rounded-sm border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-800 focus:border-[#0a1a3a] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-1 block text-sm font-semibold text-gray-800"
                  >
                    Email Address *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="w-full rounded-sm border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-800 focus:border-[#0a1a3a] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-1 block text-sm font-semibold text-gray-800"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full rounded-sm border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-800 focus:border-[#0a1a3a] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-1 block text-sm font-semibold text-gray-800"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your requirement or message..."
                    className="w-full rounded-sm border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-800 focus:border-[#0a1a3a] focus:outline-none"
                  />
                </div>

                {errorMessage && (
                  <p className="text-sm font-medium text-red-600">
                    {errorMessage}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#0a1a3a] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#163269] disabled:opacity-60"
                >
                  <Send size={16} />
                  <span>{submitting ? "Sending..." : "Submit"}</span>
                </button>
              </form>
            </div>

            {/* RIGHT SIDE: Company Information Table */}
            <div className="overflow-hidden rounded-sm border border-gray-200 shadow-sm lg:col-span-7">
              <div className="grid grid-cols-1 bg-[#0a1a3a] font-semibold text-white md:grid-cols-3">
                <div className="border-b border-gray-700 p-4 md:border-b-0 md:border-r">
                  Particulars
                </div>
                <div className="p-4 md:col-span-2">Information</div>
              </div>

              {contactData.map((item, index) => (
                <div
                  key={item.label}
                  className={`grid grid-cols-1 border-b border-gray-200 last:border-b-0 md:grid-cols-3 ${
                    index % 2 === 0 ? "bg-white" : "bg-gray-50"
                  }`}
                >
                  <div className="flex items-center gap-2 border-gray-200 p-4 font-semibold text-gray-800 md:border-r">
                    <span className="shrink-0 text-blue-700">{item.icon}</span>
                    <span>{item.label}</span>
                  </div>

                  <div className="break-words p-4 text-gray-600 md:col-span-2">
                    {item.label === "Email" ? (
                      <a
                        href={`mailto:${item.value}`}
                        className="text-blue-600 hover:underline"
                      >
                        {item.value}
                      </a>
                    ) : item.label === "Existing Company Website" ? (
                      <a
                        href={item.value}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline"
                      >
                        {item.value}
                      </a>
                    ) : (
                      item.value
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Tagline */}
          <div className="mt-14 text-center">
            <h3 className="mb-2 text-2xl font-bold text-[#0a1a3a] md:text-3xl">
              Continental Freight India Pvt Ltd.
            </h3>
            <p className="text-lg font-bold text-[#e5272c] md:text-xl">
              Your Cargo. Our Commitment. Your Business, Our Priority.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}