// hooks/useLenis.js
"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";

export function useLenis(options = {}) {
  const lenisRef = useRef(null);

  useEffect(() => {
    const defaultEasing = function(t) {
      return Math.min(1, 1.001 - Math.pow(2, -10 * t));

      
    };

    const lenis = new Lenis({
      duration: options.duration || 1.2,
      easing: options.easing || defaultEasing,
      orientation: options.orientation || "vertical",
      smoothWheel: options.smoothWheel !== undefined ? options.smoothWheel : true,
      wheelMultiplier: options.wheelMultiplier || 1,
      touchMultiplier: options.touchMultiplier || 2,
    });

    lenisRef.current = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, [options]);

  return lenisRef;
}