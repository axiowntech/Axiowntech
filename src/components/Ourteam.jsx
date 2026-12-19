"use client";

import SectionHeading from "@/components/SectionHeading";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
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
      );

    // Stats are currently commented out below, so only animate them if present
    if (statsRef.current) {
      tl.fromTo(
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
    }

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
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
        <div className="text-center mb-[1.618rem] md:mb-[2.618rem]">
          <SectionHeading className="text-[#222222]">
            Our Team
          </SectionHeading>
        </div>

        {/* Image */}
        <div
          ref={imageRef}
          className="
            overflow-hidden
            rounded-[30px]
            shadow-2xl
            mb-[1.618rem] md:mb-[2.618rem]
          "
        >
          <Image
            src="/ourteam.webp"
            width={1600}
            height={900}
            sizes="100vw"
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
              max-w-[62rem]
              mx-auto
              text-balance
              text-[#222222]/80
              text-phi-base xl:text-phi-root
            "
          >
            Behind every successful project is a team driven by creativity,
            innovation, and dedication. Our designers, developers,
            strategists, marketers, and problem-solvers collaborate to
            build exceptional digital experiences that empower businesses
            to scale, grow, and lead their industries with confidence.
          </p>
        </div>

        {/* Stats - hidden for now; remove this comment wrapper to show them again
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
          <div className="flex flex-col items-center min-w-[80px] md:flex-row md:items-center md:gap-4">
            <h3
              className="
                text-phi-1 md:text-phi-2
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
                text-phi-xs md:text-phi-base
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

          <div className="flex flex-col items-center min-w-[80px] md:flex-row md:items-center md:gap-4">
            <h3
              className="
                text-phi-1 md:text-phi-2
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
                text-phi-xs md:text-phi-base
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

          <div className="flex flex-col items-center min-w-[80px] md:flex-row md:items-center md:gap-4">
            <h3
              className="
                text-phi-1 md:text-phi-2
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
                text-phi-xs md:text-phi-base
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
        */}
      </div>

      
    </section>
  );
}