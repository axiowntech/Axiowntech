"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import ContactModal from "@/components/ContactModal";
export default function OurServices() {
  const sectionRefs = useRef([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");

  const openModal = (service = "") => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.replace("#", "");
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 300);
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("opacity-100", "translate-y-0");
            entry.target.classList.remove("opacity-0", "translate-y-8");
          }
        });
      },
      { threshold: 0.1 }
    );

    sectionRefs.current.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => {
      sectionRefs.current.forEach((section) => {
        if (section) observer.unobserve(section);
      });
    };
  }, []);

const services = [
  {
    id: "web-design",
    title: "Website & App Development",
    tagline: "Future-Ready Digital Experiences",
    description:
      "Transform your vision into high-performing websites and mobile apps that engage customers, strengthen brands, and accelerate business growth.",
    features: ["Responsive Design", "UX/UI Design", "Wireframing", "Prototyping", "Design Systems", "Visual Identity"],
    image: "/image.webp",
  },
  {
    id: "e-commercesolutions",
    title: "E-Commerce Solutions",
    tagline: "Scalable Online Commerce",
    description:
      "Launch powerful online stores with secure payments, seamless shopping experiences, and scalable solutions built to maximize every conversion.",
    features: ["Shopify", "WooCommerce", "Custom E-Commerce", "Payment Integration", "Inventory Management", "Analytics"],
    image: "/image1.webp",
  },
  {
    id: "ui-ux",
    title: "UI/UX Design",
    tagline: "Human-Centered Interfaces",
    description:
      "Craft intuitive user experiences that simplify interactions, improve engagement, and turn every visitor into a loyal customer.",
    features: ["User Research", "Wireframing", "Prototyping", "Visual Design", "Usability Testing", "Design Systems"],
    image: "/image2.webp",
  },
  {
    id: "seo",
    title: "SEO Optimization",
    tagline: "Dominate Search Results",
    description:
      "Boost your online visibility with proven SEO strategies that attract quality traffic, increase rankings, and deliver lasting growth.",
    features: ["Keyword Research", "On-Page SEO", "Off-Page SEO", "Technical SEO", "Content Strategy", "Analytics"],
    image: "/image3.webp",
  },
  {
    id: "ai&automation-solutions",
    title: "AI & Automation Solutions",
    tagline: "Smarter Business Operations",
    description:
      "Automate repetitive tasks using intelligent AI solutions that improve productivity, reduce costs, and unlock greater business efficiency.",
    features: ["AI Chatbots", "Process Automation", "Machine Learning", "Natural Language Processing", "Predictive Analytics", "Intelligent Workflows"],
    image: "/image4.webp",
  },
  {
    id: "crm&business-software",
    title: "CRM & Business Software",
    tagline: "Streamlined Business Management",
    description:
      "Optimize customer relationships with custom CRM software designed to improve workflows, increase productivity, and simplify daily operations.",
    features: ["Custom CRM", "Sales Tracking", "Customer Management", "Reporting & Analytics", "Integration", "Workflow Automation"],
    image: "/image5.webp",
  },
  {
    id: "branding-design",
    title: "Branding & Design",
    tagline: "Memorable Brand Identity",
    description:
      "Elevate your brand with impactful visuals and strategic design that inspire trust, increase recognition, and leave lasting impressions.",
    features: ["Logo Design", "Brand Strategy", "Brand Guidelines", "Visual Identity", "Packaging Design", "Brand Voice"],
    image: "/image6.webp",
  },
  {
    id: "social-media-marketing",
    title: "Social Media Marketing",
    tagline: "Build Meaningful Connections",
    description:
      "Grow your audience through engaging social campaigns that increase visibility, strengthen relationships, and drive measurable business results.",
    features: ["Content Creation", "Community Management", "Social Strategy", "Paid Social", "Influencer Marketing", "Analytics"],
    image: "/image7.webp",
  },
  {
    id: "performance-marketing",
    title: "Performance Marketing",
    tagline: "Growth Through Performance",
    description:
      "Accelerate business growth with data-driven advertising campaigns that generate qualified leads, improve conversions, and maximize every marketing investment.",
    features: ["PPC Advertising", "Display Ads", "Retargeting", "Conversion Optimization", "A/B Testing", "Analytics"],
    image: "/image8.webp",
  },
  {
    id: "content-creation",
    title: "Content Creation",
    tagline: "Stories That Convert",
    description:
      "Inspire your audience with compelling content that builds trust, captures attention, and turns interest into lasting customer relationships.",
    features: ["Blog Writing", "Video Production", "Copywriting", "Content Strategy", "Email Marketing", "Lead Magnets"],
    image: "/image9.webp",
  },
];

  return (
    <>
      <div className="min-h-screen bg-[#222222]">
        {/* Hero Banner */}
        <div
          className="relative h-[90vh] sm:h-[70vh] md:h-[100vh] min-h-[400px] flex items-center justify-center overflow-hidden"
          style={{
         backgroundColor:"#222222",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >

         <div className="relative z-10 max-w-5xl mx-auto text-center px-4 sm:px-6">
            <h1 className="text-3xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-overpass-medium text-[#F5F5F5] tracking-tight leading-tight">
              Discover the technology, creativity behind{' '}
           <div className="inline-flex items-center px-4 py-1 mt-2 rounded-full bg-[#F5F5F5] border border-white/10 shadow-lg">
    <span className="text-[34px] sm:text-sm md:text-7xl tracking-normal font-overpass-medium text-[#222222]">
      Our Services
    </span>
  </div>{" "}
            </h1>

           <p className="text-[#F5F5F5] text-[20px] sm:text-base md:text-[26px] max-w-5xl mx-auto font-overpass-medium leading-relaxed mt-4 sm:mt-6">
              From innovative web development to strategic digital marketing, we deliver tailored solutions that help businesses grow, engage customers, and achieve lasting success.
            </p>
          </div>

          <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 z-10">
            <span className="text-[14px] sm:text-[10px] text-[#F5F5F5]/30 uppercase tracking-wider font-overpass-regular">
              Scroll
            </span>
            <svg
              className="w-4 h-4 sm:w-5 sm:h-5 text-[#F5F5F5]/30 animate-bounce"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
          
        </div>
    

        {/* Full Page Services - Alternating Layout */}
        {services.map((service, index) => {
          const isEven = index % 2 === 0;
          const isImageRight = isEven;

          return (
            
            <section
              key={service.id}
              id={service.id}
              ref={(el) => (sectionRefs.current[index] = el)}
              className={`min-h-screen flex items-center justify-center px-4 sm:px-6 md:px-12 lg:px-24 py-12 sm:py-16 ${isEven ? "bg-[#222222]" : "bg-[#F5F5F5]"} border-b ${isEven ? "border-white/10" : "border-gray-200"} opacity-0 translate-y-8`}
              style={{
                transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              
              <div className="max-w-7xl pt-20 md:pt-11 mx-auto w-full">
          

              


                <div className={`flex flex-col ${isImageRight ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 md:gap-12 lg:gap-16 items-center`}>
                  {/* Image */}
                  <div className="md:w-1/2 w-full">
                    <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl group">
                      <Image
                        src={service.image}
                        width={1200}
                        height={900}
                        sizes="(min-width: 768px) 50vw, 100vw"
                        alt={service.title}
                        className="w-full h-[360px] sm:h-[400px] md:h-[400px] lg:h-[450px] xl:h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                      <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 left-4 sm:left-6 md:left-8">
                        <h3 className={`text-xl sm:text-3xl md:text-3xl lg:text-4xl font-overpass-medium text-[#F5F5F5] leading-tight`}>
                          {service.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="md:w-1/2 w-full">
                    {/* Section Number */}
                    <div className={`text-6xl sm:text-7xl md:text-8xl font-overpass-bold ${isEven ? "text-[#bbbbbb]" : "text-[#837f7f]"} leading-none mb-2`}>
                      {String(index + 1).padStart(2, '0')}
                    </div>

                    <h2 className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-overpass-medium ${isEven ? "text-[#F5F5F5]" : "text-[#222222]"} mb-2 tracking-tight`}>
                      {service.title}
                    </h2>

                    <p className={`${isEven ? "text-[#F5F5F5]/80" : "text-[#555555]"} text-[18px] sm:text-[24px] md:text-2xl font-overpass-medium leading-relaxed mb-4 md:mb-6`}>
                      {service.description}
                    </p>

              <div className="flex flex-wrap gap-1.5 sm:gap-2">
{service.features.map((feature, index) => (
  <span
    key={feature}
    className={`
      px-2.5 sm:px-3 py-1 sm:py-1.5
      ${index >= 4 ? "hidden md:inline-flex" : ""}
      ${isEven
        ? "bg-white/5 text-[#F5F5F5]/70 border-white/10"
        : "bg-gray-100 text-[#555555] border-gray-200"}
      rounded-full
      text-[14px] sm:text-xs md:text-base
      font-overpass-regular
      border
    `}
  >
    {feature}
  </span>
))}
  {service.features.length > 3 && (
    <span className={`px-2.5 sm:px-3 py-1 sm:py-1.5 ${isEven ? "bg-white/5 text-[#F5F5F5]/50" : "bg-gray-100 text-[#555555]"} rounded-full text-[12px] sm:text-xs md:text-base font-overpass-regular border ${isEven ? "border-white/10" : "border-gray-200"}`}>
      +{service.features.length - 3} more
    </span>
  )}
</div>
                    {/* CTA Button - Opens Modal */}
                    <div className="mt-4 md:mt-8">
                      <button
                        onClick={() => openModal(service.title)}
                        className={`group uppercase relative inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-4 overflow-hidden border ${isEven ? "border-white/20 text-[#F5F5F5] hover:bg-[#F5F5F5] hover:text-[#222222]" : "border-gray-300 text-[#222222] hover:bg-[#222222] hover:text-[#F5F5F5]"} rounded-full text-[14px] sm:text-sm  tracking-[0.15em] transition-all duration-300 cursor-pointer`}
                      >
                        <span className="relative h-7 sm:h-6 overflow-hidden flex items-center">
                          <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                         Connect With Our Team
                          </span>
                          <span className="absolute left-0 top-full transition-transform duration-300 group-hover:-translate-y-full">
                           Connect With Our Team
                          </span>
                        </span>
                        <svg
                          className="w-3 h-3 sm:w-4 sm:h-4 transition-all duration-300 group-hover:translate-x-1"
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
                    </div>
                  </div>
                </div>

             
              </div>
            </section>
          );
        })}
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