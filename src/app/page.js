"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
const ServicesSection = dynamic(() => import("@/components/ServicesSection"));
import "./globals.css";
const OurTeamSection = dynamic(() => import("@/components/Ourteam"));
const Testimonials = dynamic(() => import("@/components/Testimonials"));
import ContactModal from "@/components/ContactModal";
import { Instrument_Serif } from "next/font/google";

// Hero accent: an elegant italic serif against Manrope (the site font)
const serif = Instrument_Serif({ weight: "400", style: "italic", subsets: ["latin"] });

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");

  const openModal = (service = "") => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  return (
    <>
      <main className="min-h-screen bg-[#222222]">

        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center px-6 lg:px-8 pt-20">
          <div className="max-w-6xl mx-auto text-center">
            {/* Heading */}
            <h1 className="font-semibold text-hero md:text-hero-wide xl:text-hero-xl tracking-[-0.02em] [word-spacing:0.08em] text-[#F5F5F5]">
              <span className="block text-[min(6.8vw,1.618rem)] leading-[1.272] md:text-phi-2 xl:text-hero-intro-xl font-normal tracking-[-0.01em] [word-spacing:normal]">
                Every business has a story.
              </span>{" "}
              <span className="block mt-[0.618rem] md:mt-[1rem]">
                We build the next <br className="md:hidden" />
                <span className={`${serif.className} relative inline-block px-[0.2em] leading-none text-[1.128em] tracking-normal`}>
                  chapter
                  <span className="absolute top-0 left-0 w-[1rem] h-[1rem] md:w-[1.272rem] md:h-[1.272rem] border-l-3 border-t-3 md:border-l-4 md:border-t-4 border-[#B8B8B8]" />
                  <span className="absolute top-0 right-0 w-[1rem] h-[1rem] md:w-[1.272rem] md:h-[1.272rem] border-r-3 border-t-3 md:border-r-4 md:border-t-4 border-[#B8B8B8]" />
                  <span className="absolute -bottom-1 left-0 w-[1rem] h-[1rem] md:w-[1.272rem] md:h-[1.272rem] border-l-3 border-b-3 md:border-l-4 md:border-b-4 border-[#B8B8B8]" />
                  <span className="absolute -bottom-1 right-0 w-[1rem] h-[1rem] md:w-[1.272rem] md:h-[1.272rem] border-r-3 border-b-3 md:border-r-4 md:border-b-4 border-[#B8B8B8]" />
                </span>
              </span>
            </h1>

            {/* Description */}
            <p className="mt-[1.618rem] max-w-[30.25rem] md:max-w-[40rem] mx-auto text-balance text-phi-base md:text-phi-root text-[#F5F5F5]/70">
              Websites, apps, branding, marketing and automation, all from one team
              that helps your business get noticed and keep growing.
            </p>

            {/* CTA Buttons */}
            <div className="mt-[2.618rem] max-w-[30.25rem] mx-auto flex flex-col sm:flex-row items-center justify-center gap-[1rem]">
              {/* Start Your Project Button - Opens Modal */}
              <button
                onClick={() => openModal()}
                className="group relative inline-flex items-center justify-center gap-2 w-64 sm:w-auto sm:flex-1 py-[1rem] overflow-hidden border rounded-full text-phi-base leading-5 font-medium transition-all duration-300 cursor-pointer border-[#F5F5F5] bg-[#F5F5F5] text-[#222222] hover:bg-transparent hover:text-[#F5F5F5] active:bg-transparent active:text-[#F5F5F5]"
              >
                <span className="relative h-5 overflow-hidden flex items-center">
                  {/* First Text */}
                  <span className="block transition-transform duration-300 group-hover:-translate-y-full group-active:-translate-y-full">
                    Start your project
                  </span>
                  {/* Second Text */}
                  <span className="absolute left-0 top-full transition-transform duration-300 group-hover:-translate-y-full group-active:-translate-y-full">
                    Start your project
                  </span>
                </span>
                <svg
                  className="w-4 h-4 transition-all duration-300 group-hover:translate-x-1 group-active:translate-x-1"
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
              </button>

              {/* View Our Services Button - Navigates to Services */}
              <a
                href="/ourservices"
                className="group relative inline-flex items-center justify-center gap-2 w-64 sm:w-auto sm:flex-1 py-[1rem] overflow-hidden border rounded-full text-phi-base leading-5 font-medium transition-all duration-300 cursor-pointer border-white/30 text-[#F5F5F5] hover:bg-[#F5F5F5] hover:text-[#222222] active:bg-[#F5F5F5] active:text-[#222222]"
              >
                <span className="relative h-5 overflow-hidden flex items-center">
                  {/* First Text */}
                  <span className="block transition-transform duration-300 group-hover:-translate-y-full group-active:-translate-y-full">
                    View our services
                  </span>
                  {/* Second Text */}
                  <span className="absolute left-0 top-full transition-transform duration-300 group-hover:-translate-y-full group-active:-translate-y-full">
                    View our services
                  </span>
                </span>
                <svg
                  className="w-4 h-4 transition-all duration-300 group-hover:translate-x-1 group-active:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 12 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </a>
            </div>
          </div>
        </section>

        <ContactModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          preselectedService={selectedService}
        />
      </main>

      <OurTeamSection />
      <ServicesSection />
      <Testimonials />
    </>
  );
}