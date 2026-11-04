"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { headingFont, textFont } from "@/lib/fonts";
import {
  ArrowLeft,
  Phone,
  MessageCircle,
  Download,
  Sparkles,
  Maximize2,
  CheckCircle2,
  Building2,
  Eye,
  X,
  Layers,
  Bed,
  Wind,
  Sun,
  ShieldCheck,
  Clock,
} from "lucide-react";

// Floor plan specs
const floorPlans = {
  "1bed": {
    id: "1bed",
    title: "1-Bed Executive Luxury Apartment",
    unitCode: "Apartment No. 102",
    size: "1,048.82 SQFT",
    image: "/apartment-webp/floor-plan-1bed.webp",
    unfurnishedPrice: "20,976,400 PKR",
    furnishedPrice: "26,220,500 PKR",
    downPaymentUnfurnished: "6,292,920 PKR (30%)",
    downPaymentFurnished: "7,866,150 PKR (30%)",
    possessionPayment: "70% at Possession",
    specs: [
      { label: "Master Bedroom", val: "13'-0\" × 12'-0\"" },
      { label: "Executive Bath", val: "6'-0\" × 12'-0\"" },
      { label: "Grand Lounge / Dining", val: "19'-4\" × 13'-4\"" },
      { label: "Modern Kitchen", val: "9'-0\" × 8'-4\"" },
      { label: "Ceiling Height", val: "12'-0\" High Ceilings" },
      { label: "Balcony", val: "4'-0\" Wide Panoramic Balcony" },
      { label: "Natural Light Well", val: "5'-0\" × 8'-0\" Void Garden" },
      { label: "AC Provision", val: "VRF Outdoor Pre-wired" },
    ],
    description:
      "A masterclass in modern spatial engineering. Designed for executives, overseas Pakistanis, and high-yield investors, this 1-bed layout features a sprawling 19-ft open-concept living lounge, private light well, and a tranquil master suite with attached bathroom.",
  },
  "2bed": {
    id: "2bed",
    title: "2-Bed Grand Executive Suite",
    unitCode: "Apartment No. 115",
    size: "1,758.16 SQFT",
    image: "/apartment-webp/floor-plan-2bed.webp",
    unfurnishedPrice: "35,163,200 PKR",
    furnishedPrice: "43,954,000 PKR",
    downPaymentUnfurnished: "10,548,960 PKR (30%)",
    downPaymentFurnished: "13,186,200 PKR (30%)",
    possessionPayment: "70% at Possession",
    specs: [
      { label: "Master Bed Suite", val: "19'-0\" × 16'-6\"" },
      { label: "Master Luxury Bath", val: "19'-0\" × 6'-3\"" },
      { label: "Second Bedroom", val: "13'-0\" × 12'-0\"" },
      { label: "Second Bath", val: "6'-0\" × 12'-0\"" },
      { label: "Living & Dining Hall", val: "13'-0\" × 21'-9\"" },
      { label: "Chef's Kitchen", val: "6'-4\" × 10'-10\"" },
      { label: "Ceiling Height", val: "12'-0\" High Ceilings" },
      { label: "Balconies & Void", val: "Dual Balconies & Light Well" },
    ],
    description:
      "Expansive luxury living across 1,758 sq.ft. Featuring a majestic 19-ft master bedroom suite with a spa-inspired 19-ft attached bathroom, a secondary bedroom, wide dining corridor, and a grand 21-ft family lounge overlooking DHA Multan.",
  },
};

// Gallery images
const galleryRenders = [
  {
    category: "exterior",
    title: "SBD Commercial Avenue — Sunset Dusk Elevation",
    desc: "Architectural 3D perspective showcasing illuminated retail storefronts and residential floors.",
    src: "/apartment-webp/building-dusk-perspective.webp",
  },
  {
    category: "exterior",
    title: "Main Boulevard Straight Elevation",
    desc: "Symmetric neoclassical facade facing DHA Multan Iqbal Gate with expansive covered balconies.",
    src: "/apartment-webp/building-front-elevation.webp",
  },
  {
    category: "bedroom",
    title: "Master Suite Interior — View A",
    desc: "King suite with marble accent wall, upholstered headboard, and warm perimeter lighting.",
    src: "/apartment-webp/bedroom-luxury-a.webp",
  },
  {
    category: "bedroom",
    title: "Master Suite Interior — View B",
    desc: "Dual-aspect bedside profile with floor-to-ceiling windows and ambient chandelier.",
    src: "/apartment-webp/bedroom-luxury-b.webp",
  },
  {
    category: "bedroom",
    title: "Master Suite Interior — View C",
    desc: "Panoramic bedroom suite layout featuring private sitting area and vanity table.",
    src: "/apartment-webp/bedroom-luxury-c.webp",
  },
  {
    category: "living",
    title: "Open Lounge & Dining Area",
    desc: "Herringbone timber-finish flooring, 6-person dining arrangement, and high-ceiling illumination.",
    src: "/apartment-webp/lounge-dining.webp",
  },
  {
    category: "living",
    title: "Executive Living Room — View 1",
    desc: "Luxury lounge featuring minimalist Italian-style sofa, fluted wood paneling, and media wall.",
    src: "/apartment-webp/lounge-living-1.webp",
  },
  {
    category: "living",
    title: "Executive Living Room — View 2",
    desc: "Natural light orientation connecting the lounge directly with the open-air balcony.",
    src: "/apartment-webp/lounge-living-2.webp",
  },
  {
    category: "kitchen",
    title: "Modern Designer Kitchen",
    desc: "Custom quartz countertop, integrated hob, stainless sink, and soft-close modular cabinetry.",
    src: "/apartment-webp/kitchen-modern.webp",
  },
  {
    category: "bathroom",
    title: "Spa-Inspired Executive Bathroom",
    desc: "Terrazzo & marble tiles, frameless glass rain shower, dual vanity mirrors, and premium hardware.",
    src: "/apartment-webp/bathroom-executive.webp",
  },
  {
    category: "lobby",
    title: "Floor 1 Elevator & Reception Lobby",
    desc: "Dedicated high-speed elevator foyer with fluted timber accents and integrated ambient lighting.",
    src: "/images/sbd-apartment-elevator-lobby.webp",
  },
  {
    category: "lobby",
    title: "8-ft Wide Executive Residential Corridor",
    desc: "Spacious marble-finished corridor connecting private suites with acoustic insulation and recessed sconces.",
    src: "/images/sbd-apartment-corridor-view.jpg",
  },
];

export default function ApartmentDetailsPage() {
  const [activePlanKey, setActivePlanKey] = useState("1bed");
  const [lightboxImage, setLightboxImage] = useState(null);
  const [galleryFilter, setGalleryFilter] = useState("all");

  // Call booking form state
  const [bookingData, setBookingData] = useState({
    name: "",
    phone: "",
    email: "",
    apartmentType: "1-Bed Standard Suite (1,048 SQFT)",
    callTime: "Anytime",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingError, setBookingError] = useState("");

  const activePlan = floorPlans[activePlanKey];

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    if (!bookingData.name || !bookingData.phone) {
      setBookingError("Please enter your name and contact phone number.");
      return;
    }

    setIsSubmitting(true);
    setBookingError("");

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: bookingData.name,
          phone: bookingData.phone,
          email: bookingData.email,
          unitType: `Apartment Inquiry: ${bookingData.apartmentType}`,
          message: `[Book a Call - Preferred Time: ${bookingData.callTime}] ${bookingData.message}`,
          source: "Apartment Details Page",
          status: "New",
        }),
      });

      const data = await res.json();
      if (res.ok && data.status === "success") {
        setBookingSuccess(true);
        setBookingData({
          name: "",
          phone: "",
          email: "",
          apartmentType: "1-Bed Standard Suite (1,048 SQFT)",
          callTime: "Anytime",
          message: "",
        });
      } else {
        setBookingError(data.message || "Failed to submit. Please WhatsApp us directly.");
      }
    } catch (err) {
      setBookingError("Network error. Please contact directly via WhatsApp: +92 307 0100100");
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredGallery = galleryRenders.filter((item) => {
    if (galleryFilter === "all") return true;
    return item.category === galleryFilter;
  });

  return (
    <div className="min-h-screen bg-[#fbfaf7] text-[#151518] selection:bg-[#d5b45f] selection:text-black">
      {/* -------------------------------------------------------------------- */}
      {/* TOP HEADER / SUB-NAV (Clean White Theme) */}
      {/* -------------------------------------------------------------------- */}
      <nav className="sticky top-0 z-40 w-full border-b border-black/8 bg-white/90 backdrop-blur-xl shadow-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 py-3.5">
          {/* Back to Home Link */}
          <Link
            href="/"
            className={`${textFont.className} flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#55555e] hover:text-[#8c6d1f] transition group`}
          >
            <ArrowLeft className="h-4 w-4 text-[#8c6d1f] group-hover:-translate-x-1 transition duration-200" />
            <span>Back to SBD Commercial Avenue</span>
          </Link>

          {/* Direct CTA Buttons */}
          <div className="flex items-center gap-2.5">
            <a
              href="https://wa.me/923070100100?text=Assalam%20o%20Alaikum,%20I%20am%20interested%20in%20Executive%20Apartments%20at%20SBD%20Commercial%20Avenue%20DHA%20Multan."
              target="_blank"
              rel="noopener noreferrer"
              className={`${textFont.className} inline-flex items-center gap-1.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-black transition shadow-xs hover:scale-105 duration-200`}
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>

            <a
              href="tel:+923070100100"
              className={`${textFont.className} inline-flex items-center gap-1.5 rounded-xl border border-black/10 bg-[#faf9f6] hover:bg-black/5 px-4 py-2 text-xs font-medium text-[#151518] transition`}
            >
              <Phone className="h-3.5 w-3.5 text-[#8c6d1f]" />
              <span className="hidden sm:inline">+92 307 0100100</span>
            </a>
          </div>
        </div>
      </nav>

      {/* -------------------------------------------------------------------- */}
      {/* 1. HERO SECTION (White Theme Luxury Aesthetic) */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative overflow-hidden bg-white pt-12 sm:pt-18 pb-16 sm:pb-22 border-b border-black/8">
        {/* Soft Ambient Gold Glow (zero blur filter cost) */}
        <div className="pointer-events-none absolute left-1/2 -top-24 -translate-x-1/2 h-56 w-[700px] rounded-full ambient-gold-glow-soft" />
        <div className="pointer-events-none absolute -bottom-24 right-10 h-60 w-60 rounded-full ambient-gold-glow-soft" />

        <div className="mx-auto max-w-7xl px-5 sm:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Left Column: Headings & Value Props (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#b89542]/30 bg-[#b89542]/10 shadow-[0_2px_10px_rgba(184,149,66,0.1)]">
                <Sparkles className="h-3.5 w-3.5 text-[#8c6d1f]" />
                <span className={`${textFont.className} text-[10px] uppercase tracking-[0.35em] text-[#8c6d1f] font-semibold`}>
                  Floors 1 &ndash; 5 &bull; Executive Living
                </span>
              </div>

              <h1 className={`${headingFont.className} text-4xl sm:text-6xl font-medium tracking-tight text-[#151518] leading-[1.05]`}>
                Executive Luxury <br />
                <span className="text-[#8c6d1f] italic">Apartments</span>
              </h1>

              <p className={`${textFont.className} text-xs sm:text-sm text-[#55555e] font-light leading-relaxed max-w-2xl`}>
                Located directly on DHA Multan&apos;s Main Boulevard, SBD Commercial Avenue provides a unique selection of executive suites with one or two bedrooms. Each apartment features private balconies, high-speed resident elevators, 12-foot grand ceilings, and natural light wells surrounded by flora.
              </p>

              {/* 4 Feature Badges (Warm Ivory & Gold) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="rounded-2xl border border-black/8 bg-[#faf9f6] p-3.5 text-center shadow-xs">
                  <span className={`${textFont.className} text-[10px] uppercase tracking-wider text-black/50 font-semibold block`}>
                    Down Payment
                  </span>
                  <span className={`${headingFont.className} text-xl font-bold text-[#8c6d1f] mt-0.5 block`}>
                    Just 30%
                  </span>
                </div>
                <div className="rounded-2xl border border-black/8 bg-[#faf9f6] p-3.5 text-center shadow-xs">
                  <span className={`${textFont.className} text-[10px] uppercase tracking-wider text-black/50 font-semibold block`}>
                    At Possession
                  </span>
                  <span className={`${headingFont.className} text-xl font-bold text-[#151518] mt-0.5 block`}>
                    70% Balance
                  </span>
                </div>
                <div className="rounded-2xl border border-black/8 bg-[#faf9f6] p-3.5 text-center shadow-xs">
                  <span className={`${textFont.className} text-[10px] uppercase tracking-wider text-black/50 font-semibold block`}>
                    Apartment
                  </span>
                  <span className={`${headingFont.className} text-xl font-bold text-[#151518] mt-0.5 block`}>
                    20,000 <span className="text-xs font-normal">/SQFT</span>
                  </span>
                </div>
                <div className="rounded-2xl border border-[#b89542]/30 bg-[#fdfcf9] p-3.5 text-center shadow-xs">
                  <span className={`${textFont.className} text-[10px] uppercase tracking-wider text-[#8c6d1f] font-semibold block`}>
                    Furnished
                  </span>
                  <span className={`${headingFont.className} text-xl font-bold text-[#8c6d1f] mt-0.5 block`}>
                    25,000 <span className="text-xs font-normal">/SQFT</span>
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-3">
                <a
                  href="#floor-plans"
                  className={`${textFont.className} rounded-xl bg-gradient-to-r from-[#b89542] to-[#9e7c2e] px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-white shadow-[0_4px_20px_rgba(184,149,66,0.25)] hover:brightness-110 hover:scale-[1.02] transition duration-200 cursor-pointer`}
                >
                  Explore 3D Floor Plans
                </a>
                <a
                  href="/SBD Commercial Avenue Payment Plan.pdf"
                  download="SBD Commercial Avenue Payment Plan.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${textFont.className} inline-flex items-center gap-2 rounded-xl border border-[#b89542]/50 bg-[#fdfcf9] hover:bg-[#b89542]/10 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#8c6d1f] transition duration-200 cursor-pointer`}
                >
                  <Download className="h-4 w-4" />
                  <span>Payment Plan (PDF)</span>
                </a>
                <a
                  href="#book-a-call"
                  className={`${textFont.className} rounded-xl border border-black/15 bg-[#faf9f6] hover:bg-black/5 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#151518] transition duration-200 cursor-pointer`}
                >
                  Book a Consultation Call
                </a>
              </div>
            </div>

            {/* Right Column: Hero Building Render (5 cols) */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/11] w-full rounded-3xl overflow-hidden border border-black/10 shadow-[0_15px_40px_rgba(0,0,0,0.08)] group bg-[#faf9f6]">
                <Image
                  src="/apartment-webp/building-dusk-perspective.webp"
                  alt="SBD Commercial Avenue Building Sunset Render"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  priority
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#d5b45f] font-semibold block">
                      Main Boulevard Iqbal Gate
                    </span>
                    <span className="font-medium text-sm drop-shadow-sm">SBD Commercial Avenue DHA Multan</span>
                  </div>
                  <button
                    onClick={() => setLightboxImage("/apartment-webp/building-dusk-perspective.webp")}
                    className="flex items-center gap-1 rounded-lg bg-black/60 backdrop-blur-md border border-white/20 px-2.5 py-1 text-[11px] hover:bg-black transition cursor-pointer"
                  >
                    <Maximize2 className="h-3 w-3" />
                    <span>View Large</span>
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* 2. INTERACTIVE 3D FLOOR PLANS (1-Bed & 2-Bed) */}
      {/* -------------------------------------------------------------------- */}
      <section id="floor-plans" className="cv-auto-section py-16 sm:py-24 border-b border-black/8 bg-[#fbfaf7]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#b89542]/30 bg-[#b89542]/10 mb-3 shadow-[0_2px_10px_rgba(184,149,66,0.08)]">
              <Layers className="h-3 w-3 text-[#8c6d1f]" />
              <span className={`${textFont.className} text-[10px] uppercase tracking-[0.35em] text-[#8c6d1f] font-semibold`}>
                Official Floor Blueprints
              </span>
            </div>
            <h2 className={`${headingFont.className} text-3xl sm:text-5xl font-medium text-[#151518]`}>
              3D Interactive Floor Plans
            </h2>
            <p className={`${textFont.className} text-xs sm:text-sm text-[#55555e] font-light mt-2`}>
              Switch between the 1-Bed Standard Suite and 2-Bed Luxury Suite to examine architectural drawings, room measurements, and official payment terms.
            </p>

            {/* Layout Toggle Buttons */}
            <div className="mt-8 inline-flex items-center gap-2 rounded-2xl border border-black/10 bg-white p-1.5 shadow-sm">
              <button
                onClick={() => setActivePlanKey("1bed")}
                className={`${textFont.className} flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                  activePlanKey === "1bed"
                    ? "bg-[#b89542] text-white shadow-md scale-[1.02]"
                    : "text-zinc-600 hover:text-black hover:bg-black/5"
                }`}
              >
                <Bed className="h-4 w-4" />
                <span>1-Bed Suite (1,048.82 SFT)</span>
              </button>

              <button
                onClick={() => setActivePlanKey("2bed")}
                className={`${textFont.className} flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                  activePlanKey === "2bed"
                    ? "bg-[#b89542] text-white shadow-md scale-[1.02]"
                    : "text-zinc-600 hover:text-black hover:bg-black/5"
                }`}
              >
                <Layers className="h-4 w-4" />
                <span>2-Bed Luxury Suite (1,758.16 SFT)</span>
              </button>
            </div>
          </div>

          {/* Floor Plan Card */}
          <div className="rounded-3xl border border-black/10 bg-white overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.05)] p-6 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              
              {/* Left Column: Blueprint Image (7 cols) */}
              <div className="lg:col-span-7 space-y-3">
                <div className="relative aspect-[10/14] sm:aspect-[10/12] w-full rounded-2xl overflow-hidden border border-black/10 bg-[#faf9f6] flex items-center justify-center group shadow-xs">
                  <Image
                    src={activePlan.image}
                    alt={activePlan.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  
                  {/* Zoom Overlay Button */}
                  <button
                    onClick={() => setLightboxImage(activePlan.image)}
                    className={`${textFont.className} absolute top-4 right-4 flex items-center gap-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/20 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#b89542] transition cursor-pointer shadow-md`}
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span>Enlarge Blueprint</span>
                  </button>

                  <div className={`${textFont.className} absolute bottom-4 left-4 bg-white/90 backdrop-blur-md border border-black/10 px-3.5 py-1.5 rounded-xl text-xs text-[#151518] shadow-sm`}>
                    <span className="font-semibold text-[#8c6d1f]">{activePlan.unitCode}</span> &bull; {activePlan.size}
                  </div>
                </div>
                <p className={`${textFont.className} text-[11px] text-zinc-500 text-center italic`}>
                  Click the blueprint above to view high-resolution room dimensions.
                </p>
              </div>

              {/* Right Column: Specifications, Dimensions & Payment (5 cols) */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <div className="inline-block rounded-full bg-[#b89542]/10 border border-[#b89542]/30 px-3 py-1 text-[10px] uppercase tracking-wider text-[#8c6d1f] font-semibold mb-2">
                    Official Plan Specifications
                  </div>
                  <h3 className={`${headingFont.className} text-2xl sm:text-3xl font-medium text-[#151518]`}>
                    {activePlan.title}
                  </h3>
                  <p className={`${textFont.className} text-xs text-[#55555e] mt-2 leading-relaxed font-normal`}>
                    {activePlan.description}
                  </p>
                </div>

                {/* Dimensions Table */}
                <div className="rounded-2xl border border-black/8 bg-[#faf9f6] p-4 space-y-2.5">
                  <div className="flex items-center justify-between pb-2 border-b border-black/8 text-xs font-semibold text-[#8c6d1f] uppercase tracking-wider">
                    <span>Space / Room</span>
                    <span>Exact Dimension</span>
                  </div>
                  <div className="space-y-2 text-xs">
                    {activePlan.specs.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between text-[#333339]">
                        <span className="text-[#55555e]">{item.label}</span>
                        <span className="font-mono text-[#151518] font-semibold">{item.val}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Financial Summary Box */}
                <div className="rounded-2xl border border-[#b89542]/40 bg-[#fdfcf9] p-5 space-y-3 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className={`${textFont.className} text-[10px] uppercase tracking-wider text-[#8c6d1f] font-semibold block`}>
                      Official Nawaz Group Pricing
                    </span>
                    <a
                      href="/SBD Commercial Avenue Payment Plan.pdf"
                      download="SBD Commercial Avenue Payment Plan.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${textFont.className} inline-flex items-center gap-1 text-[10px] uppercase tracking-wider font-semibold text-[#8c6d1f] hover:underline`}
                    >
                      <Download className="h-3 w-3" />
                      <span>Download PDF</span>
                    </a>
                  </div>
                  
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#55555e]">Apartment (20,000 Per Sqft):</span>
                    <span className="text-[#151518] font-bold text-sm">{activePlan.unfurnishedPrice}</span>
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#55555e]">Apartment Furnished (25,000 Per Sqft):</span>
                    <span className="text-[#8c6d1f] font-bold text-sm">{activePlan.furnishedPrice}</span>
                  </div>

                  <div className="pt-2 border-t border-black/8 flex items-center justify-between text-xs">
                    <span className="text-[#8c6d1f] font-semibold">Down Payment (30% - Standard):</span>
                    <span className="text-[#151518] font-bold">{activePlan.downPaymentUnfurnished}</span>
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#8c6d1f] font-semibold">Down Payment (30% - Furnished):</span>
                    <span className="text-[#8c6d1f] font-bold">{activePlan.downPaymentFurnished}</span>
                  </div>

                  <div className={`${textFont.className} text-[11px] text-[#55555e]`}>
                    Pay the remaining <strong>70% at Possession</strong> &bull; <strong>10% Extra Charges</strong> applicable on Corner Units.
                  </div>
                </div>

                {/* CTAs */}
                <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                  <a
                    href={`https://wa.me/923070100100?text=${encodeURIComponent(
                      `Assalam o Alaikum, I am inquiring about the ${activePlan.title} (${activePlan.size}) at SBD Commercial Avenue DHA Multan. Please send me the complete booking kit.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${textFont.className} w-full sm:flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] py-3.5 text-xs font-semibold uppercase tracking-wider text-black transition shadow-xs`}
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Inquire via WhatsApp</span>
                  </a>

                  <a
                    href="#book-a-call"
                    className={`${textFont.className} w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-black/15 bg-white hover:bg-black/5 px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#151518] transition`}
                  >
                    <Phone className="h-3.5 w-3.5 text-[#8c6d1f]" />
                    <span>Book a Call</span>
                  </a>
                </div>

              </div>

            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* 3. INTERIOR & EXTERIOR RENDERS GALLERY */}
      {/* -------------------------------------------------------------------- */}
      <section className="cv-auto-section py-16 sm:py-24 border-b border-black/8 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-black/8">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#b89542]/30 bg-[#b89542]/10 mb-3 shadow-[0_2px_10px_rgba(184,149,66,0.08)]">
                <Eye className="h-3 w-3 text-[#8c6d1f]" />
                <span className={`${textFont.className} text-[10px] uppercase tracking-[0.35em] text-[#8c6d1f] font-semibold`}>
                  Visual Gallery
                </span>
              </div>
              <h2 className={`${headingFont.className} text-3xl sm:text-5xl font-medium text-[#151518]`}>
                Apartment Renders Showcase
              </h2>
              <p className={`${textFont.className} text-xs sm:text-sm text-[#55555e] font-light mt-1`}>
                Tour the executive master bedrooms, living lounge & dining, modular kitchen, designer bath, and building architecture.
              </p>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: "all", label: "All Renders" },
                { id: "bedroom", label: "Bedrooms" },
                { id: "living", label: "Lounge & Dining" },
                { id: "lobby", label: "Lobby & Corridors" },
                { id: "kitchen", label: "Kitchen" },
                { id: "bathroom", label: "Bathrooms" },
                { id: "exterior", label: "Building Facade" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setGalleryFilter(tab.id)}
                  className={`${textFont.className} rounded-lg px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                    galleryFilter === tab.id
                      ? "bg-[#b89542] text-white shadow-xs"
                      : "bg-[#faf9f6] border border-black/8 text-[#55555e] hover:text-black hover:border-black/20"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Responsive Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGallery.map((item, idx) => (
              <div
                key={idx}
                onClick={() => setLightboxImage(item.src)}
                className="group relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-black/10 bg-[#faf9f6] cursor-pointer shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:border-[#b89542]/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-75 group-hover:opacity-90 transition" />

                <div className="absolute bottom-4 left-4 right-4 text-xs">
                  <span className={`${textFont.className} text-[9px] uppercase tracking-wider text-[#d5b45f] font-semibold block mb-0.5`}>
                    {item.category}
                  </span>
                  <h4 className="font-semibold text-white text-sm truncate drop-shadow-sm">{item.title}</h4>
                  <p className={`${textFont.className} text-[11px] text-zinc-300 line-clamp-1 mt-0.5`}>{item.desc}</p>
                </div>

                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition duration-200">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-black/60 backdrop-blur-md border border-white/20 text-white">
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* 4. KEY HIGHLIGHTS & AMENITIES */}
      {/* -------------------------------------------------------------------- */}
      <section className="cv-auto-section py-16 sm:py-20 border-b border-black/8 bg-[#fbfaf7]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <h3 className={`${headingFont.className} text-3xl font-medium text-[#151518]`}>
              Executive Living Highlights
            </h3>
            <p className={`${textFont.className} text-xs text-[#55555e] mt-1`}>
              Engineered with world-class residential comforts for modern urban families
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-black/8 bg-white p-6 space-y-3 shadow-xs">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#b89542]/10 border border-[#b89542]/30 text-[#8c6d1f]">
                <Sun className="h-5 w-5" />
              </div>
              <h4 className={`${headingFont.className} text-lg font-semibold text-[#151518]`}>
                Natural Light Wells & Greenery
              </h4>
              <p className={`${textFont.className} text-xs text-[#55555e] leading-relaxed font-normal`}>
                Central architectural light wells ensure every room and lounge receives daylight and fresh cross-ventilation.
              </p>
            </div>

            <div className="rounded-2xl border border-black/8 bg-white p-6 space-y-3 shadow-xs">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#b89542]/10 border border-[#b89542]/30 text-[#8c6d1f]">
                <Wind className="h-5 w-5" />
              </div>
              <h4 className={`${headingFont.className} text-lg font-semibold text-[#151518]`}>
                12-ft High Grand Ceilings
              </h4>
              <p className={`${textFont.className} text-xs text-[#55555e] leading-relaxed font-normal`}>
                Expansive 12-foot clear ceiling height provides an open, airy feeling and regal luxury atmosphere.
              </p>
            </div>

            <div className="rounded-2xl border border-black/8 bg-white p-6 space-y-3 shadow-xs">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#b89542]/10 border border-[#b89542]/30 text-[#8c6d1f]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h4 className={`${headingFont.className} text-lg font-semibold text-[#151518]`}>
                Dedicated Resident Elevators
              </h4>
              <p className={`${textFont.className} text-xs text-[#55555e] leading-relaxed font-normal`}>
                Private residential entrance and dedicated passenger elevators separate from ground commercial traffic.
              </p>
            </div>

            <div className="rounded-2xl border border-black/8 bg-white p-6 space-y-3 shadow-xs">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#b89542]/10 border border-[#b89542]/30 text-[#8c6d1f]">
                <Eye className="h-5 w-5" />
              </div>
              <h4 className={`${headingFont.className} text-lg font-semibold text-[#151518]`}>
                Panoramic Private Balconies
              </h4>
              <p className={`${textFont.className} text-xs text-[#55555e] leading-relaxed font-normal`}>
                Private balcony for every executive suite that opens onto a beautiful view across DHA Multan’s Main Boulevard.
              </p>
            </div>

            <div className="rounded-2xl border border-black/8 bg-white p-6 space-y-3 shadow-xs">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#b89542]/10 border border-[#b89542]/30 text-[#8c6d1f]">
                <Building2 className="h-5 w-5" />
              </div>
              <h4 className={`${headingFont.className} text-lg font-semibold text-[#151518]`}>
                Independent Residential Lobby
              </h4>
              <p className={`${textFont.className} text-xs text-[#55555e] leading-relaxed font-normal`}>
                A sophisticated reception and waiting lounge for apartment owners apart from the retail entrance below.
              </p>
            </div>

            <div className="rounded-2xl border border-black/8 bg-white p-6 space-y-3 shadow-xs">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#b89542]/10 border border-[#b89542]/30 text-[#8c6d1f]">
                <Sparkles className="h-5 w-5" />
              </div>
              <h4 className={`${headingFont.className} text-lg font-semibold text-[#151518]`}>
                Rooftop Sky Terrace Access
              </h4>
              <p className={`${textFont.className} text-xs text-[#55555e] leading-relaxed font-normal`}>
                A breathtaking 360 view over DHA Multan is what residents would enjoy directly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* 5. "BOOK A CONSULTATION CALL" RESERVATION FORM (White Card) */}
      {/* -------------------------------------------------------------------- */}
      <section id="book-a-call" className="cv-auto-section py-16 sm:py-24 relative overflow-hidden bg-white">
        <div className="pointer-events-none absolute left-1/2 -top-20 -translate-x-1/2 h-56 w-[600px] rounded-full ambient-gold-glow-soft" />

        <div className="mx-auto max-w-3xl px-5 sm:px-8 relative">
          <div className="rounded-3xl border border-black/10 bg-[#faf9f6] p-8 sm:p-12 shadow-[0_15px_50px_rgba(0,0,0,0.06)]">
            
            <div className="text-center max-w-xl mx-auto mb-8">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#b89542]/30 bg-[#b89542]/10 mb-3 shadow-[0_2px_10px_rgba(184,149,66,0.08)]">
                <Clock className="h-3 w-3 text-[#8c6d1f]" />
                <span className={`${textFont.className} text-[10px] uppercase tracking-[0.35em] text-[#8c6d1f] font-semibold`}>
                  Priority Consultation
                </span>
              </div>
              <h3 className={`${headingFont.className} text-3xl sm:text-4xl font-medium text-[#151518]`}>
                Book a Consultation Call
              </h3>
              <p className={`${textFont.className} text-xs sm:text-sm text-[#55555e] font-light mt-1.5`}>
                Speak directly with an official Nawaz Group Senior Advisor regarding apartment allotments, booking confirmation, and private site visits.
              </p>
            </div>

            {/* Success Alert */}
            {bookingSuccess && (
              <div className="mb-6 rounded-2xl border border-emerald-500/40 bg-emerald-50 p-4 text-center text-xs text-emerald-800">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 mx-auto mb-1.5" />
                <p className="font-semibold text-sm">Call Request Successfully Recorded!</p>
                <p className="text-emerald-700 mt-1">
                  Our sales representative will call you at your preferred time. Allotment inquiries are also handled directly via WhatsApp.
                </p>
              </div>
            )}

            {/* Error Alert */}
            {bookingError && (
              <div className="mb-6 rounded-2xl border border-red-500/40 bg-red-50 p-3.5 text-xs text-red-700 text-center">
                {bookingError}
              </div>
            )}

            {/* Booking Form */}
            <form onSubmit={handleBookingSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`${textFont.className} block text-[11px] uppercase tracking-wider text-black/60 font-semibold mb-1.5`}>
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={bookingData.name}
                    onChange={(e) => setBookingData({ ...bookingData, name: e.target.value })}
                    placeholder="e.g. Muhammad Usman"
                    className={`${textFont.className} w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-xs text-[#151518] placeholder-black/30 focus:border-[#b89542] focus:outline-none focus:ring-1 focus:ring-[#b89542] transition`}
                  />
                </div>

                <div>
                  <label className={`${textFont.className} block text-[11px] uppercase tracking-wider text-black/60 font-semibold mb-1.5`}>
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={bookingData.phone}
                    onChange={(e) => setBookingData({ ...bookingData, phone: e.target.value })}
                    placeholder="+92 300 0000000"
                    className={`${textFont.className} w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-xs text-[#151518] placeholder-black/30 focus:border-[#b89542] focus:outline-none focus:ring-1 focus:ring-[#b89542] transition`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`${textFont.className} block text-[11px] uppercase tracking-wider text-black/60 font-semibold mb-1.5`}>
                    Preferred Apartment Layout
                  </label>
                  <select
                    value={bookingData.apartmentType}
                    onChange={(e) => setBookingData({ ...bookingData, apartmentType: e.target.value })}
                    className={`${textFont.className} w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-xs text-[#151518] focus:border-[#b89542] focus:outline-none focus:ring-1 focus:ring-[#b89542] transition`}
                  >
                    <option value="1-Bed Standard Suite (1,048 SQFT)">
                      1-Bed Standard Suite (1,048 SQFT) &mdash; 20,000/SQFT
                    </option>
                    <option value="1-Bed Furnished Deluxe (1,048 SQFT)">
                      1-Bed Furnished Deluxe (1,048 SQFT) &mdash; 25,000/SQFT
                    </option>
                    <option value="2-Bed Luxury Suite (1,758 SQFT)">
                      2-Bed Luxury Suite (1,758 SQFT) &mdash; 20,000/SQFT
                    </option>
                    <option value="2-Bed Furnished Grand (1,758 SQFT)">
                      2-Bed Furnished Grand (1,758 SQFT) &mdash; 25,000/SQFT
                    </option>
                  </select>
                </div>

                <div>
                  <label className={`${textFont.className} block text-[11px] uppercase tracking-wider text-black/60 font-semibold mb-1.5`}>
                    Preferred Callback Time
                  </label>
                  <select
                    value={bookingData.callTime}
                    onChange={(e) => setBookingData({ ...bookingData, callTime: e.target.value })}
                    className={`${textFont.className} w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-xs text-[#151518] focus:border-[#b89542] focus:outline-none focus:ring-1 focus:ring-[#b89542] transition`}
                  >
                    <option value="Anytime (As soon as possible)">Anytime (As soon as possible)</option>
                    <option value="Morning (10:00 AM - 1:00 PM)">Morning (10:00 AM - 1:00 PM)</option>
                    <option value="Afternoon (2:00 PM - 5:00 PM)">Afternoon (2:00 PM - 5:00 PM)</option>
                    <option value="Evening (6:00 PM - 9:00 PM)">Evening (6:00 PM - 9:00 PM)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className={`${textFont.className} block text-[11px] uppercase tracking-wider text-black/60 font-semibold mb-1.5`}>
                  Comments or Floor Preferences (Optional)
                </label>
                <textarea
                  rows={2}
                  value={bookingData.message}
                  onChange={(e) => setBookingData({ ...bookingData, message: e.target.value })}
                  placeholder="e.g. Inquiring about 3rd floor apartment facing DHA Main Boulevard..."
                  className={`${textFont.className} w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-xs text-[#151518] placeholder-black/30 focus:border-[#b89542] focus:outline-none focus:ring-1 focus:ring-[#b89542] transition`}
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`${textFont.className} w-full rounded-xl bg-gradient-to-r from-[#b89542] to-[#9e7c2e] py-3.5 text-xs font-semibold uppercase tracking-wider text-white shadow-[0_4px_20px_rgba(184,149,66,0.25)] hover:brightness-110 transition duration-200 cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2`}
                >
                  {isSubmitting ? (
                    <>
                      <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Scheduling Call...</span>
                    </>
                  ) : (
                    <>
                      <Phone className="h-4 w-4" />
                      <span>Schedule My Consultation Call</span>
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Quick WhatsApp Alternative */}
            <div className="mt-8 pt-6 border-t border-black/8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#55555e]">
              <span>Need immediate assistance from our sales desk?</span>
              <a
                href="https://wa.me/923070100100?text=Assalam%20o%20Alaikum,%20I%20would%20like%20to%20schedule%20a%20call%20regarding%20SBD%20Commercial%20Avenue%20Executive%20Apartments."
                target="_blank"
                rel="noopener noreferrer"
                className={`${textFont.className} inline-flex items-center gap-1.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-black transition shadow-xs`}
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Chat on WhatsApp Directly</span>
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* 6. LIGHTBOX MODAL */}
      {/* -------------------------------------------------------------------- */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in"
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="relative max-w-5xl max-h-[90vh] w-full h-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute -top-12 right-0 flex items-center gap-1 text-xs text-white hover:text-[#d5b45f] transition bg-white/10 px-3 py-1.5 rounded-lg cursor-pointer"
            >
              <X className="h-4 w-4" />
              <span>Close</span>
            </button>

            <div className="relative w-full h-full">
              <Image
                src={lightboxImage}
                alt="Enlarged Render View"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>
      )}

      {/* -------------------------------------------------------------------- */}
      {/* 7. FOOTER (White Theme) */}
      {/* -------------------------------------------------------------------- */}
      <footer className="border-t border-black/8 bg-[#fbfaf8] py-8 px-5 sm:px-8 text-xs text-black/50">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className={`${textFont.className} text-[11px]`}>
            &copy; {new Date().getFullYear()} Nawaz Group of Companies. All Rights Reserved. SBD Commercial Avenue DHA Multan.
          </p>

          <div className={`${textFont.className} flex items-center gap-4 text-[11px] uppercase tracking-wider`}>
            <Link href="/privacy-policy" className="hover:text-[#8c6d1f] transition">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link href="/" className="hover:text-[#8c6d1f] transition">
              Back to Home
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
