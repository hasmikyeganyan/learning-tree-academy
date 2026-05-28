"use client";

import { motion } from "framer-motion";

const programs = [
  {
    icon: "🌱",
    title: "Play-Based Learning",
    desc: "Children explore, discover, and learn through intentional, joyful play with Montessori materials designed to engage their natural curiosity.",
    color: "#EEF5E8",
    border: "#C4D9B5",
    accent: "#7AA869",
  },
  {
    icon: "🧠",
    title: "Early Childhood Development",
    desc: "We support every milestone — cognitive, physical, language, and emotional — with age-appropriate activities and patient, skilled educators.",
    color: "#E8F4FC",
    border: "#C8E6F5",
    accent: "#93C5E0",
  },
  {
    icon: "🎨",
    title: "Creativity & Discovery",
    desc: "Art, music, sensory play, and open-ended exploration fuel a child's imagination and build a foundation for creative thinking.",
    color: "#FEF5C0",
    border: "#F9DF7B",
    accent: "#E8C840",
  },
  {
    icon: "🤝",
    title: "Social Skills",
    desc: "Through group activities, collaboration, and guided interaction, children learn empathy, communication, and how to build friendships.",
    color: "#FDE8E4",
    border: "#FAC4B9",
    accent: "#F08070",
  },
  {
    icon: "🛡️",
    title: "Safe Daily Care",
    desc: "A structured, hygienic, and wholly safe daily environment where parents can feel confident their child is protected and well cared for.",
    color: "#EEF5E8",
    border: "#C4D9B5",
    accent: "#5A8048",
  },
  {
    icon: "📅",
    title: "Growth Through Routine",
    desc: "Consistent daily rhythms of activity, rest, meals, and outdoor time build security, self-regulation, and a healthy sense of order.",
    color: "#E8F4FC",
    border: "#C8E6F5",
    accent: "#5AA8D0",
  },
];

export default function MontessoriPrograms() {
  return (
    <section id="programs" className="relative py-20 lg:py-28 overflow-hidden bg-cream">
      <div className="absolute top-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 40" fill="none" className="w-full block">
          <path d="M0 20 Q360 40 720 20 Q1080 0 1440 20 L1440 0 L0 0Z" fill="#EEF5E8" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        {/* Heading */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 mb-4"
          >
            <span className="w-8 h-0.5 bg-sage rounded-full" />
            <span className="text-sage-dark font-600 text-sm tracking-wider uppercase" style={{ fontFamily: "var(--font-dm-sans)" }}>
              What We Offer
            </span>
            <span className="w-8 h-0.5 bg-sage rounded-full" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-800 text-forest mb-4"
            style={{ fontFamily: "var(--font-baloo)" }}
          >
            Montessori Learning <span className="text-sage">Every Day</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-forest-muted max-w-xl mx-auto text-base"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            Our programs are built on the Montessori philosophy — following the
            child&apos;s natural rhythms, respecting their pace, and filling each day
            with purposeful, joyful discovery.
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {programs.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: "easeOut" }}
              className="group rounded-3xl p-6 border-2 card-lift cursor-default"
              style={{ background: p.color, borderColor: p.border }}
            >
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-4 shadow-sm bg-white">
                {p.icon}
              </div>
              <h3 className="font-700 text-forest text-lg mb-2" style={{ fontFamily: "var(--font-baloo)" }}>
                {p.title}
              </h3>
              <p className="text-forest-muted text-sm leading-relaxed" style={{ fontFamily: "var(--font-dm-sans)" }}>
                {p.desc}
              </p>
              <div className="mt-4 h-0.5 w-0 group-hover:w-full rounded-full transition-all duration-400" style={{ background: p.accent }} />
            </motion.div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 48" fill="none" className="w-full block">
          <path d="M0 24 Q240 48 480 24 Q720 0 960 24 Q1200 48 1440 24 L1440 48 L0 48Z" fill="#E8F4FC" />
        </svg>
      </div>
    </section>
  );
}
