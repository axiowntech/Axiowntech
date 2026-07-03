"use client";

import React, { useState, useEffect, useRef } from "react";
import Navbar from "@/components/Navbar";
import ServicesSection from "@/components/ServicesSection";
import "./globals.css";
import OurTeamSection from "@/components/Ourteam";
import CTA from "@/components/Cta";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import ContactModal from "@/components/ContactModal";
import Lenis from "lenis";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");
  const lenisRef = useRef(null);

  const openModal = (service = "") => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  // Initialize Lenis for smooth scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    lenisRef.current = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Cleanup on unmount
    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <main className="min-h-screen bg-[#222222]">
        <Navbar />

        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center px-6 lg:px-8 pt-20">
          <div className="max-w-6xl mx-auto text-center">
            {/* Heading */}
            <h1 className="text-[2.5rem] sm:text-[3.2rem] md:text-[4rem] lg:text-[4rem] font-overpass-light text-[#F5F5F5] leading-[1.2] tracking-[0.04em]">
              We Build Everything
              <br />
              <span className="font-overpass-medium">
                Your Business Needs to{" "}
              </span>
              <span className="relative inline-flex items-center justify-center px-4 py-1 text-white font-overpass-semibold">
                Grow
                {/* Top Left */}
                <span className="absolute top-0 left-0 w-6 h-6 border-l-5 border-t-5 border-[#B8B8B8] rounded-tl-sm" />
                {/* Top Right */}
                <span className="absolute top-0 right-0 w-6 h-6 border-r-5 border-t-5 border-[#B8B8B8] rounded-tr-sm" />
                {/* Bottom Left */}
                <span className="absolute bottom-0 left-0 w-6 h-6 border-l-5 border-b-5 border-[#B8B8B8] rounded-bl-sm" />
                {/* Bottom Right */}
                <span className="absolute bottom-0 right-0 w-6 h-6 border-r-5 border-b-5 border-[#B8B8B8] rounded-br-sm" />
              </span>
            </h1>

            {/* Description */}
            <p className="mt-8 max-w-3xl mx-auto text-[16px] sm:text-[16px] md:text-xl text-[#F5F5F5] leading-[1.9] tracking-wider">
              From websites and applications to branding, marketing, and automation — we create scalable
              digital solutions that help ambitious businesses grow faster and stand out in competitive markets.
            </p>

            {/* CTA Buttons */}
            <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
              {/* Start Your Project Button - Opens Modal */}
              <button
                onClick={() => openModal()}
                className="group relative inline-flex items-center gap-2 px-8 py-4 overflow-hidden border border-white/20 rounded-full text-sm md:text-base uppercase tracking-[0.15em] text-[#F5F5F5] transition-all duration-300 hover:bg-[#F5F5F5] hover:text-[#222222] active:bg-[#F5F5F5] active:text-[#222222] cursor-pointer"
              >
                <span className="relative h-5 overflow-hidden flex items-center">
                  {/* First Text */}
                  <span className="block transition-transform duration-300 group-hover:-translate-y-full group-active:-translate-y-full">
                    Start Your Project
                  </span>
                  {/* Second Text */}
                  <span className="absolute left-0 top-full transition-transform duration-300 group-hover:-translate-y-full group-active:-translate-y-full">
                    Start Your Project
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
                className="group relative inline-flex items-center gap-2 px-9 py-4 overflow-hidden border border-white/20 rounded-full text-sm md:text-base uppercase tracking-[0.15em] text-[#F5F5F5] transition-all duration-300 hover:bg-[#F5F5F5] hover:text-[#222222] active:bg-[#F5F5F5] active:text-[#222222] cursor-pointer"
              >
                <span className="relative h-5 overflow-hidden flex items-center">
                  {/* First Text */}
                  <span className="block transition-transform duration-300 group-hover:-translate-y-full group-active:-translate-y-full">
                    View Our Services
                  </span>
                  {/* Second Text */}
                  <span className="absolute left-0 top-full transition-transform duration-300 group-hover:-translate-y-full group-active:-translate-y-full">
                    View Our Services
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