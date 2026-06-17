import React from "react";
import { motion } from "framer-motion";

export default function SpecialPvcSection() {
  return (
    <section className="py-20 md:py-28 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-14 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="bg-gray-50/50 rounded-2xl p-6 md:p-8 border border-gray-100 order-2 md:order-1"
          >
            <img
              src="https://media.base44.com/images/public/user_6a311390f714b5b6a93bab04/1bfeb9c76_IMG_6279.webp"
              alt="PVC card split prevention in cold environments"
              className="w-full h-auto rounded-lg"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-1 md:order-2"
          >
            <h3 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-8">
              What's <span className="text-primary">special?</span>
            </h3>
            <p className="text-gray-800 text-base md:text-lg mb-5 font-body leading-relaxed">
              PVC would turn crisp when gets cold. Especially when you need hole punch to be used in cold environment, the card could easily get split.
            </p>
            <p className="text-gray-800 text-base md:text-lg mb-5 font-body leading-relaxed">
              What can tapcard do to avoid a hole punched PVC card from splitting in cold environment?
            </p>
            <ol className="space-y-4">
              <li className="flex items-start gap-4 text-gray-800 text-base md:text-lg font-body">
                <span className="w-7 h-7 rounded-full bg-primary/5 flex items-center justify-center text-primary text-xs font-semibold flex-shrink-0 mt-0.5">
                  1
                </span>
                Move down the hole position
              </li>
              <li className="flex items-start gap-4 text-gray-800 text-base md:text-lg font-body">
                <span className="w-7 h-7 rounded-full bg-primary/5 flex items-center justify-center text-primary text-xs font-semibold flex-shrink-0 mt-0.5">
                  2
                </span>
                <span>
                  tapcard has a special PVC material that can be used in cold environment.{" "}
                  <a href="#contact" className="text-primary underline underline-offset-4 font-medium hover:text-primary/80 transition-colors">
                    Contact us
                  </a>{" "}
                  for details if you have such needs.
                </span>
              </li>
            </ol>
          </motion.div>
        </div>
      </div>
    </section>
  );
}