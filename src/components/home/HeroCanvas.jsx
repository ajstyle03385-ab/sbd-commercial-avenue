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
const FRAME_ASPECT_RATIO = 1920 / 1080;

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

    // Use alpha: false to bypass browser alpha blending for maximum GPU throughput
    const context = canvas.getContext("2d", { alpha: false });
    if (!context) return;

    let isCancelled = false;
    let gsapContext;
    let loadedFrames = 0;
    let lastReportedProgress = 0;
    let lastDrawnFrame = -1;
    let isHeroVisible = true;
    let resizeTimer;
    let hasStartedAnimation = false;
    let failsafeTimer;

    // Pre-computed cover draw geometry (updated only on resize, zero per-frame layout reads)
    const drawRect = { x: 0, y: 0, w: 1920, h: 1080 };
    const decodedWindow = new Set();

    // Keep scroll at top while loader is active so building always starts cleanly from frame 0
    window.scrollTo(0, 0);
    document.documentElement.style.overflow = "hidden";
    if (window.lenis) {
      window.lenis.scrollTo(0, { immediate: true });
      window.lenis.stop();
    }

    const setCanvasSize = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const isMobile = vw < 768;

      // Cap internal backing buffer to native 1920px frame width (1280px on mobile)
      // to avoid wasting GPU fill-rate upscaling 1080p frames to 4K buffers
      const maxBackingWidth = isMobile ? 1280 : 1920;
      const rawDpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.2 : 1.5);
      const pixelRatio = Math.min(rawDpr, maxBackingWidth / Math.max(vw, 1));

      canvas.width = Math.round(vw * pixelRatio);
      canvas.height = Math.round(vh * pixelRatio);

      canvas.style.width = `${vw}px`;
      canvas.style.height = `${vh}px`;

      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = "medium";

      const canvasRatio = vw / Math.max(vh, 1);
      if (canvasRatio > FRAME_ASPECT_RATIO) {
        drawRect.w = vw;
        drawRect.h = vw / FRAME_ASPECT_RATIO;
        drawRect.x = 0;
        drawRect.y = (vh - drawRect.h) * 0.5;
      } else {
        drawRect.h = vh;
        drawRect.w = vh * FRAME_ASPECT_RATIO;
        drawRect.x = (vw - drawRect.w) * 0.5;
        drawRect.y = 0;
      }
    };

    // Off-thread lookahead decoding keeps upcoming frames warm in GPU texture cache
    const warmAdjacentFrames = (centerIndex) => {
      if (!isHeroVisible) return;

      // Prune entries far outside current scroll window
      if (decodedWindow.size > 24) {
        for (const cachedIdx of decodedWindow) {
          if (Math.abs(cachedIdx - centerIndex) > 14) {
            decodedWindow.delete(cachedIdx);
          }
        }
      }

      const start = Math.max(0, centerIndex - 3);
      const end = Math.min(FRAME_COUNT - 1, centerIndex + 7);
      for (let i = start; i <= end; i++) {
        if (decodedWindow.has(i)) continue;
        const img = imagesRef.current[i];
        if (img && img.complete && img.naturalWidth > 0 && typeof img.decode === "function") {
          decodedWindow.add(i);
          img.decode().catch(() => {});
        }
      }
    };

    // Resilient frame drawing with nearest-frame fallback and deduplicated redraws
    const drawFrame = (frameIndex, force = false) => {
      if (!isHeroVisible && !force) return;

      let resolvedIndex = frameIndex;
      let image = imagesRef.current[frameIndex];

      // If requested frame isn't loaded yet, find closest loaded frame
      if (!image || !image.complete || image.naturalWidth === 0) {
        for (let offset = 1; offset < FRAME_COUNT; offset++) {
          const prevIdx = frameIndex - offset;
          const prev = prevIdx >= 0 ? imagesRef.current[prevIdx] : null;
          if (prev && prev.complete && prev.naturalWidth > 0) {
            image = prev;
            resolvedIndex = prevIdx;
            break;
          }
          const nextIdx = frameIndex + offset;
          const next = nextIdx < FRAME_COUNT ? imagesRef.current[nextIdx] : null;
          if (next && next.complete && next.naturalWidth > 0) {
            image = next;
            resolvedIndex = nextIdx;
            break;
          }
        }
      }

      if (!image || !image.complete || image.naturalWidth === 0) return;
      if (!force && resolvedIndex === lastDrawnFrame) return;

      lastDrawnFrame = resolvedIndex;
      context.drawImage(image, drawRect.x, drawRect.y, drawRect.w, drawRect.h);
      warmAdjacentFrames(resolvedIndex);
    };

    const reportProgress = (loaded) => {
      const progress = Math.min(
        100,
        Math.floor((loaded / READY_FRAME_THRESHOLD) * 100)
      );
      if (progress === 100 || progress - lastReportedProgress >= 2) {
        lastReportedProgress = progress;
        setLoadingProgress(progress);
      }
    };

    const startTime = Date.now();
    const MIN_LOADER_TIME = 900;

    const startScrollAnimation = () => {
      if (hasStartedAnimation || isCancelled) return;
      hasStartedAnimation = true;
      clearTimeout(failsafeTimer);

      // Pre-decode initial frames off-thread while loader finishes its dissolve
      warmAdjacentFrames(0);

      const elapsed = Date.now() - startTime;
      const delay = Math.max(0, MIN_LOADER_TIME - elapsed);

      setTimeout(() => {
        if (isCancelled) return;
        setLoadingProgress(100);
        setIsLoaded(true);

        document.documentElement.style.overflow = "";
        if (window.lenis) {
          window.lenis.start();
        }

        const currentTargetFrame = Math.min(
          FRAME_COUNT - 1,
          Math.max(0, Math.round(frameRef.current.current))
        );
        drawFrame(currentTargetFrame, true);

        window.dispatchEvent(new Event("sbd_loaded"));
        document.body.classList.add("sbd-ready");

        gsapContext = gsap.context(() => {
          gsap.to(frameRef.current, {
            current: FRAME_COUNT - 1,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom bottom",
              // Native CSS sticky on stickyContainerRef handles pinning on the compositor thread;
              // scrub: true locks 1:1 with Lenis on desktop without double-smoothing lag
              scrub: window.lenis ? true : 0.05,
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
          drawFrame(0, true);
        }
        reportProgress(loadedFrames);
        if (loadedFrames >= READY_FRAME_THRESHOLD && !hasStartedAnimation) {
          startScrollAnimation();
        }
        onDone();
        return;
      }

      const image = new window.Image();
      image.decoding = "async";
      if (index === 0) {
        image.fetchPriority = "high";
      }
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
          drawFrame(0, true);
        } else if (hasStartedAnimation) {
          const activeFrame = Math.min(
            FRAME_COUNT - 1,
            Math.max(0, Math.round(frameRef.current.current))
          );
          if (Math.abs(activeFrame - index) <= 8) {
            drawFrame(activeFrame, true);
          }
        }

        reportProgress(loadedFrames);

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

    // High-throughput concurrent worker pool
    const pumpNext = () => {
      if (isCancelled || queueCursor >= loadQueue.length) return;
      const nextIndex = loadQueue[queueCursor++];
      loadSingleFrame(nextIndex, pumpNext);
    };

    const initialWorkers = Math.min(CONCURRENT_LOADS, loadQueue.length);
    for (let w = 0; w < initialWorkers; w++) {
      pumpNext();
    }

    // Generous failsafe timer (25s) only for extreme/offline networks
    failsafeTimer = setTimeout(() => {
      if (!hasStartedAnimation) {
        startScrollAnimation();
      }
    }, 25000);

    // Pause background canvas decoding/drawing when Hero section scrolls out of view
    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isHeroVisible = entry.isIntersecting;
        if (isHeroVisible) {
          const currentFrame = Math.min(
            FRAME_COUNT - 1,
            Math.max(0, Math.round(frameRef.current.current))
          );
          drawFrame(currentFrame, true);
        }
      },
      { rootMargin: "200px 0px" }
    );
    visibilityObserver.observe(section);

    // Mobile address-bar resize stabilizer (ignores vertical-only address bar collapse)
    let lastWidth = window.innerWidth;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (Math.abs(window.innerWidth - lastWidth) > 8) {
          lastWidth = window.innerWidth;
          setCanvasSize();
          drawFrame(Math.round(frameRef.current.current), true);
          ScrollTrigger.refresh();
        }
      }, 150);
    };

    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      isCancelled = true;
      clearTimeout(resizeTimer);
      clearTimeout(failsafeTimer);
      visibilityObserver.disconnect();
      document.documentElement.style.overflow = "";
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
