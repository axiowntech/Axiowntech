"use client";

import CTA from "@/components/Cta";
import { useEffect } from "react";
import { useLenis } from "../hooks/useLenis";
export default function OurThought() {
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
    id: "insights",
    title: "Insights",
    subtitle: "THOUGHT LEADERSHIP",
    image:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800",
    description:
      "Discover expert perspectives, emerging technologies, and practical strategies that inspire innovation and help your business stay ahead.",
    bg: "bg-[#222222]",
    textColor: "text-[#F5F5F5]",
    cardBg: "bg-white/5",
    accentColor: "text-blue-400",
    borderColor: "border-white/10",
    imagePosition: "right",
    posts: [
      {
        title: "The Future of AI in Web Development",
        content:
          "Explore how artificial intelligence is transforming web development through smarter automation, faster workflows, and personalized digital experiences that improve productivity and business growth.",
        tags: ["AI", "Technology", "Future"],
        date: "March 10, 2024",
        readTime: "10 min read",
      },
    ],
  },
  {
    id: "resources",
    title: "Resources",
    subtitle: "GUIDES & TOOLS",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800",
    description:
      "Access practical guides, proven frameworks, and valuable resources designed to simplify complex decisions and accelerate digital success.",
    bg: "bg-[#F5F5F5]",
    textColor: "text-[#222222]",
    cardBg: "bg-gray-100",
    accentColor: "text-purple-500",
    borderColor: "border-gray-200",
    imagePosition: "left",
    posts: [
      {
        title: "Complete Guide to Digital Transformation",
        content:
          "Learn proven strategies for digital transformation, modern technology adoption, and sustainable business growth through a structured, results-focused implementation approach.",
        tags: ["Guide", "Strategy", "Business"],
        date: "March 5, 2024",
        readTime: "15 min read",
      },
    ],
  },
  {
    id: "industry-news",
    title: "Industry News",
    subtitle: "LATEST UPDATES",
    image:
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=800",
    description:
      "Stay ahead with the latest industry news, market trends, and innovations shaping the future of digital business and technology.",
    bg: "bg-[#222222]",
    textColor: "text-[#F5F5F5]",
    cardBg: "bg-white/5",
    accentColor: "text-emerald-400",
    borderColor: "border-white/10",
    imagePosition: "right",
    posts: [
      {
        title: "Tech Giants Commit to Carbon-Neutral Operations by 2030",
        content:
          "Stay informed about major technology initiatives driving sustainability, renewable innovation, and responsible business practices across the global digital industry.",
        tags: ["News", "Sustainability", "Tech"],
        date: "March 12, 2024",
        readTime: "3 min read",
      },
    ],
  },
];

useLenis()


  return (
    <div className="min-h-screen bg-[#222222]">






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
             Explore{' '}
           <div className="inline-flex items-center px-4 py-1 mt-2 rounded-full bg-[#F5F5F5] border border-white/10 shadow-lg">
    <span className="text-[34px] sm:text-sm md:text-7xl  font-overpass-medium text-[#222222]">
      Our Thoughts
    </span>
  </div>{" "}on technology, innovation, and digital strategies that help businesses grow and succeed.
            </h1>

           <p className="text-[#F5F5F5] text-[20px] sm:text-base md:text-[26px] max-w-5xl mx-auto font-overpass-medium leading-relaxed mt-4 sm:mt-6">
            Explore our insights, case studies, and resources. Stay informed
            about the latest trends and developments in the digital world.</p>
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






































 

      {/* Sections - Alternating Image Position */}
      {sections.map((section, index) => {
        const isDark = section.bg === "bg-[#222222]";
        const isImageRight = section.imagePosition === "right";

        return (
          <section
            key={section.id}
            id={section.id}
            className={`${section.bg} ${section.textColor} py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-12 lg:px-24`}
          >
            <div className="container mx-auto max-w-6xl">
              {/* Section Header */}
              <div className="flex flex-wrap w-full mb-10 md:mb-16">
                <div className="lg:w-1/2 w-full mb-4 lg:mb-0">
                  <h2 className={`text-3xl sm:text-4xl md:text-6xl font-overpass-medium ${section.textColor} tracking-tight`}>
                    {section.title}
                  </h2>
                  <div className={`h-1 w-20 ${section.accentColor} rounded mt-2`}></div>
                </div>
                <p className={`lg:w-1/2 w-full leading-relaxed ${section.textColor}/90 font-overpass-medium text-[18px] sm:text-base md:text-2xl`}>
                  {section.description}
                </p>
              </div>

              {/* Content - Alternating Image Position */}
              {section.posts.map((post, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${isImageRight ? 'md:flex-row' : 'md:flex-row-reverse'} gap-6 md:gap-8 lg:gap-12 mb-10 last:mb-0 items-center`}
                >
                  {/* Image */}
                  <div className="md:w-1/2 w-full">
                    <div className={`overflow-hidden rounded-2xl shadow-2xl border ${section.borderColor}`}>
                      <img
                        src={section.image}
                        alt={post.title}
                        className="w-full h-[200px] sm:h-[250px] md:h-[280px] lg:h-[360px] object-cover transition-transform duration-700 hover:scale-105"
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="md:w-1/2 w-full">
                 

                    {/* Title */}
                    <h2 className={`text-[20px] sm:text-2xl md:text-3xl font-overpass-semibold ${section.textColor} mb-3`}>
                      {post.title}
                    </h2>

                    {/* Content */}
                    <p className={`leading-relaxed text-[17px] sm:text-base ${section.textColor}/70 font-overpass-regular md:text-2xl`}>
                      {post.content}
                    </p>
                
                    {/* Footer */}
                    <div className={`flex items-center gap-4 mt-4 pt-4 `}>
                      <span className={`text-[16px] md:text-2xl font-overpass-medium ${section.textColor}/40`}>
                        {post.date}
                      </span>
                    
                    </div>
                  </div>
                </div>
              ))}

            
            </div>
          </section>
        );
      })}
      <CTA />
    </div>
  );
}