"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Testimonials() {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);
  const cardsRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Prayag Kothariya",
      role: "CEO, Fuelflex",
      content:
        "The team delivered exactly what we were looking for. They created a professional, user-friendly eCommerce website. We've seen a significant improvement in customer engagement, online inquiries, and overall sales since the launch.",
      avatar: "PK",
      rating: 5,
    },
    {
      id: 2,
      name: "Neel Shah",
      role: "Founder, Oneclick",
      content:
        "The website perfectly captures the essence of our photography brand. The design is elegant, visually stunning, and showcases our work beautifully across all devices. The team understood our creative vision and transformed it into a seamless online portfolio.",
      avatar: "NS",
      rating: 5,
    },
    {
      id: 3,
      name: "Honey Patel",
      role: "CTO, Shankus",
      content:
        "Their strategic approach to digital marketing has made a noticeable impact on our business. From social media management and content creation to overall digital growth strategies, every campaign was executed professionally.",
      avatar: "RV",
      rating: 5,
    },
  ];

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 75%",
        once: true,
      },
    });

    tl.fromTo(
      imageRef.current,
      {
        clipPath: "inset(0 0 0 100%)",
        opacity: 0,
      },
      {
        clipPath: "inset(0 0 0 0%)",
        opacity: 1,
        duration: 1.3,
        ease: "power3.out",
      }
    )
      .fromTo(
        contentRef.current,
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
        },
        "-=0.6"
      )
      .fromTo(
        cardsRef.current.children,
        {
          y: 40,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.6,
          ease: "power2.out",
        },
        "-=0.3"
      );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const goToSlide = (index) => {
    setActiveIndex(index);
  };

  const goToPrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  // Render stars based on rating
  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <svg
        key={i}
        className={`w-4 h-4 ${
          i < rating ? "text-yellow-400 fill-current" : "text-gray-300 fill-current"
        }`}
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ));
  };

  // Get visible testimonials (3 at a time on desktop)
  const getVisibleTestimonials = () => {
    const items = [];
    const total = testimonials.length;
    const start = activeIndex;
    
    for (let i = 0; i < 3; i++) {
      const index = (start + i) % total;
      items.push({ ...testimonials[index], originalIndex: index });
    }
    return items;
  };

  const visibleTestimonials = getVisibleTestimonials();

  return (
    <section
      ref={sectionRef}
      className="
        w-full
        min-h-screen
        bg-white
        py-16
        sm:py-20
        md:py-24
        px-4
        sm:px-6
        lg:px-20
        flex
        items-center
        relative
        overflow-hidden
      "
    >
      {/* Background Blur */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 sm:w-96 sm:h-96 bg-blue-100/30 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-64 h-64 sm:w-96 sm:h-96 bg-purple-100/30 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full">
        {/* Heading */}
        <div className="text-center mb-8 sm:mb-10 md:mb-14">
          <h2
            className="
              text-4xl
              sm:text-5xl
              md:text-6xl
              lg:text-6xl
              font-overpass-medium
              tracking-wide
              text-[#222222]
            "
          >
            Testimonials
          </h2>
        </div>

        {/* Content */}
        <div
          ref={contentRef}
          className="text-center"
        >
          <p
            className="
              max-w-5xl
              mx-auto
              text-[#222222]
              text-[17px]
              sm:text-[15px]
              md:text-[22px]
              leading-[2]
              sm:leading-[2.2]
              tracking-wide
              sm:tracking-[0.08em]
              font-overpass-medium
              px-2
            "
          >
            Don't just take our word for it. Here's what our clients have to say
            about their experience working with us.
          </p>
        </div>

        {/* Testimonials Cards */}
        <div
          ref={cardsRef}
          className="
            mt-8
            sm:mt-10
            md:mt-5
            relative
          "
        >
          {/* Desktop: 3 cards */}
          <div className="hidden md:grid md:grid-cols-3 gap-4 lg:gap-6">
            {visibleTestimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="
                  bg-gray-50
                  rounded-2xl
                  border
                  border-gray-100
                  p-5
                  lg:p-8
                  hover:bg-white
                  hover:border-gray-200
                  hover:shadow-xl
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  flex
                  flex-col
                "
              >
                {/* Rating Stars */}
                <div className="flex gap-1 mb-3 lg:mb-4">
                  {renderStars(testimonial.rating)}
                </div>

                {/* Content */}
                <p className="font-overpass-regular tracking-wide  sm:text-lg text-[#222222] leading-relaxed flex-1 line-clamp-6 lg:line-clamp-none">
                  "{testimonial.content}"
                </p>

                {/* Avatar & Name */}
                <div className="flex items-center gap-3 mt-4 lg:mt-6 pt-4 border-t border-gray-100">
                  <div className="w-12 h-12  sm:w-10 sm:h-10 rounded-full bg-[#222222] flex items-center justify-center text-white font-overpass-medium text-xs sm:text-sm flex-shrink-0">
                    {testimonial.avatar}
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-overpass-semibold  tracking-wide text-base sm:text-base text-[#222222] truncate">
                      {testimonial.name}
                    </h4>
                    <p className="font-overpass-regular tracking-wide text-[12px] sm:text-base text-[#222222] truncate">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile: Improved Single Card with Navigation */}
          <div className="md:hidden">
            <div
              className="
              
                rounded-2xl
                border
                border-gray-100
                p-5
                sm:p-6
                transition-all
                duration-300
              " 
            >
       
              {/* Content */}
              <p className="font-overpass-normal text-[18px] text-[#222222] leading-relaxed">
                "{testimonials[activeIndex].content}"
              </p>

              {/* Avatar & Name */}
              <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-100">
                <div className="w-12 h-12 rounded-full bg-[#222222] flex items-center justify-center text-white font-overpass-medium text-sm flex-shrink-0">
                  {testimonials[activeIndex].avatar}
                </div>
                <div>
                  <h4 className="font-overpass-semibold text-sm text-[#222222]">
                    {testimonials[activeIndex].name}
                  </h4>
                  <p className="font-overpass-regular text-xs text-gray-400">
                    {testimonials[activeIndex].role}
                  </p>
                </div>
              </div>
            </div>

            {/* Improved Navigation */}
            <div className="flex justify-center items-center gap-4 mt-6">
              <button
                onClick={goToPrev}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors duration-200"
                aria-label="Previous"
              >
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              <div className="flex items-center gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`
                      rounded-full transition-all duration-300
                      ${activeIndex === index 
                        ? "bg-[#222222] w-6 h-2" 
                        : "bg-gray-300 w-2 h-2 hover:bg-gray-400"
                      }
                    `}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={goToNext}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors duration-200"
                aria-label="Next"
              >
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Counter */}
            <div className="text-center mt-3 text-xs text-gray-400 font-overpass-regular">
              {activeIndex + 1} of {testimonials.length}
            </div>
          </div>

          {/* Desktop Navigation Dots */}
          <div className="hidden md:flex justify-center items-center gap-3 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`
                  rounded-full transition-all duration-300
                  ${activeIndex === index 
                    ? "bg-[#222222] w-8 h-2" 
                    : "bg-gray-300 w-2 h-2 hover:bg-gray-400"
                  }
                `}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

 
    </section>
  );
}