"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function HeroSection() {
  const heroRef = useRef(null);
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const scrollRef = useRef(null);
  const statsRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  // Check if mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // GSAP Animations (Desktop)
  useEffect(() => {
    if (isMobile) return;

    const ctx = gsap.context(() => {
      // Hero background parallax
      gsap.fromTo(
        heroRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1.2, ease: "power2.inOut" }
      );

      // Title text reveal with stagger
      const title = titleRef.current;
      if (title) {
        const chars = title.textContent.split("");
        title.innerHTML = chars
          .map((char) => (char === " " ? " " : `<span class="char">${char}</span>`))
          .join("");

        gsap.fromTo(
          ".char",
          { opacity: 0, y: 100, rotateX: -60 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            stagger: 0.03,
            duration: 0.8,
            ease: "power3.out",
            delay: 0.3,
          }
        );
      }

      // Subtitle with parallax
      gsap.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          delay: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: subtitleRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );

      // Complex timeline for CTA buttons
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        delay: 1.2,
      });

      tl.fromTo(
        ctaRef.current,
        { opacity: 0, scale: 0.8, rotationX: -20 },
        {
          opacity: 1,
          scale: 1,
          rotationX: 0,
          duration: 0.8,
        }
      )
      .fromTo(
        ".cta-button",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 0.6,
        },
        "-=0.4"
      );

      // Scroll indicator with complex timeline
      gsap.fromTo(
        scrollRef.current,
        { opacity: 0, y: -30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 1.8,
          ease: "power2.out",
        }
      );

      // Scroll indicator bounce
      gsap.to(scrollRef.current, {
        y: 12,
        duration: 1.8,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
        delay: 2.5,
      });

      // Stats parallax on scroll
      gsap.fromTo(
        statsRef.current,
        { opacity: 0, y: 100 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 90%",
            end: "top 40%",
            scrub: 1,
          },
        }
      );

      // Background parallax layers
      gsap.to(".bg-layer-1", {
        y: 20,
        duration: 1,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 2,
        },
      });

      gsap.to(".bg-layer-2", {
        y: -30,
        duration: 1,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 2,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [isMobile]);

  // Framer Motion variants for mobile
  const mobileVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const staggerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#2a2a2a]"
    >
      {/* Background Parallax Layers */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="bg-layer-1 absolute top-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-white/5 blur-3xl"></div>
        <div className="bg-layer-2 absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-white/5 blur-3xl"></div>
        <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-white/5"></div>
      </div>

      {/* Main Content */}
      <div ref={heroRef} className="relative z-10 max-w-[1600px] mx-auto px-6 md:px-12 xl:px-24 py-20 text-center">
        {/* Badge - Mobile: Fade In, Desktop: GSAP */}
        {isMobile ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-block mb-8 md:mb-10"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-white/70 text-xs sm:text-sm tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              We build digital experiences
            </span>
          </motion.div>
        ) : (
          <div className="inline-block mb-8 md:mb-10">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-white/70 text-xs sm:text-sm tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              We build digital experiences
            </span>
          </div>
        )}

        {/* Main Title */}
        <h1
          ref={titleRef}
          className="text-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-light tracking-tight leading-[1.1] mb-6 md:mb-8"
        >
          We Build the
          <br />
          <span className="bg-gradient-to-r from-white via-white/90 to-white/70 bg-clip-text text-transparent">
            Future Together
          </span>
        </h1>

        {/* Subtitle - Mobile: Slide Up, Desktop: GSAP with Parallax */}
        {isMobile ? (
          <motion.p
            variants={mobileVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.3 }}
            className="max-w-2xl mx-auto text-white/60 text-base sm:text-lg md:text-xl font-light leading-relaxed mb-10 md:mb-12"
          >
            We craft innovative digital solutions that transform ideas into
            extraordinary experiences, helping brands thrive in the modern world.
          </motion.p>
        ) : (
          <p
            ref={subtitleRef}
            className="max-w-2xl mx-auto text-white/60 text-base sm:text-lg md:text-xl font-light leading-relaxed mb-10 md:mb-12"
          >
            We craft innovative digital solutions that transform ideas into
            extraordinary experiences, helping brands thrive in the modern world.
          </p>
        )}

        {/* CTA Buttons - Mobile: Scale In, Desktop: GSAP Complex Timeline */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          {isMobile ? (
            <motion.div
              variants={staggerVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
            >
              <motion.button
                variants={itemVariants}
                className="cta-button group relative px-8 py-4 bg-white text-black rounded-full font-medium text-sm sm:text-base transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-white/20 overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Start Your Project
                  <svg
                    className="w-5 h-5 transform transition-transform duration-300 group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></span>
              </motion.button>

              <motion.button
                variants={itemVariants}
                className="cta-button group px-8 py-4 text-white border border-white/20 rounded-full font-medium text-sm sm:text-base transition-all duration-300 hover:bg-white/10 hover:border-white/40 hover:scale-105"
              >
                <span className="flex items-center gap-2">
                  View Our Work
                  <svg
                    className="w-5 h-5 transform transition-transform duration-300 group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </span>
              </motion.button>
            </motion.div>
          ) : (
            <>
              <button className="cta-button group relative px-8 py-4 bg-white text-black rounded-full font-medium text-sm sm:text-base transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-white/20 overflow-hidden">
                <span className="relative z-10 flex items-center gap-2">
                  Start Your Project
                  <svg
                    className="w-5 h-5 transform transition-transform duration-300 group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></span>
              </button>

              <button className="cta-button group px-8 py-4 text-white border border-white/20 rounded-full font-medium text-sm sm:text-base transition-all duration-300 hover:bg-white/10 hover:border-white/40 hover:scale-105">
                <span className="flex items-center gap-2">
                  View Our Work
                  <svg
                    className="w-5 h-5 transform transition-transform duration-300 group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </span>
              </button>
            </>
          )}
        </div>

        {/* Scroll Indicator - Mobile: Fade In, Desktop: GSAP with Timeline */}
        {isMobile ? (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40"
          >
            <span className="text-xs uppercase tracking-widest font-light">
              Scroll
            </span>
            <motion.svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </motion.svg>
          </motion.div>
        ) : (
          <div
            ref={scrollRef}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40"
          >
            <span className="text-xs uppercase tracking-widest font-light">
              Scroll
            </span>
            <svg
              className="w-6 h-6"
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
        )}
      </div>

      {/* Stats Bar - Desktop: GSAP with ScrollTrigger, Mobile: Simple Fade In */}
      <div ref={statsRef} className="absolute bottom-0 left-0 right-0 hidden md:block">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 xl:px-24 py-6 border-t border-white/5">
          {isMobile ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1 }}
              className="flex items-center justify-around text-white/60"
            >
              <div className="text-center">
                <div className="text-2xl font-light text-white">150+</div>
                <div className="text-xs uppercase tracking-wider mt-1">
                  Projects Delivered
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-light text-white">98%</div>
                <div className="text-xs uppercase tracking-wider mt-1">
                  Client Satisfaction
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-light text-white">12+</div>
                <div className="text-xs uppercase tracking-wider mt-1">
                  Industry Awards
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-light text-white">24/7</div>
                <div className="text-xs uppercase tracking-wider mt-1">
                  Support Available
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="flex items-center justify-around text-white/60">
              <div className="text-center">
                <div className="text-2xl font-light text-white">150+</div>
                <div className="text-xs uppercase tracking-wider mt-1">
                  Projects Delivered
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-light text-white">98%</div>
                <div className="text-xs uppercase tracking-wider mt-1">
                  Client Satisfaction
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-light text-white">12+</div>
                <div className="text-xs uppercase tracking-wider mt-1">
                  Industry Awards
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-light text-white">24/7</div>
                <div className="text-xs uppercase tracking-wider mt-1">
                  Support Available
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        .char {
          display: inline-block;
          transform-origin: center bottom;
          opacity: 0;
        }
      `}</style>
    </section>
  );
}