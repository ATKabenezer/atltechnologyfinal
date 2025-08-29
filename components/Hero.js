"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center text-center bg-cover bg-center"
      style={{ backgroundImage: "url(/hero-bg.jpg)" }}
    >
      <div className="absolute inset-0 bg-atlNavy/70" />
      <div className="relative max-w-5xl mx-auto px-6">
        <motion.h1
          className="text-3xl md:text-5xl font-bold text-white leading-snug"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Driven by Integrity. Defined by Excellence. Delivered on Time.
        </motion.h1>
        <motion.a
          href="#services"
          className="inline-block mt-10 btn-primary"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.2 }}
        >
          Explore Our Services
        </motion.a>
      </div>
    </section>
  );
}