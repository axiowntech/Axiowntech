"use client";

import { useState, useEffect } from "react";
import MegaMenu from "./MegaMenu";

const menuData = {
  "Our Core": {
    page: "/ourcore",
    title: "Our Core",
    items: [
      { name: "About Us", href: "/ourcore#about-us" },
      { name: "Vision", href: "/ourcore#vision" },
      { name: "Mission", href: "/ourcore#mission" },
      { name: "Leadership", href: "/ourcore#leadership" },
    ],
  },

  "Our Services": {
    page: "/ourservices",
    title: "Our Services",
    items: [

      { name: "Website & App Developent", href: "/ourservices#web-design" },
      { name: "E-Commerce Solutions", href: "/ourservices#e-commercesolutions" },
      { name: "UI/UX Design", href: "/ourservices#ui-ux" },
      { name: "SEO Optimization", href: "/ourservices#seo" },
      {name :"AI & Automation Solutions" ,href : "/ourservices#ai&automation-solutions"},
      {name :"CRM & Business Software" ,href : "/ourservices#crm&business-software"},
      {name :"Branding & Design" ,href : "/ourservices#branding-design"},
      {name :"Social Media Marketing" ,href : "/ourservices#social-media-marketing"},
      {name :"Performance Marketing" ,href : "/ourservices#performance-marketing"},
      {name :"Content Creation" ,href : "/ourservices#content-creation"},

      
    ],
  }, 

  "Our Thoughts": {
    page: "/ourthought",
    title: "Our Thoughts",
    items: [
      { name: "Case Studies", href: "/ourthought#case-studies" },
      { name: "Insights", href: "/ourthought#insights" },
      { name: "Resources", href: "/ourthought#resources" },
      { name: "Industry News", href: "/ourthought#industry-news" },
    ],
  },
};

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* NAVBAR */}
      <header 
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 ${
          isScrolled 
            ? "bg-[#222222] shadow-lg" 
            : "bg-[#222222]"
        }`}
      >
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 xl:px-24 py-4 md:py-6">
          <div className="flex items-center justify-between">
            {/* LOGO */}
            <a
              href="/"
              aria-label="Axiowntech home"
              className="text-[#F5F5F5] font-logo font-semibold text-phi-1 tracking-[-0.01em] leading-none"
            >
              Axiowntech
            </a>

            {/* HAMBURGER */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="relative w-8 h-8 flex items-center justify-center z-[120]"
              aria-label="Menu"
            >
              {/* Top Line */}
              <span
                className={`absolute w-5 h-[1.5px] bg-white transition-all duration-500 ease-in-out ${
                  menuOpen ? "rotate-45" : "-translate-y-[4px]"
                }`}
              />

              {/* Bottom Line */}
              <span
                className={`absolute w-5 h-[1.5px] bg-white transition-all duration-500 ease-in-out ${
                  menuOpen ? "-rotate-45" : "translate-y-[4px]"
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* MEGA MENU */}
      <MegaMenu
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        menuData={menuData}
      />
    </>
  );
}