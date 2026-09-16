"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Sparkles } from "lucide-react";
import FoldText from "@/components/common/FoldText";

const headingFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const textFont = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export default function ProjectOfferingsSection() {
  const sectionRef = useRef(null);
  const card1Ref = useRef(null);
  const card2Ref = useRef(null);
  const headerRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {

      // Header entrance
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 82%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      // Staggered card entrance
      const cards = [card1Ref.current, card2Ref.current].filter(Boolean);
      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 35 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.16,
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

  const smoothScrollTo = (e, targetId) => {
    e.preventDefault();
    const el = document.getElementById(targetId);
    if (el) {
      if (typeof window !== "undefined" && window.lenis) {
        window.lenis.scrollTo(el, { offset: -70, duration: 1.2 });
      } else {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section
      ref={sectionRef}
      id="offerings"
      className="relative z-20 w-full bg-[#fbfaf7] py-10 sm:py-18 lg:py-22 px-4 sm:px-12 lg:px-20 text-[#1a1a1a] overflow-hidden border-t border-black/5"
    >
      {/* Ambient Gold Glows */}
      <div className="pointer-events-none absolute -left-24 top-1/4 h-[450px] w-[450px] rounded-full bg-[#d5b45f]/[0.06] blur-[120px]" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-[450px] w-[450px] rounded-full bg-[#d5b45f]/[0.05] blur-[120px]" />

      <div className="relative mx-auto max-w-[1360px] w-full">
        {/* Section Header */}
        <div ref={headerRef} className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#b89542]/30 bg-[#b89542]/10 mb-3 shadow-[0_2px_10px_rgba(184,149,66,0.08)]">
            <Sparkles className="h-3 w-3 text-[#8c6d1f]" />
            <span className={`${textFont.className} text-[10px] uppercase tracking-[0.35em] text-[#8c6d1f] font-semibold`}>
              Flagship Project Assets
            </span>
          </div>

          <div className="mb-2">
            <FoldText
              text="Commercial & Residential Units"
              splitBy="char"
              hinge="top"
              trigger="scroll"
              duration={0.65}
              stagger={0.03}
              perspective={750}
              creaseShading={0.4}
              fontSize="clamp(2.2rem, 3.8vw, 3.4rem)"
              fontWeight={500}
              color="#151518"
              className={headingFont.className}
            />
          </div>

          <p className={`${textFont.className} mt-2 text-xs sm:text-sm text-[#55555e] font-light leading-relaxed`}>
            Premium high-street commercial storefronts and executive residences on DHA Multan Main Boulevard.
          </p>
        </div>

        {/* 2 Clean, Minimal, Aesthetic Cards with Framer Motion */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          
          {/* ================= CARD 1: Commercial Retail Shops ================= */}
          <div
            ref={card1Ref}
            className="group rounded-3xl border border-black/10 bg-white overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_25px_60px_-15px_rgba(184,149,66,0.18)] hover:-translate-y-1.5 hover:border-[#b89542]/60 transition-all duration-300 flex flex-col justify-between cursor-default"
          >
            <div>
              {/* Clean Cinematic Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/5">
                <Image
                  src="/images/sbd-commercial-showroom-new.webp"
                  alt="SBD Commercial Retail Showroom DHA Multan"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  priority
                />
                
                {/* Subtle Gradient Shadow */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/15" />

                {/* Minimal Top Badge */}
                <div className="absolute top-4 left-4">
                  <span className="rounded-full bg-black/60 backdrop-blur-md border border-white/20 px-3.5 py-1 text-[10px] uppercase tracking-wider text-white font-medium">
                    Ground + Mezzanine
                  </span>
                </div>
              </div>

              {/* Minimal Clean Card Body */}
              <div className="p-5 sm:p-8 space-y-2">
                <span className={`${textFont.className} text-[10px] uppercase tracking-[0.3em] font-semibold text-[#8c6d1f]`}>
                  Retail Showrooms
                </span>
                <h3 className={`${headingFont.className} text-2xl sm:text-3xl font-medium text-[#151518]`}>
                  Commercial Shops
                </h3>
                <p className={`${textFont.className} text-xs sm:text-sm text-[#55555e] font-light leading-relaxed pt-1`}>
                  Double-height retail showrooms with high-visibility facade onto DHA Multan Main Boulevard Iqbal Gate and attached private mezzanine.
                </p>
              </div>
            </div>

            {/* Prominent BOOK NOW Button */}
            <div className="px-5 sm:px-8 pb-6 sm:pb-7 pt-2">
              <a
                href="#contact"
                onClick={(e) => smoothScrollTo(e, "contact")}
                className={`${textFont.className} w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#b89542] to-[#9e7c2e] px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-white shadow-[0_4px_18px_rgba(184,149,66,0.25)] hover:brightness-110 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 cursor-pointer`}
              >
                <span>Book Now</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* ================= CARD 2: Luxury Executive Apartments ================= */}
          <div
            ref={card2Ref}
            className="group rounded-3xl border border-black/10 bg-white overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_25px_60px_-15px_rgba(184,149,66,0.18)] hover:-translate-y-1.5 hover:border-[#b89542]/60 transition-all duration-300 flex flex-col justify-between cursor-default"
          >
            <div>
              {/* Clean Cinematic Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/5">
                <Image
                  src="/images/luxury-executive-apartment.jpg"
                  alt="SBD Luxury Executive Apartments DHA Multan"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  priority
                />
                
                {/* Subtle Gradient Shadow */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/15" />

                {/* Minimal Top Badge */}
                <div className="absolute top-4 left-4">
                  <span className="rounded-full bg-black/60 backdrop-blur-md border border-white/20 px-3.5 py-1 text-[10px] uppercase tracking-wider text-white font-medium">
                    Floors 1 &ndash; 5
                  </span>
                </div>
              </div>

              {/* Minimal Clean Card Body */}
              <div className="p-5 sm:p-8 space-y-2">
                <span className={`${textFont.className} text-[10px] uppercase tracking-[0.3em] font-semibold text-[#8c6d1f]`}>
                  Executive Living
                </span>
                <h3 className={`${headingFont.className} text-2xl sm:text-3xl font-medium text-[#151518]`}>
                  Luxury Apartments
                </h3>
                <p className={`${textFont.className} text-xs sm:text-sm text-[#55555e] font-light leading-relaxed pt-1`}>
                  1-Bed & 2-Bed luxury residential suites with spacious panoramic balconies, master baths, and dedicated private access.
                </p>
              </div>
            </div>

            {/* Prominent VIEW DETAILS Button */}
            <div className="px-5 sm:px-8 pb-6 sm:pb-7 pt-2">
              <Link
                href="/apartments"
                className={`${textFont.className} w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#b89542]/50 bg-white hover:bg-[#b89542]/10 px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#8c6d1f] hover:text-[#705514] transition-colors duration-300 shadow-xs cursor-pointer`}
              >
                <span>View Details</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
