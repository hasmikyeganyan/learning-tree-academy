"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import React from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.65, ease: "easeOut" as const },
  }),
};

/* ── Decorative SVG Leaf ── */
function Leaf({
  className,
  color = "#7AA869",
  rotate = 0,
  style,
}: {
  className?: string;
  color?: string;
  rotate?: number;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 60 80"
      fill="none"
      className={className}
      style={{ transform: `rotate(${rotate}deg)`, ...style }}
    >
      <path
        d="M30 75 C30 75 4 52 4 28 C4 13 15 3 30 3 C45 3 56 13 56 28 C56 52 30 75 30 75Z"
        fill={color}
        opacity="0.85"
      />
      <path
        d="M30 75 L30 18"
        stroke="white"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.5"
      />
      <path
        d="M30 38 Q20 30 14 22"
        stroke="white"
        strokeWidth="0.8"
        strokeLinecap="round"
        opacity="0.4"
      />
      <path
        d="M30 46 Q40 38 46 30"
        stroke="white"
        strokeWidth="0.8"
        strokeLinecap="round"
        opacity="0.4"
      />
    </svg>
  );
}

/* ── Decorative Star ── */
function Star({ className, color = "#F9DF7B", style }: { className?: string; color?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" fill={color} className={className} style={style}>
      <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
    </svg>
  );
}

/* ── Floating Blob ── */
function Blob({
  className,
  color = "#C4D9B5",
  style,
}: {
  className?: string;
  color?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg viewBox="0 0 200 200" className={className} style={style}>
      <path
        d="M47.5,-62.5C60.5,-53.5,69.5,-38.5,72.5,-22.5C75.5,-6.5,72.5,10.5,65.5,25.5C58.5,40.5,47.5,53.5,33.5,61.5C19.5,69.5,2.5,72.5,-14.5,70.5C-31.5,68.5,-48.5,61.5,-59.5,49.5C-70.5,37.5,-75.5,20.5,-73.5,4.5C-71.5,-11.5,-62.5,-26.5,-51.5,-38.5C-40.5,-50.5,-27.5,-59.5,-12.5,-62.5C2.5,-65.5,34.5,-71.5,47.5,-62.5Z"
        fill={color}
        transform="translate(100 100)"
        opacity="0.45"
      />
    </svg>
  );
}

const stats = [
  { label: "Ages", value: "1–5", icon: "🌱" },
  { label: "Hours", value: "7:30–5:30", icon: "🕐" },
  { label: "Method", value: "Montessori", icon: "📚" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center hero-gradient overflow-hidden pt-16">
      {/* Background blobs */}
      <Blob
        color="#C4D9B5"
        className="absolute -top-20 -right-20 w-[420px] h-[420px] animate-blob-pulse pointer-events-none"
      />
      <Blob
        color="#C8E6F5"
        className="absolute -bottom-10 -left-16 w-[320px] h-[320px] animate-blob-pulse pointer-events-none"
        style={{ animationDelay: "2s" } as React.CSSProperties}
      />

      {/* Floating leaves */}
      <Leaf
        color="#7AA869"
        rotate={-25}
        className="absolute top-20 left-8 w-10 h-12 animate-leaf-float pointer-events-none opacity-70"
      />
      <Leaf
        color="#5A8048"
        rotate={15}
        className="absolute top-36 right-[42%] w-7 h-9 animate-leaf-drift pointer-events-none opacity-50"
        style={{ animationDelay: "1.5s" } as React.CSSProperties}
      />
      <Leaf
        color="#C4D9B5"
        rotate={40}
        className="absolute bottom-40 left-[10%] w-12 h-14 animate-leaf-sway pointer-events-none opacity-60"
        style={{ animationDelay: "0.8s" } as React.CSSProperties}
      />
      <Leaf
        color="#7AA869"
        rotate={-50}
        className="absolute top-28 right-6 w-9 h-11 animate-leaf-float pointer-events-none opacity-55"
        style={{ animationDelay: "2.2s" } as React.CSSProperties}
      />
      <Leaf
        color="#5A8048"
        rotate={20}
        className="absolute bottom-32 right-[12%] w-6 h-8 animate-leaf-drift pointer-events-none opacity-40"
        style={{ animationDelay: "3s" } as React.CSSProperties}
      />

      {/* Stars */}
      <Star
        color="#F9DF7B"
        className="absolute top-48 left-[20%] w-5 h-5 animate-bounce-gentle pointer-events-none opacity-75"
      />
      <Star
        color="#F08070"
        className="absolute top-72 right-[38%] w-4 h-4 animate-bounce-gentle pointer-events-none opacity-60"
        style={{ animationDelay: "1s" } as React.CSSProperties}
      />
      <Star
        color="#F9DF7B"
        className="absolute bottom-48 left-[32%] w-3 h-3 animate-bounce-gentle pointer-events-none opacity-55"
        style={{ animationDelay: "2s" } as React.CSSProperties}
      />

      {/* Small dots */}
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full animate-shimmer pointer-events-none"
          style={{
            width: `${6 + (i % 3) * 3}px`,
            height: `${6 + (i % 3) * 3}px`,
            background: ["#7AA869", "#93C5E0", "#F9DF7B", "#F08070", "#C4D9B5", "#7AA869"][i],
            opacity: 0.35,
            top: `${[18, 60, 30, 72, 45, 80][i]}%`,
            left: `${[5, 18, 75, 88, 50, 65][i]}%`,
            animationDelay: `${i * 0.6}s`,
          }}
        />
      ))}

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full py-16 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: text */}
          <div className="flex flex-col gap-6">
            {/* Badge */}
            <motion.div
              variants={fadeUp}
              custom={0}
              initial="hidden"
              animate="show"
              className="inline-flex items-center gap-2 bg-sage-pale border border-sage-light text-sage-dark text-sm font-600 px-4 py-1.5 rounded-full w-fit"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              <span className="w-2 h-2 rounded-full bg-sage animate-pulse" />
              Now Enrolling — Sunland-Tujunga
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              custom={1}
              initial="hidden"
              animate="show"
              className="text-4xl sm:text-5xl lg:text-6xl font-800 text-forest leading-[1.12] tracking-tight"
              style={{ fontFamily: "var(--font-baloo)" }}
            >
              Let&apos;s Play,{" "}
              <span className="relative inline-block">
                <span className="text-sage">Learn</span>
                <svg
                  className="absolute -bottom-1 left-0 w-full"
                  viewBox="0 0 180 8"
                  fill="none"
                >
                  <path
                    d="M2 5.5 Q45 1 90 5.5 Q135 10 178 5.5"
                    stroke="#7AA869"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    fill="none"
                    opacity="0.6"
                  />
                </svg>
              </span>{" "}
              &amp; Grow{" "}
              <span className="text-coral">Together</span>
            </motion.h1>

            {/* Sub-copy */}
            <motion.p
              variants={fadeUp}
              custom={2}
              initial="hidden"
              animate="show"
              className="text-lg text-forest-muted leading-relaxed max-w-lg"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              A warm, Montessori-inspired academy in Sunland-Tujunga where every
              child discovers the joy of learning through nature, play, and
              creativity. Nurturing independence and curiosity — one little
              explorer at a time.
            </motion.p>

            {/* CTA row */}
            <motion.div
              variants={fadeUp}
              custom={3}
              initial="hidden"
              animate="show"
              className="flex flex-wrap gap-3"
            >
              <a
                href="tel:+18189275905"
                className="flex items-center gap-2 bg-forest hover:bg-forest-light text-white font-600 px-6 py-3 rounded-full transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 text-sm"
                style={{ fontFamily: "var(--font-dm-sans)" }}
              >
                <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                Call Now
              </a>
              <a
                href="https://www.instagram.com/_learningtree_academy_"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-cream border-2 border-sage hover:bg-sage-pale text-forest font-600 px-6 py-3 rounded-full transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 text-sm"
                style={{ fontFamily: "var(--font-dm-sans)" }}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
                View Instagram
              </a>
            </motion.div>

            {/* Stats strip */}
            <motion.div
              variants={fadeUp}
              custom={4}
              initial="hidden"
              animate="show"
              className="flex gap-6 mt-2"
            >
              {stats.map((s) => (
                <div key={s.label} className="flex items-center gap-2">
                  <span className="text-xl">{s.icon}</span>
                  <div>
                    <div
                      className="font-700 text-forest text-sm leading-none"
                      style={{ fontFamily: "var(--font-baloo)" }}
                    >
                      {s.value}
                    </div>
                    <div
                      className="text-forest-muted text-xs"
                      style={{ fontFamily: "var(--font-dm-sans)" }}
                    >
                      {s.label}
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative flex justify-center lg:justify-end"
          >
            {/* Organic blob behind image */}
            <div
              className="absolute inset-0 m-auto w-[90%] h-[90%] rounded-[60%_40%_55%_45%/45%_55%_45%_55%] bg-sage-light opacity-40 animate-blob-pulse"
              style={{ zIndex: 0 }}
            />
            {/* Decorative ring */}
            <div
              className="absolute -top-4 -right-4 w-28 h-28 rounded-full border-4 border-yellow opacity-50 animate-spin-slow"
              style={{ zIndex: 0 }}
            />
            {/* Main image */}
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl w-full max-w-md lg:max-w-full aspect-[4/5]">
              <Image
                src="/images/hero.jpg"
                alt="Happy children learning at Learning Tree Academy"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Overlay badge */}
              <div className="absolute bottom-5 left-5 bg-white/95 backdrop-blur-sm rounded-2xl px-4 py-2.5 shadow-lg flex items-center gap-2">
                <span className="text-2xl">🌳</span>
                <div>
                  <p
                    className="font-700 text-forest text-sm leading-none"
                    style={{ fontFamily: "var(--font-baloo)" }}
                  >
                    Montessori
                  </p>
                  <p
                    className="text-forest-muted text-xs"
                    style={{ fontFamily: "var(--font-dm-sans)" }}
                  >
                    Education
                  </p>
                </div>
              </div>
            </div>

            {/* Floating leaf card */}
            <motion.div
              animate={{ y: [-6, 6, -6] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-3 -left-4 bg-yellow rounded-2xl px-3 py-2 shadow-md z-20"
            >
              <p
                className="font-700 text-forest text-xs leading-none"
                style={{ fontFamily: "var(--font-baloo)" }}
              >
                Armenian Speaking ✓
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 60" fill="none" className="w-full block">
          <path
            d="M0 30 Q180 0 360 30 Q540 60 720 30 Q900 0 1080 30 Q1260 60 1440 30 L1440 60 L0 60Z"
            fill="#FAF8F0"
          />
        </svg>
      </div>
    </section>
  );
}
