import React from "react";
import { motion } from "framer-motion";

const CHIP_CARDS_IMAGE = "https://media.base44.com/images/public/6a3113c5c363e25d04ba6bf6/8576a3b6a_C5983E76-1FB5-47FB-823C-D18B6568F11D.png";
const CHIP_CARD_CLOSEUP = "https://media.base44.com/images/public/6a3113c5c363e25d04ba6bf6/caff01b90_IMG_6315.jpg";

export default function ChipCardsSection() {
  return (
    <section className="py-20 md:py-28 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="text-gray-500 text-xs md:text-sm tracking-[0.25em] uppercase mb-2 font-semibold">
            Smart Chip Solutions
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
            SLE4442 Chip Cards
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <img
              src={CHIP_CARDS_IMAGE}
              alt="SLE4442 chip card with magnetic stripe and usage scenarios"
              className="w-full h-auto rounded-2xl border border-gray-100 shadow-sm"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8">
              <img
                src={CHIP_CARD_CLOSEUP}
                alt="tapcard blank smart card with gold chip and magnetic stripe"
                className="w-full h-auto rounded-lg"
              />
            </div>
            <p className="mt-6 text-gray-800 text-base md:text-lg font-body leading-relaxed">
              The SLE4442 chip offers 256 bytes of EEPROM memory with a PIN-protected security
              logic. Ideal for loyalty programs, access control, pre-paid cards, and membership
              systems requiring secure smartcard authentication.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}