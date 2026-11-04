"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { headingFont, textFont } from "@/lib/fonts";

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
            duration: 0.9,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: footer,
              start: "top 90%",
              once: true,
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
      window.lenis.scrollTo(0, { duration: 1.1 });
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
        window.lenis.scrollTo(element, { offset: -70, duration: 1.1 });
      } else {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <footer
      ref={footerRef}
      className="cv-auto-section relative z-30 w-full border-t border-black/10 bg-[#ffffff] text-[#1a1a1a] overflow-hidden"
    >
      {/* Subtle Ambient Gold Glow (zero blur filter cost) */}
      <div className="pointer-events-none absolute left-1/2 -top-24 -translate-x-1/2 h-48 w-[600px] rounded-full ambient-gold-glow-soft" />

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
                sizes="(max-width: 640px) 220px, 320px"
                className="h-24 sm:h-36 lg:h-44 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </a>
            <p className={`${textFont.className} text-xs sm:text-sm text-[#55555e] leading-relaxed max-w-sm font-normal`}>
              SBD Commercial Avenue &mdash; A signature landmark development by <span className="text-[#151518] font-semibold">Nawaz Group of Companies</span>. Creating South Punjab&apos;s most prestigious business, corporate and luxury retail destination.
            </p>
            <div className="flex items-center gap-3 text-xs text-[#8c6d1f]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#b89542]" />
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
              <li><Link href="/privacy-policy" className="hover:text-[#151518] transition hover:translate-x-1 inline-block duration-200 cursor-pointer">Privacy Policy</Link></li>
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
          <div className={`${textFont.className} flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1 text-[11px] text-black/50 font-normal`}>
            <p>© {new Date().getFullYear()} Nawaz Group of Companies. All Rights Reserved. SBD Commercial Avenue.</p>
            <span className="hidden sm:inline">•</span>
            <Link href="/privacy-policy" className="text-[#8c6d1f] hover:underline font-medium">
              Privacy Policy
            </Link>
          </div>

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
