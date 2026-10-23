"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Montserrat } from "next/font/google";
import gsap from "gsap";

const textFont = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export default function Loader({ progress = 0, isComplete = false, onFinish }) {
  const overlayRef = useRef(null);
  const logoContainerRef = useRef(null);
  const [displayProgress, setDisplayProgress] = useState(0);
  const onFinishRef = useRef(onFinish);

  useEffect(() => {
    onFinishRef.current = onFinish;
  }, [onFinish]);

  // Smooth numeric counter synced with actual frame loading
  useEffect(() => {
    let raf;
    const target = isComplete ? 100 : progress;
    const tick = () => {
      setDisplayProgress((prev) => {
        if (prev < target) {
          const rate = isComplete ? 0.35 : 0.25;
          const step = Math.max(1, Math.ceil((target - prev) * rate));
          return Math.min(prev + step, target);
        }
        return prev;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [progress, isComplete]);

  // Gentle breathing float on the logo
  useEffect(() => {
    const container = logoContainerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      gsap.to(container, {
        y: -6,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, container);

    return () => ctx.revert();
  }, []);

  // Simple & Elegant Silky Dissolve Exit (only after 100% of building frames and counter finish)
  useEffect(() => {
    if (!isComplete || displayProgress < 100) return;

    const overlay = overlayRef.current;
    const container = logoContainerRef.current;
    if (!overlay || !container) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          if (onFinishRef.current) {
            onFinishRef.current();
          }
        },
      });

      // Logo gently dissolves and lifts
      tl.to(container, {
        opacity: 0,
        y: -12,
        duration: 0.5,
        ease: "power2.inOut",
      })
      // Seamless white/ivory overlay melts away smoothly
      .to(
        overlay,
        {
          opacity: 0,
          duration: 0.6,
          ease: "power2.inOut",
        },
        "-=0.2"
      );
    }, overlay);

    return () => ctx.revert();
  }, [isComplete, displayProgress]);

  return (
    <div
      ref={overlayRef}
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#fbfaf7] select-none px-6 overflow-hidden transition-opacity ${
        isComplete ? "pointer-events-none" : "pointer-events-auto"
      }`}
    >
      {/* Calm, soft golden ambient light */}
      <div className="pointer-events-none absolute h-[450px] w-[450px] rounded-full bg-[#d5b45f]/[0.15] blur-[140px]" />

      {/* Centerpiece: Simple & Elegant Logo Showcase */}
      <div
        ref={logoContainerRef}
        className="relative z-10 flex flex-col items-center will-change-transform"
      >
        {/* 500px SBD Logo (Dark Edition for Light Background) */}
        <Image
          src="/Logo/Sbd logo dark.png"
          alt="SBD Commercial Avenue Logo"
          width={500}
          height={220}
          className="w-[320px] sm:w-[440px] lg:w-[480px] max-w-[85vw] h-auto object-contain drop-shadow-[0_15px_35px_rgba(213,180,95,0.15)]"
          priority
        />

        {/* Minimal, graceful 1px progress track */}
        <div className="mt-8 flex flex-col items-center">
          <div className="h-[1.5px] w-36 sm:w-44 bg-black/10 overflow-hidden rounded-full">
            <div
              className="h-full bg-gradient-to-r from-[#d5b45f] to-[#b89542] transition-all duration-150 ease-out"
              style={{ width: `${displayProgress}%` }}
            />
          </div>

          <p
            className={`${textFont.className} mt-3 text-[10px] sm:text-[11px] uppercase tracking-[0.4em] text-black/50 tabular-nums font-medium`}
          >
            {displayProgress}%
          </p>
        </div>
      </div>
    </div>
  );
}
