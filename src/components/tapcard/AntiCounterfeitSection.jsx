import React from "react";
import { motion } from "framer-motion";

export default function AntiCounterfeitSection() {
  return (
    <section className="py-20 md:py-28 px-6 bg-gray-50/70">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="font-heading text-2xl md:text-3xl font-bold text-gray-900 mb-10">
            If <span className="text-primary">anti-counterfeiting</span> needed, what options we can provide?
          </h3>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="bg-white rounded-2xl p-6 md:p-10 border border-gray-100 shadow-sm mb-10"
        >
          <img
            src="https://media.base44.com/images/public/user_6a311390f714b5b6a93bab04/2df31111d_IMG_6273.png"
            alt="Anti-counterfeiting features for cards: patterns, hologram, UV ink, and RFID chip encoding"
            className="w-full h-auto rounded-lg"
          />
        </motion.div>

        <motion.ol
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-3 max-w-2xl"
        >
          {[
            "Anti-counterfeiting patterns",
            "Hologram",
            "Invisible UV ink",
            "RFID chip for encoding or encryption",
          ].map((item, i) => (
            <li key={i} className="flex items-center gap-4 text-gray-800 text-lg font-body">
              <span className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center text-primary text-sm font-semibold flex-shrink-0">
                {i + 1}
              </span>
              {item}
            </li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}