"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function SplitText({
  text,
  className = "",
  delay = 0.05,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const chars = ref.current.querySelectorAll(".char");

    gsap.fromTo(
      chars,
      {
        opacity: 0,
        y: 40,
      },
      {
        opacity: 1,
        y: 0,
        stagger: delay,
        duration: 0.8,
        ease: "power3.out",
      }
    );
  }, []);

  return (
    <div className={className} ref={ref}>
      {text.split("").map((char, i) => (
        <span
          key={i}
          className="char inline-block"
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </div>
  );
}