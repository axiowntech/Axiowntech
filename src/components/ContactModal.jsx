"use client";

import { useState, useEffect, useRef } from "react";

export default function ContactModal({ isOpen, onClose, preselectedService = "" }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    state: "",
    service: preselectedService || "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const states = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
    "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
    "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya",
    "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim",
    "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand",
    "West Bengal", "Andaman and Nicobar Islands", "Chandigarh",
    "Dadra and Nagar Haveli and Daman and Diu", "Delhi",
    "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry",
  ];

  const services = [
    "Website & App Development", "E-Commerce Solutions", "UI/UX Design",
    "SEO Optimization", "AI & Automation Solutions", "CRM & Business Software",
    "Branding & Design", "Social Media Marketing", "Performance Marketing",
    "Content Creation",
  ];

  const scrollYRef = useRef(0);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      scrollYRef.current = window.scrollY;
      document.body.style.overflow = "hidden";
      document.body.style.position = "fixed";
      document.body.style.width = "100%";
      document.body.style.top = `-${scrollYRef.current}px`;
    } else {
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width = "";
      document.body.style.top = "";
      window.scrollTo(0, scrollYRef.current);
    }
  }, [isOpen]);

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  setIsSubmitting(true);

  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...formData,
        company_website: e.target.elements.company_website.value,
      }),
    });

    const data = await res.json();

    if (data.success) {
      setIsSuccess(true);

      setTimeout(() => {
        setIsSuccess(false);
        onClose();

        setFormData({
          name: "",
          email: "",
          phone: "",
          state: "",
          service: "",
        });
      }, 2000);
    } else {
      alert(data.message || "We could not send your request. Please try again.");
    }
  } catch (error) {
    console.error(error);
    alert("Something went wrong.");
  }

  setIsSubmitting(false);
};

  if (!isOpen) return null;

  const inputClass =
    "w-full px-4 py-3 bg-white/[0.04] border border-white/10 rounded-xl text-[#F5F5F5] text-sm font-overpass-regular placeholder-[#F5F5F5]/30 outline-none focus:border-[#F5F5F5]/40 focus:bg-white/[0.06] focus:ring-2 focus:ring-white/10 transition-all duration-200";

  const labelClass =
    "block text-[#F5F5F5]/50 text-[11px] font-overpass-medium mb-1.5 uppercase tracking-[0.12em]";

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 z-[200] backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]"
        onClick={onClose}
      />

      {/* Modal */}
      <div
        className="fixed inset-0 z-[201] flex items-center justify-center px-4 sm:px-6 py-6"
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
      >
        <div
          className="relative bg-[#1c1c1c] rounded-3xl w-full max-w-md sm:max-w-xl p-6 sm:p-9 border border-white/10 shadow-2xl max-h-[92vh] overflow-y-auto animate-[modalIn_0.25s_ease-out]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 sm:top-6 sm:right-6 w-9 h-9 flex items-center justify-center rounded-full text-white/40 hover:text-white hover:bg-white/10 active:bg-white/10 transition-all duration-200"
            aria-label="Close"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Header */}
          <div className="text-left mb-7 pr-10">
            
            <h2 id="contact-modal-title" className="text-2xl sm:text-3xl font-overpass-light text-[#F5F5F5] leading-tight">
              Get Your Free Consultation
            </h2>
            <p className="text-[#F5F5F5]/40 text-sm font-overpass-regular mt-2">
              Fill in the details below and we'll get back to you within 24 hours.
            </p>
          </div>

          {/* Success Message */}
          {isSuccess ? (
            <div className="text-center py-10">
              <div className="w-16 h-16 mx-auto rounded-full bg-green-500/15 flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-[#F5F5F5] font-overpass-medium text-xl">Request received</h3>
              <p className="text-[#F5F5F5]/50 font-overpass-regular mt-1 text-sm">
                We'll reach out to you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Spam trap: hidden from people, left empty by real visitors */}
              <input
                type="text"
                name="company_website"
                defaultValue=""
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />
              {/* Name + Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
           
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Name"
                    className={inputClass}
                  />
                </div>

                <div>
             
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Email"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Phone + State */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="Contact No."
                    className={inputClass}
                  />
                </div>

                <div>
  
                  <div className="relative">
                    <select
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                      required
                      className={`${inputClass} appearance-none cursor-pointer pr-10`}
                    >
                      <option value="" className="bg-[#1c1c1c] text-[#F5F5F5]/50">
                        Select state
                      </option>
                      {states.map((state) => (
                        <option key={state} value={state} className="bg-[#1c1c1c] text-[#F5F5F5]">
                          {state}
                        </option>
                      ))}
                    </select>
                    <svg
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#F5F5F5]/40 pointer-events-none"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Service */}
              <div>
             
                <div className="relative">
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    disabled={!!preselectedService}
                    className={`${inputClass} appearance-none pr-10 ${
                      preselectedService ? "opacity-60 cursor-not-allowed" : "cursor-pointer"
                    }`}
                  >
                    <option value="" className="bg-[#1c1c1c] text-[#F5F5F5]/50">
                      Select a service...
                    </option>
                    {services.map((service) => (
                      <option key={service} value={service} className="bg-[#1c1c1c] text-[#F5F5F5]">
                        {service}
                      </option>
                    ))}
                  </select>
                  <svg
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#F5F5F5]/40 pointer-events-none"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              {/* Submit Button */}
         <button
  type="submit"
  disabled={isSubmitting}
  className="group relative inline-flex items-center justify-center gap-2 w-full px-8 py-4 mt-2 overflow-hidden border border-[#222222]/20 rounded-full text-sm uppercase tracking-[0.15em] font-overpass-medium text-[#222222] bg-[#F5F5F5] transition-all duration-300 hover:bg-[#222222] hover:text-[#F5F5F5] hover:border-[#222222] disabled:opacity-50 disabled:cursor-not-allowed"
>
  {isSubmitting ? (
    <>
      <svg className="animate-spin w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
      </svg>
      <span className="font-overpass-medium">Sending...</span>
    </>
  ) : (
    <>
      <span className="relative h-5 overflow-hidden flex items-center">
        <span className="block transition-transform duration-300 group-hover:-translate-y-full group-active:-translate-y-full">
          Send Request
        </span>
        <span className="absolute left-0 top-full transition-transform duration-300 group-hover:-translate-y-full group-active:-translate-y-full">
          Send Request
        </span>
      </span>
      <svg
        className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-active:translate-x-1"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M13 7l5 5m0 0l-5 5m5-5H6"
        />
      </svg>
    </>
  )}
</button>

              <p className="text-center text-[#F5F5F5]/30 text-[11px] font-overpass-regular pt-1">
                We respect your privacy. No spam, ever.
              </p>
            </form>
          )}
        </div>
      </div>

      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes modalIn {
          from { opacity: 0; transform: translateY(12px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </>
  );
}