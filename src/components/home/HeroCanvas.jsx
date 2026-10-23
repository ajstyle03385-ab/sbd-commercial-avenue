"use client";

import HeroText from "./HeroText";
import Loader from "./Loader";
import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 241;
// Wait for all 241 building frames so the building animation is 100% loaded when loader completes
const READY_FRAME_THRESHOLD = FRAME_COUNT;
const CONCURRENT_LOADS = 24;
const MAX_RETRIES = 3;

// Persistent in-memory frame cache across page navigations
const globalFrameCache = new Array(FRAME_COUNT);

function getFramePath(frameNumber) {
  const frame = String(frameNumber).padStart(4, "0");
  return `/frames/${frame}.jpg`;
}

// Build a progressive load order (0, last frame, then stride 8 -> 4 -> 2 -> 1)
// so every stage of the building construction is prioritized and 100% filled
function buildProgressiveQueue(total) {
  const seen = new Uint8Array(total);
  const queue = [];

  const push = (idx) => {
    if (idx >= 0 && idx < total && !seen[idx]) {
      seen[idx] = 1;
      queue.push(idx);
    }
  };

  push(0);
  push(total - 1);

  for (const stride of [8, 4, 2, 1]) {
    for (let i = 0; i < total; i += stride) {
      push(i);
    }
  }

  return queue;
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

    let isCancelled = false;
    let gsapContext;
    let loadedFrames = 0;
    let resizeTimer;
    let hasStartedAnimation = false;
    let failsafeTimer;

    // Keep scroll at top while loader is active so building always starts cleanly from frame 0
    window.scrollTo(0, 0);
    if (window.lenis) {
      window.lenis.scrollTo(0, { immediate: true });
      window.lenis.stop();
    }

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
    const MIN_LOADER_TIME = 1200; // Minimum branding duration when frames are already cached

    const startScrollAnimation = () => {
      if (hasStartedAnimation || isCancelled) return;
      hasStartedAnimation = true;
      clearTimeout(failsafeTimer);

      const elapsed = Date.now() - startTime;
      const delay = Math.max(0, MIN_LOADER_TIME - elapsed);

      setTimeout(() => {
        if (isCancelled) return;
        setLoadingProgress(100);
        setIsLoaded(true);

        if (window.lenis) {
          window.lenis.start();
        }

        const currentTargetFrame = Math.min(
          FRAME_COUNT - 1,
          Math.max(0, Math.round(frameRef.current.current))
        );
        drawFrame(currentTargetFrame);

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
        setTimeout(() => {
          if (!isCancelled) {
            ScrollTrigger.refresh();
            drawFrame(
              Math.min(
                FRAME_COUNT - 1,
                Math.max(0, Math.round(frameRef.current.current))
              )
            );
          }
        }, 200);
      }, delay);
    };

    setCanvasSize();

    imagesRef.current = new Array(FRAME_COUNT);
    const loadQueue = buildProgressiveQueue(FRAME_COUNT);
    let queueCursor = 0;

    // Load a single frame with automatic retry on transient failure
    const loadSingleFrame = (index, onDone) => {
      if (isCancelled) return;

      // Reuse already-loaded frame from in-memory cache if available
      const cached = globalFrameCache[index];
      if (cached && cached.complete && cached.naturalWidth > 0) {
        imagesRef.current[index] = cached;
        loadedFrames += 1;
        if (index === 0 && !hasStartedAnimation) {
          drawFrame(0);
        }
        const progress = Math.min(
          100,
          Math.floor((loadedFrames / READY_FRAME_THRESHOLD) * 100)
        );
        setLoadingProgress(progress);
        if (loadedFrames >= READY_FRAME_THRESHOLD && !hasStartedAnimation) {
          startScrollAnimation();
        }
        onDone();
        return;
      }

      const image = new window.Image();
      image.decoding = "async";
      let handled = false;
      let retries = 0;

      const finalizeFrame = (success) => {
        if (handled || isCancelled) return;
        handled = true;
        loadedFrames += 1;

        if (success) {
          globalFrameCache[index] = image;
          imagesRef.current[index] = image;
        }

        if (index === 0 && !hasStartedAnimation) {
          drawFrame(0);
        } else if (hasStartedAnimation) {
          const activeFrame = Math.min(
            FRAME_COUNT - 1,
            Math.max(0, Math.round(frameRef.current.current))
          );
          if (Math.abs(activeFrame - index) <= 8) {
            drawFrame(activeFrame);
          }
        }

        const progress = Math.min(
          100,
          Math.floor((loadedFrames / READY_FRAME_THRESHOLD) * 100)
        );
        setLoadingProgress(progress);

        if (loadedFrames >= READY_FRAME_THRESHOLD && !hasStartedAnimation) {
          startScrollAnimation();
        }

        onDone();
      };

      image.onload = () => {
        finalizeFrame(true);
      };

      image.onerror = () => {
        if (isCancelled) return;
        if (retries < MAX_RETRIES) {
          retries += 1;
          setTimeout(() => {
            if (!isCancelled) {
              image.src = `${getFramePath(index + 1)}?r=${retries}`;
            }
          }, 150 * retries);
        } else {
          finalizeFrame(false);
        }
      };

      imagesRef.current[index] = image;
      image.src = getFramePath(index + 1);

      if (image.complete && image.naturalWidth !== 0) {
        finalizeFrame(true);
      }
    };

    // High-throughput concurrent worker pool (no artificial setTimeout gaps)
    const pumpNext = () => {
      if (isCancelled || queueCursor >= loadQueue.length) return;
      const nextIndex = loadQueue[queueCursor++];
      loadSingleFrame(nextIndex, pumpNext);
    };

    const initialWorkers = Math.min(CONCURRENT_LOADS, loadQueue.length);
    for (let w = 0; w < initialWorkers; w++) {
      pumpNext();
    }

    // Generous failsafe timer (25s) only for extreme/offline networks so loader waits for all 241 building frames
    failsafeTimer = setTimeout(() => {
      if (!hasStartedAnimation) {
        startScrollAnimation();
      }
    }, 25000);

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
      isCancelled = true;
      clearTimeout(resizeTimer);
      clearTimeout(failsafeTimer);
      if (window.lenis) {
        window.lenis.start();
      }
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
