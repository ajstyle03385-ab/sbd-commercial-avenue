"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function FoldText({
  text = "",
  splitBy = "word",
  duration = 0.7,
  stagger = 0.04,
  ease = "power3.out",
  fontSize = 80,
  fontWeight = 600,
  color = "#151518",
  className = "",
  as = "div",
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const container = containerRef.current;
    if (!container) return;

    const words = container.querySelectorAll(".reveal-word-inner");
    if (words.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        {
          yPercent: 110,
          opacity: 0,
        },
        {
          yPercent: 0,
          opacity: 1,
          duration: duration,
          stagger: stagger,
          ease: ease,
          scrollTrigger: {
            trigger: container,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        }
      );
    }, container);

    return () => ctx.revert();
  }, [text, duration, stagger, ease]);

  const Tag = as;
  const wordList = text ? text.split(" ") : [];

  const styleFontSize =
    typeof fontSize === "number" ? `${fontSize}px` : fontSize;

  return (
    <Tag
      ref={containerRef}
      className={`select-none ${className}`}
      style={{
        fontSize: styleFontSize,
        fontWeight: fontWeight,
        color: color,
        lineHeight: 1.18,
        display: "inline-block",
      }}
    >
      {wordList.map((word, wordIndex) => (
        <span
          key={wordIndex}
          className="inline-block overflow-hidden align-top"
          style={{
            marginRight: wordIndex < wordList.length - 1 ? "0.26em" : "0",
          }}
        >
          <span className="reveal-word-inner inline-block will-change-transform transform-gpu">
            {word}
          </span>
        </span>
      ))}
    </Tag>
  );
}
