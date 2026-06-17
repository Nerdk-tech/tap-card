import React from "react";
import { motion } from "framer-motion";

const GRID_IMAGE = "https://media.base44.com/images/public/6a3113c5c363e25d04ba6bf6/20204a565_IMG_6311.jpeg";

export default function BlankCardsGrid() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.25 }}
      className="max-w-3xl mx-auto mt-14"
    >
      <img
        src={GRID_IMAGE}
        alt="Blank PVC cards in a 2×2 fanned grid, ready for customization"
        className="w-full h-auto rounded-2xl border border-gray-100 shadow-sm"
      />
    </motion.div>
  );
}