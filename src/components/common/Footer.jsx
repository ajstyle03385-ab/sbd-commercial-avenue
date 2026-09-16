"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const headingFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
});

const textFont = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export default function Footer() {
  const footerRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const footer = footerRef.current;
    if (!footer) return;

    const ctx = gsap.context(() => {
      const cols = footer.querySelectorAll(".footer-col");
      if (cols && cols.length > 0) {
        gsap.fromTo(
          cols,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.12,
            ease: "power2.out",
            scrollTrigger: {
              trigger: footer,
              start: "top 90%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    }, footer);

    return () => ctx.revert();
  }, []);

  const scrollToTop = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (typeof window !== "undefined" && window.lenis) {
      window.lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const scrollToSection = (e, targetId) => {
    if (e && e.preventDefault) e.preventDefault();
    if (targetId === "top") {
      scrollToTop(e);
      return;
    }

    const element = document.getElementById(targetId);
    if (element) {
      if (typeof window !== "undefined" && window.lenis) {
        window.lenis.scrollTo(element, { offset: -70, duration: 1.2 });
      } else {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <footer
      ref={footerRef}
      className="relative z-30 w-full border-t border-black/10 bg-[#ffffff] text-[#1a1a1a] overflow-hidden"
    >
      {/* Subtle Ambient Gold Glow */}
      <div className="pointer-events-none absolute left-1/2 -top-24 -translate-x-1/2 h-40 w-[600px] rounded-full bg-[#d5b45f]/[0.08] blur-[100px]" />

      {/* Upper Footer */}
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-14 py-12 sm:py-18">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          
          {/* Brand Info (4 cols) */}
          <div className="footer-col lg:col-span-4 space-y-4 sm:space-y-5">
            <a
              href="#top"
              onClick={(e) => scrollToSection(e, "top")}
              className="inline-block group cursor-pointer"
            >
              <Image
                src="/Logo/Sbd logo dark.png"
                alt="SBD Commercial Avenue Logo"
                width={500}
                height={220}
                className="h-24 sm:h-36 lg:h-44 w-auto object-contain drop-shadow-[0_12px_30px_rgba(184,149,66,0.18)] transition-transform duration-300 group-hover:scale-105"
                priority
              />
            </a>
            <p className={`${textFont.className} text-xs sm:text-sm text-[#55555e] leading-relaxed max-w-sm font-normal`}>
              SBD Commercial Avenue &mdash; A signature landmark development by <span className="text-[#151518] font-semibold">Nawaz Group of Companies</span>. Creating South Punjab&apos;s most prestigious business, corporate and luxury retail destination.
            </p>
            <div className="flex items-center gap-3 text-xs text-[#8c6d1f]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#b89542] animate-ping" />
              <span className={`${textFont.className} tracking-wider uppercase text-[11px] font-semibold`}>
                Southern Business District • Multan
              </span>
            </div>
          </div>

          {/* Quick Links (2 cols) */}
          <div className="footer-col lg:col-span-2 space-y-4">
            <h4 className={`${textFont.className} text-xs font-semibold uppercase tracking-[0.2em] text-[#8c6d1f]`}>
              Navigation
            </h4>
            <ul className={`${textFont.className} space-y-2.5 text-xs text-[#55555e] font-normal`}>
              <li><a href="#top" onClick={(e) => scrollToSection(e, "top")} className="hover:text-[#151518] transition hover:translate-x-1 inline-block duration-200 cursor-pointer">Home</a></li>
              <li><a href="#about" onClick={(e) => scrollToSection(e, "about")} className="hover:text-[#151518] transition hover:translate-x-1 inline-block duration-200 cursor-pointer">About Project</a></li>
              <li><a href="#payment-plan" onClick={(e) => scrollToSection(e, "payment-plan")} className="hover:text-[#151518] transition hover:translate-x-1 inline-block duration-200 cursor-pointer">Payment Plan</a></li>
              <li><a href="#offerings" onClick={(e) => scrollToSection(e, "offerings")} className="hover:text-[#151518] transition hover:translate-x-1 inline-block duration-200 cursor-pointer">Asset Classes</a></li>
              <li><a href="#amenities" onClick={(e) => scrollToSection(e, "amenities")} className="hover:text-[#151518] transition hover:translate-x-1 inline-block duration-200 cursor-pointer">Amenities</a></li>
              <li><a href="#floor-plans" onClick={(e) => scrollToSection(e, "floor-plans")} className="hover:text-[#151518] transition hover:translate-x-1 inline-block duration-200 cursor-pointer">Floor Plans</a></li>
              <li><a href="#contact" onClick={(e) => scrollToSection(e, "contact")} className="hover:text-[#151518] transition hover:translate-x-1 inline-block duration-200 cursor-pointer">Contact Us</a></li>
            </ul>
          </div>

          {/* Featured NGC Projects (3 cols) */}
          <div className="footer-col lg:col-span-3 space-y-4">
            <h4 className={`${textFont.className} text-xs font-semibold uppercase tracking-[0.2em] text-[#8c6d1f]`}>
              NGC Portfolio
            </h4>
            <ul className={`${textFont.className} space-y-2 text-xs text-[#55555e] font-normal`}>
              <li>
                <a
                  href="https://serenetower.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#8c6d1f] transition inline-flex items-center gap-1 hover:translate-x-1 duration-200"
                >
                  Serene Tower <span className="text-[9px] opacity-60">↗</span>
                </a>
              </li>
              <li>
                <a
                  href="https://serenevillas.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#8c6d1f] transition inline-flex items-center gap-1 hover:translate-x-1 duration-200"
                >
                  Serene Villas <span className="text-[9px] opacity-60">↗</span>
                </a>
              </li>
              <li>
                <a
                  href="https://ritzarcade.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#8c6d1f] transition inline-flex items-center gap-1 hover:translate-x-1 duration-200"
                >
                  Ritz Arcade <span className="text-[9px] opacity-60">↗</span>
                </a>
              </li>
              <li>
                <a
                  href="https://atcvillas.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#8c6d1f] transition inline-flex items-center gap-1 hover:translate-x-1 duration-200"
                >
                  Atc Villas <span className="text-[9px] opacity-60">↗</span>
                </a>
              </li>
              <li>
                <a
                  href="https://rumanzaviewvillas.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#8c6d1f] transition inline-flex items-center gap-1 hover:translate-x-1 duration-200"
                >
                  Rumanza View Villas <span className="text-[9px] opacity-60">↗</span>
                </a>
              </li>
              <li>
                <span className="text-[#888892] inline-flex items-center gap-1.5 cursor-default">
                  Nova Business Centre <span className="text-[9px] text-[#b89542]/80 uppercase tracking-tight font-medium">(No Website)</span>
                </span>
              </li>
              <li>
                <a
                  href="#top"
                  onClick={(e) => scrollToSection(e, "top")}
                  className="text-[#8c6d1f] font-medium hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  SBD Commercial Avenue <span className="text-[9px] text-[#8c6d1f] font-normal">(Current)</span>
                </a>
              </li>
              <li>
                <span className="text-[#888892] inline-flex items-center gap-1.5 cursor-default">
                  Sector D Development <span className="text-[9px] text-[#b89542]/80 uppercase tracking-tight font-medium">(No Website)</span>
                </span>
              </li>
            </ul>
          </div>

          {/* Contact / Inquiries (3 cols) */}
          <div className="footer-col lg:col-span-3 space-y-4">
            <h4 className={`${textFont.className} text-xs font-semibold uppercase tracking-[0.2em] text-[#8c6d1f]`}>
              Sales Desk & Office
            </h4>
            <p className={`${textFont.className} text-xs text-[#55555e] leading-relaxed font-normal`}>
              SBD K-73 Main Boulevard Iqbal Gate DHA Multan
            </p>
            <div className={`${textFont.className} space-y-1.5 text-xs text-[#44444d] font-normal`}>
              <p>UAN / Tel: <a href="tel:+923070100100" className="text-[#8c6d1f] font-semibold hover:underline">+92 307 0100100</a></p>
              <p>Email: <a href="mailto:info@sbdcommercialavenue.com" className="text-[#55555e] hover:text-[#151518]">info@sbdcommercialavenue.com</a></p>
            </div>
            <div className="pt-2 flex items-center gap-3">
              <a
                href="https://wa.me/923070100100?text=Assalam%20o%20Alaikum,%20I%20am%20interested%20in%20SBD%20Commercial%20Avenue."
                target="_blank"
                rel="noopener noreferrer"
                className={`${textFont.className} inline-flex items-center justify-center rounded-xl bg-[#25D366] hover:bg-[#20bd5a] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-black transition shadow-sm hover:scale-105 duration-200`}
              >
                WhatsApp Us
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-black/8 bg-[#fbfaf8] py-6 px-5 sm:px-8 lg:px-14">
        <div className="mx-auto flex max-w-[1380px] flex-col sm:flex-row items-center justify-between gap-4">
          <p className={`${textFont.className} text-[11px] text-black/50 text-center sm:text-left font-normal`}>
            © {new Date().getFullYear()} Nawaz Group of Companies. All Rights Reserved. SBD Commercial Avenue.
          </p>

          <button
            onClick={(e) => scrollToSection(e, "top")}
            className={`${textFont.className} flex items-center gap-2 text-[11px] uppercase tracking-wider text-black/60 hover:text-[#8c6d1f] transition cursor-pointer hover:-translate-y-0.5 duration-200 font-medium`}
          >
            <span>Back to top</span>
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
}
