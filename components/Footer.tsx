"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-forest overflow-hidden" style={{ background: "#1E3515" }}>
      {/* Subtle leaf watermark */}
      <div className="absolute -bottom-10 -right-10 opacity-5 pointer-events-none">
        <svg viewBox="0 0 200 260" fill="#7AA869" className="w-52 h-64">
          <path d="M100 250 C100 250 10 180 10 90 C10 35 50 5 100 5 C150 5 190 35 190 90 C190 180 100 250 100 250Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-14 pb-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-10"
        >
          {/* Brand column */}
          <div className="flex flex-col gap-4">
            {/* Logo */}
            <div className="flex items-center gap-2.5">
              <div className="relative w-11 h-11 flex-shrink-0 rounded-full overflow-hidden ring-2 ring-sage/40">
                <Image
                  src="/images/logo.jpg"
                  alt="Learning Tree Academy logo"
                  fill
                  className="object-cover"
                  sizes="44px"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span
                  className="font-700 text-white text-base"
                  style={{ fontFamily: "var(--font-baloo)" }}
                >
                  Learning Tree
                </span>
                <span
                  className="text-sage-light text-[10px] font-500 tracking-wider uppercase"
                  style={{ fontFamily: "var(--font-dm-sans)" }}
                >
                  Academy
                </span>
              </div>
            </div>

            <p
              className="text-sage-light text-sm leading-relaxed max-w-xs"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              A warm Montessori-inspired daycare in Sunland-Tujunga. Let&apos;s
              play, learn, and grow together — one little explorer at a time.
            </p>

            {/* Social */}
            <a
              href="https://www.instagram.com/_learningtree_academy_"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sage-light hover:text-white text-sm transition-colors duration-200 w-fit"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
              @_learningtree_academy_
            </a>
          </div>

          {/* Contact column */}
          <div className="flex flex-col gap-4">
            <h3
              className="font-700 text-white text-sm uppercase tracking-wider"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              Contact
            </h3>

            <div className="flex flex-col gap-3">
              <a
                href="tel:+18189275905"
                className="flex items-start gap-2.5 text-sage-light hover:text-white transition-colors duration-200 text-sm"
                style={{ fontFamily: "var(--font-dm-sans)" }}
              >
                <svg
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="w-4 h-4 mt-0.5 flex-shrink-0"
                >
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                (818) 927-5905
              </a>

              <div className="flex items-start gap-2.5 text-sage-light text-sm">
                <svg
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="w-4 h-4 mt-0.5 flex-shrink-0"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span style={{ fontFamily: "var(--font-dm-sans)" }}>
                  10626 Woodward Ave
                  <br />
                  Sunland, CA 91040, USA
                </span>
              </div>

              <div className="flex items-start gap-2.5 text-sage-light text-sm">
                <svg
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="w-4 h-4 mt-0.5 flex-shrink-0"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                    clipRule="evenodd"
                  />
                </svg>
                <span style={{ fontFamily: "var(--font-dm-sans)" }}>
                  Mon – Fri: 7:30 AM – 5:30 PM
                  <br />
                  Sat – Sun: Closed
                </span>
              </div>
            </div>
          </div>

          {/* Links column */}
          <div className="flex flex-col gap-4">
            <h3
              className="font-700 text-white text-sm uppercase tracking-wider"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              Quick Links
            </h3>

            <div className="flex flex-col gap-2.5">
              {[
                { label: "About Us", href: "#about" },
                { label: "Our Programs", href: "#programs" },
                { label: "Gallery", href: "#gallery" },
                { label: "Location & Hours", href: "#location" },
              ].map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="text-sage-light hover:text-white text-sm transition-colors duration-200 w-fit"
                  style={{ fontFamily: "var(--font-dm-sans)" }}
                >
                  {l.label}
                </a>
              ))}
            </div>

            {/* Hayashat listing */}
            <div className="mt-2 pt-4 border-t border-white/10">
              <p
                className="text-sage-light text-xs mb-1.5"
                style={{ fontFamily: "var(--font-dm-sans)" }}
              >
                Listed on
              </p>
              <a
                href="https://hayashat.com/business/learning-tree-academy-biz-16031"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-yellow hover:text-yellow-light text-sm font-600 transition-colors duration-200"
                style={{ fontFamily: "var(--font-dm-sans)" }}
              >
                <span>🇦🇲</span>
                Hayashat
                <svg viewBox="0 0 16 16" fill="currentColor" className="w-3 h-3">
                  <path
                    fillRule="evenodd"
                    d="M8.636 3.5a.5.5 0 00-.5-.5H1.5A1.5 1.5 0 000 4.5v10A1.5 1.5 0 001.5 16h10a1.5 1.5 0 001.5-1.5V7.864a.5.5 0 00-1 0V14.5a.5.5 0 01-.5.5h-10a.5.5 0 01-.5-.5v-10a.5.5 0 01.5-.5h6.636a.5.5 0 00.5-.5z"
                    clipRule="evenodd"
                  />
                  <path
                    fillRule="evenodd"
                    d="M16 .5a.5.5 0 00-.5-.5h-5a.5.5 0 000 1h3.793L6.146 9.146a.5.5 0 10.708.708L15 1.707V5.5a.5.5 0 001 0v-5z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2"
        >
          <p
            className="text-sage-light/60 text-xs"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            © {year} Learning Tree Academy. All rights reserved.
          </p>
          <p
            className="text-sage-light/60 text-xs"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            Sunland-Tujunga, Los Angeles, CA
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
