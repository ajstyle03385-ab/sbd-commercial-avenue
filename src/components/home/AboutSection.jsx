"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import FoldText from "@/components/common/FoldText";

const headingFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const textFont = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export default function AboutSection() {
  const sectionRef = useRef(null);
  const leftContentRef = useRef(null);
  const logoWrapperRef = useRef(null);
  const dividerLineRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {

      // 2. Gold divider accent line draw animation
      if (dividerLineRef.current) {
        gsap.fromTo(
          dividerLineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            transformOrigin: "left center",
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 75%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      // 3. Left side paragraphs & details staggered entrance
      const animatedTextItems = leftContentRef.current?.querySelectorAll(".animate-text-item");
      if (animatedTextItems && animatedTextItems.length > 0) {
        gsap.fromTo(
          animatedTextItems,
          {
            opacity: 0,
            y: 30,
          },
          {
            opacity: 1,
            y: 0,
            duration: 1.1,
            stagger: 0.14,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 75%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      // 4. Right side 500px Logo entrance animation
      if (logoWrapperRef.current) {
        gsap.fromTo(
          logoWrapperRef.current,
          {
            opacity: 0,
            scale: 0.92,
            x: 35,
          },
          {
            opacity: 1,
            scale: 1,
            x: 0,
            duration: 1.3,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 75%",
              toggleActions: "play none none none",
            },
          }
        );
      }

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative z-20 w-full bg-[#fbfaf7] px-4 sm:px-12 lg:px-20 py-10 sm:py-16 lg:py-20 text-[#151518] flex items-center justify-center overflow-hidden border-t border-black/5"
    >
      {/* Soft Ambient Glows */}
      <div className="pointer-events-none absolute right-10 top-1/3 h-[450px] w-[450px] rounded-full bg-[#d5b45f]/[0.08] blur-[120px]" />
      <div className="pointer-events-none absolute left-0 bottom-10 h-[380px] w-[380px] rounded-full bg-[#d5b45f]/[0.06] blur-[120px]" />

      <div className="relative mx-auto max-w-[1440px] w-full">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-16">
          
          {/* ================= LEFT SIDE: Refined, Crisp Content (7 cols) ================= */}
          <div ref={leftContentRef} className="lg:col-span-7 flex flex-col justify-center">
            
            {/* Eyebrow Label */}
            <div className="animate-text-item flex items-center gap-3 mb-3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#b89542] animate-ping" />
              <p
                className={`${textFont.className} text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.4em] text-[#b89542]`}
              >
                Nawaz Group of Companies
              </p>
            </div>

            {/* FoldText 3D Unfolding Heading (Dark Crisp Typography) */}
            <div className="mb-4">
              <div className="hidden sm:block">
                <FoldText
                  text="A Legacy Built to Last"
                  splitBy="char"
                  hinge="top"
                  trigger="scroll"
                  duration={0.7}
                  stagger={0.035}
                  ease="power3.out"
                  perspective={750}
                  creaseShading={0.4}
                  fontSize="clamp(2.4rem, 4vw, 3.8rem)"
                  fontWeight={600}
                  color="#151518"
                  className={headingFont.className}
                />
              </div>
              <div className="block sm:hidden">
                <FoldText
                  text="A Legacy Built to Last"
                  splitBy="char"
                  hinge="top"
                  trigger="scroll"
                  duration={0.65}
                  stagger={0.03}
                  fontSize="2.2rem"
                  fontWeight={600}
                  color="#151518"
                  className={headingFont.className}
                />
              </div>

              <p
                className={`${textFont.className} animate-text-item mt-2 text-[11px] sm:text-xs uppercase tracking-[0.25em] text-black/50 font-medium`}
              >
                Setting the standard for real estate in South Punjab
              </p>
            </div>

            {/* Gold Divider Accent Line */}
            <div
              ref={dividerLineRef}
              className="h-[2px] w-20 bg-gradient-to-r from-[#b89542] to-transparent mb-6 will-change-transform"
            />

            {/* Narrative Paragraph 1 */}
            <p
              className={`${textFont.className} animate-text-item text-xs sm:text-sm md:text-[14px] leading-[1.8] text-[#44444d] font-normal mb-4`}
            >
              <strong className="font-semibold text-[#151518]">Nawaz Group of Companies (NGC)</strong> is South Punjab&apos;s leading name in real estate development. This group has delivered some of the region&apos;s most recognized residential communities, including{" "}
              <span className="text-[#b89542] font-medium">ATC Villas</span>,{" "}
              <span className="text-[#b89542] font-medium">Serene Villas</span>, and the golf-facing{" "}
              <span className="text-[#b89542] font-medium">Rumanza View Villas</span>. Each built on the same foundation of structural quality, on-time delivery and long-term value.
            </p>

            {/* Narrative Paragraph 2 */}
            <p
              className={`${textFont.className} animate-text-item text-xs sm:text-sm md:text-[14px] leading-[1.8] text-[#55555e] font-normal mb-8`}
            >
              Now, with <strong className="font-semibold text-[#151518]">SBD Commercial Avenue</strong>, Nawaz Group brings that same standard to Multan&apos;s commercial sector. Built to meet international architectural and business benchmarks, SBD Commercial Avenue brings together premium office space, high-end retail showrooms, and some of the city&apos;s most sought-after investment addresses, all in one thriving business corridor.
            </p>

            {/* Minimal Project Attributes */}
            <div className="animate-text-item flex flex-wrap items-center gap-6 pt-5 border-t border-black/10 text-black/60 text-xs">
              <div className="flex items-center gap-2 group hover:text-black transition-colors cursor-default">
                <span className="h-1.5 w-1.5 rounded-full bg-[#b89542] group-hover:scale-125 transition-transform" />
                <span className={`${textFont.className} tracking-widest uppercase text-[9px] sm:text-[10px] text-black/70 group-hover:text-black transition-colors font-medium`}>
                  Southern Business District
                </span>
              </div>
              <div className="flex items-center gap-2 group hover:text-black transition-colors cursor-default">
                <span className="h-1.5 w-1.5 rounded-full bg-[#b89542] group-hover:scale-125 transition-transform" />
                <span className={`${textFont.className} tracking-widest uppercase text-[9px] sm:text-[10px] text-black/70 group-hover:text-black transition-colors font-medium`}>
                  Multan, Pakistan
                </span>
              </div>
              <div className="flex items-center gap-2 group hover:text-black transition-colors cursor-default">
                <span className="h-1.5 w-1.5 rounded-full bg-[#b89542] group-hover:scale-125 transition-transform" />
                <span className={`${textFont.className} tracking-widest uppercase text-[9px] sm:text-[10px] text-black/70 group-hover:text-black transition-colors font-medium`}>
                  High-Yield Commercial
                </span>
              </div>
            </div>

          </div>

          {/* ================= RIGHT SIDE: Uncaged, Open 500px SBD Logo (5 cols) ================= */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div
              ref={logoWrapperRef}
              className="relative flex flex-col items-center justify-center w-full"
            >
              {/* Soft Ambient Golden Aura behind the logo */}
              <div
                className="pointer-events-none absolute h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,_rgba(213,180,95,0.2)_0%,_transparent_70%)] blur-[80px]"
              />

              {/* Free-Floating 500px SBD Logo (Dark Text on White) */}
              <div
                className="relative z-10 flex items-center justify-center"
              >
                <Image
                  src="/Logo/Sbd logo dark.png"
                  alt="SBD Commercial Avenue Logo"
                  width={500}
                  height={220}
                  className="w-[260px] xs:w-[320px] sm:w-[460px] lg:w-[500px] max-w-full h-auto object-contain drop-shadow-[0_20px_40px_rgba(213,180,95,0.2)] transition-transform duration-500 hover:scale-105"
                  priority
                />
              </div>

              {/* Clean Luxury Sub-tag */}
              <div className="mt-6 flex items-center gap-2 text-black/40">
                <span className="h-1.5 w-1.5 rounded-full bg-[#b89542]" />
                <span className={`${textFont.className} text-[9px] sm:text-[10px] uppercase tracking-[0.4em] font-semibold text-black/50`}>
                  Southern Business District • Multan
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
