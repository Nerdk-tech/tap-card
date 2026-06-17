import React from "react";
import { motion } from "framer-motion";

export default function ReprintableSection() {
  return (
    <section className="py-20 md:py-28 px-6 bg-gray-50/70">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-14 lg:gap-20 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-8">
              Re-printable Card <span className="text-primary">(ThermoRewrite)</span>
            </h3>
            <p className="text-gray-800 text-base md:text-lg mb-5 font-body leading-relaxed">
              Re-printable card is usually used as membership card or loyalty card.
            </p>

            <h4 className="text-primary font-heading text-base font-semibold mb-3 uppercase tracking-wide">
              What's ThermoRewrite?
            </h4>
            <p className="text-gray-500 text-base md:text-lg mb-5 font-body leading-relaxed">
              This is a rewritable thermal recording material which can be erased and reprinted for around 500 times by heat application.
            </p>
            <p className="text-gray-800 text-base md:text-lg mb-5 font-body">
              The printings on which could be blue, black or red. Blue is the most popular option.
            </p>

            <p className="text-gray-500 text-sm font-body mb-1.5">
              <span className="text-gray-700 font-medium">Recommend printer:</span> STAR.
            </p>
            <p className="text-gray-500 text-sm font-body">
              Ricoh / Mitsubishi ThermoRewrite optional for our cards.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm"
          >
            <img
              src="https://media.base44.com/images/public/user_6a311390f714b5b6a93bab04/9ca32f8ce_IMG_6278.png"
              alt="Re-printable PVC card with ThermoRewrite technology layers"
              className="w-full h-auto rounded-lg"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}