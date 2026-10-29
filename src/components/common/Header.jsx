"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

const navigationLinks = [
  { name: "Home", href: "#top" },
  { name: "About Project", href: "#about" },
  { name: "Project Units", href: "#offerings" },
  { name: "Payment Plan", href: "#payment-plan" },
  { name: "Amenities", href: "#amenities" },
  { name: "Floor Plans", href: "#floor-plans" },
  { name: "Contact", href: "#contact" },
];

const SECTION_IDS = [
  "contact",
  "floor-plans",
  "amenities",
  "payment-plan",
  "offerings",
  "about",
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();

  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("top");

  const isVisibleRef = useRef(true);
  const isScrolledRef = useRef(false);
  const activeSectionRef = useRef("top");

  // Scroll visibility (rAF-throttled, zero layout reads) & deferred section reconciliation on scrollend
  useEffect(() => {
    let previousScrollPosition = window.scrollY;
    let rAFId = null;
    let scrollEndFallbackTimer = null;

    const updateHeaderState = () => {
      rAFId = null;
      const currentScrollPosition = window.scrollY;

      const nextScrolled = currentScrollPosition > 40;
      if (nextScrolled !== isScrolledRef.current) {
        isScrolledRef.current = nextScrolled;
        setIsScrolled(nextScrolled);
      }

      let nextVisible = isVisibleRef.current;
      if (currentScrollPosition < 80) {
        nextVisible = true;
      } else if (
        currentScrollPosition > previousScrollPosition + 4 &&
        currentScrollPosition > 140
      ) {
        nextVisible = false;
      } else if (currentScrollPosition < previousScrollPosition - 4) {
        nextVisible = true;
      }

      if (nextVisible !== isVisibleRef.current) {
        isVisibleRef.current = nextVisible;
        setIsVisible(nextVisible);
        if (!nextVisible) {
          setIsMenuOpen(false);
        }
      }

      if (currentScrollPosition < 400 && activeSectionRef.current !== "top") {
        activeSectionRef.current = "top";
        setActiveSection("top");
      }

      previousScrollPosition = currentScrollPosition;
    };

    const reconcileActiveSection = () => {
      if (window.scrollY < 400) {
        if (activeSectionRef.current !== "top") {
          activeSectionRef.current = "top";
          setActiveSection("top");
        }
        return;
      }
      for (const sectionId of SECTION_IDS) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 220) {
            if (activeSectionRef.current !== sectionId) {
              activeSectionRef.current = sectionId;
              setActiveSection(sectionId);
            }
            return;
          }
        }
      }
    };

    const supportsScrollEnd = "onscrollend" in window;

    const handleScroll = () => {
      if (rAFId === null) {
        rAFId = requestAnimationFrame(updateHeaderState);
      }
      if (!supportsScrollEnd) {
        clearTimeout(scrollEndFallbackTimer);
        scrollEndFallbackTimer = setTimeout(() => {
          window.dispatchEvent(new CustomEvent("scrollend"));
        }, 100);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("scrollend", reconcileActiveSection, { passive: true });

    // IntersectionObserver for zero-reflow active section updates during scroll
    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 400) return;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            if (id && activeSectionRef.current !== id) {
              activeSectionRef.current = id;
              setActiveSection(id);
            }
            break;
          }
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("scrollend", reconcileActiveSection);
      if (rAFId !== null) cancelAnimationFrame(rAFId);
      clearTimeout(scrollEndFallbackTimer);
      observer.disconnect();
    };
  }, [pathname]);

  // Prevent page scroll while mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  // Smooth Scroll Anchor & Multi-page Navigation Handler
  const handleNavClick = (e, href) => {
    setIsMenuOpen(false);

    // If currently on /apartments or any other page, navigate back to Home
    if (pathname !== "/") {
      if (href.startsWith("#")) {
        e.preventDefault();
        const targetId = href.replace("#", "");
        if (targetId === "top" || href === "#") {
          router.push("/");
        } else {
          router.push(`/${href}`);
        }
      }
      return;
    }

    // In-page smooth scroll on Home page
    if (href.startsWith("#")) {
      e.preventDefault();

      const targetId = href.replace("#", "");
      if (targetId === "top" || href === "#") {
        if (window.lenis) {
          window.lenis.scrollTo(0, { duration: 1.1 });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
        return;
      }

      const element = document.getElementById(targetId);
      if (element) {
        if (window.lenis) {
          window.lenis.scrollTo(element, { offset: -70, duration: 1.1 });
        } else {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }
    }
  };

  if (pathname && (pathname.startsWith("/admin") || pathname.startsWith("/admin-sbd"))) {
    return null;
  }

  return (
    <>
      <header
        className={`
          fixed left-0 top-0 z-50 w-full
          transition-all duration-500 ease-out
          ${isVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"}
        `}
      >
        {/* Main top-to-bottom gradient backdrop */}
        <div
          className={`
            absolute inset-x-0 top-0 -z-10 h-24
            transition-all duration-500
            ${
              isScrolled
                ? "bg-gradient-to-b from-black via-black/85 to-transparent backdrop-blur-md"
                : "bg-gradient-to-b from-black/90 via-black/50 to-transparent"
            }
          `}
        />

        <div className="mx-auto flex h-16 sm:h-20 max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-12">
          {/* Logo */}
          <Link
            href="/"
            onClick={(e) => handleNavClick(e, "#top")}
            className="group relative z-50 flex items-center cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center transition duration-300 group-hover:scale-105">
                <Image
                  src="/Logo/Sbd logo.png"
                  alt="SBD Logo"
                  width={180}
                  height={80}
                  className="w-28 xs:w-32 sm:w-40 lg:w-44 h-auto object-contain"
                  priority
                />
              </div>
            </div>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-1 xl:gap-2 lg:flex">
            {navigationLinks.map((link) => {
              const targetId = link.href.replace("#", "");
              const isCurrent = activeSection === targetId;

              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`
                    group relative px-3 xl:px-4 py-2.5
                    text-sm font-medium tracking-wide
                    transition-colors duration-300 cursor-pointer
                    ${
                      isCurrent
                        ? "text-amber-400"
                        : "text-white/80 hover:text-white"
                    }
                  `}
                >
                  {link.name}

                  <span
                    className={`
                      absolute bottom-0.5 left-3 xl:left-4 h-[2px] bg-amber-400 rounded-full
                      transition-all duration-300
                      ${
                        isCurrent
                          ? "w-[calc(100%-1.5rem)] xl:w-[calc(100%-2rem)] opacity-100"
                          : "w-0 opacity-0 group-hover:w-[calc(100%-1.5rem)] xl:group-hover:w-[calc(100%-2rem)] group-hover:opacity-100"
                      }
                    `}
                  />
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="
                group relative inline-flex h-11 items-center justify-center
                overflow-hidden border border-white/25
                px-6 text-sm font-medium tracking-wide text-white
                backdrop-blur-md transition duration-300
                hover:border-amber-400/70 cursor-pointer
              "
            >
              <span className="absolute inset-0 translate-y-full bg-amber-400 transition-transform duration-300 group-hover:translate-y-0" />
              <span className="relative z-10 transition-colors duration-300 group-hover:text-black">
                Book Now
              </span>
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
            className="
              relative z-50 flex h-11 w-11 flex-col
              items-center justify-center gap-[6px]
              border border-white/20 bg-white/5
              backdrop-blur-md transition
              hover:border-white/40
              lg:hidden cursor-pointer
            "
          >
            <span
              className={`
                block h-px w-5 bg-white
                transition-all duration-300
                ${isMenuOpen ? "translate-y-[7px] rotate-45" : ""}
              `}
            />
            <span
              className={`
                block h-px w-5 bg-white
                transition-all duration-300
                ${isMenuOpen ? "opacity-0" : ""}
              `}
            />
            <span
              className={`
                block h-px w-5 bg-white
                transition-all duration-300
                ${isMenuOpen ? "-translate-y-[7px] -rotate-45" : ""}
              `}
            />
          </button>
        </div>
      </header>

      {/* Mobile menu drawer */}
      <div
        className={`
          fixed inset-0 z-40 lg:hidden
          transition-all duration-500
          ${
            isMenuOpen
              ? "visible opacity-100"
              : "invisible pointer-events-none opacity-0"
          }
        `}
      >
        {/* Background overlay */}
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setIsMenuOpen(false)}
          className="absolute inset-0 h-full w-full bg-black/75 backdrop-blur-md cursor-pointer"
        />

        {/* Menu panel */}
        <div
          className={`
            absolute right-0 top-0 h-full w-[88%] max-w-sm
            border-l border-white/10
            bg-gradient-to-b from-[#07101a] via-[#05090f] to-black
            px-7 pb-8 pt-24
            transition-transform duration-500 ease-out
            ${isMenuOpen ? "translate-x-0" : "translate-x-full"}
          `}
        >
          <p className="mb-6 text-[10px] uppercase tracking-[0.35em] text-white/40">
            Navigation
          </p>

          <nav className="flex flex-col">
            {navigationLinks.map((link, index) => {
              const targetId = link.href.replace("#", "");
              const isCurrent = activeSection === targetId;

              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="
                    group flex items-center justify-between
                    border-b border-white/10 py-3.5 cursor-pointer
                  "
                >
                  <div className="flex items-center gap-4">
                    <span className="text-[10px] text-white/30 font-mono">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span
                      className={`
                        text-base font-light tracking-wide
                        transition-colors duration-300
                        ${
                          isCurrent
                            ? "text-amber-400 font-normal"
                            : "text-white group-hover:text-amber-400"
                        }
                      `}
                    >
                      {link.name}
                    </span>
                  </div>

                  <span className="text-white/30 transition duration-300 group-hover:translate-x-1 group-hover:text-amber-400 text-sm">
                    →
                  </span>
                </a>
              );
            })}
          </nav>

          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className="
              mt-8 flex h-12 w-full items-center justify-center
              bg-amber-400 text-xs font-semibold
              uppercase tracking-[0.18em] text-black
              transition hover:bg-amber-300 cursor-pointer
            "
          >
            Book Your Slot
          </a>

          <div className="absolute bottom-7 left-7 right-7">
            <p className="text-[11px] leading-5 text-white/40">
              Premium commercial spaces and modern luxury apartments near DHA
              Multan.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
