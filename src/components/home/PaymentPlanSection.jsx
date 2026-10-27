"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import FoldText from "@/components/common/FoldText";
import {
  Download,
  Calendar,
  Check,
  ShieldAlert,
  Phone,
  MessageCircle,
  Clock,
  Sparkles,
  Building2,
  BadgePercent,
  MapPin,
  Calculator,
  CornerDownRight,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

const headingFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const textFont = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

// Official Categories & Rates from Official Payment Plan PDF
const categoryRates = {
  commercial: {
    label: "Commercial",
    rate: 80000,
    subtitle: "High-street retail showrooms & storefronts on Main Boulevard",
    units: [
      { name: "Corridor Retail Outlet", size: 240, corner: false },
      { name: "Main Front Brand Shop", size: 285, corner: true },
      { name: "Anchor Showroom Space", size: 450, corner: true },
    ],
  },
  apartment: {
    label: "Apartment",
    rate: 20000,
    subtitle: "Luxury residential suites with panoramic balconies",
    units: [
      { name: "1-Bed Standard Suite", size: 1048.82, corner: false },
      { name: "1-Bed Executive Suite", size: 1066.0, corner: true },
      { name: "2-Bed Grand Suite", size: 1758.16, corner: false },
    ],
  },
  apartmentFurnished: {
    label: "Apartment (Furnished)",
    rate: 25000,
    subtitle: "Fully furnished turnkey designer luxury residences",
    units: [
      { name: "1-Bed Furnished Deluxe", size: 1048.82, corner: false },
      { name: "1-Bed Furnished Executive", size: 1066.0, corner: true },
      { name: "2-Bed Furnished Grand", size: 1758.16, corner: false },
    ],
  },
};

export default function PaymentPlanSection() {
  const [selectedCategory, setSelectedCategory] = useState("commercial");
  const [selectedUnitIdx, setSelectedUnitIdx] = useState(0);
  const [isCorner, setIsCorner] = useState(false);

  const activeCategoryData = categoryRates[selectedCategory] || categoryRates.commercial;
  const activeUnit = activeCategoryData.units[selectedUnitIdx] || activeCategoryData.units[0];

  const handleCategorySelect = (key) => {
    setSelectedCategory(key);
    setSelectedUnitIdx(0);
    setIsCorner(Boolean(categoryRates[key]?.units[0]?.corner));
  };

  const handleUnitSelect = (idx) => {
    setSelectedUnitIdx(idx);
    setIsCorner(Boolean(activeCategoryData.units[idx]?.corner));
  };

  // Calculations based on official Payment Plan PDF:
  // Commercial: 80,000 Per Sqft
  // Apartment: 20,000 Per Sqft
  // Apartment (Furnished): 25,000 Per Sqft
  // Book Your Unit with Just 30% Down Payment
  // Pay the Remaining 70% at Possession
  // 10% Extra Charges Applicable on Corner Units
  const ratePerSqft = activeCategoryData.rate;
  const basePrice = Math.round(activeUnit.size * ratePerSqft);
  const cornerCharges = isCorner ? Math.round(basePrice * 0.1) : 0;
  const totalPrice = basePrice + cornerCharges;
  const downPayment = Math.round(totalPrice * 0.3); // 30% Down Payment
  const possessionPayment = Math.round(totalPrice * 0.7); // 70% at Possession

  // Refs for GSAP
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const cardsRef = useRef(null);
  const calculatorRef = useRef(null);

  // Refs for animated numbers
  const totalPriceRef = useRef(null);
  const downPaymentRef = useRef(null);
  const possessionRef = useRef(null);

  const prevValsRef = useRef({
    total: 0,
    down: 0,
    possession: 0,
  });

  const formatPKR = (amount) => {
    return (
      new Intl.NumberFormat("en-PK", {
        maximumFractionDigits: 0,
      }).format(Math.round(amount)) + " PKR"
    );
  };

  // Log PDF download event to MongoDB
  const handlePdfDownload = async () => {
    try {
      await fetch("/api/downloads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          docName: "SBD Commercial Avenue Payment Plan.pdf",
          docType: "Payment Schedule & Pricing",
        }),
      });
    } catch (e) {
      console.error("Failed to log download:", e);
    }
  };

  // 1. Initial ScrollTrigger Entrance
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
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

      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll(".milestone-card");
        gsap.fromTo(
          cards,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: "power2.out",
            scrollTrigger: {
              trigger: cardsRef.current,
              start: "top 75%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  // 2. Smooth GSAP Numbers Interpolation on Unit/Category Change
  useEffect(() => {
    const prev = prevValsRef.current;
    const current = {
      total: prev.total || totalPrice * 0.9,
      down: prev.down || downPayment * 0.9,
      possession: prev.possession || possessionPayment * 0.9,
    };

    const animObj = { ...current };

    const tween = gsap.to(animObj, {
      total: totalPrice,
      down: downPayment,
      possession: possessionPayment,
      duration: 0.55,
      ease: "power2.out",
      onUpdate: () => {
        if (totalPriceRef.current) {
          totalPriceRef.current.innerText = formatPKR(animObj.total);
        }
        if (downPaymentRef.current) {
          downPaymentRef.current.innerText = formatPKR(animObj.down);
        }
        if (possessionRef.current) {
          possessionRef.current.innerText = formatPKR(animObj.possession);
        }
      },
      onComplete: () => {
        prevValsRef.current = {
          total: totalPrice,
          down: downPayment,
          possession: possessionPayment,
        };
      },
    });

    return () => tween.kill();
  }, [totalPrice, downPayment, possessionPayment]);

  return (
    <section
      ref={sectionRef}
      id="payment-plan"
      className="relative z-20 w-full bg-white py-10 sm:py-18 lg:py-22 px-4 sm:px-12 lg:px-20 text-[#151518] overflow-hidden border-t border-black/5"
    >
      {/* Ambient Glows */}
      <div className="pointer-events-none absolute -right-24 top-1/3 h-[500px] w-[500px] rounded-full bg-[#d5b45f]/[0.06] blur-[120px]" />
      <div className="pointer-events-none absolute -left-20 bottom-10 h-[450px] w-[450px] rounded-full bg-[#d5b45f]/[0.05] blur-[120px]" />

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
                className={`${textFont.className} text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.4em] text-[#b89542]`}
              >
                Transparent Official Pricing
              </p>
            </div>

            {/* FoldText 3D Title */}
            <div className="mb-2">
              <FoldText
                text="Official Payment Plan"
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

            <p
              className={`${textFont.className} text-xs sm:text-sm text-[#55555e] font-light max-w-xl leading-relaxed`}
            >
              Direct from Nawaz Group of Companies &mdash; book your unit with just <strong>30% Down Payment</strong> and pay the remaining <strong>70% at Possession</strong> in DHA Multan.
            </p>
          </div>

          {/* Official PDF Download Button */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            <a
              href="/SBD Commercial Avenue Payment Plan.pdf"
              download="SBD Commercial Avenue Payment Plan.pdf"
              onClick={handlePdfDownload}
              target="_blank"
              rel="noopener noreferrer"
              className={`${textFont.className} w-full md:w-auto inline-flex items-center justify-center gap-2.5 rounded-xl border border-[#b89542]/50 bg-gradient-to-r from-[#d5b45f] to-[#b89542] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-black hover:brightness-110 transition shadow-[0_4px_25px_rgba(213,180,95,0.25)] hover:scale-[1.02] duration-300`}
            >
              <Download className="h-4 w-4 text-black" />
              <span>Download Official Payment Plan (PDF)</span>
            </a>
          </div>
        </div>

        {/* 3 Categories Rate Cards (Direct from Official Payment Plan PDF) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {/* Card 1: Commercial */}
          <div className="rounded-2xl border border-[#b89542]/30 bg-[#faf9f6] p-6 text-center hover:border-[#b89542]/60 transition duration-300 shadow-xs relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-[#b89542]" />
            <span className={`${textFont.className} text-[10px] uppercase tracking-widest font-semibold text-[#8c6d1f]`}>
              Category: Retail & Business
            </span>
            <h4 className={`${headingFont.className} text-2xl font-semibold text-[#151518] mt-1`}>
              COMMERCIAL
            </h4>
            <div className="my-3 py-2 bg-black/[0.03] rounded-xl">
              <span className={`${headingFont.className} text-3xl sm:text-4xl font-bold text-[#8c6d1f]`}>
                80,000
              </span>
              <span className={`${textFont.className} text-xs text-zinc-500 font-medium ml-1`}>
                Per Sqft
              </span>
            </div>
            <p className={`${textFont.className} text-xs text-[#55555e] font-light`}>
              Double-height storefronts on Main Boulevard Iqbal Gate DHA Multan
            </p>
          </div>

          {/* Card 2: Apartment (Unfurnished / Standard) */}
          <div className="rounded-2xl border border-black/10 bg-[#faf9f6] p-6 text-center hover:border-[#b89542]/50 transition duration-300 shadow-xs relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-zinc-400" />
            <span className={`${textFont.className} text-[10px] uppercase tracking-widest font-semibold text-[#8c6d1f]`}>
              Category: Residential Suites
            </span>
            <h4 className={`${headingFont.className} text-2xl font-semibold text-[#151518] mt-1`}>
              APARTMENT
            </h4>
            <div className="my-3 py-2 bg-black/[0.03] rounded-xl">
              <span className={`${headingFont.className} text-3xl sm:text-4xl font-bold text-[#151518]`}>
                20,000
              </span>
              <span className={`${textFont.className} text-xs text-zinc-500 font-medium ml-1`}>
                Per Sqft
              </span>
            </div>
            <p className={`${textFont.className} text-xs text-[#55555e] font-light`}>
              1-Bed & 2-Bed executive apartments with panoramic balcony views
            </p>
          </div>

          {/* Card 3: Apartment (Furnished) */}
          <div className="rounded-2xl border border-[#b89542]/40 bg-[#fdfcf9] p-6 text-center shadow-[0_10px_30px_rgba(184,149,66,0.12)] hover:border-[#b89542] transition duration-300 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#d5b45f] to-[#b89542]" />
            <div className="inline-flex items-center gap-1 rounded-full bg-[#b89542]/15 px-2.5 py-0.5 text-[9px] uppercase tracking-wider text-[#8c6d1f] font-semibold mb-1">
              <Sparkles className="h-2.5 w-2.5" />
              <span>Turnkey Designer Living</span>
            </div>
            <h4 className={`${headingFont.className} text-2xl font-semibold text-[#8c6d1f]`}>
              APARTMENT (FURNISHED)
            </h4>
            <div className="my-2 py-2 bg-[#b89542]/10 rounded-xl">
              <span className={`${headingFont.className} text-3xl sm:text-4xl font-bold text-[#8c6d1f]`}>
                25,000
              </span>
              <span className={`${textFont.className} text-xs text-[#8c6d1f] font-medium ml-1`}>
                Per Sqft
              </span>
            </div>
            <p className={`${textFont.className} text-xs text-[#55555e] font-light`}>
              Fully furnished executive residences ready for high-yield rental
            </p>
          </div>
        </div>

        {/* 3 Key Milestones from the Official Payment Plan */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          <div className="milestone-card rounded-2xl border border-black/10 bg-[#faf9f6] p-6 text-center hover:border-[#b89542]/40 transition duration-300 shadow-xs">
            <span className={`${headingFont.className} text-4xl sm:text-5xl font-semibold text-[#151518]`}>
              30%
            </span>
            <h4 className={`${textFont.className} text-xs uppercase tracking-widest font-semibold text-[#8c6d1f] mt-2`}>
              Down Payment
            </h4>
            <p className={`${textFont.className} text-xs text-[#55555e] font-light mt-1.5`}>
              Book your unit with just <strong>30% Down Payment</strong>
            </p>
          </div>

          <div className="milestone-card rounded-2xl border border-[#b89542]/40 bg-[#fdfcf9] p-6 text-center shadow-[0_10px_30px_rgba(184,149,66,0.1)] hover:border-[#b89542] transition duration-300">
            <span className={`${headingFont.className} text-4xl sm:text-5xl font-semibold text-[#8c6d1f]`}>
              70%
            </span>
            <h4 className={`${textFont.className} text-xs uppercase tracking-widest font-semibold text-[#8c6d1f] mt-2`}>
              At Possession
            </h4>
            <p className={`${textFont.className} text-xs text-[#55555e] font-light mt-1.5`}>
              Pay the remaining <strong>70% at Possession</strong>
            </p>
          </div>

          <div className="milestone-card rounded-2xl border border-black/10 bg-[#faf9f6] p-6 text-center hover:border-[#b89542]/40 transition duration-300 shadow-xs">
            <span className={`${headingFont.className} text-4xl sm:text-5xl font-semibold text-[#151518]`}>
              +10%
            </span>
            <h4 className={`${textFont.className} text-xs uppercase tracking-widest font-semibold text-[#8c6d1f] mt-2`}>
              Corner Units
            </h4>
            <p className={`${textFont.className} text-xs text-[#55555e] font-light mt-1.5`}>
              <strong>10% Extra Charges</strong> applicable on Corner Units
            </p>
          </div>
        </div>

        {/* Milestone Distribution Bar */}
        <div className="p-5 rounded-2xl border border-black/5 bg-[#faf9f6] mb-10 shadow-xs">
          <div className="flex items-center justify-between text-xs text-black/50 mb-2.5">
            <span className={`${textFont.className} uppercase tracking-wider text-[10px] font-semibold text-zinc-600`}>
              Official Payment Structure
            </span>
            <span className="font-mono text-xs text-[#8c6d1f] font-semibold">
              30% Down Payment &bull; 70% at Possession
            </span>
          </div>
          <div className="h-3 w-full rounded-full bg-black/10 overflow-hidden flex gap-1 p-0.5">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#d5b45f] to-[#b89542] shadow-[0_0_8px_rgba(213,180,95,0.4)]"
              style={{ width: "30%" }}
              title="Book Your Unit with Just 30% Down Payment"
            />
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#20232d] to-[#151518]"
              style={{ width: "70%" }}
              title="Pay the Remaining 70% at Possession"
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-zinc-500 mt-2">
            <span>● 30% Down Payment</span>
            <span>● 70% at Possession</span>
          </div>
        </div>

        {/* Interactive Official Pricing & Investment Calculator */}
        <div
          ref={calculatorRef}
          className="rounded-3xl border border-black/10 bg-[#faf9f6] p-4 sm:p-9 mb-10 shadow-xl relative overflow-hidden"
        >
          {/* Top Title */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6 pb-6 border-b border-black/10 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#b89542]/30 bg-[#b89542]/10 text-[10px] uppercase tracking-[0.25em] text-[#b89542] font-semibold mb-2">
                <Calculator className="h-3 w-3 text-[#b89542]" />
                <span>Live Investment Estimator</span>
              </div>
              <h3 className={`${headingFont.className} text-xl sm:text-3xl font-medium text-[#151518]`}>
                Select Category & Calculate 30% Down Payment
              </h3>
            </div>

            {/* Category Selector Tabs (Commercial, Apartment, Apartment Furnished) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 bg-black/5 p-1.5 rounded-2xl w-full md:w-auto">
              {Object.entries(categoryRates).map(([key, item]) => (
                <button
                  key={key}
                  onClick={() => handleCategorySelect(key)}
                  className={`px-3 sm:px-4 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer text-center ${
                    selectedCategory === key
                      ? "bg-white text-black shadow-sm font-bold"
                      : "text-zinc-600 hover:text-black"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Unit Size & Corner Unit Selector */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Choose Unit Layout & Size (SQFT):
                </span>
                <span className={`${textFont.className} text-xs text-[#8c6d1f] font-semibold`}>
                  Official Rate: {ratePerSqft.toLocaleString()} PKR / Sqft
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {activeCategoryData.units.map((unit, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleUnitSelect(idx)}
                    className={`px-4 py-2.5 rounded-xl border text-xs font-medium transition cursor-pointer w-full sm:w-auto text-left sm:text-center ${
                      selectedUnitIdx === idx
                        ? "border-[#b89542] bg-[#b89542] text-white font-semibold shadow-sm"
                        : "border-black/10 bg-white text-zinc-700 hover:border-black/30"
                    }`}
                  >
                    <span className="font-bold">{unit.name}</span> &mdash; {unit.size} SQFT
                  </button>
                ))}
              </div>
            </div>

            {/* Corner Unit Toggle (+10% Extra Charges) */}
            <div className="flex items-center gap-2.5 pt-1 lg:pt-0 shrink-0">
              <label className="flex items-center gap-2.5 cursor-pointer select-none bg-white border border-black/10 px-4 py-2.5 rounded-xl hover:border-[#b89542]/50 transition w-full sm:w-auto shadow-2xs">
                <input
                  type="checkbox"
                  checked={isCorner}
                  onChange={(e) => setIsCorner(e.target.checked)}
                  className="h-4 w-4 rounded accent-[#b89542] focus:ring-[#b89542]"
                />
                <span className="text-xs font-semibold text-zinc-800">
                  Corner Unit (+10% Extra Charges)
                </span>
              </label>
            </div>
          </div>

          {/* Pricing Breakdown Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {/* Total Price */}
            <div className="rounded-2xl border border-black/5 bg-white p-5 shadow-xs hover:border-[#b89542]/40 transition duration-300">
              <span className={`${textFont.className} text-[10px] uppercase tracking-wider text-black/45 font-medium`}>
                Total Unit Price
              </span>
              <p
                ref={totalPriceRef}
                className={`${headingFont.className} text-2xl sm:text-3xl font-semibold text-[#151518] mt-1.5 tabular-nums`}
              >
                {formatPKR(totalPrice)}
              </p>
              <p className={`${textFont.className} text-[11px] text-zinc-500 mt-1`}>
                {activeUnit.size} sq.ft @ {ratePerSqft.toLocaleString()} PKR/sq.ft{" "}
                {isCorner ? "(incl. 10% corner charges)" : ""}
              </p>
            </div>

            {/* Down Payment (30%) */}
            <div className="rounded-2xl border border-[#b89542]/40 bg-[#fdfcf9] p-5 shadow-md hover:border-[#b89542] transition duration-300">
              <div className="flex items-center justify-between">
                <span className={`${textFont.className} text-[10px] uppercase tracking-wider text-[#8c6d1f] font-semibold`}>
                  Down Payment (Just 30%)
                </span>
                <span className="rounded-full bg-[#b89542]/20 px-2 py-0.5 text-[9px] font-bold text-[#8c6d1f]">
                  BOOK NOW
                </span>
              </div>
              <p
                ref={downPaymentRef}
                className={`${headingFont.className} text-2xl sm:text-3xl font-bold text-[#8c6d1f] mt-1.5 tabular-nums`}
              >
                {formatPKR(downPayment)}
              </p>
              <p className={`${textFont.className} text-[11px] text-[#8c6d1f]/80 mt-1`}>
                Book your unit with just 30% Down Payment
              </p>
            </div>

            {/* At Possession (70%) */}
            <div className="rounded-2xl border border-black/5 bg-white p-5 shadow-xs hover:border-[#b89542]/40 transition duration-300">
              <span className={`${textFont.className} text-[10px] uppercase tracking-wider text-black/45 font-medium`}>
                At Possession (70%)
              </span>
              <p
                ref={possessionRef}
                className={`${headingFont.className} text-2xl sm:text-3xl font-semibold text-[#151518] mt-1.5 tabular-nums`}
              >
                {formatPKR(possessionPayment)}
              </p>
              <p className={`${textFont.className} text-[11px] text-zinc-500 mt-1`}>
                Pay the remaining 70% at Possession
              </p>
            </div>
          </div>

          {/* Direct CTA Bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-5 pt-6 border-t border-black/10">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-[#25D366]/15 border border-[#25D366]/30 flex items-center justify-center text-[#25D366] shrink-0">
                <MessageCircle className="h-5 w-5" />
              </div>
              <div>
                <p className={`${textFont.className} text-xs font-semibold text-[#151518]`}>
                  Ready to book with 30% Down Payment or have questions about 70% at Possession?
                </p>
                <p className={`${textFont.className} text-[11px] text-black/50`}>
                  Nawaz Group Official Representatives available on WhatsApp & Direct Call
                </p>
              </div>
            </div>

            <a
              href={`https://wa.me/923070100100?text=${encodeURIComponent(
                `Assalam o Alaikum Nawaz Group! I am interested in ${activeCategoryData.label} - ${activeUnit.name} (${activeUnit.size} sq.ft) @ ${ratePerSqft.toLocaleString()} PKR/Sqft with 30% Down Payment & 70% at Possession plan at SBD Commercial Avenue DHA Multan. Please share booking procedure.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`${textFont.className} w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-black transition shadow-[0_4px_20px_rgba(37,211,102,0.25)] hover:scale-[1.02] duration-300 shrink-0`}
            >
              <MessageCircle className="h-4 w-4" />
              <span>Book via WhatsApp (+92 307 0100100)</span>
            </a>
          </div>
        </div>

        {/* Nawaz Group Official Site Desk Banner */}
        <div className="rounded-2xl border border-black/5 bg-white p-5 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-5 sm:gap-6 text-center sm:text-left shadow-sm">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-[#b89542]/10 border border-[#b89542]/30 flex items-center justify-center text-[#b89542] shrink-0">
              <Building2 className="h-6 w-6" />
            </div>
            <div>
              <h4 className={`${headingFont.className} text-lg font-medium text-[#151518]`}>
                Official Project of Nawaz Group of Companies
              </h4>
              <p className={`${textFont.className} text-xs text-black/50 font-light mt-0.5`}>
                SBD K-73 Main Boulevard Iqbal Gate DHA Multan &bull; Backed by ATC Villas, Serene Villas & Rumanza View Villas.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0 w-full sm:w-auto">
            <a
              href="tel:+923070100100"
              className={`${textFont.className} w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-black/10 bg-black/[0.02] px-5 py-2.5 text-xs text-black/70 hover:text-black hover:border-[#b89542] transition font-medium`}
            >
              <Phone className="h-3.5 w-3.5 text-[#b89542]" />
              <span>+92 307 0100100</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
