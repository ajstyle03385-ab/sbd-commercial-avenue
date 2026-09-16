"use client";

import { useState, useEffect, useRef } from "react";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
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

export default function ContactSection() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const formCardRef = useRef(null);
  const mapCardRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    unitType: "Commercial Retail Showroom (80,000 PKR / SQFT)",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null
  const [statusMessage, setStatusMessage] = useState("");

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

      if (formCardRef.current && mapCardRef.current) {
        gsap.fromTo(
          [formCardRef.current, mapCardRef.current],
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1.1,
            stagger: 0.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 72%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      setSubmitStatus("error");
      setStatusMessage("Please enter your name and contact phone number.");
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);
    setStatusMessage("");

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          unitType: formData.unitType,
          message: formData.message,
          source: "Contact Us Page Form",
        }),
      });

      const result = await response.json();

      if (response.ok && result.status === "success") {
        setSubmitStatus("success");
        setStatusMessage(
          "Thank you! Your inquiry has been successfully received. Our official sales representative will contact you shortly."
        );
        setFormData({
          name: "",
          phone: "",
          email: "",
          unitType: "Commercial Retail Showroom (80,000 PKR / SQFT)",
          message: "",
        });
      } else {
        setSubmitStatus("error");
        setStatusMessage(result.message || "Failed to submit inquiry. Please try again or message via WhatsApp.");
      }
    } catch (error) {
      setSubmitStatus("error");
      setStatusMessage("Network error occurred. Please contact directly via WhatsApp: +92 307 0100100");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative z-20 w-full bg-[#ffffff] py-10 sm:py-18 lg:py-22 px-4 sm:px-12 lg:px-20 text-[#1a1a1a] overflow-hidden border-t border-black/5"
    >
      {/* Soft Ambient Gold Glow */}
      <div className="pointer-events-none absolute left-1/2 -top-24 -translate-x-1/2 h-56 w-[700px] rounded-full bg-[#d5b45f]/[0.07] blur-[140px]" />

      <div className="relative mx-auto max-w-[1440px] w-full">
        {/* Section Header */}
        <div ref={headerRef} className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#b89542]/30 bg-[#b89542]/10 mb-3 shadow-[0_2px_10px_rgba(184,149,66,0.1)]">
            <Sparkles className="h-3 w-3 text-[#8c6d1f]" />
            <span className={`${textFont.className} text-[10px] uppercase tracking-[0.35em] text-[#8c6d1f] font-semibold`}>
              Get In Touch
            </span>
          </div>

          <div className="mb-2">
            <FoldText
              text="Contact & Site Location"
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
            Visit our site sales office on DHA Multan Main Boulevard or connect with Nawaz Group investment advisors today.
          </p>
        </div>

        {/* 2-Column Grid: Form & Contact Info (7 cols) + Google Location Map (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Inquiries Form (7 cols) */}
          <div
            ref={formCardRef}
            className="lg:col-span-7 rounded-3xl border border-black/10 bg-[#fbfaf8] p-4 sm:p-9 shadow-[0_15px_40px_-15px_rgba(0,0,0,0.06)] flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-black/8">
                <div>
                  <h3 className={`${headingFont.className} text-xl sm:text-3xl font-medium text-[#151518]`}>
                    Schedule a Consultation
                  </h3>
                  <p className={`${textFont.className} text-xs text-[#55555e] mt-0.5`}>
                    Directly connected to our database & sales team for prompt response.
                  </p>
                </div>

                <a
                  href="https://wa.me/923070100100?text=Assalam%20o%20Alaikum,%20I%20want%20to%20inquire%20about%20SBD%20Commercial%20Avenue%20DHA%20Multan."
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${textFont.className} w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-black transition shadow-sm hover:scale-105 shrink-0`}
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              </div>

              {/* Form Alert Status */}
              {submitStatus && (
                <div
                  className={`mb-6 p-4 rounded-2xl flex items-start gap-3 text-xs leading-relaxed ${
                    submitStatus === "success"
                      ? "bg-emerald-50 border border-emerald-200 text-emerald-800"
                      : "bg-red-50 border border-red-200 text-red-800"
                  }`}
                >
                  {submitStatus === "success" ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
                  )}
                  <span>{statusMessage}</span>
                </div>
              )}

              {/* Form Elements */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={`${textFont.className} block text-[11px] uppercase tracking-wider text-black/60 font-medium mb-1.5`}>
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Muhammad Ali"
                      required
                      className={`${textFont.className} w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-xs text-[#151518] placeholder-black/30 focus:border-[#b89542] focus:outline-none focus:ring-1 focus:ring-[#b89542] transition`}
                    />
                  </div>

                  <div>
                    <label className={`${textFont.className} block text-[11px] uppercase tracking-wider text-black/60 font-medium mb-1.5`}>
                      Contact Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+92 300 0000000"
                      required
                      className={`${textFont.className} w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-xs text-[#151518] placeholder-black/30 focus:border-[#b89542] focus:outline-none focus:ring-1 focus:ring-[#b89542] transition`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={`${textFont.className} block text-[11px] uppercase tracking-wider text-black/60 font-medium mb-1.5`}>
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@domain.com"
                      className={`${textFont.className} w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-xs text-[#151518] placeholder-black/30 focus:border-[#b89542] focus:outline-none focus:ring-1 focus:ring-[#b89542] transition`}
                    />
                  </div>

                  <div>
                    <label className={`${textFont.className} block text-[11px] uppercase tracking-wider text-black/60 font-medium mb-1.5`}>
                      Preferred Property / Category
                    </label>
                    <select
                      name="unitType"
                      value={formData.unitType}
                      onChange={handleChange}
                      className={`${textFont.className} w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-xs text-[#151518] focus:border-[#b89542] focus:outline-none focus:ring-1 focus:ring-[#b89542] transition`}
                    >
                      <option value="Commercial Retail Showroom (80,000 PKR / SQFT)">
                        Commercial Retail Showroom (80,000 PKR / SQFT)
                      </option>
                      <option value="Apartment - Unfurnished (20,000 PKR / SQFT)">
                        Apartment - Unfurnished (20,000 PKR / SQFT)
                      </option>
                      <option value="Apartment - Furnished (25,000 PKR / SQFT)">
                        Apartment - Furnished (25,000 PKR / SQFT)
                      </option>
                      <option value="Corner Commercial Shop (+10% Corner Surcharge)">
                        Corner Commercial Shop (+10% Corner Surcharge)
                      </option>
                      <option value="General Investment / Site Visit Request">
                        General Investment / Site Visit Request
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className={`${textFont.className} block text-[11px] uppercase tracking-wider text-black/60 font-medium mb-1.5`}>
                    Your Message / Specific Requirements
                  </label>
                  <textarea
                    name="message"
                    rows={3}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your budget, floor preference, or timeline..."
                    className={`${textFont.className} w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-xs text-[#151518] placeholder-black/30 focus:border-[#b89542] focus:outline-none focus:ring-1 focus:ring-[#b89542] transition`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`${textFont.className} w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#b89542] to-[#9e7c2e] px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-white shadow-[0_4px_20px_rgba(184,149,66,0.25)] hover:brightness-110 transition hover:scale-[1.02] duration-300 disabled:opacity-50 cursor-pointer`}
                >
                  {isSubmitting ? (
                    <>
                      <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Submitting To Database...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Submit Official Inquiry</span>
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Quick Contact Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-6 mt-6 border-t border-black/8 text-xs text-[#55555e]">
              <div className="flex items-center gap-3 rounded-2xl border border-black/8 bg-white p-3 shadow-[0_2px_8px_rgba(0,0,0,0.03)] min-w-0">
                <div className="h-9 w-9 rounded-xl bg-[#b89542]/15 border border-[#b89542]/30 flex items-center justify-center text-[#8c6d1f] shrink-0">
                  <Phone className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className={`${textFont.className} text-[9px] text-black/40 uppercase tracking-wider font-semibold`}>Call / UAN</p>
                  <a href="tel:+923070100100" className="font-semibold text-[#151518] hover:text-[#8c6d1f] truncate block text-[11px] sm:text-xs">
                    +92 307 0100100
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-black/8 bg-white p-3 shadow-[0_2px_8px_rgba(0,0,0,0.03)] min-w-0">
                <div className="h-9 w-9 rounded-xl bg-[#b89542]/15 border border-[#b89542]/30 flex items-center justify-center text-[#8c6d1f] shrink-0">
                  <Mail className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className={`${textFont.className} text-[9px] text-black/40 uppercase tracking-wider font-semibold`}>Email Desk</p>
                  <a
                    href="mailto:info@sbdcommercialavenue.com"
                    className="font-semibold text-[#151518] hover:text-[#8c6d1f] truncate block text-[11px]"
                    title="info@sbdcommercialavenue.com"
                  >
                    info@sbdcommercialavenue.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-black/8 bg-white p-3 shadow-[0_2px_8px_rgba(0,0,0,0.03)] min-w-0">
                <div className="h-9 w-9 rounded-xl bg-[#b89542]/15 border border-[#b89542]/30 flex items-center justify-center text-[#8c6d1f] shrink-0">
                  <Clock className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className={`${textFont.className} text-[9px] text-black/40 uppercase tracking-wider font-semibold`}>Office Hours</p>
                  <p className="font-semibold text-[#151518] truncate text-[11px] sm:text-xs">Mon-Sat: 10AM-6PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Google Location Map & Office Address (5 cols) */}
          <div
            ref={mapCardRef}
            className="lg:col-span-5 rounded-3xl border border-black/10 bg-white p-4 sm:p-8 shadow-[0_15px_40px_-15px_rgba(0,0,0,0.06)] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <div className="h-9 w-9 rounded-xl bg-[#b89542]/15 border border-[#b89542]/30 flex items-center justify-center text-[#8c6d1f]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className={`${headingFont.className} text-xl font-medium text-[#151518]`}>
                    Site Office & Coordinates
                  </h4>
                  <p className={`${textFont.className} text-[11px] text-black/50`}>
                    DHA Multan, Southern Business District
                  </p>
                </div>
              </div>

              <p className={`${textFont.className} text-xs text-[#55555e] leading-relaxed mb-4`}>
                <strong className="text-[#151518]">SBD K-73, Main Boulevard Iqbal Gate</strong>, Defence Housing Authority (DHA), Multan, South Punjab, Pakistan.
              </p>

              {/* Embedded Interactive Google Map */}
              <div className="relative w-full h-[230px] sm:h-[280px] rounded-2xl overflow-hidden border border-black/10 shadow-sm mb-4">
                <iframe
                  title="SBD Commercial Avenue DHA Multan Location Map"
                  src="https://maps.google.com/maps?q=DHA+Multan+Main+Boulevard+Iqbal+Gate&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="grayscale contrast-125 opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                />
              </div>
            </div>

            {/* Map Actions */}
            <div className="pt-4 border-t border-black/8 flex items-center justify-between text-xs">
              <a
                href="https://maps.google.com/?q=DHA+Multan+Main+Boulevard+Iqbal+Gate"
                target="_blank"
                rel="noopener noreferrer"
                className={`${textFont.className} inline-flex items-center gap-2 font-semibold text-[#8c6d1f] hover:text-[#151518] transition`}
              >
                <span>Open in Google Maps &rarr;</span>
              </a>

              <span className={`${textFont.className} text-[10px] text-black/40 uppercase tracking-widest font-medium`}>
                Multan, Pakistan
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
