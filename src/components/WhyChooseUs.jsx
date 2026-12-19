"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function WhyChooseUs() {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);
  const cardsRef = useRef(null);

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
        scale: 1.05,
        opacity: 0,
      },
      {
        scale: 1,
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
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, []);

  const reasons = [
    {
      id: 1,
      icon: (
        <svg className="w-7 h-7 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      title: "Trusted & Secure",
      description: "We follow industry best practices to ensure your data and projects are always protected.",
    },
    {
      id: 2,
      icon: (
        <svg className="w-7 h-7 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: "Fast & Reliable",
      description: "We deliver projects on time with high-performance solutions that scale with your business.",
    },
    {
      id: 3,
      icon: (
        <svg className="w-7 h-7 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      title: "Expert Team",
      description: "Our experienced professionals bring diverse skills and years of industry expertise.",
    },
    {
      id: 4,
      icon: (
        <svg className="w-7 h-7 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      title: "Data-Driven Results",
      description: "We make decisions based on real data and analytics to ensure maximum ROI.",
    },
    {
      id: 5,
      icon: (
        <svg className="w-7 h-7 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "Cost-Effective",
      description: "Premium-quality services at competitive prices for the best value.",
    },
    {
      id: 6,
      icon: (
        <svg className="w-7 h-7 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
      title: "24/7 Support",
      description: "Our dedicated support team is always available to help you.",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="
        w-full
        min-h-screen
        bg-white
        py-20
        md:py-24
        px-6
        lg:px-20
        flex
        items-center
        relative
        overflow-hidden
      "
    >
      {/* Background Blur */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 right-10 w-96 h-96 bg-purple-100/30 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-blue-100/30 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full">
        {/* Heading */}
        <div className="text-center mb-10 md:mb-14">
          <h2
            className="
              text-5xl
              md:text-6xl
              lg:text-6xl
              font-overpass-medium
              tracking-wide
              text-[#222222]
            "
          >
            Why Choose Us
          </h2>
        </div>

        {/* Image */}
        {/* <div
          ref={imageRef}
          className="
            overflow-hidden
            rounded-[30px]
            shadow-2xl
            mb-10
          "
        >
          <img
            loading="lazy"
            decoding="async"
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2000"
            alt="Why Choose Us"
            className="
              w-full
              h-[260px]
              sm:h-[350px]
              md:h-[400px]
              lg:h-[450px]
              object-cover
            "
          />
        </div> */}

        {/* Content */}
        <div
          ref={contentRef}
          className="text-center"
        >
          <p
            className="
              max-w-5xl
              mx-auto
              text-[#555]
              text-[15px]
              md:text-[18px]
              leading-[2.2]
              tracking-[0.08em]
              font-overpass-light
            "
          >
            We combine expertise, innovation, and dedication to deliver exceptional
            results for our clients. Our commitment to quality and customer
            satisfaction sets us apart as a trusted digital partner.
          </p>
        </div>

        {/* Reasons Grid */}
        <div
          ref={cardsRef}
          className="
            mt-10
            md:mt-16
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-3
            gap-4
            md:gap-6
          "
        >
          {reasons.map((reason) => (
            <div
              key={reason.id}
              className="
                group
                bg-gray-50
                rounded-2xl
                border
                border-gray-100
                p-6
                md:p-8
                hover:bg-white
                hover:border-gray-200
                hover:shadow-xl
                transition-all
                duration-300
                hover:-translate-y-1
              "
            >
              {/* Icon */}
              <div
                className="
                  w-12
                  h-12
                  md:w-14
                  md:h-14
                  rounded-xl
                  bg-gradient-to-br
                  from-purple-500/10
                  to-blue-500/10
                  flex
                  items-center
                  justify-center
                  text-purple-500
                  group-hover:scale-110
                  transition-transform
                  duration-300
                "
              >
                {reason.icon}
              </div>

              {/* Title */}
              <h3
                className="
                  font-overpass-semibold
                  text-lg
                  md:text-xl
                  text-[#222222]
                  mt-4
                "
              >
                {reason.title}
              </h3>

              {/* Description */}
              <p
                className="
                  font-overpass-regular
                  text-sm
                  text-gray-500
                  mt-2
                  leading-relaxed
                "
              >
                {reason.description}
              </p>

              {/* Decorative Line */}
              <div
                className="
                  absolute
                  bottom-0
                  left-0
                  right-0
                  h-0.5
                  bg-gradient-to-r
                  from-purple-500/0
                  via-purple-500/30
                  to-purple-500/0
                  opacity-0
                  group-hover:opacity-100
                  transition-opacity
                  duration-500
                "
              />
            </div>
          ))}
        </div>
      </div>

      {/* Decorative Grid */}
      <div
        className="
          absolute
          inset-0
          pointer-events-none
          opacity-[0.03]
        "
      >
        <div
          className="
            w-full
            h-full
            bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)]
            bg-[size:60px_60px]
          "
        />
      </div>
    </section>
  );
}