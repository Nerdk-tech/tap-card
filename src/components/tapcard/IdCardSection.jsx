import React from "react";
import { motion } from "framer-motion";

const ID_CARD_IMAGE = "https://media.base44.com/images/public/6a3113c5c363e25d04ba6bf6/531940448_generated_image.png";

export default function IdCardSection() {
  return (
    <section className="py-20 md:py-28 px-6 bg-gray-50/70" id="products">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-14 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-8">
              ID Card
            </h3>
            <p className="text-gray-800 text-lg mb-3 font-body">
              Personalized information is available;
            </p>
            <p className="text-gray-400 text-lg italic mb-8 font-body">
              Photo, ID number, serial number, etc.
            </p>
            <p className="text-gray-800 text-lg mb-2 font-body">We can print for you</p>
            <p className="text-gray-500 text-lg font-body">
              If you have a card printer, you can also do it by yourself.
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
              src={ID_CARD_IMAGE}
              alt="tapcard ID card template"
              className="w-full h-auto rounded-lg"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}