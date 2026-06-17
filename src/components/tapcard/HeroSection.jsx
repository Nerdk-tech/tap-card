import React from "react";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section id="top" className="relative min-h-[60vh] md:min-h-[70vh] flex items-center pt-16 overflow-hidden">
      {/* Subtle noise/grain texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-50 via-white to-white" />

      {/* Subtle decorative circles */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-primary/[0.02] blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-gray-200/30 blur-3xl pointer-events-none" />

      <div className="relative z-10 w-full px-6 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-primary text-xs md:text-sm tracking-[0.3em] uppercase mb-5 font-semibold"
          >
            Premium Card Manufacturing
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="font-display text-5xl md:text-7xl lg:text-[96px] font-extrabold tracking-tight text-gray-900 leading-[0.95]"
          >
            PVC Card
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-5 text-gray-500 text-base md:text-lg font-body max-w-lg mx-auto leading-relaxed"
          >
            High-quality customizable PVC cards engineered for every business need
          </motion.p>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="w-16 h-0.5 bg-primary/70 mx-auto mt-9"
          />
        </div>

        {/* Product preview row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="max-w-4xl mx-auto mt-14 md:mt-20"
        >
          <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.08)] p-4 md:p-6">
            <img
              src="https://media.base44.com/images/public/6a3113c5c363e25d04ba6bf6/b8696e0dd_generated_image.png"
              alt="Premium PVC card finishes showcase"
              className="w-full h-auto rounded-lg"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}