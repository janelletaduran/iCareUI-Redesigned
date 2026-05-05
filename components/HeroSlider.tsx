"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

const WORDS = ["Love", "Hope", "Grace", "Mercy", "Light"];

export default function HeroSlider() {
  const [wordIdx, setWordIdx] = useState(0);
  const [wordVisible, setWordVisible] = useState(true);

  useEffect(() => {
    const id = setInterval(() => {
      setWordVisible(false);
      setTimeout(() => {
        setWordIdx((i) => (i + 1) % WORDS.length);
        setWordVisible(true);
      }, 350);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      className="relative h-[calc(85vh-5rem)] min-h-[560px] max-h-[820px] overflow-hidden"
      style={{ background: "linear-gradient(135deg, #0a1628, #1e3a8a, #1d4ed8)" }}
    >
      {/* Decorative rings */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-16 right-16 w-72 h-72 border border-amber-400/15 rounded-full" />
        <div className="absolute top-28 right-28 w-48 h-48 border border-amber-400/10 rounded-full" />
        <div className="absolute -bottom-16 -left-16 w-80 h-80 bg-white/[0.03] rounded-full" />
        <div className="absolute bottom-24 left-24 w-40 h-40 border border-white/5 rounded-full" />
      </div>

      {/* Content — left aligned */}
      <div className="relative z-10 flex flex-col items-start justify-center h-full px-8 md:px-16 lg:px-24">
        <div className="max-w-2xl">
          {/* Org label */}
          <div className="border-l-4 border-amber-400 pl-4 mb-6">
            <p className="text-amber-400 font-medium text-xs tracking-widest uppercase">
              iCare Compassion Ministries Foundation
            </p>
          </div>

          {/* 3-line headline */}
          <h1
            className="text-4xl md:text-6xl font-bold text-white leading-tight"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Sharing God&apos;s
          </h1>
          <h1
            className="text-4xl md:text-6xl font-bold text-amber-400 leading-tight"
            style={{
              fontFamily: "var(--font-playfair)",
              opacity: wordVisible ? 1 : 0,
              transform: wordVisible ? "translateY(0)" : "translateY(12px)",
              transition: "opacity 0.35s ease, transform 0.35s ease",
            }}
          >
            {WORDS[wordIdx]}
          </h1>
          <h1
            className="text-4xl md:text-6xl font-bold text-white leading-tight mb-5"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            with the Hopeless.
          </h1>

          <p className="text-lg md:text-xl text-blue-200 mb-3 max-w-xl">
            In obedience to God&apos;s love and commandments
          </p>
          <p className="text-sm md:text-base text-blue-300 mb-10 max-w-xl italic">
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/programs"
              className="px-8 py-3 bg-amber-500 hover:bg-amber-400 text-white rounded-full font-semibold transition-colors shadow-lg"
            >
              Our Programs
            </Link>
            <Link
              href="/contact"
              className="px-8 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/30 rounded-full font-semibold transition-colors backdrop-blur-sm"
            >
              Get Involved
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
