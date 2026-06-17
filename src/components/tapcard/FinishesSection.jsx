import React from "react";
import { motion } from "framer-motion";

const FINISHES_IMAGE = "https://media.base44.com/images/public/6a3113c5c363e25d04ba6bf6/b8696e0dd_generated_image.png";

export default function FinishesSection() {
  return (
    <section className="py-20 md:py-28 px-6 bg-gray-50/70" id="industries">
      <div className="max-w-5xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-5"
        >
          You know, glossy is not the only choice
        </motion.h2>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="w-14 h-0.5 bg-primary/60 mx-auto mb-14"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.12 }}
        className="max-w-5xl mx-auto rounded-2xl overflow-hidden border border-gray-100 shadow-sm"
      >
        <img
          src={FINISHES_IMAGE}
          alt="Premium finishes for PVC cards: matte, glossy, frosted and textured"
          className="w-full h-auto"
        />
      </motion.div>
    </section>
  );
}