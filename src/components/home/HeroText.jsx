"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Cormorant_Garamond, Montserrat } from "next/font/google";

const headingFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const smallFont = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500"],
});

export default function HeroText({ sectionRef }) {
  const wrapperRef = useRef(null);
  const introRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef?.current;
    const intro = introRef.current;
    const title = titleRef.current;

    if (!section || !intro || !title) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5,
          invalidateOnRefresh: true,
        },
      });

      // SECTION 1: Nawaz Group (0% -> 40%)
      tl.fromTo(
        intro,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, ease: "power2.out" }
      )
        .to(intro, { y: -15, duration: 1.2, ease: "none" })
        .to(intro, { opacity: 0, y: -40, duration: 0.8, ease: "power2.in" });

      // SECTION 2: SBD Commercial Avenue (45% -> 95%)
      tl.fromTo(
        title,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, ease: "power2.out" }
      )
        .to(title, { y: -15, duration: 1.5, ease: "none" })
        .to(title, { opacity: 0, y: -40, duration: 0.8, ease: "power2.in" });
    }, wrapperRef);

    return () => ctx.revert();
  }, [sectionRef]);

  return (
    <div
      ref={wrapperRef}
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
    >
      {/* 1. A Project By Nawaz Group */}
      <div
        ref={introRef}
        className="absolute inset-0 flex items-center justify-center px-4 sm:px-6"
      >
        <div className="text-center max-w-xs sm:max-w-md">
          <div className="mx-auto mb-3 sm:mb-4 h-px w-12 sm:w-16 bg-[#d5b45f]" />

          <p
            className={`${smallFont.className} text-[9px] uppercase tracking-[0.4em] sm:tracking-[0.5em] text-white/75 sm:text-xs`}
          >
            A Project By
          </p>

          <h2
            className={`${headingFont.className} mt-2 sm:mt-3 text-3xl xs:text-4xl sm:text-6xl md:text-7xl font-medium tracking-[0.03em] text-white`}
          >
            Nawaz Group
          </h2>

          <p
            className={`${smallFont.className} mt-1.5 sm:mt-2 text-[8.5px] uppercase tracking-[0.35em] sm:tracking-[0.4em] text-[#d5b45f] sm:text-[11px]`}
          >
            Of Companies
          </p>
        </div>
      </div>

      {/* 2. SBD Commercial Avenue */}
      <div
        ref={titleRef}
        className="absolute inset-0 flex items-center justify-center px-4 sm:px-6"
      >
        <div className="text-center max-w-sm sm:max-w-xl">
          <p
            className={`${smallFont.className} mb-2 sm:mb-3 text-[8.5px] sm:text-[10px] uppercase tracking-[0.35em] sm:tracking-[0.5em] text-[#d5b45f]`}
          >
            Southern Business District • DHA Multan
          </p>

          <div
            className={`${headingFont.className} text-5xl xs:text-6xl sm:text-8xl md:text-9xl font-medium leading-none tracking-[0.04em] text-white`}
          >
            SBD
          </div>

          <div className="mx-auto my-3 sm:my-4 h-px w-16 sm:w-24 bg-[#d5b45f]/80" />

          <p
            className={`${headingFont.className} text-2xl xs:text-3xl sm:text-5xl md:text-6xl font-normal tracking-[0.03em] text-white`}
          >
            Commercial Avenue
          </p>
        </div>
      </div>
    </div>
  );
}