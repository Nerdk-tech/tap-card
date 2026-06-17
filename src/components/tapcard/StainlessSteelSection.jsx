import React from "react";
import { motion } from "framer-motion";
import { Check, Zap, Database } from "lucide-react";

const STEEL_IMAGE = "https://media.base44.com/images/public/6a3113c5c363e25d04ba6bf6/de3d899c5_IMG_6318.jpeg";

const features = [
  { icon: Check, label: "Laser Engraved", subtitle: "Permanent & Elegant" },
  { icon: Zap, label: "Magnetic Stripe", subtitle: "Reliable Performance" },
  { icon: Database, label: "Supports 4442 Chip", subtitle: "Wide Compatibility" },
];

export default function StainlessSteelSection() {
  return (
    <section className="py-20 md:py-28 px-6 bg-gray-50/70">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-2"
        >
          <p className="text-gray-500 text-xs md:text-sm tracking-[0.25em] uppercase font-semibold">
            Laser-Engraved
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-center mb-14">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.05 }}
          >
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Stainless Steel Cards
            </h2>
            <p className="text-gray-500 text-base md:text-lg font-body mb-2">With magnetic stripe</p>
            <p className="text-gray-500 text-base md:text-lg font-body mb-8">Supports 4442 chip</p>

            <div className="space-y-4">
              {features.map((f, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full border-2 border-gray-300 flex items-center justify-center flex-shrink-0">
                    <f.icon size={16} className="text-gray-700" />
                  </div>
                  <div>
                    <p className="text-gray-900 font-heading font-semibold text-base">{f.label}</p>
                    <p className="text-gray-500 text-sm font-body">{f.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <img
              src={STEEL_IMAGE}
              alt="Laser-engraved stainless steel cards with magnetic stripe and chip support"
              className="w-full h-auto rounded-2xl border border-gray-100 shadow-sm"
            />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid sm:grid-cols-2 gap-5 max-w-xl"
        >
          <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
            <div className="w-8 h-8 rounded-full bg-gray-100 mb-3" />
            <p className="text-gray-900 font-heading font-semibold text-sm uppercase tracking-wide mb-1">
              Silver Matte Finish
            </p>
            <p className="text-gray-500 text-sm font-body">Subtle. Premium. Professional.</p>
          </div>
          <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
            <div className="w-8 h-8 rounded-full bg-gray-900 mb-3" />
            <p className="text-gray-900 font-heading font-semibold text-sm uppercase tracking-wide mb-1">
              Standard Size
            </p>
            <p className="text-gray-500 text-sm font-body">5.4 × 6.5 cm / 2.13 × 2.56 in</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}