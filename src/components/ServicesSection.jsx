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
    image: "/image.webp",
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
    image: "/image1.webp",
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
    image: "/image2.webp",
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
    image: "/image3.webp",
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
    image: "/image4.webp",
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
    image: "/image5.webp",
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
    image: "/image6.webp",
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
    features: ["Content Creation", "Analytics", "Community Management", "Social Strategy", "Paid Social", "Influencer Marketing"],
    image: "/image7.webp",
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
    image: "/image8.webp",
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
    image: "/image9.webp",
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
          behavior: "smooth",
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
    const sizeClass = isLarge ? "w-10 h-10 text-lg font-bold" : "w-8 h-8 text-base font-bold";
    const number = id.toString().padStart(2, "0");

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
          h-screen
          bg-[#222222]
          py-3
          sm:py-4
          md:py-5
          lg:py-16
          px-3
          sm:px-4
          md:px-6
          lg:px-8
          xl:px-12
          2xl:px-20
          relative
          overflow-hidden
          flex
          flex-col
        "
      >
        <div className="relative z-10 max-w-[1600px] mx-auto w-full h-full flex flex-col min-h-0">
          {/* Heading */}
          <div className="text-center pt-16 md:pt-0 mb-6 sm:mb-4 md:mb-10 flex-shrink-0">
            <h2
              className="
                text-4xl
                sm:text-3xl
                md:text-4xl
                lg:text-6xl
                font-overpass-medium
                tracking-wider
                text-[#F5F5F5]  
              "
            >
              Services
            </h2>
          </div>

          <div className="flex flex-col lg:flex-row gap-2 sm:gap-4 md:gap-5 lg:gap-6 flex-1 min-h-0">
            {/* LEFT SIDE - Services List */}
            <div className="lg:w-[32%] bg-[#f5f5f5] rounded-xl flex flex-col min-h-0 lg:h-full">
              {/* Desktop */}
              <div className="hidden lg:flex lg:flex-col h-full min-h-0">
                <div
                  ref={listContainerRef}
                  className="
                    flex-1
                    min-h-0
                    overflow-y-auto
                    pr-2
                    pl-3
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
                    scrollbarWidth: "thin",
                    scrollbarColor: "transparent transparent",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.scrollbarColor = "#222222 transparent";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.scrollbarColor = "transparent transparent";
                  }}
                >
                  <h1 className="text-[#222222] font-bold text-xl lg:text-3xl pt-3 lg:pt-4 text-center mb-3 lg:mb-4 sticky top-0 bg-[#f5f5f5] z-10 pb-2 border-b border-gray-200">
                    Our Services
                  </h1>

                  <div className="space-y-1.5 pb-3">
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
                          p-2.5
                          lg:p-3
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
                        <div className="flex items-center gap-3 lg:gap-4">
                          <div
                            className={`
                              w-9 h-9 lg:w-10 lg:h-10 rounded-lg flex items-center justify-center transition-all duration-300 flex-shrink-0
                              ${
                                activeIndex === index
                                  ? "bg-[#222222] text-[#F5F5F5]"
                                  : "bg-gray-100 text-gray-500"
                              }
                            `}
                          >
                            <span className="text-sm lg:text-base font-bold">
                              {String(service.id).padStart(2, "0")}
                            </span>
                          </div>

                          <div className="flex-1 min-w-0">
                            <h3
                              className={`text-sm lg:text-lg font-medium tracking-wide truncate ${
                                activeIndex === index
                                  ? "text-[#222222]"
                                  : "text-[#222222]"
                              }`}
                            >
                              {service.title}
                            </h3>

                            <p
                              className={`text-xs lg:text-lg font-light mt-0.5 tracking-wide truncate ${
                                activeIndex === index
                                  ? "text-[#222222]"
                                  : "text-gray-500"
                              }`}
                            >
                              {service.shortDescription}
                            </p>
                          </div>

                          {activeIndex === index && (
                            <div className="flex-shrink-0 w-1 h-9 lg:h-10 rounded-full bg-[#222222]" />
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

            {/* Mobile Dropdown - Optimized */}
{/* Mobile Dropdown - Optimized with overlay */}
<div className="lg:hidden p-2 sm:p-4 relative">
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
      relative
      z-10
    "
  >
    <div className="flex items-center gap-3 sm:gap-3 min-w-0 flex-1 ">
      <div className="w-12 h-12 sm:w-12 sm:h-12 rounded-lg bg-[#222222] flex items-center justify-center text-[#F5F5F5] flex-shrink-0">
        <span className="text-2xl sm:text-[24px] font-bold leading-none">
          {String(servicesData[activeIndex].id).padStart(2, "0")}
        </span>
      </div>

      <div className="text-left min-w-0 flex-1">
        <h3 className="text-lg sm:text-lg font-semibold text-[#222222] truncate">
          {servicesData[activeIndex].title}
        </h3>
        <p className="text-base sm:text-base text-gray-600 mt-0.5 truncate">
          {servicesData[activeIndex].shortDescription}
        </p>
      </div>
    </div>

    <svg
      className={`w-5 h-5 sm:w-5 sm:h-5 text-gray-400 transition-transform duration-300 flex-shrink-0 ml-1 sm:ml-2 ${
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
        absolute
        left-0
        right-0
        top-full
        mt-1
        bg-[#F5F5F5]
        border-2
        border-gray-900

        rounded-xl
        overflow-hidden
        max-h-[300px]
        overflow-y-auto
        shadow-2xl
        z-20
      "
    >
      {servicesData.map((service) => {
        const originalIndex = servicesData.findIndex(
          (item) => item.id === service.id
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
              p-3 sm:p-4
              flex
              items-center
              gap-3 sm:gap-3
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
            <div className="w-10 h-10 sm:w-10 sm:h-10 rounded-lg bg-gray-200 flex items-center justify-center text-gray-500 flex-shrink-0">
              <span className="text-lg sm:text-lg font-bold leading-none">
                {String(service.id).padStart(2, "0")}
              </span>
            </div>

            <div className="flex-1 min-w-0">
              <h3
                className={`text-base sm:text-lg font-semibold truncate ${
                  activeIndex === originalIndex
                    ? "text-[#222222]"
                    : "text-[#222222]"
                }`}
              >
                {service.title}
              </h3>
              <p
                className={`text-base sm:text-sm truncate ${
                  activeIndex === originalIndex
                    ? "text-gray-600"
                    : "text-gray-400"
                }`}
              >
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
            <div className="lg:w-[68%] flex min-h-0 lg:h-full">
              <div
                ref={rightCardRef}
                className="
                  bg-white
                  rounded-xl
                  shadow-2xl
                  overflow-hidden
                  w-full
                  flex
                  flex-col
                  h-full
                "
              >
                <div className="grid grid-cols-1 p-3 md:grid-cols-2 h-full min-h-0">
                  {/* IMAGE - Mobile optimized */}
                  <div className="relative h-54 sm:h-56 md:h-auto min-h-0 md:min-h-0">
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

                  {/* CONTENT - Mobile optimized */}
                  <div className="p-3 sm:p-5 md:p-5 lg:p-6 flex flex-col h-full min-h-0 overflow-y-auto">
                    {/* Top section - takes available space */}
                    <div className="flex-1 flex flex-col min-h-0">
                      {/* Icon */}
                      <div className="hidden text-[#222222] sm:block mb-1 sm:mb-2 flex-shrink-0">
                        {renderIcon(currentService.id, true)}
                      </div>

                      {/* Title */}
                      <h3
                        className="
                          text-2xl
                          sm:text-2xl
                          md:text-2xl
                          lg:text-2xl
                          xl:text-3xl
                          font-semibold
                          text-[#222222]
                          leading-tight
                          flex-shrink-0
                        "
                      >
                        {currentService.title}
                      </h3>

                      {/* Description - Mobile shortened */}
                      <p
                        className="
                          mt-1 sm:mt-2
                          text-lg
                          sm:text-sm
                          lg:text-lg
                          text-[#222222]
                          leading-relaxed
                          tracking-wide
                          line-clamp-4
                          sm:line-clamp-4
                          flex-shrink-0
                        "
                      >
                        {currentService.description}
                      </p>

                      {/* Features - Desktop */}
                      <div className="hidden md:flex flex-wrap gap-2 mt-3 flex-shrink-0">
                        {currentService.features.slice(0, 3).map((feature, i) => (
                          <span
                            key={i}
                            className="
                              tracking-wide
                              px-3
                              py-1
                              lg:px-3.5
                              lg:py-1.5
                              border-2
                              border-[#222222]
                              rounded-full
                              font-semibold
                              text-xs
                              lg:text-sm
                              text-[#222222]
                              whitespace-nowrap
                            "
                          >
                            {feature}
                          </span>
                        ))}
                        {currentService.features.length > 3 && (
                          <span
                            className="
                              tracking-wide
                              px-3
                              py-1
                              lg:px-3.5
                              lg:py-1.5
                              border-2
                              border-[#222222]
                              rounded-full
                              font-semibold
                              text-xs
                              lg:text-sm
                              text-[#222222]
                              whitespace-nowrap
                            "
                          >
                            +{currentService.features.length - 3} more
                          </span>
                        )}
                      </div>

                      {/* Features - Mobile optimized */}
                      <div className="flex md:hidden flex-wrap gap-1 mt-5 sm:mt-2 flex-shrink-0">
                        {currentService.features.slice(0, 2).map((feature, i) => (
                          <span
                            key={i}
                            className="
                              tracking-wide
                              px-1.5 sm:px-2.5
                              py-0.5 sm:py-0.5
                              border-2
                              border-[#222222]
                              rounded-full
                              font-semibold
                              text-[14px] sm:text-[10px]

                              
                              text-[#222222]
                              whitespace-nowrap
                            "
                          >
                            {feature}
                          </span>
                        ))}
                        {currentService.features.length > 2 && (
                          <span
                            className="
                              tracking-wide
                              px-1.5 sm:px-2.5
                              py-0.5 sm:py-0.5
                              border-2
                              border-[#222222]
                              rounded-full
                              font-semibold
                              text-[14px] sm:text-[10px]
                              text-[#222222]
                              whitespace-nowrap
                            "
                          >
                            +{currentService.features.length - 2} more
                          </span>
                        )}
                      </div>

                      {/* Spacer to push button to bottom */}
                  
                    </div>

                    {/* CTA - Free Consultation Button - Mobile optimized */}
                    <div className="flex-shrink-0 pt-10 sm:pt-3 mt-1 sm:mt-2 border-t border-gray-100">
                      <button
                        onClick={() => openModal(currentService.title)}
                        className="
                          group
                          inline-flex
                          items-center
                          justify-center
                          gap-1.5 sm:gap-3
                          px-5 sm:px-6
                          py-3.5 sm:py-2.5
                          rounded-full
                          text-[16px] sm:text-sm
                          md:text-base
                          uppercase
                          tracking-[0.06em] sm:tracking-[0.1em]
                          text-[#F5F5F5]
                          bg-[#222222]
                          transition-all
                          duration-300
                          hover:bg-[#F5F5F5]
                          hover:text-[#222222]
                          cursor-pointer
                          w-full
                          sm:w-auto
                          font-normal
                          shadow-md
                          hover:shadow-lg
                          min-w-[120px] sm:min-w-[180px]
                        "
                      >
                        <span>Free Consultation</span>
                        <svg
                          className="
                            w-3 h-3 sm:w-5 sm:h-5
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
                            strokeWidth={2.5}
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
        .scrollbar-thin {
          scrollbar-width: thin;
          scrollbar-color: #1A1A1A transparent;
          transition: scrollbar-color 0.3s ease;
        }

        .scrollbar-thin:hover {
          scrollbar-color: #1A1A1A transparent;
        }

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