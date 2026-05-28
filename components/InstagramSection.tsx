"use client";

import { motion } from "framer-motion";

export default function InstagramSection() {
  return (
    <section className="relative py-20 lg:py-24 overflow-hidden forest-gradient">
      {[
        { w: 56, h: 72, top: "8%",  left: "5%",  color: "#5A8048", delay: 0,   opacity: 0.25 },
        { w: 36, h: 44, top: "72%", left: "12%", color: "#C4D9B5", delay: 1.5, opacity: 0.2  },
        { w: 44, h: 56, top: "20%", left: "92%", color: "#7AA869", delay: 0.8, opacity: 0.2  },
        { w: 28, h: 36, top: "65%", left: "95%", color: "#C4D9B5", delay: 2.2, opacity: 0.18 },
      ].map((l, i) => (
        <div
          key={i}
          className="absolute pointer-events-none animate-leaf-float"
          style={{ top: l.top, left: l.left, opacity: l.opacity, animationDelay: `${l.delay}s` }}
        >
          <svg viewBox="0 0 60 80" fill={l.color} style={{ width: l.w, height: l.h }}>
            <path d="M30 75 C30 75 4 52 4 28 C4 13 15 3 30 3 C45 3 56 13 56 28 C56 52 30 75 30 75Z" />
          </svg>
        </div>
      ))}

      <div className="max-w-4xl mx-auto px-5 sm:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: "backOut" }}
          className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-white/10 backdrop-blur-sm border border-white/20 mb-6 mx-auto"
        >
          <svg viewBox="0 0 24 24" fill="white" className="w-8 h-8">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
          </svg>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-800 text-white mb-4"
          style={{ fontFamily: "var(--font-baloo)" }}
        >
          Follow Our <span style={{ color: "#F9DF7B" }}>Little Adventures</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-sage-light text-base leading-relaxed mb-8 max-w-xl mx-auto"
          style={{ fontFamily: "var(--font-dm-sans)" }}
        >
          Stay connected with the joyful moments, seasonal activities, learning
          highlights, and academy updates we share every week on Instagram.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-3 justify-center items-center"
        >
          <a
            href="https://www.instagram.com/_learningtree_academy_"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-white hover:bg-sage-pale text-forest font-700 text-sm px-7 py-3.5 rounded-full transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
            </svg>
            Follow on Instagram
          </a>
          <span className="text-sage-light text-sm" style={{ fontFamily: "var(--font-dm-sans)" }}>
            @_learningtree_academy_
          </span>
        </motion.div>
      </div>
    </section>
  );
}
