"use client";

import { motion } from "framer-motion";

const reasons = [
  {
    icon: "🌿",
    title: "Montessori Education",
    desc: "Proven child-led learning methodology that nurtures independence, curiosity, and love for knowledge.",
  },
  {
    icon: "🇦🇲",
    title: "Armenian Speaking",
    desc: "Our staff speaks Armenian, offering a warm, familiar environment for Armenian-speaking families.",
  },
  {
    icon: "💳",
    title: "Accepts Credit Cards",
    desc: "Flexible, convenient payment options for busy parents — we accept all major credit cards.",
  },
  {
    icon: "📲",
    title: "Contactless Payments",
    desc: "Modern, fast, and hygienic contactless payment options for hassle-free tuition and fees.",
  },
  {
    icon: "✅",
    title: "Verified Armenian Business",
    desc: "Proudly listed on Hayashat — a trusted, verified business serving the Armenian community.",
  },
  {
    icon: "🎒",
    title: "Now Enrolling",
    desc: "Spots are filling fast! Contact us today to schedule a tour and secure your child's place.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative py-20 lg:py-28 overflow-hidden sky-gradient">
      <div className="absolute top-12 right-10 opacity-20 pointer-events-none animate-leaf-float">
        <svg viewBox="0 0 60 80" fill="#7AA869" className="w-16 h-20">
          <path d="M30 75 C30 75 4 52 4 28 C4 13 15 3 30 3 C45 3 56 13 56 28 C56 52 30 75 30 75Z" />
        </svg>
      </div>
      <div className="absolute bottom-16 left-8 opacity-15 pointer-events-none animate-leaf-drift">
        <svg viewBox="0 0 60 80" fill="#5A8048" className="w-12 h-16">
          <path d="M30 75 C30 75 4 52 4 28 C4 13 15 3 30 3 C45 3 56 13 56 28 C56 52 30 75 30 75Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 mb-4"
          >
            <span className="w-8 h-0.5 bg-sky-dark rounded-full" />
            <span className="text-sky-dark font-600 text-sm tracking-wider uppercase" style={{ fontFamily: "var(--font-dm-sans)" }}>
              Why Choose Us
            </span>
            <span className="w-8 h-0.5 bg-sky-dark rounded-full" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-800 text-forest mb-4"
            style={{ fontFamily: "var(--font-baloo)" }}
          >
            Why Parents <span className="text-sky-dark">Choose Us</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-forest-muted max-w-xl mx-auto text-base"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            We go beyond daycare. Learning Tree Academy is a community of caring
            educators, supportive families, and thriving little learners.
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: "easeOut" }}
              className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 border border-sky-light shadow-sm card-lift"
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 flex-shrink-0 rounded-2xl bg-sage-pale flex items-center justify-center text-2xl">
                  {r.icon}
                </div>
                <div>
                  <h3 className="font-700 text-forest text-base mb-1.5" style={{ fontFamily: "var(--font-baloo)" }}>
                    {r.title}
                  </h3>
                  <p className="text-forest-muted text-sm leading-relaxed" style={{ fontFamily: "var(--font-dm-sans)" }}>
                    {r.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-forest rounded-3xl px-8 py-6 shadow-xl">
            <div className="text-left">
              <p className="text-white font-700 text-lg" style={{ fontFamily: "var(--font-baloo)" }}>
                Ready to enroll?
              </p>
              <p className="text-sage-light text-sm" style={{ fontFamily: "var(--font-dm-sans)" }}>
                Give us a call — we&apos;d love to meet your family.
              </p>
            </div>
            <a
              href="tel:+18189275905"
              className="flex-shrink-0 flex items-center gap-2 bg-yellow hover:bg-yellow-dark text-forest font-700 text-sm px-6 py-3 rounded-full transition-all duration-200 hover:shadow-md hover:-translate-y-0.5"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              (818) 927-5905
            </a>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 50" fill="none" className="w-full block">
          <path d="M0 25 Q360 50 720 25 Q1080 0 1440 25 L1440 50 L0 50Z" fill="#FAF8F0" />
        </svg>
      </div>
    </section>
  );
}
