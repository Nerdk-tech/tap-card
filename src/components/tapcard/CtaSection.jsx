import React from "react";
import { motion } from "framer-motion";

const CTA_IMAGE = "https://media.base44.com/images/public/6a3113c5c363e25d04ba6bf6/41fe3d784_generated_image.png";

export default function CtaSection() {
  return (
    <section className="py-20 md:py-28 px-6 bg-white" id="about">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-5"
        >
          Customize your PVC card now
        </motion.h2>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="w-14 h-0.5 bg-primary/60 mx-auto mb-12"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm mb-10"
        >
          <img
            src={CTA_IMAGE}
            alt="tapcard NFC card tapped against smartphone"
            className="w-full h-auto"
          />
        </motion.div>

        <motion.a
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.25 }}
          href="#contact"
          className="inline-block bg-primary text-primary-foreground px-10 py-4 rounded-full font-heading font-semibold text-base tracking-wide hover:bg-primary/90 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 shadow-md shadow-primary/10"
        >
          Contact us
        </motion.a>
      </div>
    </section>
  );
}