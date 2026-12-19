"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import ContactModal from "@/components/ContactModal";
import {
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
  FaFacebookF,
} from "react-icons/fa6";
export default function MegaMenu({ menuOpen, setMenuOpen, menuData }) {
  const menuRef = useRef(null);
  const contactRef = useRef(null);
  const [activeMenu, setActiveMenu] = useState(null);
  const [touchStart, setTouchStart] = useState(null);
  const [expandedMobile, setExpandedMobile] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");

  const openModal = (service = "") => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  // Lock body scroll when menu opens
  useEffect(() => {
    if (menuOpen) {
      const scrollY = window.scrollY;
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
      document.body.style.overflow = 'hidden';
    } else {
      const scrollY = document.body.style.top;
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      document.body.style.overflow = '';
      if (scrollY) {
        window.scrollTo(0, parseInt(scrollY || '0') * -1);
      }
    }

    return () => {
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuRef.current) return;

    if (menuOpen) {
      gsap.to(menuRef.current, {
        y: 0,
        duration: 0.8,
        ease: "power4.inOut",
      });

      gsap.fromTo(
        ".menu-item",
        {
          opacity: 0,
          y: 40,
        },
        {
          opacity: 1,
          y: 0,
          stagger: 0.08,
          duration: 0.7,
          delay: 0.2,
          ease: "power3.out",
        }
      );

      gsap.fromTo(
        contactRef.current,
        {
          opacity: 0,
          x: 30,
        },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          delay: 0.5,
          ease: "power3.out",
        }
      );
    } else {
      gsap.to(menuRef.current, {
        y: "-100%",
        duration: 0.7,
        ease: "power4.inOut",
      });
    }
  }, [menuOpen]);

  // Close menu on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape" && menuOpen) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [menuOpen, setMenuOpen]);

  // Handle touch swipe to close
  const handleTouchStart = (e) => {
    if (e.target.closest('button') || e.target.closest('a')) {
      return;
    }
    setTouchStart(e.touches[0].clientY);
  };

  const handleTouchMove = (e) => {
    if (!touchStart) return;
    const currentTouch = e.touches[0].clientY;
    const diff = currentTouch - touchStart;

    if (diff > 100) {
      setMenuOpen(false);
      setTouchStart(null);
    }
  };

  const handleTouchEnd = () => {
    setTouchStart(null);
  };

  // Handle navigation and close menu
  const handleNavigation = (href) => {
    setMenuOpen(false);
    window.location.href = href;
  };

  // Toggle mobile expansion
  const toggleMobileExpand = (item, e) => {
    e.stopPropagation();
    setExpandedMobile(expandedMobile === item ? null : item);
  };

  // Get number of columns based on items count
  const getColumns = (items) => {
    const count = items.length;
    if (count <= 4) return 1;
    if (count <= 8) return 2;
    if (count <= 12) return 3;
    return 4;
  };

  // Check if it's the "Our Services" tab
  const isServicesTab = (menuKey) => {
    return menuKey === "Our Services";
  };

  return (
    <>
      <div
        ref={menuRef}
        className="fixed inset-0 bg-gradient-to-br from-[#1f1f1f] to-[#2a2a2a] z-[90] -translate-y-full overflow-hidden"
        onTouchStart={handleTouchStart} 
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* DESKTOP */}
        <div className="hidden lg:flex h-full relative">
          {/* LEFT SIDE */}
          <div className="w-full lg:w-[40%] px-6 sm:px-12 md:px-20 lg:px-24 pt-24 sm:pt-28 md:pt-32 lg:pt-20 pb-8 sm:pb-12 flex flex-col h-full">
            {/* MAIN NAV */}
            <div className="flex-1 flex flex-col justify-center lg:justify-evenly gap-6 sm:gap-8 md:gap-10 lg:gap-0">
              {Object.keys(menuData).map((item) => (
                <button
                  key={item}
                  onMouseEnter={() => setActiveMenu(item)}
                  onClick={() => {
                    const pageData = menuData[item];
                    if (pageData && pageData.page) {
                      handleNavigation(pageData.page);
                    }
                  }}
                  className={`menu-item text-left text-white text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-5xl font-light tracking-tight transition-all duration-300 hover:opacity-100 relative group ${
                    activeMenu === item ? "opacity-100" : "opacity-40"
                  }`}
                >
                  <span className="inline-block transition-transform  duration-300 group-hover:scale-110">
                    {item}
                  </span>
                </button>
              ))}
            </div>

            {/* FOOTER */}
            <div className="border-t border-white/10 pt-6 sm:pt-8 mt-8 sm:mt-0">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex gap-6 sm:gap-8">
                <div className="flex items-center gap-15">
  <a href="https://www.instagram.com/axiowntech" target="_blank" rel="noopener noreferrer">
    <FaInstagram className="w-6 h-6 sm:w-7 sm:h-7 text-white/60 hover:text-white transition-all duration-300 hover:scale-110" />
  </a>

  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
    <FaLinkedinIn className="w-6 h-6 sm:w-7 sm:h-7 text-white/60 hover:text-white transition-all duration-300 hover:scale-110" />
  </a>

  <a href="https://x.com" target="_blank" rel="noopener noreferrer">
    <FaXTwitter className="w-6 h-6 sm:w-7 sm:h-7 text-white/60 hover:text-white transition-all duration-300 hover:scale-110" />
  </a>

  <a href="https://www.facebook.com/profile.php?id=61597514404290" target="_blank" rel="noopener noreferrer">
    <FaFacebookF className="w-6 h-6 sm:w-7 sm:h-7 text-white/60 hover:text-white transition-all duration-300 hover:scale-110" />
  </a>
</div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="flex-1 px-6 sm:px-12 md:px-20 lg:px-32 xl:px-40 pt-16 sm:pt-20 md:pt-24 lg:pt-20 pb-20 sm:pb-24 md:pb-28 lg:pb-30 flex items-center justify-center lg:justify-start overflow-hidden">
            {activeMenu && (
              <div className="w-full max-w-5xl animate-fadeIn">
                <p className="text-white/40 uppercase tracking-[0.2em] sm:tracking-[0.3em] text-xs sm:text-sm mb-6 sm:mb-8 md:mb-10 lg:mb-12 font-light">
                  {menuData[activeMenu].title}
                </p>

                {/* Special: For "Our Services" - Two column layout with smaller font */}
                {isServicesTab(activeMenu) ? (
                  <div className="grid grid-cols-2 gap-x-12 gap-y-6">
                    {menuData[activeMenu].items.map((item, idx) => (
                      <div
                        key={item.name}
                        onClick={() => handleNavigation(item.href)}
                        className="text-white text-base sm:text-lg md:text-2xl font-light tracking-tight cursor-pointer hover:translate-x-3 transition-all duration-300 group flex items-center gap-3"
                        style={{
                          animationDelay: `${idx * 0.04}s`,
                          animation: "slideInRight 0.5s ease-out forwards",
                          opacity: 0,
                          transform: "translateX(-20px)",
                        }}
                      >
                        <span className="opacity-0 group-hover:opacity-100 transition-all duration-300 text-white/40">
                          →
                        </span>
                        {item.name}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className={`grid ${
                    getColumns(menuData[activeMenu].items) === 1 ? 'grid-cols-1' :
                    getColumns(menuData[activeMenu].items) === 2 ? 'grid-cols-1 md:grid-cols-2' :
                    getColumns(menuData[activeMenu].items) === 3 ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' :
                    'grid-cols-1 md:grid-cols-2 lg:grid-cols-4'
                  } gap-4 sm:gap-6 md:gap-x-8 md:gap-y-6`}>
                    {menuData[activeMenu].items.map((item, idx) => (
                      <div
                        key={item.name}
                        onClick={() => handleNavigation(item.href)}
                        className="text-white text-lg sm:text-xl md:text-2xl lg:text-4xl font-light tracking-tight cursor-pointer hover:translate-x-3 transition-all duration-300 group flex items-center gap-3 py-1.5"
                        style={{
                          animationDelay: `${idx * 0.04}s`,
                          animation: "slideInRight 0.5s ease-out forwards",
                          opacity: 0,
                          transform: "translateX(-20px)",
                        }}
                      >
                        <span className="opacity-0 group-hover:opacity-100 transition-all duration-300 text-white/40">
                          →
                        </span>
                        {item.name}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Contact Button - Opens Modal */}
          <div className="absolute bottom-6 sm:bottom-8 md:bottom-10 lg:bottom-12 right-6 sm:right-8 md:right-10 lg:right-12">
            <button
              ref={contactRef}
              onClick={() => openModal()}
              className="text-white text-base sm:text-lg md:text-3xl font-light hover:opacity-70 transition-all duration-300 opacity-0 group flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-full hover:bg-white/10 cursor-pointer"
            >
              <span>Contact</span>
              <span className="transform transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-[-1px]">
                →
              </span>
            </button>
          </div>
        </div>

        {/* MOBILE */}
        <div className="lg:hidden h-full overflow-y-auto px-5 sm:px-8 pt-20 sm:pt-24 md:pt-28 pb-8 relative">
          <div className="text-center mb-6">
          
          </div>

          <div className="space-y-4 sm:space-y-6">
            {Object.keys(menuData).map((item) => {
              const isExpanded = expandedMobile === item;
              const pageData = menuData[item];
              
              return (
                <div key={item} className="border-b border-white/10 pb-4">
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => {
                        if (pageData && pageData.page) {
                          handleNavigation(pageData.page);
                        }
                      }}
                      className="text-left text-white text-[26px] sm:text-3xl font-light py-3 group touch-manipulation flex-1 hover:text-white/80 transition-colors duration-200"
                    >
                      <span>{item}</span>
                    </button>
                    
                    <button
                      onClick={(e) => toggleMobileExpand(item, e)}
                      className="ml-3 p-2 hover:bg-white/10 rounded-full transition-all duration-300 touch-manipulation"
                      aria-label={isExpanded ? "Collapse submenu" : "Expand submenu"}
                    >
                      <span 
                        className={`text-white/60 inline-block transition-all duration-500 ease-in-out text-xl sm:text-2xl ${
                          isExpanded ? "rotate-90" : "rotate-0"
                        }`}
                      >
                        →
                      </span>
                    </button>
                  </div>

                  {isExpanded && (
                    <div className="mt-3 ml-2 space-y-2 animate-fadeInMobile overflow-hidden">
                     
                      <div className={isServicesTab(item) ? "grid grid-cols-2 gap-1" : "space-y-1"}>
                        {pageData.items.map((subItem) => (
                          <div
                            key={subItem.name}
                            onClick={() => handleNavigation(subItem.href)}
                            className={`text-white/80 text-[18px] sm:text-base py-1.5 px-2 hover:bg-white/10 rounded-lg transition-all duration-200 cursor-pointer flex items-center gap-2 group ${
                              isServicesTab(item) ? "text-sm" : "text-base"
                            }`}
                          >
                            <span className="opacity-0 group-hover:opacity-100 transition-all duration-300 text-white/40 text-xs">
                              →
                            </span>
                            {subItem.name}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-10 pt-6 border-t border-white/10">
            <div className="flex justify-center gap-8 sm:gap-10 mb-8">
         <div className="flex items-center gap-9">
  <a href="https://www.instagram.com/axiowntech" target="_blank" rel="noopener noreferrer">
    <FaInstagram className="w-6 h-6 sm:w-7 sm:h-7 text-white/60 hover:text-white transition-all duration-300 hover:scale-110" />
  </a>

  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
    <FaLinkedinIn className="w-6 h-6 sm:w-7 sm:h-7 text-white/60 hover:text-white transition-all duration-300 hover:scale-110" />
  </a>

  <a href="https://x.com" target="_blank" rel="noopener noreferrer">
    <FaXTwitter className="w-6 h-6 sm:w-7 sm:h-7 text-white/60 hover:text-white transition-all duration-300 hover:scale-110" />
  </a>

  <a href="https://www.facebook.com/profile.php?id=61597514404290" target="_blank" rel="noopener noreferrer">
    <FaFacebookF className="w-6 h-6 sm:w-7 sm:h-7 text-white/60 hover:text-white transition-all duration-300 hover:scale-110" />
  </a>
</div>
            </div>

            {/* Contact Us Button - Opens Modal */}
            <button
              onClick={() => openModal()}
              className="w-full mt-4 text-white text-[18px] sm:text-xl font-light group flex items-center justify-center gap-2 py-3 sm:py-4 border border-white/20 rounded-full hover:bg-white/10 transition-all duration-300 touch-manipulation cursor-pointer"
            >
              <span>Contact Us</span>
              <span className="transform transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </button>
          </div>
        </div>

        <style jsx>{`
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes slideInRight {
            from {
              opacity: 0;
              transform: translateX(-20px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }

          @keyframes fadeInMobile {
            from {
              opacity: 0;
              max-height: 0;
              transform: translateY(-10px);
            }
            to {
              opacity: 1;
              max-height: 800px;
              transform: translateY(0);
            }
          }
          .animate-fadeIn {
            animation: fadeIn 0.5s ease-out forwards;
          }

          .animate-fadeInMobile {
            animation: fadeInMobile 0.4s ease-out forwards;
            overflow: hidden;
          }

          .touch-manipulation {
            touch-action: manipulation;
          }

          /* Hide scrollbar on right side */
          .flex-1 {
            scrollbar-width: none;
            -ms-overflow-style: none;
          }
          .flex-1::-webkit-scrollbar {
            display: none;
          }
        `}</style>
      </div>

      {/* Contact Modal */}
      <ContactModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        preselectedService={selectedService}
      />
    </>
  );
}