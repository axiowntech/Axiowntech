"use client";

import Image from "next/image";
import { useEffect } from "react";
export default function OurCore() {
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
  }, []);

  const sections = [
    {
      id: "about-us",
      title: "About Us",
      image:
        "/aboutus.webp",
      description:
        "We are a forward-thinking digital agency dedicated to transforming ideas into exceptional digital experiences. With a passion for innovation and a commitment to excellence, we partner with businesses of all sizes.",
      details: ["Founded 2026", "50+ Team Members", "100+ Projects", "Award-Winning"],
      bg: "bg-[#222222]",
      textColor: "text-[#F5F5F5]",
      accentColor: "text-blue-400",
      borderColor: "border-white/10",
      dotColor: "from-blue-400 to-purple-400",
      label: "Our Core",
      // humanImage:
      //   "",
      // humanName: "Yash Patel",
      // humanRole: "CEO & Co-Founder",
    },
    {
      id: "vision",
      title: "Our Vision",
      image:
        "/ourvision.webp",
      description:
        "To be the catalyst that empowers businesses to achieve their full potential through innovative digital solutions. We envision a world where technology serves as a bridge between human creativity and business success.",
      details: [
        "Pioneer Digital Experiences",
        "Bridge Tech & Humanity",
        "Sustainable Ecosystems",
        "Empower Industry Leaders",
      ],
      bg: "bg-[#F5F5F5]",
      textColor: "text-[#222222]",
      accentColor: "text-purple-500",
      borderColor: "border-gray-200",
      dotColor: "from-purple-400 to-pink-400",
      label: "Our Vision",
      // humanImage:
      //   "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=400",
      // humanName: "Sarah Mitchell",
      // humanRole: "Creative Director",
    },
    {
      id: "mission",
      title: "Our Mission",
      image:
        "/ourmision.webp",
      description:
        "Our mission is to deliver exceptional value through strategic digital solutions that drive measurable results. We combine creative excellence with technical expertise to build products that exceed expectations.",
      details: [
        "Solve Real Problems",
        "Build Trust Partnerships",
        "Evolve with Tech",
        "Create Measurable Impact",
      ],
      bg: "bg-[#222222]",
      textColor: "text-[#F5F5F5]",
      accentColor: "text-emerald-400",
      borderColor: "border-white/10",
      dotColor: "from-emerald-400 to-teal-400",
      label: "Our Mission",
      // humanImage:
      //   "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400",
      // humanName: "David Chen",
      // humanRole: "Head of Technology",
    },
    {
      id: "leadership",
      title: "Leadership Team",
      image:
        "/leadership.webp",
      description:
        "Our leadership team brings together diverse expertise and a shared passion for innovation. With decades of combined experience in technology, design, and business strategy, they guide our vision and ensure we deliver excellence.",
      leaders: [
        {
          name: "Hiral Parekh",
          role: "CEO & Co-Founder",
          bio: "10+ years in tech entrepreneurship",
          image:
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&h=200&fit=crop",
        },
        {
          name: "Divya Patel",
          role: "Creative Director",
          bio: "Award-winning UX/UI designer",
          image:
            "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=200&h=200&fit=crop",
        
        
          },
        {
          name: "Yash Patel",
          role: "Head of Technology",
          bio: "Full-stack architect & AI expert",
          image:
            "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&h=200&fit=crop",
        },
        {
          name: "Ayushi Chaudhary",
          role: "Director of Strategy",
          bio: "Growth marketing specialist",
          image:
            "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&h=200&fit=crop",
        },
      ],
      bg: "bg-[#F5F5F5]",
      textColor: "text-[#222222]",
      accentColor: "text-orange-500",
      borderColor: "border-gray-200",
      dotColor: "from-orange-400 to-red-400",
      label: "Leadership",
      humanImage:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400",
      humanName: "Emily Rodriguez",
      humanRole: "Director of Strategy",
    },
  ];

  return (
    <div className="min-h-screen bg-[#222222]">
      {/* Hero Banner */}
      <div
        className="relative h-[90vh] min-h-[400px] md:min-h-[450px] md:h-[100vh] lg:min-h-[500px] flex items-center justify-center overflow-hidden"
        style={{
     
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundColor:"#222222"
        }}
      >
        {/* Overlays */}
 

      

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto text-center px-4 sm:px-6">
          {/* Main Heading */}
      
<div className="flex flex-col items-center text-center">
  {/* Badge */}


  {/* Heading */}
  <h1 className="text-4xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-overpass-medium text-[#F5F5F5] tracking-tight leading-tight">
    Explore{" "}
     <div className="inline-flex items-center px-4 py-2  rounded-full bg-[#F5F5F5] border border-white/10 shadow-lg">
    <span className="text-[34px] sm:text-sm md:text-7xl  font-overpass-medium text-[#222222]">
      Our Core 
    </span>
  </div>{" "}
    <span className="font-overpass-medium text-[#F5F5F5]">
      Principles
    </span>
  </h1>
</div>


          {/* Description */}
          <p className="text-[#F5F5F5] text-[20px] sm:text-base md:text-[26px] max-w-2xl mx-auto font-overpass-medium leading-relaxed mt-4 sm:mt-6">
            Discover the values, vision, and people that define who we are.
            Learn about our journey, our mission, and the leadership driving our
            success.
          </p>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 z-10">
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

      {/* Full Screen Sections */}
      {sections.map((section, index) => {
        const imageOnRight = index % 2 === 1;
        const isDark = section.bg === "bg-[#222222]";

        return (
          <section
            key={section.id}
            id={section.id}
            className={`min-h-screen flex items-center justify-center px-4 sm:px-6 md:px-12 lg:px-24 py-12 sm:py-16 ${section.bg} ${section.textColor}`}
          >
            <div className="max-w-7xl mx-auto w-full">
              <div className="text-center mb-8 sm:mb-10 md:mb-12">
                <h2
                  className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-overpass-normal ${section.textColor} tracking-tight`}
                >
                  {section.title}
                </h2>
              </div>

              {section.leaders ? (
                // Leadership Layout
                <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">
                  <div
                    className={`w-full lg:w-[60%] ${
                      imageOnRight ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="overflow-hidden rounded-2xl sm:rounded-3xl shadow-2xl relative h-[350px] sm:h-[400px] md:h-[450px] lg:h-[480px]">
                      <Image
                        src={section.image}
                        width={1600}
                        height={1000}
                        sizes="(min-width: 1024px) 70vw, 100vw"
                        alt={section.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent"></div>

                      <div className="absolute bottom-6 sm:bottom-8 md:bottom-10 left-5 sm:left-6 md:left-8">
                        <div className="space-y-1.5 sm:space-y-2">
                          <h3 className="text-[#f5f5f5] font-overpass-normal text-[18px] sm:text-base uppercase tracking-[0.2em] mb-2">
                            {section.label}
                          </h3>
                          <div className="flex items-center gap-2 sm:gap-3 text-white font-overpass-regular text-[18px] sm:text-sm md:text-base">
                            <span
                              className={`w-1.5 h-1.5  rounded-full bg-gradient-to-r ${section.dotColor} flex-shrink-0`}
                            ></span>
                            <span>4 Industry Experts</span>
                          </div>
                          <div className="flex items-center gap-2 sm:gap-3 text-white font-overpass-regular text-[18px] sm:text-sm md:text-base">
                            <span
                              className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${section.dotColor} flex-shrink-0`}
                            ></span>
                            <span>4+ Years Experience</span>
                          </div>
                          <div className="flex items-center gap-2 sm:gap-3 text-white font-overpass-regular text-[18px] sm:text-base md:text-base">
                            <span
                              className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${section.dotColor} flex-shrink-0`}
                            ></span>
                            <span className="sm:text-[16px]">Global Vision</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Creative Leadership Cards with Images */}
                  <div
                    className={`w-full lg:w-[40%] ${
                      imageOnRight ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="relative">
                      <div className="grid grid-cols-2 gap-4 sm:gap-5">
                        {section.leaders.map((leader, idx) => (
                          <div key={idx} className="group relative">
                            <div className="relative p-4 sm:p-4 rounded-2xl overflow-hidden">
                              <div
                                className={`absolute inset-0 bg-gradient-to-br ${
                                  isDark
                                    ? "from-white/5 to-transparent"
                                    : "from-black/5 to-transparent"
                                } opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl`}
                              ></div>

                              <div className="relative z-10">
                                {/* <div className="relative inline-block mb-2 sm:mb-3">
                                  <img
                                    src={leader.image}
                                    alt={leader.name}
                                    className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover ${
                                      isDark
                                        ? "border-2 border-white/20"
                                        : "border-2 border-black/10"
                                    } group-hover:scale-110 transition-transform duration-300`}
                                  />
                                </div> */}

                                <h4
                                  className={`font-overpass-medium text-[16px] sm:text-base ${section.textColor} group-hover:${section.accentColor} transition-colors duration-300`}
                                >
                                  {leader.name}
                                </h4>
                                <p
                                  className={`${section.textColor}/50 text-[13px] sm:text-xs font-overpass-regular mt-0.5`}
                                >
                                  {leader.role}
                                </p>
                                <p
                                  className={`${section.textColor}/40 text-[12px] sm:text-xs font-overpass-regular mt-1.5 sm:mt-2 leading-relaxed line-clamp-2`}
                                >
                                  {leader.bio}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                // About Us, Vision, Mission
                <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
                  <div className="w-full lg:w-[70%] relative">
                    <div className="overflow-hidden rounded-2xl sm:rounded-3xl shadow-2xl relative h-[350px] sm:h-[400px] md:h-[450px] lg:h-[480px]">
                      <Image
                        src={section.image}
                        width={1600}
                        height={1000}
                        sizes="(min-width: 1024px) 70vw, 100vw"
                        alt={section.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent"></div>

                      <div className="absolute bottom-6 sm:bottom-8 md:bottom-10 left-5 sm:left-6 md:left-8">
                        <div className="space-y-1.5 sm:space-y-2">
                          <h3 className="text-[#f5f5f5] font-overpass-normal text-[14px] sm:text-xs md:text-xl uppercase tracking-[0.2em] mb-2">
                            {section.label}
                          </h3>
                          {section.details.map((detail, idx) => (
                            <div
                              key={idx}
                              className="flex items-center gap-2 sm:gap-3 text-white font-overpass-regular text-[16px] sm:text-sm md:text-xl"
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${section.dotColor} flex-shrink-0`}
                              ></span>
                              <span>{detail}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="w-full lg:w-[30%] flex flex-col justify-center">
                    <div className="mb-3 sm:mb-4">
                      <div className="flex items-center gap-3 sm:gap-4">
                        {/* <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full overflow-hidden border-2 border-white/20 flex-shrink-0">
                          <img
                            src={section.humanImage}
                            alt={section.humanName}
                            className="w-full h-full object-cover"
                          />
                        </div> */}
                        <div>
                          <h4
                            className={`font-overpass-semibold text-base sm:text-base ${section.textColor}`}
                          >
                            {section.humanName}
                          </h4>
                          <p
                            className={`${section.textColor}/50 text-base sm:text-sm font-overpass-regular`}
                          >
                            {section.humanRole}
                          </p>
                        </div>
                      </div>
                    </div>

                    <p
                      className={`${section.textColor}/80 text-[18px] sm:text-[18px] md:text-xl font-overpass-regular leading-relaxed`}
                    >
                      {section.description}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}