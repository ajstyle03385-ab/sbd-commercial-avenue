"use client";

import { useEffect, useRef } from "react";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Car,
  ShieldCheck,
  Zap,
  Flame,
  Building,
  KeyRound,
  UtensilsCrossed,
  MapPin,
  Sparkles,
} from "lucide-react";
import FoldText from "@/components/common/FoldText";

const headingFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const textFont = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const amenities = [
  {
    icon: Car,
    title: "60-Bay Basement Parking",
    desc: "Elegant subterranean secured parking with dual 20-foot-wide driveways, EV charging stations, and direct lift connection.",
    badge: "Subterranean",
  },
  {
    icon: Building,
    title: "4 High-Speed Elevators",
    desc: "Experience seamless vertical transit with high-capacity passenger and cargo elevators between retail, parking, and residences.",
    badge: "Vertical Transit",
  },
  {
    icon: Zap,
    title: "100% Uninterrupted Power",
    desc: "Heavy-duty commercial standby generators providing seamless 24/7 power backup with zero downtime.",
    badge: "24/7 Power",
  },
  {
    icon: ShieldCheck,
    title: "Round-the-Clock Security",
    desc: "Integrated HD surveillance, biometric access points, and professional security personnel ensuring absolute safety.",
    badge: "Smart Security",
  },
  {
    icon: Flame,
    title: "Advanced Fire Protection",
    desc: "Built to international life-safety codes with automated smoke detectors, sprinklers, and dual pressurized fire stairwells.",
    badge: "Life Safety",
  },
  {
    icon: KeyRound,
    title: "Independent Residential Lobby",
    desc: "Exclusively reserved reception lobby and waiting lounge for apartment owners, ensuring complete privacy from retail bustle.",
    badge: "Exclusive Access",
  },
  {
    icon: UtensilsCrossed,
    title: "Rooftop Sky Terraces",
    desc: "Open-air landscaped sky dining with pergolas and panoramic 360-degree vistas overlooking DHA Multan.",
    badge: "Sky Dining",
  },
  {
    icon: MapPin,
    title: "Flagship Iqbal Gate Frontage",
    desc: "Prominently situated on DHA Multan Main Boulevard with high organic footfall, broad 7-foot pedestrian arcade, and high capital growth.",
    badge: "Prime Corridor",
  },
];

export default function AmenitiesSection() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Header entrance
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { opacity: 0, y: 35 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      // Amenities cards staggered entrance
      const cards = gridRef.current?.querySelectorAll(".amenity-card");
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 40, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.9,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: gridRef.current,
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
      id="amenities"
      className="relative z-20 w-full bg-[#fbfaf7] py-10 sm:py-18 lg:py-22 px-4 sm:px-12 lg:px-20 text-[#1a1a1a] overflow-hidden border-t border-black/5"
    >
      {/* Ambient Gold Glows */}
      <div className="pointer-events-none absolute -left-20 top-1/4 h-[500px] w-[500px] rounded-full bg-[#d5b45f]/[0.08] blur-[150px]" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-[500px] w-[500px] rounded-full bg-[#d5b45f]/[0.06] blur-[150px]" />

      <div className="relative mx-auto max-w-[1440px] w-full">
        {/* Section Header */}
        <div ref={headerRef} className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#b89542]/30 bg-[#b89542]/10 mb-3 shadow-[0_2px_10px_rgba(184,149,66,0.1)]">
            <Sparkles className="h-3 w-3 text-[#8c6d1f]" />
            <span className={`${textFont.className} text-[10px] uppercase tracking-[0.35em] text-[#8c6d1f] font-semibold`}>
              Modern Facilities & Features
            </span>
          </div>

          <div className="mb-2">
            <FoldText
              text="Amenities Built to a Global Standard"
              splitBy="char"
              hinge="top"
              trigger="scroll"
              duration={0.65}
              stagger={0.03}
              perspective={750}
              creaseShading={0.5}
              fontSize="clamp(2.2rem, 3.8vw, 3.4rem)"
              fontWeight={500}
              color="#151518"
              className={headingFont.className}
            />
          </div>

          <p className={`${textFont.className} mt-2 text-xs sm:text-sm text-[#55555e] font-normal leading-relaxed`}>
            Engineered to match international commercial benchmarks with advanced infrastructure, uninterrupted utilities, and premium lifestyle features throughout.
          </p>
        </div>

        {/* 8 Luxury Amenity Cards Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
        >
          {amenities.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="amenity-card group relative rounded-3xl border border-black/10 bg-white p-5 sm:p-7 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_45px_-12px_rgba(184,149,66,0.18)] hover:-translate-y-1.5 hover:border-[#b89542]/50 transition-all duration-300 flex flex-col justify-between cursor-default"
              >
                {/* Subtle Hover Gradient */}
                <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-b from-[#d5b45f]/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="h-12 w-12 rounded-2xl bg-[#b89542]/15 border border-[#b89542]/30 flex items-center justify-center text-[#8c6d1f] group-hover:bg-[#b89542] group-hover:text-white group-hover:scale-110 transition-all duration-300 shadow-[0_2px_12px_rgba(184,149,66,0.12)]">
                      <Icon className="h-5 w-5" />
                    </div>

                    <span className={`${textFont.className} text-[9px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-black/5 text-black/60 font-semibold group-hover:border-[#b89542]/40 group-hover:text-[#8c6d1f] transition-colors`}>
                      {item.badge}
                    </span>
                  </div>

                  <h3 className={`${headingFont.className} text-xl font-medium text-[#151518] mb-2 group-hover:text-[#8c6d1f] transition-colors`}>
                    {item.title}
                  </h3>

                  <p className={`${textFont.className} text-xs text-[#55555e] leading-relaxed font-normal`}>
                    {item.desc}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-black/5 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#b89542]" />
                  <span className={`${textFont.className} text-[10px] uppercase tracking-widest text-black/40 font-semibold`}>
                    Standard Feature
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
