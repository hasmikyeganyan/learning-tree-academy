"use client";

import { motion } from "framer-motion";

const hours = [
  { day: "Monday",    time: "7:30 AM – 5:30 PM", open: true },
  { day: "Tuesday",   time: "7:30 AM – 5:30 PM", open: true },
  { day: "Wednesday", time: "7:30 AM – 5:30 PM", open: true },
  { day: "Thursday",  time: "7:30 AM – 5:30 PM", open: true },
  { day: "Friday",    time: "7:30 AM – 5:30 PM", open: true },
  { day: "Saturday",  time: "Closed",             open: false },
  { day: "Sunday",    time: "Closed",             open: false },
];

export default function LocationHours() {
  return (
    <section id="location" className="relative py-20 lg:py-28 overflow-hidden" style={{ background: "#EEF5E8" }}>
      <div className="absolute top-8 left-6 opacity-20 pointer-events-none animate-leaf-float">
        <svg viewBox="0 0 60 80" fill="#5A8048" className="w-14 h-18">
          <path d="M30 75 C30 75 4 52 4 28 C4 13 15 3 30 3 C45 3 56 13 56 28 C56 52 30 75 30 75Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 mb-4"
          >
            <span className="w-8 h-0.5 bg-sage rounded-full" />
            <span className="text-sage-dark font-600 text-sm tracking-wider uppercase" style={{ fontFamily: "var(--font-dm-sans)" }}>
              Find Us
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
            Location & <span className="text-sage">Hours</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left: contact + hours */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
            className="flex flex-col gap-5"
          >
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-sage-light">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 flex-shrink-0 rounded-2xl bg-sage-pale flex items-center justify-center text-xl">📍</div>
                <div>
                  <h3 className="font-700 text-forest text-base mb-1" style={{ fontFamily: "var(--font-baloo)" }}>Our Address</h3>
                  <p className="text-forest-muted text-sm leading-relaxed" style={{ fontFamily: "var(--font-dm-sans)" }}>
                    10626 Woodward Ave<br />Sunland, CA 91040, USA
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-sm border border-sage-light">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 flex-shrink-0 rounded-2xl bg-yellow-light flex items-center justify-center text-xl">📞</div>
                <div>
                  <h3 className="font-700 text-forest text-base mb-1" style={{ fontFamily: "var(--font-baloo)" }}>Phone</h3>
                  <a href="tel:+18189275905" className="text-forest-muted hover:text-sage-dark text-sm transition-colors duration-200" style={{ fontFamily: "var(--font-dm-sans)" }}>
                    (818) 927-5905
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-sm border border-sage-light">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 flex-shrink-0 rounded-2xl bg-sky-pale flex items-center justify-center text-xl">🕐</div>
                <h3 className="font-700 text-forest text-base" style={{ fontFamily: "var(--font-baloo)" }}>Hours of Operation</h3>
              </div>
              <div className="flex flex-col gap-2">
                {hours.map((h) => (
                  <div key={h.day} className="flex justify-between items-center py-1.5 border-b last:border-0 border-cream-dark">
                    <span className="text-forest-muted text-sm font-500" style={{ fontFamily: "var(--font-dm-sans)" }}>{h.day}</span>
                    <span className={`text-sm font-600 ${h.open ? "text-sage-dark" : "text-coral"}`} style={{ fontFamily: "var(--font-dm-sans)" }}>
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="tel:+18189275905"
                className="flex-1 flex items-center justify-center gap-2 bg-forest hover:bg-forest-light text-white font-600 text-sm px-5 py-3 rounded-full transition-all duration-200 hover:shadow-md"
                style={{ fontFamily: "var(--font-dm-sans)" }}
              >
                <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                Call Now
              </a>
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=10626+Woodward+Ave,+Sunland,+CA+91040"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 bg-sage hover:bg-sage-dark text-white font-600 text-sm px-5 py-3 rounded-full transition-all duration-200 hover:shadow-md"
                style={{ fontFamily: "var(--font-dm-sans)" }}
              >
                <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                Get Directions
              </a>
            </div>
          </motion.div>

          {/* Right: map */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, delay: 0.2, ease: "easeOut" }}
            className="rounded-3xl overflow-hidden shadow-xl border border-sage-light h-[420px] lg:h-full min-h-[420px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3299.5762305867474!2d-118.27993202399975!3d34.2649085!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c294dc30f0b8f5%3A0x8a3a0d6e7c3b0f4e!2s10626%20Woodward%20Ave%2C%20Sunland%2C%20CA%2091040!5e0!3m2!1sen!2sus!4v1699900000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "420px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Learning Tree Academy location"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
