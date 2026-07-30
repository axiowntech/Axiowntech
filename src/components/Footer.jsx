"use client";

import React, { useState } from 'react';
import ContactModal from '@/components/ContactModal';
import { FaInstagram } from "react-icons/fa";
export default function Footer() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");

  const openModal = (service = "") => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  return (
    <>
      <footer className="bg-[#222222] border-t border-white/10">
        {/* Mobile Layout */}
        <div className="block md:hidden px-6 sm:px-8 py-8">
          <div className="text-center mb-6">
            <div className="text-white text-4xl sm:text-5xl font-light">
              we<span className="font-medium">build</span>
            </div>
          </div>

          <div className="flex flex-col gap-3 mb-6">
            <a href="#" className="text-white/60 hover:text-white text-base font-light uppercase tracking-[0.15em] transition duration-300 text-center py-2">
              our work
            </a>
            <a href="#" className="text-white/60 hover:text-white text-base font-light uppercase tracking-[0.15em] transition duration-300 text-center py-2">
              our thought 
            </a>
            <a href="#" className="text-white/60 hover:text-white text-base font-light uppercase tracking-[0.15em] transition duration-300 text-center py-2">
              our services
            </a>
          </div>

          <div className="mb-8">
            <h2 className="text-white text-2xl sm:text-3xl font-light tracking-tight mb-2 text-center">
              ready to get started?
            </h2>
            <p className="text-white/60 text-base sm:text-lg font-light mb-5 text-center">
              take your business to another level
            </p>
            
            <div className="flex flex-col items-center gap-5">
              <button
                onClick={() => openModal()}
                className="
                  text-white 
                  text-base sm:text-lg 
                  font-light 
                  tracking-wide
                  group 
                  inline-flex 
                  items-center 
                  gap-2 
                  px-6 sm:px-8 
                  py-3 sm:py-4
                  border border-white/30
                  rounded-full
                  hover:bg-white/10
                  active:bg-white/10
                  hover:border-white/50
                  active:border-white/50
                  transition-all 
                  duration-300
                  cursor-pointer
                  uppercase
                "
              >
                <span>let's go</span>
                <span className="transform transition-transform duration-300 group-hover:translate-x-1 group-active:translate-x-1">
                  →
                </span>
              </button>

              {/* Social Media Icons - Mobile - FIXED */}
              <div className="flex gap-6 sm:gap-8">
                {/* Instagram - Complete Path */}
                <a href="https://www.instagram.com/axiowntech?igsh=MWQ0bjV1MHFqeHUycw==" className="text-white/60 hover:text-white transition-all duration-300 hover:scale-110 transform" aria-label="Instagram">
                  <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM12 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                  </svg>
                </a>

                {/* LinkedIn - Complete Path */}
                <a href="#" className="text-white/60 hover:text-white transition-all duration-300 hover:scale-110 transform" aria-label="LinkedIn">
                  <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451c.979 0 1.771-.773 1.771-1.729V1.729C24 .774 23.204 0 22.225 0z"/>
                  </svg>
                </a>

                {/* Twitter/X - Complete Path */}
                <a href="#" className="text-white/60 hover:text-white transition-all duration-300 hover:scale-110 transform" aria-label="Twitter">
                  <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 0021.193-11.76c0-.21-.005-.426-.015-.636A9.936 9.936 0 0024 4.59z"/>
                  </svg>
                </a>

                {/* Facebook - Complete Path */}
                <a href="#" className="text-white/60 hover:text-white transition-all duration-300 hover:scale-110 transform" aria-label="Facebook">
                  <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-5">
            <p className="text-white/40 text-xs sm:text-sm font-light tracking-wide text-center">
              © 2022 webuild. All rights reserved.
            </p>
            <p className="text-white/40 text-xs sm:text-sm font-light tracking-wide text-center mt-1.5">
              Privacy Policy | Terms of Service
            </p>
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden md:block">
          <div className="flex flex-row justify-between items-center gap-8 pt-10 px-6 sm:px-12 md:px-20 lg:px-24">
            <div className="text-white text-3xl sm:text-4xl md:text-5xl font-light whitespace-nowrap">
              we<span className="font-medium">build</span>
            </div>
            
            <div className="flex flex-wrap gap-6 sm:gap-8 md:gap-10">
              <a href="/ourcore" className="text-white/60 hover:text-white text-sm sm:text-base font-light uppercase tracking-[0.15em] transition duration-300 hover:translate-x-1 transform inline-block">
                our core
              </a>
               <a href="/ourservices" className="text-white/60 hover:text-white text-sm sm:text-base font-light uppercase tracking-[0.15em] transition duration-300 hover:translate-x-1 transform inline-block">
                our services
              </a>
              <a href="/ourthought" className="text-white/60 hover:text-white text-sm sm:text-base font-light uppercase tracking-[0.15em] transition duration-300 hover:translate-x-1 transform inline-block">
                our thought
              </a>
             
            </div>
          </div>

          <div className="mt-10 mb-12 px-6 sm:px-12 md:px-20 lg:px-24">
            <h2 className="text-white text-2xl sm:text-3xl md:text-4xl font-light tracking-tight mb-3 text-center sm:text-left">
              ready to get started?
            </h2>
            <p className="text-white/60 text-base sm:text-lg font-light mb-6 text-center sm:text-left">
              take your business to another level
            </p>
            
            <div className="flex flex-row justify-between items-center gap-6 sm:gap-8">
              <button
                onClick={() => openModal()}
                className="
                  group
                  relative
                  inline-flex
                  items-center
                  gap-2
                  px-8
                  py-4
                  overflow-hidden
                  border
                  border-white/20
                  rounded-full
                  text-sm
                  uppercase
                  tracking-[0.15em]
                  text-[#F5F5F5]
                  transition-all
                  duration-300
                  hover:bg-[#F5F5F5]
                  hover:text-[#222222]
                  active:bg-[#F5F5F5]
                  active:text-[#222222]
                  cursor-pointer
                "
              >
                <span className="relative h-5 overflow-hidden flex items-center">
                  <span className="block transition-transform duration-300 group-hover:-translate-y-full group-active:-translate-y-full">
                    Let's Go 
                  </span>
                  <span className="absolute left-0 top-full transition-transform duration-300 group-hover:-translate-y-full group-active:-translate-y-full">
                    Let's Go 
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

              {/* Social Media Icons - Desktop - FIXED */}
               <div className="flex justify-center gap-8 sm:gap-10 mb-8">
      <a href="https://www.instagram.com/axiowntech?igsh=MWQ0bjV1MHFqeHUycw==" className="text-white/60 hover:text-white transition-all duration-300 hover:scale-110 transform" aria-label="Instagram">
                  <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM12 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                  </svg>
                </a>        <a
              href="#"
              className="text-white/60 hover:text-white transition-all duration-300 hover:scale-110 transform"
              aria-label="LinkedIn"
            >
              <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452z"/>
              </svg>
            </a>
            <a
              href="#"
              className="text-white/60 hover:text-white transition-all duration-300 hover:scale-110 transform"
              aria-label="Twitter"
            >
              <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 0021.193-11.76c0-.21-.005-.426-.015-.636A9.936 9.936 0 0024 4.59z"/>
              </svg>
            </a>
            <a 
              href="#"
              className="text-white/60 hover:text-white transition-all duration-300 hover:scale-110 transform"
              aria-label="Facebook"
            >
              <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
          </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6 px-6 sm:px-12 md:px-20 lg:px-24 pb-6">
            <p className="text-white/40 text-xs sm:text-sm font-light tracking-wide text-center">
              © 2022 webuild. All rights reserved. | Privacy Policy | Terms of Service
            </p>
          </div>
        </div>
      </footer>

      <ContactModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        preselectedService={selectedService}
      />
    </>
  );
}