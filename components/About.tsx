"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" as const },
  }),
};

const highlights = [
  {
    icon: "🌿",
    title: "Safe & Nurturing",
    desc: "A secure, loving environment where every child feels seen and valued.",
    bg: "#EEF5E8",
    border: "#C4D9B5",
  },
  {
    icon: "🎨",
    title: "Creative Play",
    desc: "Hands-on activities that spark imagination and a lifelong love of learning.",
    bg: "#FEF5C0",
    border: "#F9DF7B",
  },
  {
    icon: "🤝",
    title: "Independence",
    desc: "We guide children to make choices, solve problems, and grow in confidence.",
    bg: "#E8F4FC",
    border: "#C8E6F5",
  },
  {
    icon: "🌳",
    title: "Nature & Growth",
    desc: "Inspired by the natural world — exploration, curiosity, and wonder at every turn.",
    bg: "#FDE8E4",
    border: "#FAC4B9",
  },
];

export default function About() {
  return (
    <section id="about" className="relative bg-cream py-20 lg:py-28 overflow-hidden">
      {/* Subtle leaf watermark */}
      <div className="absolute top-0 right-0 w-72 h-72 opacity-5 pointer-events-none">
        <svg viewBox="0 0 200 200" className="w-full h-full text-sage" fill="currentColor">
          <path d="M100 190 C100 190 10 130 10 60 C10 25 50 5 100 5 C150 5 190 25 190 60 C190 130 100 190 100 190Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section label */}
        <motion.div
          variants={fadeUp}
          custom={0}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="flex items-center gap-2 mb-4"
        >
          <span className="w-8 h-0.5 bg-sage rounded-full" />
          <span
            className="text-sage-dark font-600 text-sm tracking-wider uppercase"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            About Us
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Left: image stack */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.75, ease: "easeOut" }}
            className="relative"
          >
            {/* Main image */}
            <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-[5/6] w-full max-w-[480px]">
              <Image
                src="/images/1.jpg"
                alt="Children learning at Learning Tree Academy"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 480px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/20 to-transparent" />
            </div>

            {/* Floating inset image */}
            <motion.div
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -right-4 lg:-right-8 w-36 h-44 rounded-2xl overflow-hidden shadow-xl border-4 border-cream"
            >
              <Image
                src="/images/2.jpg"
                alt="Learning Tree Academy children"
                fill
                className="object-cover"
                sizes="144px"
              />
            </motion.div>

            {/* Decorative circle */}
            <div className="absolute -top-5 -left-5 w-20 h-20 rounded-full border-4 border-yellow opacity-60 animate-spin-slow" />

            {/* Leaf cluster */}
            <div className="absolute top-6 -right-3 opacity-40">
              <svg viewBox="0 0 60 80" fill="#7AA869" className="w-10 h-12 animate-leaf-sway">
                <path d="M30 75 C30 75 4 52 4 28 C4 13 15 3 30 3 C45 3 56 13 56 28 C56 52 30 75 30 75Z" />
              </svg>
            </div>
          </motion.div>

          {/* Right: text */}
          <div className="flex flex-col gap-7">
            <motion.h2
              variants={fadeUp}
              custom={1}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              className="text-3xl sm:text-4xl lg:text-5xl font-800 text-forest leading-tight"
              style={{ fontFamily: "var(--font-baloo)" }}
            >
              A Place Where{" "}
              <span className="text-sage">Little Minds</span> Bloom
            </motion.h2>

            <motion.p
              variants={fadeUp}
              custom={2}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              className="text-base text-forest-muted leading-relaxed"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              Nestled in the heart of Sunland-Tujunga, Learning Tree Academy is
              a Montessori-inspired daycare where children ages 1–5 thrive in a
              warm, structured, and joyful environment. We believe every child
              is naturally curious — our role is to nurture that curiosity with
              love, guidance, and the freedom to explore.
            </motion.p>

            <motion.p
              variants={fadeUp}
              custom={3}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              className="text-base text-forest-muted leading-relaxed"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              Our educators create a calm, inviting space filled with purposeful
              materials, nature-inspired corners, and daily routines that build
              independence, focus, and social grace — preparing your child for a
              lifetime of learning.
            </motion.p>

            {/* Highlight cards */}
            <motion.div
              variants={fadeUp}
              custom={4}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              className="grid grid-cols-2 gap-3"
            >
              {highlights.map((h) => (
                <div
                  key={h.title}
                  className="rounded-2xl p-3.5 border card-lift"
                  style={{ background: h.bg, borderColor: h.border }}
                >
                  <span className="text-xl block mb-1.5">{h.icon}</span>
                  <h3
                    className="font-700 text-forest text-sm mb-0.5"
                    style={{ fontFamily: "var(--font-baloo)" }}
                  >
                    {h.title}
                  </h3>
                  <p
                    className="text-forest-muted text-xs leading-snug"
                    style={{ fontFamily: "var(--font-dm-sans)" }}
                  >
                    {h.desc}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
