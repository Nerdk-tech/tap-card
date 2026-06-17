import React from "react";
import { motion } from "framer-motion";

const APPLICATIONS_IMAGE = "https://media.base44.com/images/public/6a3113c5c363e25d04ba6bf6/df3ef8cc0_C652B810-C95D-4A09-B038-AC1391A816F7.png";

export default function ApplicationsSection() {
  return (
    <section className="py-20 md:py-28 px-6 bg-white">
      <div className="max-w-5xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-5"
        >
          Wide range of applications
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
          className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm"
        >
          <img
            src={APPLICATIONS_IMAGE}
            alt="Various applications of PVC and smart cards: payment, access control, loyalty, and identification"
            className="w-full h-auto"
          />
        </motion.div>
      </div>
    </section>
  );
}