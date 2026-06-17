import React from "react";
import { motion } from "framer-motion";

const COMBO_CARD_IMAGE = "https://media.base44.com/images/public/6a3113c5c363e25d04ba6bf6/b8eee94b3_generated_image.png";

const technologies = [
  "RFID chip",
  "NFC chip",
  "Sequential numbering",
  "QR code",
  "Barcode",
];

export default function ComboCardSection() {
  return (
    <section className="py-20 md:py-28 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Combo Card
          </h3>
          <p className="text-primary font-heading text-base font-semibold mb-6 uppercase tracking-wide">
            Available technology and crafts:
          </p>
          <ol className="space-y-3 mb-12 max-w-lg">
            {technologies.map((tech, i) => (
              <li key={i} className="flex items-center gap-4 text-gray-800 text-lg font-body">
                <span className="w-7 h-7 rounded-full bg-primary/5 flex items-center justify-center text-primary text-xs font-semibold flex-shrink-0">
                  {i + 1}
                </span>
                {tech}
              </li>
            ))}
          </ol>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="bg-gray-50/50 rounded-2xl p-6 md:p-8 border border-gray-100"
          >
            <img
              src={COMBO_CARD_IMAGE}
              alt="tapcard PVC combo cards: 1+1, 1+2, 1+3 and 3-up configurations"
              className="w-full h-auto rounded-lg"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gray-50/50 rounded-2xl p-6 md:p-8 border border-gray-100"
          >
            <img
              src="https://media.base44.com/images/public/user_6a311390f714b5b6a93bab04/60ebeb18d_IMG_6276.jpeg"
              alt="PVC 3-up key card display"
              className="w-full h-auto rounded-lg"
            />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-10 bg-primary/[0.04] rounded-xl p-6 border border-primary/10 max-w-2xl"
        >
          <p className="text-primary font-semibold text-xs tracking-[0.2em] uppercase mb-2">Notice:</p>
          <p className="text-gray-500 text-sm leading-relaxed font-body">
            There will be a tolerance of around 0.5 mm when die-cutting. Please try to keep the background color the same or similar for combo card when designing.
          </p>
        </motion.div>
      </div>
    </section>
  );
}