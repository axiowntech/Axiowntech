"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function OurTeamSection() {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);
  const statsRef = useRef(null);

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
        statsRef.current.children,
        {
          y: 30,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 0.5,
          ease: "power2.out",
        },
        "-=0.3"
      );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="
        w-full
        min-h-screen
        bg-white
        py-20
        md:py-16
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
        <div className="absolute top-10 left-10 w-96 h-96 bg-blue-100/30 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-100/30 rounded-full blur-3xl" />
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
            Our Team
          </h2>
        </div>

        {/* Image */}
        <div
          ref={imageRef}
          className="
            overflow-hidden
            rounded-[30px]
            shadow-2xl
            mb-10
          "
        >
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2000"
            alt="Our Team"
            className="
              w-full
              h-[260px]
              sm:h-[350px]
              md:h-[450px]
              lg:h-[500px]
              object-cover
            "
          />
        </div>

        {/* Content */}
        <div
          ref={contentRef}
          className="text-center"
        >
          <p
            className="
              max-w-6xl
              mx-auto
              text-[#222222]
              text-[15px]
              md:text-[20px]
              leading-[2.2]
              tracking-[0.08em]
              font-overpass-medium
            "
          >
            Behind every successful project is a team driven by creativity,
            innovation, and dedication. Our designers, developers,
            strategists, marketers, and problem-solvers collaborate to
            build exceptional digital experiences that empower businesses
            to scale, grow, and lead their industries with confidence.
          </p>
        </div>

        {/* Stats - FIXED: Number on top, text below on mobile */}
        <div
          ref={statsRef}
          className="
            mt-7
            md:mt-16
            flex
            flex-wrap
            justify-center
            items-start
            gap-6
            md:gap-11
          "
        >
          {/* Stat 1 */}
          <div className="flex flex-col items-center min-w-[80px] md:flex-row md:items-center md:gap-4">
            <h3
              className="
                text-3xl
                md:text-5xl
                font-overpass-semibold
                text-[#222222]
                whitespace-nowrap
              "
            >
              150+
            </h3>

            <p
              className="
                text-[#222222]
                uppercase
                tracking-[0.15em]
                text-[12px]
                md:text-base
                leading-relaxed
                text-center
                md:text-left
                max-w-[80px]
                md:max-w-none
                mt-1
                md:mt-0
              "
            >
              Projects Delivered
            </p>
          </div>

          <div className="hidden md:block h-8 md:h-10 w-px bg-[#f5f5f5] flex-shrink-0" />

          {/* Stat 2 */}
          <div className="flex flex-col items-center min-w-[80px] md:flex-row md:items-center md:gap-4">
            <h3
              className="
                text-3xl
                md:text-5xl
                font-overpass-semibold
                text-[#222222]
                whitespace-nowrap
              "
            >
              50+
            </h3>

            <p
              className="
                text-[#222222]
                uppercase
                tracking-[0.15em]
                text-[12px]
                md:text-sm
                leading-relaxed
                text-center
                md:text-left
                max-w-[80px]
                md:max-w-none
                mt-1
                md:mt-0
              "
            >
              Global Clients
            </p>
          </div>

          <div className="hidden md:block h-8 md:h-10 w-px bg-[#f5f5f5] flex-shrink-0" />

          {/* Stat 3 */}
          <div className="flex flex-col items-center min-w-[80px] md:flex-row md:items-center md:gap-4">
            <h3
              className="
                text-3xl
                md:text-5xl
                font-overpass-semibold
                text-[#222222]
                whitespace-nowrap
              "
            >
              8+
            </h3>

            <p
              className="
                text-[#222222]
                uppercase
                tracking-[0.15em]
                text-[12px]
                md:text-sm
                leading-relaxed
                text-center
                md:text-left
                max-w-[80px]
                md:max-w-none
                mt-1
                md:mt-0
              "
            >
              Years Experience
            </p>
          </div>
        </div>
      </div>

      
    </section>
  );
}