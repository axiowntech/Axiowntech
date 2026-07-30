"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function CTA() {


  return (
  <>
  {/* CTA Section */}
      <section id="contact" className="min-h-[50vh] sm:min-h-[60vh] flex items-center justify-center px-4 sm:px-6 md:px-12 lg:px-24 py-12 sm:py-16 md:py-20 bg-[#F5F5F5] border-t border-gray-200">
        <div className="max-w-5xl mx-auto w-full text-center">
          <div className="inline-block mb-3 sm:mb-4 px-3 sm:px-4 py-1 sm:py-1.5 bg-[#222222]/5 border border-[#222222]/10 rounded-full">
            <span className="font-overpass-medium text-[14px] sm:text-xs md:text-base text-[#222222]/50 tracking-[0.15em] uppercase">
              Let's Connect
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-overpass-light text-[#222222] mb-2 sm:mb-3 md:mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-[#222222]/60 text-[16px] sm:text-[16px] md:text-2xl max-w-2xl mx-auto font-overpass-regular mb-6 sm:mb-8">
            Let's collaborate and bring your vision to life. Get in touch with our team today.
          </p>
          <a
            href="mailto:info@axiowntech.com"
            className="group relative inline-flex items-center gap-2 px-6 sm:px-8 md:px-10 py-3 sm:py-4 overflow-hidden border border-[#222222]/20 rounded-full text-[14px] sm:text-sm uppercase tracking-[0.15em] text-[#222222] transition-all duration-300 hover:bg-[#222222] hover:text-[#F5F5F5] active:bg-[#222222] active:text-[#F5F5F5]"
          >
            <span className="relative h-4 sm:h-5 overflow-hidden flex items-center">
              <span className="block transition-transform duration-300 group-hover:-translate-y-full group-active:-translate-y-full">
                CONTACT US
              </span>
              <span className="absolute left-0 top-full transition-transform duration-300 group-hover:-translate-y-full group-active:-translate-y-full">
                CONTACT US
              </span>
            </span>
            <svg
              className="w-3 h-3 sm:w-4 sm:h-4 transition-all duration-300 group-hover:translate-x-1 group-active:translate-x-1"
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
          </a>
        </div>
      </section></>  );
}