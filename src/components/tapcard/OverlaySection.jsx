import React from "react";
import { motion } from "framer-motion";

export default function OverlaySection() {
  return (
    <section className="py-20 md:py-28 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="text-gray-800 text-base md:text-lg leading-relaxed font-body max-w-3xl">
            An overlay is necessary if the card needs personalized printing, which is the key to the best printing effect. If it's an RFID or NFC card, remember to avoid printing on the chip position.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="bg-gray-50/50 rounded-2xl p-6 md:p-10 border border-gray-100"
        >
          <img
            src="https://media.base44.com/images/public/user_6a311390f714b5b6a93bab04/2ddea6fce_IMG_6275.png"
            alt="Overlay of PVC cards showing the transparent protective layer"
            className="w-full h-auto rounded-lg"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 max-w-3xl"
        >
          <h4 className="text-primary font-heading text-lg font-semibold mb-4 uppercase tracking-wide">
            What printers are available?
          </h4>
          <ul className="space-y-3 text-gray-800 text-base md:text-lg font-body mb-8">
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5 flex-shrink-0" />
              Thermal transfer printer (for photos and information)
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5 flex-shrink-0" />
              Laser printer (for numbers only)
            </li>
          </ul>

          <h4 className="text-primary font-heading text-base font-semibold mb-2 uppercase tracking-wide">
            Recommend printers, FYI:
          </h4>
          <p className="text-gray-500 text-base md:text-lg font-body mb-2">
            Datacard, Evolis, Fargo, Magi card, Zebra, etc.
          </p>
          <p className="text-gray-400 text-sm italic font-body">
            P.S.: there are many different types of printers of these brands, make sure you select the right type.
          </p>
        </motion.div>
      </div>
    </section>
  );
}