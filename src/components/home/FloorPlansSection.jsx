"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Car,
  Store,
  Layers,
  Home,
  UtensilsCrossed,
  Download,
  CheckCircle2,
  Maximize2,
  ArrowUpRight,
  Scan,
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

const floorData = [
  {
    id: "basement",
    tag: "Level B1",
    name: "Basement Parking Plan",
    icon: Car,
    image: "/images/sbd-basement-parking-new.webp",
    category: "Infrastructure & Logistics",
    capacity: "60 Dedicated Vehicles",
    driveway: "20' 0\" Wide Two-Way Driveways",
    access: "4 High-Speed Passenger Lifts + Dedicated Ramp",
    description:
      "Engineered for effortless ingress and egress, the subterranean level provides secure, ventilated parking for 60 vehicles with dual driveways, high-speed lift lobbies, emergency stairwells, and advanced fire suppression.",
    specs: [
      { label: "Car Capacity", value: "60 Bays" },
      { label: "Driveway Width", value: "20 Feet" },
      { label: "Lifts Access", value: "4 Elevators" },
      { label: "Ramp Type", value: "Dual Concrete Ramps" },
    ],
    features: [
      "24/7 Automated barrier entry & RFID security",
      "Direct lift lobby connection with automated guidance",
      "Direct elevator access to all commercial & apartment levels",
      "Reinforced earthquake-resistant basement structure",
    ],
  },
  {
    id: "ground_mezzanine",
    tag: "Level G + M",
    name: "Ground + Mezzanine Commercial Showrooms",
    icon: Store,
    category: "Double-Height High-Street Retail",
    capacity: "Integrated Ground & Mezzanine Units",
    driveway: "7' 0\" Pedestrian Arcade & Internal Stairs",
    access: "Main Boulevard Iqbal Gate Frontage",
    description:
      "A premier double-height commercial asset uniting high-visibility Ground Floor retail frontage with an integrated upper Mezzanine floor connected via internal private stairs. Engineered for flagship brands, high-end retail outlets, and financial institutions.",
    specs: [
      { label: "Official Rate", value: "80,000 PKR / sqft" },
      { label: "Down Payment", value: "Just 30%" },
      { label: "At Possession", value: "70% Balance" },
      { label: "Corner Units", value: "+10% Extra Charges" },
    ],
    features: [
      "Integrated single commercial asset: Ground floor showroom + Private internal mezzanine",
      "Prime exposure on DHA Multan Main Boulevard with high organic footfall",
      "Double-height structural glass facade with dedicated 7-foot covered customer arcade",
      "Direct lift access to 60-bay basement parking + separate dedicated apartment entrance",
    ],
    image: "/images/sbd-commercial-showroom-new.webp",
  },
  {
    id: "apartments",
    tag: "Floors 1 - 5",
    name: "Luxury Apartments Plan",
    icon: Home,
    category: "Exclusive Residential Suites",
    capacity: "1-Bed & 2-Bed Executive Residences",
    driveway: "4' 0\" Wide Private Balconies",
    access: "Biometric Card Lifts + 8' Central Corridor",
    description:
      "Curated for discerning urban living, each residential floor features spacious master suites with attached luxury baths, modern open kitchens, private balconies with scenic DHA views, and abundant natural ventilation via interior light-wells.",
    specs: [
      { label: "Standard Rate", value: "20,000 PKR / sqft" },
      { label: "Furnished Rate", value: "25,000 PKR / sqft" },
      { label: "Down Payment", value: "Just 30%" },
      { label: "At Possession", value: "70% Balance" },
    ],
    features: [
      "Spacious layouts: 1,048 sq.ft (1-Bed Standard) and 1,758 sq.ft (2-Bed Grand Suite)",
      "Dedicated 4-foot panoramic balconies & interior green light-wells",
      "Four high-speed elevators serving exclusively residential floors",
      "Book with just 30% Down Payment & 70% at Possession (10% extra charges on Corner Units)",
    ],
    image: "/images/luxury-executive-apartment.jpg",
  },
];

export default function FloorPlansSection() {
  const [activeTab, setActiveTab] = useState(0);
  const currentPlan = floorData[activeTab];

  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const tabsRef = useRef(null);
  const cardRef = useRef(null);
  const contentDetailsRef = useRef(null);
  const glowRef = useRef(null);

  // Initial Section Entrance Animations
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {

      // 2. Header graceful fade & slide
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

      // 3. Tab buttons staggered entrance
      const tabButtons = tabsRef.current?.querySelectorAll(".level-tab-btn");
      if (tabButtons && tabButtons.length > 0) {
        gsap.fromTo(
          tabButtons,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 75%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      // 4. Main card smooth entrance
      if (cardRef.current) {
        gsap.fromTo(
          cardRef.current,
          { opacity: 0, y: 40, scale: 0.99 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 70%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  // Smooth Tab Switch Animation with GSAP
  useEffect(() => {
    if (!contentDetailsRef.current) return;

    gsap.fromTo(
      contentDetailsRef.current,
      { opacity: 0, y: 14 },
      {
        opacity: 1,
        y: 0,
        duration: 0.45,
        ease: "power2.out",
      }
    );

    // Stagger spec boxes
    const specs = contentDetailsRef.current.querySelectorAll(".spec-box");
    if (specs && specs.length > 0) {
      gsap.fromTo(
        specs,
        { opacity: 0, scale: 0.95 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.35,
          stagger: 0.05,
          ease: "back.out(1.2)",
        }
      );
    }
  }, [activeTab]);

  return (
    <section
      ref={sectionRef}
      id="floor-plans"
      className="relative z-20 w-full bg-[#fbfaf7] py-10 sm:py-18 lg:py-22 px-4 sm:px-12 lg:px-20 text-[#1a1a1a] overflow-hidden border-t border-black/5"
    >
      {/* Ambient Gold Aura */}
      <div className="pointer-events-none absolute -left-24 top-1/4 h-[500px] w-[500px] rounded-full bg-[#d5b45f]/[0.06] blur-[120px]" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-[450px] w-[450px] rounded-full bg-[#d5b45f]/[0.05] blur-[120px]" />

      <div className="relative mx-auto max-w-[1440px] w-full">
        {/* Section Header */}
        <div
          ref={headerRef}
          className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-10 gap-4 border-b border-black/10 pb-6"
        >
          <div>
            <div className="flex items-center gap-2.5 mb-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#b89542] animate-pulse" />
              <p
                className={`${textFont.className} text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.4em] text-[#8c6d1f]`}
              >
                Architectural Masterplan
              </p>
            </div>

            <div className="mb-2">
              <FoldText
                text="Floor & Level Plans"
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

            <p
              className={`${textFont.className} mt-1 text-xs sm:text-sm text-[#55555e] font-normal max-w-xl`}
            >
              Explore the vertical masterplan of SBD Commercial Avenue &mdash; from subterranean parking to prime boulevard retail and luxury sky residences.
            </p>
          </div>

          {/* Official PDF Download CTA */}
          <div className="flex items-center gap-4 w-full md:w-auto">
            <a
              href="/SBD-FLOOR-PLAN_compressed.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={`${textFont.className} w-full md:w-auto inline-flex items-center justify-center gap-2.5 rounded-xl border border-[#b89542]/40 bg-white px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#8c6d1f] hover:bg-[#b89542] hover:text-white transition shadow-sm group hover:scale-[1.02] duration-300`}
            >
              <Download className="h-4 w-4 text-[#8c6d1f] group-hover:text-white group-hover:translate-y-0.5 transition" />
              <span>Download Official Floor Plans (PDF)</span>
            </a>
          </div>
        </div>

        {/* Level Switcher Tabs with Framer Motion */}
        <div
          ref={tabsRef}
          className="-mx-4 px-4 sm:mx-0 sm:px-0 flex items-center gap-2 sm:gap-2.5 overflow-x-auto pb-3 mb-6 sm:mb-8 scrollbar-none"
        >
          {floorData.map((plan, index) => {
            const Icon = plan.icon;
            const isActive = activeTab === index;

            return (
              <motion.button
                key={plan.id}
                onClick={() => setActiveTab(index)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`level-tab-btn relative flex items-center gap-3 px-5 py-3 rounded-2xl border text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? "border-[#b89542] bg-[#b89542] text-white shadow-[0_4px_20px_rgba(184,149,66,0.25)]"
                    : "border-black/10 bg-white text-black/70 hover:text-black hover:border-black/20 hover:bg-black/[0.02]"
                }`}
              >
                <Icon
                  className={`h-4 w-4 transition-colors ${
                    isActive ? "text-white" : "text-[#8c6d1f]"
                  }`}
                />
                <span>{plan.tag} &mdash; {plan.name}</span>
                {isActive && (
                  <motion.span
                    layoutId="activeFloorDot"
                    className="h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_8px_#ffffff]"
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Active Plan Detail Showcase Card */}
        <div
          ref={cardRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch rounded-3xl border border-black/10 bg-white p-6 sm:p-9 backdrop-blur-xl shadow-[0_15px_40px_-15px_rgba(0,0,0,0.06)] hover:shadow-[0_20px_50px_rgba(184,149,66,0.1)] transition-shadow duration-300 relative overflow-hidden"
        >
          {/* Left Column: Plan Narrative & Specifications (7 cols) */}
          <div
            ref={contentDetailsRef}
            className="lg:col-span-7 flex flex-col justify-between space-y-6 will-change-transform"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPlan.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.32, ease: "easeOut" }}
              >
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#b89542]/30 bg-[#b89542]/10 text-[10px] uppercase tracking-[0.25em] text-[#8c6d1f] font-semibold mb-4 shadow-[0_2px_10px_rgba(184,149,66,0.1)]">
                  <span>{currentPlan.tag}</span>
                  <span>•</span>
                  <span>{currentPlan.category}</span>
                </div>

                {/* Title */}
                <h3 className={`${headingFont.className} text-2xl sm:text-4xl font-medium text-[#151518] mb-4`}>
                  {currentPlan.name}
                </h3>

                {/* Description */}
                <p className={`${textFont.className} text-xs sm:text-sm md:text-[14px] leading-relaxed text-[#44444d] font-normal`}>
                  {currentPlan.description}
                </p>

                {/* Quick Specs Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 my-8">
                  {currentPlan.specs.map((spec, i) => (
                    <motion.div
                      key={i}
                      whileHover={{ y: -3, scale: 1.04, borderColor: "rgba(184,149,66,0.5)" }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ type: "spring", stiffness: 400, damping: 20 }}
                      className="spec-box rounded-xl border border-black/8 bg-[#fbfaf8] p-3.5 transition-colors cursor-default"
                    >
                      <p className={`${textFont.className} text-[10px] uppercase tracking-wider text-black/50 font-medium`}>
                        {spec.label}
                      </p>
                      <p className={`${textFont.className} text-xs sm:text-sm font-semibold text-[#8c6d1f] mt-1`}>
                        {spec.value}
                      </p>
                    </motion.div>
                  ))}
                </div>

                {/* Architectural Highlights List */}
                <div className="space-y-3 pt-2">
                  <p className={`${textFont.className} text-[11px] uppercase tracking-[0.3em] text-black/50 font-semibold mb-2`}>
                    Key Architectural Features
                  </p>
                  {currentPlan.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3 text-xs text-[#333339] font-normal">
                      <CheckCircle2 className="h-4 w-4 text-[#8c6d1f] shrink-0 mt-0.5" />
                      <span className={`${textFont.className} leading-normal`}>{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Bottom Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-6 border-t border-black/8">
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href="/SBD-FLOOR-PLAN_compressed.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className={`${textFont.className} w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#b89542] to-[#9e7c2e] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:brightness-110 shadow-[0_4px_15px_rgba(184,149,66,0.25)] transition duration-300`}
              >
                <span>View Full PDF Blueprints</span>
                <ArrowUpRight className="h-4 w-4" />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="#payment-plan"
                className={`${textFont.className} w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-black/15 bg-white px-5 py-3 text-xs font-medium uppercase tracking-wider text-[#151518] hover:bg-black/5 transition`}
              >
                <span>Check Payment Schedule</span>
              </motion.a>

              {currentPlan.id === "apartments" && (
                <Link
                  href="/apartments"
                  className={`${textFont.className} w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#d5b45f] hover:bg-[#c4a24e] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-black transition shadow-sm`}
                >
                  <span>View 3D Layouts & Renders</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          </div>

          {/* Right Column: Architectural Visual Preview Card (5 cols) */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="w-full h-full min-h-[280px] sm:min-h-[480px] rounded-2xl border border-black/10 bg-[#fbfaf8] p-4 sm:p-5 flex flex-col justify-between relative overflow-hidden shadow-sm">
              {/* Top Meta */}
              <div className="flex items-center justify-between w-full text-xs text-black/50 pb-3 border-b border-black/8">
                <span className={`${textFont.className} uppercase tracking-widest text-[10px] flex items-center gap-2 font-semibold text-[#8c6d1f]`}>
                  <Scan className="h-3.5 w-3.5 text-[#8c6d1f]" />
                  <span>Floor & Architecture Preview</span>
                </span>
                <span className="font-mono text-[10px] text-[#8c6d1f] font-semibold px-2 py-0.5 rounded-md bg-[#b89542]/10 border border-[#b89542]/20">
                  {currentPlan.tag}
                </span>
              </div>

              {/* Full-Height Architectural Visual Display */}
              <div className="relative my-3.5 w-full flex-1 min-h-[320px] sm:min-h-[380px] rounded-2xl overflow-hidden bg-black/5 border border-black/8 shadow-inner group">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentPlan.id}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.28 }}
                    className="relative w-full h-full"
                  >
                    <Image
                      src={currentPlan.image}
                      alt={currentPlan.name}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      priority
                    />

                    {/* Gradient Overlay for Text Readability */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

                    {/* Top Floating Badge */}
                    <div className="absolute top-3 left-3 z-10">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-black/65 backdrop-blur-md border border-white/25 px-3 py-1 text-[10px] uppercase tracking-wider text-white font-medium shadow-md">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#d5b45f] animate-pulse" />
                        <span>{currentPlan.category}</span>
                      </span>
                    </div>

                    {/* Bottom Floating Title */}
                    <div className="absolute bottom-3 left-3 right-3 z-10 flex items-center justify-between">
                      <p className={`${headingFont.className} text-white text-lg sm:text-xl font-medium tracking-wide drop-shadow-md`}>
                        {currentPlan.name}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom Footer Details */}
              <div className="pt-3 border-t border-black/8 flex items-center justify-between text-xs">
                <span className="text-[10px] text-black/50 font-medium uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#8c6d1f]" />
                  <span>DHA Multan Approved Masterplan</span>
                </span>

                <a
                  href="/SBD-FLOOR-PLAN_compressed.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${textFont.className} inline-flex items-center gap-1.5 text-xs text-[#8c6d1f] font-semibold hover:underline hover:text-[#705514] transition-colors`}
                >
                  <span>Open Full PDF</span>
                  <Maximize2 className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
