"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import ContactModal from "@/components/ContactModal";

const servicesData = [
  {
    id: 1,
    title: "Web & App Development",
    shortDescription: "Modern websites & apps",
    description:
      "Transform your ideas into fast, responsive websites and mobile apps that engage users, build trust, and accelerate business growth.",
    price: "$2,500+",
    features: ["Responsive Design", "UX/UI Design", "React", "Next.js", "Node.js", "MongoDB"],
    image: "/image.png",
    color: "#6366F1",
    href: "/ourservices#web-design",
  },
  {
    id: 2,
    title: "E-Commerce Solutions",
    shortDescription: "Scalable online stores",
    description:
      "Launch a high-converting online store with secure payments, seamless shopping experiences, and the flexibility to grow without limits.",
    price: "$3,000+",
    features: ["Shopify", "WooCommerce", "Custom E-Commerce", "Payment Integration", "Inventory Management", "Analytics"],
    image: "/image1.png",
    color: "#8B5CF6",
    href: "/ourservices#web-development",
  },
  {
    id: 3,
    title: "UI/UX Design",
    shortDescription: "Intuitive digital experiences",
    description:
      "Delight every visitor with intuitive interfaces that improve engagement, simplify navigation, and turn first impressions into lasting loyalty.",
    price: "$2,000+",
    features: ["User Research", "Wireframing", "Prototyping", "Visual Design", "Usability Testing", "Design Systems"],
    image: "/image2.png",
    color: "#EC4899",
    href: "/ourservices#brand-identity",
  },
  {
    id: 4,
    title: "SEO Optimization",
    shortDescription: "Grow search visibility",
    description:
      "Get discovered by the right audience through proven SEO strategies that boost rankings, traffic, and long-term online visibility.",
    price: "$1,500+",
    features: ["Keyword Research", "On-Page SEO", "Off-Page SEO", "Technical SEO", "Content Strategy", "Analytics"],
    image: "/image3.png",
    color: "#F59E0B",
    href: "/ourservices#digital-strategy",
  },
  {
    id: 5,
    title: "AI & Automation Solutions",
    shortDescription: "Smarter business automation",
    description:
      "Unlock the power of AI to automate workflows, save valuable time, reduce costs, and help your business scale with confidence.",
    price: "$3,500+",
    features: ["AI Chatbots", "Process Automation", "Machine Learning", "Natural Language Processing", "Predictive Analytics", "Intelligent Workflows"],
    image: "/image4.png",
    color: "#8B5CF6",
    href: "/ourservices#ai-automation",
  },
  {
    id: 6,
    title: "CRM & Business Software",
    shortDescription: "Simplify business operations",
    description:
      "Take control of your operations with custom CRM software that improves productivity, strengthens customer relationships, and streamlines every process.",
    price: "$2,800+",
    features: ["Custom CRM", "Sales Tracking", "Customer Management", "Reporting & Analytics", "Integration", "Workflow Automation"],
    image: "/image5.png",
    color: "#3B82F6",
    href: "/ourservices#crm-business",
  },
  {
    id: 7,
    title: "Branding & Design",
    shortDescription: "Build lasting brands",
    description:
      "Stand out with a memorable brand identity that captures attention, builds credibility, and leaves a lasting impression on your audience.",
    price: "$2,200+",
    features: ["Logo Design", "Brand Strategy", "Brand Guidelines", "Visual Identity", "Packaging Design", "Brand Voice"],
    image: "/image6.png",
    color: "#EC4899",
    href: "/ourservices#branding-design",
  },
  {
    id: 8,
    title: "Social Media Marketing",
    shortDescription: "Grow your audience",
    description:
      "Turn followers into loyal customers with creative social media campaigns that spark engagement and strengthen your brand presence.",
    price: "$1,800+",
    features: ["Content Creation", "Community Management", "Social Strategy", "Paid Social", "Influencer Marketing", "Analytics"],
    image: "/image7.png",
    color: "#06B6D4",
    href: "/ourservices#social-media",
  },
  {
    id: 9,
    title: "Performance Marketing",
    shortDescription: "Results-driven campaigns",
    description:
      "Maximize every advertising dollar with data-driven campaigns that generate quality leads, increase conversions, and deliver measurable business growth.",
    price: "$2,500+",
    features: ["PPC Advertising", "Display Ads", "Retargeting", "Conversion Optimization", "A/B Testing", "Analytics"],
    image: "/image8.png",
    color: "#F59E0B",
    href: "/ourservices#performance-marketing",
  },
  {
    id: 10,
    title: "Content Creation",
    shortDescription: "Content that converts",
    description:
      "Capture attention with compelling content that builds trust, inspires action, and turns your audience into long-term customers.",
    price: "$1,500+",
    features: ["Blog Writing", "Video Production", "Copywriting", "Content Strategy", "Email Marketing", "Lead Magnets"],
    image: "/image9.png",
    color: "#10B981",
    href: "/ourservices#content-creation",
  },
];

export default function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const autoScrollRef = useRef(null);
  const rightCardRef = useRef(null);
  const sectionRef = useRef(null);
  const listContainerRef = useRef(null);
  const activeItemRef = useRef(null);

  const totalCards = servicesData.length;

  const openModal = (service = "") => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  useEffect(() => {
    autoScrollRef.current = setInterval(() => {
      if (!isAnimating) {
        nextSlide();
      }
    }, 5000);

    return () => {
      if (autoScrollRef.current) {
        clearInterval(autoScrollRef.current);
      }
    };
  }, [activeIndex, isAnimating]);

  // Auto-scroll to active item on desktop
  useEffect(() => {
    if (listContainerRef.current && activeItemRef.current) {
      const container = listContainerRef.current;
      const activeItem = activeItemRef.current;
      
      const containerRect = container.getBoundingClientRect();
      const activeRect = activeItem.getBoundingClientRect();
      
      const isInView = 
        activeRect.top >= containerRect.top &&
        activeRect.bottom <= containerRect.bottom;
      
      if (!isInView) {
        const scrollOffset = activeItem.offsetTop - container.offsetTop - 80;
        container.scrollTo({
          top: scrollOffset,
          behavior: 'smooth'
        });
      }
    }
  }, [activeIndex]);

  const nextSlide = () => {
    if (isAnimating) return;

    setIsAnimating(true);

    const newIndex = (activeIndex + 1) % totalCards;

    if (rightCardRef.current) {
      gsap.to(rightCardRef.current, {
        opacity: 0,
        y: 30,
        duration: 0.4,
        ease: "power2.in",
        onComplete: () => {
          setActiveIndex(newIndex);

          gsap.fromTo(
            rightCardRef.current,
            {
              opacity: 0,
              y: -30,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              ease: "power2.out",
              onComplete: () => setIsAnimating(false),
            }
          );
        },
      });
    }
  };

  const goToSlide = (index) => {
    if (isAnimating || index === activeIndex) return;

    setIsAnimating(true);

    if (rightCardRef.current) {
      gsap.to(rightCardRef.current, {
        opacity: 0,
        y: 20,
        duration: 0.3,
        ease: "power2.in",
        onComplete: () => {
          setActiveIndex(index);

          gsap.fromTo(
            rightCardRef.current,
            {
              opacity: 0,
              y: -20,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.4,
              ease: "power2.out",
              onComplete: () => setIsAnimating(false),
            }
          );
        },
      });
    }
  };

  const currentService = servicesData[activeIndex];

  const renderIcon = (id, isLarge = false) => {
    const sizeClass = isLarge ? "w-12 h-12 text-lg font-bold" : "w-6 h-6 text-sm font-bold";
    const number = id.toString().padStart(2, '0');

    return (
      <span className={`${sizeClass} flex-shrink-0 font-overpass-bold`}>
        {number}
      </span>
    );
  };

  return (
    <>
      <section
        ref={sectionRef}
        className="
          w-full
          min-h-screen
          bg-[#222222]
          py-8
          sm:py-12
          md:py-16
          lg:py-20
          xl:py-24
          px-3
          sm:px-4
          md:px-6
          lg:px-8
          xl:px-12
          2xl:px-20
          relative
          overflow-hidden
          flex
          items-center
        "
      >
        <div className="relative z-10 max-w-[1600px] mx-auto w-full">
          {/* Heading */}
          <div className="text-center mb-6 sm:mb-8 md:mb-10 lg:mb-12 xl:mb-16">
            <h2
              className="
                text-4xl
                sm:text-5xl
                md:text-6xl
                lg:text-6xl
                xl:text-7xl
                font-overpass-medium
                tracking-wide
                text-[#F5F5F5]
              "
            >
              Services
            </h2>
          </div>

          <div className="flex flex-col lg:flex-row gap-4 sm:gap-5 md:gap-6 lg:gap-8 xl:gap-10">
            {/* LEFT SIDE - Services List */}
            <div className="lg:w-[32%] bg-[#f5f5f5] rounded-2xl">
              {/* Desktop */}
              <div className="hidden lg:block h-full">
                <div 
                  ref={listContainerRef}
                  className="
                    h-[65vh]
                    lg:h-[60vh]
                    xl:h-[65vh]
                    2xl:h-[68vh]
                    overflow-y-auto 
                    pr-2
                    pl-2
                    scrollbar-thin
                    scrollbar-track-transparent
                    scrollbar-thumb-[#222222]
                    hover:scrollbar-thumb-[#222222]
                    scrollbar-thumb-rounded-full
                    scrollbar-track-rounded-full
                    group
                    [&::-webkit-scrollbar]:w-2
                    [&::-webkit-scrollbar-track]:bg-transparent
                    [&::-webkit-scrollbar-thumb]:bg-transparent
                    hover:[&::-webkit-scrollbar-thumb]:bg-[#222222]
                    [&::-webkit-scrollbar-thumb]:rounded-full
                    [&::-webkit-scrollbar-track]:rounded-full
                    transition-all
                    duration-300
                  "
                  style={{
                    scrollbarWidth: 'thin',
                    scrollbarColor: 'transparent transparent',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.scrollbarColor = '#222222 transparent';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.scrollbarColor = 'transparent transparent';
                  }}
                >
                  <h1 className="text-[#222222] font-bold text-2xl xl:text-3xl pt-6 xl:pt-8 text-center mb-5 xl:mb-6 sticky top-0 bg-[#f5f5f5] z-10 pb-3 border-b border-gray-200">
                    Our Services
                  </h1>
                  
                  <div className="space-y-3 pb-4 xl:pb-6">
                    {servicesData.map((service, index) => (
                      <button
                        key={service.id}
                        ref={activeIndex === index ? activeItemRef : null}
                        onClick={() => {
                          if (index !== activeIndex) {
                            goToSlide(index);
                          }
                        }}
                        className={`
                          w-full
                          text-left
                          p-4
                          xl:p-5
                          rounded-xl
                          border-2
                          transition-all
                          duration-300
                          ${
                            activeIndex === index
                              ? "bg-[#F5F5F5] shadow-md border-[#222222]"
                              : "bg-transparent border-transparent hover:bg-gray-50 hover:border-gray-200"
                          }
                        `}
                      >
                        <div className="flex items-center gap-4 xl:gap-5">
                          <div 
                            className={`
                              w-10 h-10 xl:w-12 xl:h-12 rounded-lg flex items-center justify-center transition-all duration-300 flex-shrink-0
                              ${activeIndex === index 
                                ? "bg-[#222222] text-[#F5F5F5]" 
                                : "bg-gray-100 text-gray-500"
                              }
                            `}
                          >
                            <span className="text-sm xl:text-base font-bold">
                              {String(service.id).padStart(2, '0')}
                            </span>
                          </div>

                          <div className="flex-1 min-w-0">
                            <h3
                              className={`text-base xl:text-lg font-medium tracking-wide truncate ${
                                activeIndex === index
                                  ? "text-[#222222]"
                                  : "text-[#222222]"
                              }`}
                            >
                              {service.title}
                            </h3>

                            <p
                              className={`text-sm xl:text-base font-light mt-0.5 tracking-wide truncate ${
                                activeIndex === index
                                  ? "text-[#222222]"
                                  : "text-gray-500"
                              }`}
                            >
                              {service.shortDescription}
                            </p>
                          </div>

                          {activeIndex === index && (
                            <div className="flex-shrink-0 w-1 h-10 xl:h-12 rounded-full bg-[#222222]" />
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Mobile Dropdown */}
              <div className="lg:hidden p-3 sm:p-4">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="
                    w-full
                    bg-[#F5F5F5]
                    border
                    border-gray-200
                    rounded-2xl
                    p-3
                    sm:p-4
                    flex
                    items-center
                    justify-between
                    transition-all
                    duration-300
                    shadow-sm
                    hover:shadow-md
                  "
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div className="w-10 h-10 rounded-lg bg-[#222222] flex items-center justify-center text-[#F5F5F5] flex-shrink-0">
                      <span className="text-[15px] font-bold leading-none">
                        {String(servicesData[activeIndex].id).padStart(2, '0')}
                      </span>
                    </div>

                    <div className="text-left min-w-0 flex-1">
                      <h3 className="text-sm sm:text-[17px] font-medium text-[#222222] truncate">
                        {servicesData[activeIndex].title}
                      </h3>
                      <p className="text-xs sm:text-[14px] text-gray-900 mt-0.5 truncate">
                        {servicesData[activeIndex].shortDescription}
                      </p>
                    </div>
                  </div>

                  <svg
                    className={`w-5 h-5 text-gray-400 transition-transform duration-300 flex-shrink-0 ml-2 ${
                      isDropdownOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {isDropdownOpen && (
                  <div
                    className="
                      mt-3
                      bg-[#F5F5F5]
                      border
                      border-gray-200
                      rounded-2xl
                      overflow-hidden
                      max-h-[300px]
                      overflow-y-auto
                      shadow-lg
                    "
                  >
                    {servicesData.map((service) => {
                      const originalIndex = servicesData.findIndex(
                        item => item.id === service.id
                      );

                      return (
                        <button
                          key={service.id}
                          onClick={() => {
                            goToSlide(originalIndex);
                            setIsDropdownOpen(false);
                          }}
                          className={`
                            w-full
                            p-3
                            sm:p-4
                            flex
                            items-center
                            gap-3
                            text-left
                            transition-all
                            border-b
                            border-gray-100
                            last:border-0
                            ${
                              activeIndex === originalIndex
                                ? "bg-gray-200"
                                : "hover:bg-gray-100"
                            }
                          `}
                        >
                          <div className="w-10 h-10 rounded-lg bg-gray-200 flex items-center justify-center text-gray-500 flex-shrink-0">
                            <span className="text-sm font-bold leading-none">
                              {String(service.id).padStart(2, '0')}
                            </span>
                          </div>

                          <div className="flex-1 min-w-0">
                            <h3 className={`text-sm font-medium truncate ${
                              activeIndex === originalIndex
                                ? "text-[#222222]"
                                : "text-[#222222]"
                            }`}>
                              {service.title}
                            </h3>
                            <p className={`text-xs truncate ${
                              activeIndex === originalIndex
                                ? "text-gray-600"
                                : "text-gray-400"
                            }`}>
                              {service.shortDescription}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT SIDE - Card */}
            <div className="lg:w-[68%] flex">
              <div
                ref={rightCardRef}
                className="
                  bg-white
                  rounded-3xl
                  shadow-2xl
                  overflow-hidden
                  w-full
                  flex
                  flex-col
                  h-[65vh]
                  lg:h-[60vh]
                  xl:h-[65vh]
                  2xl:h-[68vh]
                "
              >
                <div className="grid grid-cols-1 md:grid-cols-2 h-full">
                  {/* IMAGE */}
                  <div className="relative h-[200px] sm:h-[250px] md:h-full">
                    <img
                      src={currentService.image}
                      alt={currentService.title}
                      className="
                        w-full
                        h-full
                        object-cover
                      "
                    />
                  </div>

                  {/* CONTENT */}
                  <div className="p-5 sm:p-7 md:p-9 lg:p-11 xl:p-12 flex flex-col justify-between h-full overflow-y-auto">
                    <div className="flex-1">
                      {/* Icon */}
                      <div className="hidden text-[#222222] sm:block mb-4 xl:mb-5">
                        {renderIcon(currentService.id, true)}
                      </div>

                      {/* Title */}
                      <h3
                        className="
                          text-2xl
                          sm:text-3xl
                          md:text-3xl
                          lg:text-4xl
                          xl:text-4xl
                          font-semibold
                          text-[#222222]
                          leading-tight
                        "
                      >
                        {currentService.title}
                      </h3>

                      {/* Mobile Description */}
                      <p
                        className="
                          md:hidden
                          mt-2
                          text-sm
                          sm:text-base
                          leading-relaxed
                          text-[#222222]
                          tracking-wide
                          line-clamp-4
                          sm:line-clamp-3
                        "
                      >
                        {currentService.description}
                      </p>

                      {/* Desktop Description */}
                      <p
                        className="
                          hidden
                          md:block
                          text-base
                          lg:text-lg
                          xl:text-xl
                          mt-3
                          lg:mt-4
                          xl:mt-5
                          text-[#222222]
                          leading-relaxed
                          tracking-wide
                          line-clamp-3
                          xl:line-clamp-4
                        "
                      >
                        {currentService.description}
                      </p>

                      {/* Features */}
                      <div className="hidden md:flex flex-wrap gap-2 sm:gap-2.5 mt-4 lg:mt-5 xl:mt-6">
                        {currentService.features.slice(0, 3).map((feature, i) => (
                          <span
                            key={i}
                            className="
                              tracking-wide
                              px-3
                              py-1.5
                              lg:px-4
                              lg:py-2
                              border-2
                              border-[#222222]
                              rounded-full
                              text-xs
                              lg:text-sm
                              text-gray-800
                              whitespace-nowrap
                              font-medium
                            "
                          >
                            {feature}
                          </span>
                        ))}
                        {currentService.features.length > 3 && (
                          <span className="tracking-wide px-3 py-1.5 lg:px-4 lg:py-2 text-xs lg:text-sm text-gray-800 font-medium">
                            +{currentService.features.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>

                    {/* CTA - Fixed padding and spacing */}
                    <div className="mt-4 sm:mt-5 pt-4 sm:pt-5 pb-1 sm:pb-2 border-t border-gray-100">
                      <button
                        onClick={() => openModal(currentService.title)}
                        className="
                          group
                          inline-flex
                          items-center
                          gap-3
                          px-6
                          sm:px-7
                          md:px-8
                          lg:px-9
                          xl:px-8
                          py-3
                          sm:py-3.5
                          md:py-4
                          lg:py-4.5
                          xl:py-4
                          rounded-full
                          text-sm
                          sm:text-base
                          md:text-base
                          lg:text-lg
                          xl:text-base
                          uppercase
                          tracking-[0.1em]
                          sm:tracking-[0.12em]
                          md:tracking-[0.12em]
                          text-[#F5F5F5]
                          bg-[#222222]
                          transition-all
                          duration-300
                          hover:bg-[#F5F5F5]
                          hover:text-[#222222]
                          cursor-pointer
                          w-full
                          sm:w-auto
                          justify-center
                          sm:justify-start
                          font-medium
                          shadow-md
                          hover:shadow-lg
                        "
                      >
                        <span>Free Consultation</span>
                        <svg
                          className="
                            w-4 h-4
                            sm:w-5 sm:h-5
                            md:w-5 md:h-5
                            transition-all
                            duration-300
                            group-hover:translate-x-1
                          "
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"  
                            strokeWidth={2}
                            d="M13 7l5 5m0 0l-5 5m5-5H6"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Custom scrollbar styles */}
      <style>{`
        /* Firefox scrollbar */
        .scrollbar-thin {
          scrollbar-width: thin;
          scrollbar-color: transparent transparent;
          transition: scrollbar-color 0.3s ease;
        }
        
        .scrollbar-thin:hover {
          scrollbar-color: #222222 transparent;
        }
        
        /* Webkit scrollbar - always visible but transparent */
        .scrollbar-thin::-webkit-scrollbar {
          width: 6px;
        }
        
        .scrollbar-thin::-webkit-scrollbar-track {
          background: transparent;
          border-radius: 10px;
        }
        
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: transparent;
          border-radius: 10px;
          transition: background 0.3s ease;
        }
        
        .scrollbar-thin:hover::-webkit-scrollbar-thumb {
          background: #222222;
        }
        
        .scrollbar-thin::-webkit-scrollbar-thumb:hover {
          background: #444444;
        }
      `}</style>

      {/* Contact Modal */}
      <ContactModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        preselectedService={selectedService}
      />
    </>
  );
}