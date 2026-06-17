import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CraftsLink() {
  return (
    <section className="py-10 md:py-14 px-6 bg-gray-50/70">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center"
        >
          <a
            href="#contact"
            className="group inline-flex items-center gap-3 text-primary text-base md:text-lg font-heading font-semibold hover:text-primary/70 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary rounded-lg px-4 py-2"
          >
            Click here to see what crafts we can make for PVC card
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}