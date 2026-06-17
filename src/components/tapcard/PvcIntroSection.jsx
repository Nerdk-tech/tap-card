import React from "react";
import { motion } from "framer-motion";
import BlankCardsGrid from "@/components/tapcard/BlankCardsGrid";

const advantages = [
  "Low cost",
  "Abundant sources",
  "Easily processing",
  "Flexible",
  "Insulation",
  "Recyclable",
];

export default function PvcIntroSection() {
  return (
    <section className="py-20 md:py-28 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-center text-gray-900 leading-tight mb-14"
        >
          Want to know PVC card, you need to know PVC first.
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className="text-primary font-heading text-lg font-semibold tracking-wide mb-6 uppercase">
            Advantage of PVC:
          </h3>
          <ol className="space-y-3 mb-10">
            {advantages.map((adv, i) => (
              <li key={i} className="flex items-center gap-4 text-gray-800 text-lg font-body">
                <span className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center text-primary text-sm font-semibold flex-shrink-0">
                  {i + 1}
                </span>
                {adv}
              </li>
            ))}
          </ol>
          <p className="text-gray-500 text-base md:text-lg leading-relaxed font-body">
            All these features make it very popular for making all kinds of cards, such as membership card, gift card, hotel key card, etc.
          </p>
          <BlankCardsGrid />
        </motion.div>
      </div>
    </section>
  );
}