"use client";

import HeroText from "./HeroText";
import Loader from "./Loader";
import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 241;
// First 25 frames (~1.8MB) is enough to unlock instant 60fps interaction
const READY_FRAME_THRESHOLD = 25;

function getFramePath(frameNumber) {
  const frame = String(frameNumber).padStart(4, "0");
  return `/frames/${frame}.jpg`;
}

export default function HeroCanvas() {
  const sectionRef = useRef(null);
  const stickyContainerRef = useRef(null);
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);
  const frameRef = useRef({ current: 0 });

  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [showLoader, setShowLoader] = useState(true);

  const handleLoaderFinish = useCallback(() => {
    setShowLoader(false);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;

    if (!section || !canvas) return;

    // Use alpha: false to bypass browser alpha blending for 3x faster GPU throughput
    const context = canvas.getContext("2d", { alpha: false });
    if (!context) return;

    let gsapContext;
    let loadedFrames = 0;
    let resizeTimer;
    let hasStartedAnimation = false;
    let failsafeTimer;

    const setCanvasSize = () => {
      // On mobile, scale pixel ratio for buttery 60fps performance without melting mobile VRAM
      const isMobile = window.innerWidth < 768;
      const pixelRatio = isMobile
        ? Math.min(window.devicePixelRatio || 1, 1.25)
        : Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = window.innerWidth * pixelRatio;
      canvas.height = window.innerHeight * pixelRatio;

      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;

      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = isMobile ? "medium" : "high";
    };

    // Resilient frame drawing with nearest-frame fallback so it never goes blank
    const drawFrame = (frameIndex) => {
      let image = imagesRef.current[frameIndex];

      // If requested frame isn't loaded yet, find closest loaded frame
      if (!image || !image.complete || image.naturalWidth === 0) {
        for (let offset = 1; offset < FRAME_COUNT; offset++) {
          const prev = imagesRef.current[frameIndex - offset];
          if (prev && prev.complete && prev.naturalWidth > 0) {
            image = prev;
            break;
          }
          const next = imagesRef.current[frameIndex + offset];
          if (next && next.complete && next.naturalWidth > 0) {
            image = next;
            break;
          }
        }
      }

      if (!image || !image.complete || image.naturalWidth === 0) return;

      const canvasWidth = window.innerWidth;
      const canvasHeight = window.innerHeight;
      const imageRatio = image.naturalWidth / image.naturalHeight;
      const canvasRatio = canvasWidth / canvasHeight;

      let drawWidth, drawHeight, offsetX, offsetY;

      if (canvasRatio > imageRatio) {
        drawWidth = canvasWidth;
        drawHeight = canvasWidth / imageRatio;
        offsetX = 0;
        offsetY = (canvasHeight - drawHeight) / 2;
      } else {
        drawHeight = canvasHeight;
        drawWidth = canvasHeight * imageRatio;
        offsetX = (canvasWidth - drawWidth) / 2;
        offsetY = 0;
      }

      // Direct draw without redundant clearRect for maximum GPU throughput
      context.drawImage(image, offsetX, offsetY, drawWidth, drawHeight);
    };

    const startTime = Date.now();
    const MIN_LOADER_TIME = 1500; // 1.5s minimum so every visitor enjoys the luxury branding & progress animation

    const startScrollAnimation = () => {
      if (hasStartedAnimation) return;
      hasStartedAnimation = true;
      clearTimeout(failsafeTimer);

      const elapsed = Date.now() - startTime;
      const delay = Math.max(0, MIN_LOADER_TIME - elapsed);

      setTimeout(() => {
        setLoadingProgress(100);
        setIsLoaded(true);
        drawFrame(0);

        window.dispatchEvent(new Event("sbd_loaded"));
        document.body.classList.add("sbd-ready");

        gsapContext = gsap.context(() => {
          gsap.to(frameRef.current, {
            current: FRAME_COUNT - 1,
            ease: "none",
            snap: { current: 1 },
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom bottom",
              pin: stickyContainerRef.current,
              pinSpacing: false,
              scrub: window.innerWidth < 768 ? 0.08 : 0.35,
              invalidateOnRefresh: true,
            },
            onUpdate: () => {
              const frame = Math.min(
                FRAME_COUNT - 1,
                Math.max(0, Math.round(frameRef.current.current))
              );
              drawFrame(frame);
            },
          });
        }, section);

        ScrollTrigger.refresh();
        // Second refresh ensures dynamic layout recalculation
        setTimeout(() => ScrollTrigger.refresh(), 200);
      }, delay);
    };

    setCanvasSize();

    // Helper to load an individual frame
    const loadSingleFrame = (index) => {
      if (imagesRef.current[index]) return;
      const image = new window.Image();
      let handled = false;

      const handleLoad = () => {
        if (handled) return;
        handled = true;
        loadedFrames += 1;

        if (index === 0 && !hasStartedAnimation) {
          drawFrame(0);
        }

        const progress = Math.min(
          100,
          Math.round((loadedFrames / READY_FRAME_THRESHOLD) * 100)
        );
        setLoadingProgress(progress);

        if (loadedFrames >= READY_FRAME_THRESHOLD && !hasStartedAnimation) {
          startScrollAnimation();
        }
      };

      image.onload = handleLoad;
      image.onerror = handleLoad;
      image.src = getFramePath(index + 1);

      if (image.complete && image.naturalWidth !== 0) {
        handleLoad();
      }

      imagesRef.current[index] = image;
    };

    // 1. Immediate priority burst load for initial interaction threshold (1-25)
    imagesRef.current = new Array(FRAME_COUNT);
    for (let i = 0; i < READY_FRAME_THRESHOLD; i++) {
      loadSingleFrame(i);
    }

    // 2. Stream remaining frames in gentle, non-blocking background batches
    let remainingStartIndex = READY_FRAME_THRESHOLD;
    let batchTimer;
    const CHUNK_SIZE = 15;

    const streamNextBatch = () => {
      if (remainingStartIndex >= FRAME_COUNT) return;
      const end = Math.min(remainingStartIndex + CHUNK_SIZE, FRAME_COUNT);
      for (let i = remainingStartIndex; i < end; i++) {
        loadSingleFrame(i);
      }
      remainingStartIndex = end;
      if (remainingStartIndex < FRAME_COUNT) {
        batchTimer = setTimeout(streamNextBatch, 200);
      }
    };

    // Begin background stream after brief idle delay
    batchTimer = setTimeout(streamNextBatch, 350);

    // Failsafe timer (maximum 2.2s on any network)
    // Guarantees user is NEVER stuck on loading screen!
    failsafeTimer = setTimeout(() => {
      if (!hasStartedAnimation) {
        startScrollAnimation();
      }
    }, 2200);

    // Mobile address-bar resize stabilizer (ignores vertical-only address bar collapse)
    let lastWidth = window.innerWidth;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (Math.abs(window.innerWidth - lastWidth) > 8) {
          lastWidth = window.innerWidth;
          setCanvasSize();
          drawFrame(Math.round(frameRef.current.current));
          ScrollTrigger.refresh();
        }
      }, 150);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      clearTimeout(resizeTimer);
      clearTimeout(failsafeTimer);
      clearTimeout(batchTimer);
      window.removeEventListener("resize", handleResize);
      if (gsapContext) gsapContext.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative h-[320vh] sm:h-[420vh] lg:h-[500vh] bg-black">
      <div ref={stickyContainerRef} className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Canvas */}
        <canvas ref={canvasRef} className="block h-full w-full" />

        {/* Lightweight Cinematic Overlay */}
        <div className="pointer-events-none absolute inset-0 z-10 bg-black/25" />

        {/* Hero Text */}
        <HeroText sectionRef={sectionRef} />

        {/* Aesthetic Luxury Dual-Curtain Shutter Preloader */}
        {showLoader && (
          <Loader
            progress={loadingProgress}
            isComplete={isLoaded}
            onFinish={handleLoaderFinish}
          />
        )}
      </div>
    </section>
  );
}
