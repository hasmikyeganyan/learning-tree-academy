"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const images = [
  { src: "/images/hero.jpg",   alt: "Easter crafts activity",  span: "col-span-1 row-span-2" },
  { src: "/images/1.jpg",      alt: "Children at play",        span: "col-span-1 row-span-1" },
  { src: "/images/2.jpg",      alt: "Montessori classroom",    span: "col-span-1 row-span-1" },
  { src: "/images/10.jpg",     alt: "Academy moments",         span: "col-span-1 row-span-1" },
  { src: "/images/3.jpg",      alt: "Art activities",          span: "col-span-2 row-span-1" },
  { src: "/images/4.jpg",      alt: "Story time",              span: "col-span-1 row-span-1" },
  { src: "/images/5.jpg",      alt: "Creative play",           span: "col-span-1 row-span-2" },
  { src: "/images/6.jpg",      alt: "Outdoor learning",        span: "col-span-1 row-span-1" },
  { src: "/images/7.jpg",      alt: "Building blocks",         span: "col-span-1 row-span-1" },
  { src: "/images/8.jpg",      alt: "Music time",              span: "col-span-1 row-span-1" },
  { src: "/images/9.jpg",      alt: "Nature corner",           span: "col-span-1 row-span-1" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="relative bg-cream py-20 lg:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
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
              Gallery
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
            Life at <span className="text-sage">Learning Tree</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-forest-muted max-w-lg mx-auto text-base"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            Every day is a new adventure — here are some moments from inside our
            warm, vibrant academy.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 auto-rows-[200px] sm:auto-rows-[220px]">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: i * 0.05, ease: "easeOut" }}
              className={`gallery-item relative group ${img.span}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
              <div className="absolute inset-0 bg-forest/0 group-hover:bg-forest/25 transition-all duration-300 rounded-[1.25rem]" />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 text-center"
        >
          <a
            href="https://www.instagram.com/_learningtree_academy_"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-forest-muted hover:text-sage-dark font-600 text-sm transition-colors duration-200 border-b border-sage-light hover:border-sage-dark pb-0.5"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
            </svg>
            See more on Instagram →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
